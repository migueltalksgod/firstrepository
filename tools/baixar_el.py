"""Baixa falas geradas no ElevenLabs e grava a assinatura esperada pelo build.
uso: python3 tools/baixar_el.py <episodio> '{"fala04": "https://...", ...}'"""
import json, sys, subprocess, os
ep, mapa = sys.argv[1], json.loads(sys.argv[2])
base = os.path.join(os.path.dirname(__file__), "..", "vozes-elevenlabs", ep)
pend = {p["id"]: p for p in json.load(open(os.path.join(base, "pendentes.json")))}
for fala, url in mapa.items():
    arq = os.path.join(base, fala + ".mp3")
    subprocess.run(["curl", "-sSf", "-o", arq, url], check=True)
    open(os.path.join(base, fala + ".txt"), "w").write(pend[fala]["assinatura"])
    print(fala, os.path.getsize(arq), "bytes")
