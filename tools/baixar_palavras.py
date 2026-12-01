"""Baixa os tempos de cada palavra (transcrição Scribe) e grava <fala>.palavras.json
sem as tags de direção ([curious], [pause]...). uso: python3 tools/baixar_palavras.py <ep> '{"fala01":"<words_url>"}'"""
import json, sys, subprocess, os
ep, mapa = sys.argv[1], json.loads(sys.argv[2])
base = os.path.join(os.path.dirname(__file__), "..", "vozes-elevenlabs", ep)
for fala, url in mapa.items():
    bruto = json.loads(subprocess.run(["curl", "-sSf", url], check=True, capture_output=True).stdout)
    words = bruto["words"] if isinstance(bruto, dict) and "words" in bruto else bruto
    out, dentro = [], False
    for w in words:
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
    json.dump(out, open(os.path.join(base, fala + ".palavras.json"), "w"), ensure_ascii=False)
    print(fala, len(out), "palavras", " ".join(x["texto"] for x in out)[:70])
