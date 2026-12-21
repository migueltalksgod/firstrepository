"""Encurta a risada do começo de uma fala para ~1 s (pedido do usuário, 22/dez): mantém o início da risada
e emenda direto na 1ª palavra; ajusta o <fala>.palavras.json. Guarda o original em <fala>.orig.mp3.
uso: python3 tools/encurta_risada.py <ep> fala06 fala19 ..."""
import json, os, shutil, subprocess, sys
ep, falas = sys.argv[1], sys.argv[2:]
base = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "vozes-elevenlabs", ep)
MANTEM, ANTES = 0.8, 0.12
for f in falas:
    mp3, pj, orig = (os.path.join(base, f + s) for s in (".mp3", ".palavras.json", ".orig.mp3"))
    if not os.path.exists(orig): shutil.copy(mp3, orig)
    w = json.load(open(pj.replace(".palavras.json", ".palavras.json")))
    if os.path.exists(pj + ".orig"): w = json.load(open(pj + ".orig"))
    else: shutil.copy(pj, pj + ".orig")
    w0 = w[0]["inicio"]; corte = w0 - ANTES
    if corte <= MANTEM + 0.05: print(f, "já curta", w0); continue
    filtro = (f"[0:a]atrim=0:{MANTEM},afade=t=out:st={MANTEM-0.08}:d=0.08[a];"
              f"[0:a]atrim=start={corte},asetpts=PTS-STARTPTS,afade=t=in:d=0.04[b];[a][b]concat=n=2:v=0:a=1")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", orig, "-filter_complex", filtro, "-b:a", "192k", mp3], check=True)
    d = corte - MANTEM
    for x in w: x["inicio"] = round(x["inicio"] - d, 3); x["fim"] = round(x["fim"] - d, 3)
    json.dump(w, open(pj, "w"), ensure_ascii=False)
    print(f, f"risada {w0:.2f}s -> {MANTEM + ANTES:.2f}s")
