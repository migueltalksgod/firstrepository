# gera out/en22-c<k>/ com o trecho [OFF, OFF+D) do episódio (vídeo sem áudio; o áudio entra no fim)
import re, sys, os
ep = sys.argv[4] if len(sys.argv) > 4 else "en22-depression"
src = f"/home/user/firstrepository/out/{ep}"
k, OFF, D = int(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
dst = f"/home/user/firstrepository/out/{ep}-c{k}"
os.makedirs(dst, exist_ok=True)
import shutil, subprocess
if os.path.islink(dst + "/assets"): os.unlink(dst + "/assets")
if os.path.exists(dst + "/assets"): shutil.rmtree(dst + "/assets")  # (20/dez) sempre recopia: assets antigos renderizavam a cena velha
subprocess.run(["cp", "-al", src + "/assets", dst + "/assets"], check=True)
h = open(src + "/index.html").read()
h = re.sub(r'\s*<audio [^>]*></audio>', '', h)              # sem áudio
def clip(m):
    tag = m.group(0)
    if 'id="root"' in tag: return tag
    s = float(re.search(r'data-start="([\d.]+)"', tag).group(1)); d = float(re.search(r'data-duration="([\d.]+)"', tag).group(1))
    s2, e2 = s - OFF, s - OFF + d
    if e2 <= 0 or s2 >= D: s2, e2 = D + 5, D + 5.1
    s2 = max(0, s2)
    tag = re.sub(r'data-start="[\d.]+"', f'data-start="{s2:.3f}"', tag)
    return re.sub(r'data-duration="[\d.]+"', f'data-duration="{max(0.05, e2 - s2):.3f}"', tag)
h = re.sub(r'<div [^>]*class="clip[^"]*"[^>]*>', clip, h)
h = re.sub(r'(<div id="root"[^>]*data-duration=")[\d.]+(")', lambda m: f'{m.group(1)}{D:.3f}{m.group(2)}', h)
# gsap: desloca a posição (último número) de cada tween do tl
h = re.sub(r'(\n\s*tl\.[a-zA-Z]+\(.*,)(-?[\d.]+)\);', lambda m: f'{m.group(1)}{max(0.0, float(m.group(2)) - OFF):.3f});', h)
h = h.replace('motor.render(e.detail.time)', f'motor.render(e.detail.time + {OFF})').replace('motor.render(0);', f'motor.render({OFF});')
open(dst + "/index.html", "w").write(h)
print(dst)
