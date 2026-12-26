"""Gera as vozes de um episódio com Kokoro (local, sem internet depois do 1º download).

Entrada (stdin, JSON):
  {"modelo": ".../kokoro-v1.0.onnx", "vozes": ".../voices-v1.0.bin", "envFps": 30,
   "falas": [{"id": "f01", "frases": ["Pai, se eu...", "Vale?"], "saida": ".../f01.wav",
              "voz": {"mistura": [["pm_alex", .55], ["pf_dora", .45]], "lang": "pt-br",
                      "velocidade": 1.06, "tom": 1.1, "efeitos": "..."}}]}
Saída (stdout, JSON): por fala -> duração, início de cada frase e envelope (lipsync).
"""
import json, subprocess, sys, tempfile, os
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

SR_OUT = 48000
PAUSA_FRASE = 0.28


def aparar(x, sr, limiar=0.008, folga=0.04):
    idx = np.where(np.abs(x) > limiar)[0]
    if len(idx) == 0:
        return x
    a = max(0, idx[0] - int(folga * sr))
    b = min(len(x), idx[-1] + int(folga * sr))
    return x[a:b]


def ffmpeg_pos(entrada, saida, tom, efeitos):
    filtros = []
    if abs(tom - 1.0) > 1e-3:
        filtros.append(f"rubberband=pitch={tom}:formant=shifted:pitchq=quality")
    if efeitos:
        filtros.append(efeitos)
    filtros.append("loudnorm=I=-16:TP=-2:LRA=9")
    filtros.append(f"aresample={SR_OUT}")
    filtros.append("alimiter=limit=0.89")
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", entrada, "-af", ",".join(filtros), "-ac", "1", saida],
        check=True,
    )


def envelope(x, sr, fps):
    passo = int(sr / fps)
    n = int(np.ceil(len(x) / passo))
    rms = np.array([np.sqrt(np.mean(x[i * passo:(i + 1) * passo] ** 2) + 1e-12) for i in range(n)])
    ref = np.percentile(rms, 92) + 1e-9
    e = np.clip(rms / ref, 0, 1.2)
    e = np.where(e < 0.12, 0, e)
    e = np.power(e, 0.8)
    # suaviza um pouco (boca não treme)
    k = np.array([0.25, 0.5, 0.25])
    e = np.convolve(e, k, mode="same")
    return [round(float(v), 3) for v in np.clip(e, 0, 1)]


def frases_por_silencio(x, sr, n):
    """Acha onde começa cada frase num áudio pronto (ElevenLabs): pega as n-1
    maiores pausas e devolve o instante de início de cada frase."""
    if n <= 1:
        return [0.0]
    passo = int(sr * 0.01)
    e = np.array([np.sqrt(np.mean(x[i:i + passo] ** 2)) for i in range(0, len(x) - passo, passo)])
    silencio = e < max(0.008, np.percentile(e, 60) * 0.15)
    pausas, i = [], 0
    while i < len(silencio):
        if silencio[i]:
            j = i
            while j < len(silencio) and silencio[j]:
                j += 1
            if i > 0 and j < len(silencio):
                pausas.append((j - i, j * 0.01))  # (duração, fim da pausa = início da próxima frase)
            i = j
        else:
            i += 1
    pausas.sort(reverse=True)
    inicios = sorted(t for _, t in pausas[: n - 1])
    return [0.0] + inicios


def sem_respiracao(x, sr, abaixo_db=28.0, folga=0.06):
    """Silencia respirações e ruídos entre as palavras (trechos bem mais baixos
    que a fala), com rampas curtas para não "cortar" o fim das palavras.
    Também apara o silêncio do começo/fim. Devolve (áudio, segundos cortados no início)."""
    passo = int(sr * 0.01)
    n = len(x) // passo
    if n < 5:
        return x, 0.0
    rms = np.array([np.sqrt(np.mean(x[i * passo:(i + 1) * passo] ** 2)) + 1e-9 for i in range(n)])
    db = 20 * np.log10(rms)
    ref = np.percentile(db, 95)
    fala = db > ref - abaixo_db
    # alarga a máscara para preservar ataques e finais das palavras
    k = int(folga / 0.01)
    fala = np.convolve(fala.astype(float), np.ones(2 * k + 1), mode="same") > 0
    ganho = np.repeat(fala.astype(np.float32), passo)
    ganho = np.concatenate([ganho, np.full(len(x) - len(ganho), ganho[-1] if len(ganho) else 1, dtype=np.float32)])
    rampa = int(sr * 0.015)
    ganho = np.convolve(ganho, np.ones(rampa) / rampa, mode="same")
    y = x * ganho
    idx = np.where(fala)[0]
    a = max(0, idx[0] * passo) if len(idx) else 0
    b = min(len(y), (idx[-1] + 1) * passo) if len(idx) else len(y)
    return y[a:b], a / sr


def acelerar_fala(x, sr, fator, pausa_min=0.16, pausa_max=None):
    """Acelera SÓ os trechos de fala (pedido do usuário, 11/dez/2026: Deus fala um pouco mais rápido,
    mas as pausas continuam iguais). Silêncios >= pausa_min ficam intactos; a fala passa pelo atempo
    do ffmpeg (sem mudar o tom). Devolve (áudio, mapa) onde mapa = [[t_original, t_novo], ...]."""
    if (abs(fator - 1.0) < 1e-3 and not pausa_max) or len(x) == 0:
        return x, [[0.0, 0.0], [len(x) / sr, len(x) / sr]]
    passo = int(sr * 0.01)
    n = len(x) // passo
    rms = np.array([np.sqrt(np.mean(x[i * passo:(i + 1) * passo] ** 2)) + 1e-9 for i in range(n)])
    sil = 20 * np.log10(rms) < 20 * np.log10(np.percentile(rms, 95)) - 38
    # trechos: lista de (inicio_amostra, fim_amostra, é_pausa)
    trechos, i = [], 0
    while i < n:
        j = i
        while j < n and sil[j] == sil[i]:
            j += 1
        pausa = bool(sil[i]) and (j - i) * 0.01 >= pausa_min
        a, b = i * passo, (j * passo if j < n else len(x))
        if trechos and trechos[-1][2] == pausa:
            trechos[-1] = (trechos[-1][0], b, pausa)
        else:
            trechos.append((a, b, pausa))
        i = j
    saida, mapa, t_novo = [], [[0.0, 0.0]], 0.0
    for a, b, pausa in trechos:
        seg = x[a:b]
        # (26/dez) pausa_max: vídeos contínuos (apresentação) — pausas longas encolhem até pausa_max (metade no começo, metade no fim)
        if pausa and pausa_max and len(seg) > sr * pausa_max:
            h = int(sr * pausa_max / 2); seg = np.concatenate([seg[:h], seg[-h:]])
        if not pausa and len(seg) > sr * 0.05 and abs(fator - 1.0) >= 1e-3:
            r = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
                                "-af", f"atempo={fator}", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-"],
                               input=seg.astype(np.float32).tobytes(), capture_output=True, check=True)
            seg = np.frombuffer(r.stdout, dtype=np.float32).copy()
        saida.append(seg)
        t_novo += len(seg) / sr
        mapa.append([round(b / sr, 4), round(t_novo, 4)])
    return np.concatenate(saida), mapa


def carregar(arquivo, sr=24000):
    bruto = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", arquivo, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                           check=True, capture_output=True).stdout
    return np.frombuffer(bruto, dtype=np.float32).copy(), sr


def main():
    cfg = json.load(sys.stdin)
    k = None
    if any("arquivo" not in f for f in cfg["falas"]):
        k = Kokoro(cfg["modelo"], cfg["vozes"])
    fps = cfg.get("envFps", 30)
    res = []
    for f in cfg["falas"]:
        v = f["voz"]
        if "arquivo" in f:
            # voz pronta (ElevenLabs): só apara, normaliza e mede
            bruto, sr = carregar(f["arquivo"])
            bruto, corte = sem_respiracao(bruto, sr)
            bruto, mapa = acelerar_fala(bruto, sr, float(v.get("ritmo", 1.0)), pausa_max=v.get("pausa_max"))
            inicios = frases_por_silencio(bruto, sr, len(f["frases"]))
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
                sf.write(tmp.name, bruto, sr)
                ffmpeg_pos(tmp.name, f["saida"], v.get("tom", 1.0), v.get("efeitos", ""))
                os.unlink(tmp.name)
            final, sr2 = sf.read(f["saida"])
            res.append({"id": f["id"], "duracao": round(len(final) / sr2, 3), "duracaoFala": round(len(bruto) / sr, 3),
                        "frases": [round(x, 3) for x in inicios], "envelope": envelope(final, sr2, fps), "envFps": fps,
                        "corte": round(corte, 3), "mapa": mapa})
            print(f"  voz {f['id']} (ElevenLabs): {len(final) / sr2:.2f}s", file=sys.stderr)
            continue
        estilo = sum(k.get_voice_style(nome) * peso for nome, peso in v["mistura"])
        pedacos, inicios, t = [], [], 0.0
        sr = 24000
        for i, frase in enumerate(f["frases"]):
            audio, sr = k.create(frase, voice=estilo, speed=v.get("velocidade", 1.0), lang=v.get("lang", "pt-br"))
            audio = aparar(np.asarray(audio, dtype=np.float32), sr)
            if i > 0:
                pedacos.append(np.zeros(int(PAUSA_FRASE * sr), dtype=np.float32))
                t += PAUSA_FRASE
            inicios.append(t)
            pedacos.append(audio)
            t += len(audio) / sr
        bruto = np.concatenate(pedacos)
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
            sf.write(tmp.name, bruto, sr)
            ffmpeg_pos(tmp.name, f["saida"], v.get("tom", 1.0), v.get("efeitos", ""))
            os.unlink(tmp.name)
        final, sr2 = sf.read(f["saida"])
        # o eco/reverb pode alongar o fim: duração real do arquivo
        dur = len(final) / sr2
        fator = dur / (len(bruto) / sr) if len(bruto) else 1
        res.append({
            "id": f["id"],
            "duracao": round(dur, 3),
            "duracaoFala": round(len(bruto) / sr, 3),
            "frases": [round(x, 3) for x in inicios],
            "envelope": envelope(final, sr2, fps),
            "envFps": fps,
        })
        print(f"  voz {f['id']}: {dur:.2f}s", file=sys.stderr)
    json.dump(res, sys.stdout)


if __name__ == "__main__":
    main()
