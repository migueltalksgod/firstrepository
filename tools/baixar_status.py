"""Baixa as falas direto do resultado de creative_get_flow_run_status (arquivos JSON salvos)
e grava <fala>.mp3/.txt (via baixar_el.py) e <fala>.palavras.json (tempos que já vêm em "words",
sem precisar transcrever). Casa cada geração com a fala pelo texto (pendentes.json).
uso: python3 tools/baixar_status.py <ep> status1.json [status2.json ...]"""
import json, sys, subprocess, os
ep, arquivos = sys.argv[1], sys.argv[2:]
raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
base = os.path.join(raiz, "vozes-elevenlabs", ep)
pend = {p["texto"]: p["id"] for p in json.load(open(os.path.join(base, "pendentes.json")))}
mapa, palavras = {}, {}
for a in arquivos:
    d = json.load(open(a))
    for m in d.get("media", []):
        fala = pend.get(m["prompt"])
        if not fala:
            continue
        mapa[fala] = m.get("master_url") or m["url"]
        out, dentro = [], False
        for w in m.get("words", []):
            if w.get("type", "word") != "word":
                continue
            t = w["text"]
            if t.startswith("["):
                dentro = True
            if dentro:
                if t.endswith("]"):
                    dentro = False
                continue
            out.append({"texto": t, "inicio": w["start"], "fim": w["end"]})
        palavras[fala] = out
faltam = sorted(set(pend.values()) - set(mapa))
print("encontradas:", len(mapa), "faltam:", faltam)
subprocess.run(["python3", os.path.join(raiz, "tools", "baixar_el.py"), ep, json.dumps(mapa)], check=True)
for fala, out in palavras.items():
    json.dump(out, open(os.path.join(base, fala + ".palavras.json"), "w"), ensure_ascii=False)
