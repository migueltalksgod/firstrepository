// APRESENTAÇÃO DO ELAM (25/dez/2026): a ilha do Elam (a mesma, aprovada) + efeitos de vídeo dinâmico de Instagram:
//  · [acao: brilho @Palavra] → explosão de brilhinhos (sininhos) em volta dele
//  · [acao: luz @Palavra]    → o céu normal se enche da LUZ DE DEUS (brilho dourado do alto, luz no Elam, partículas subindo)
//  · [acao: comentarios @Palavra] → balões de comentário estilo Instagram aparecendo um por um em volta dele
import { construir as ilha } from "./ilha-elam.js";
export const perfil = { id: "elam-intro-palco", nome: "Ilha do Elam (apresentação)" };

const COMENTARIOS = [
  ["@grace-m", "Does God get tired of me?", "#f2a65a"],
  ["@jayden-r", "Why didn't He answer my prayer?", "#5aa8f2"],
  ["@lily-rose", "Will I see my grandma again?", "#e86ad0"],
  ["@noah-k", "Does God laugh? 😄", "#6ad08a"],
  ["@ava-j", "Is He mad at me?", "#f26a6a"],
];

export function construir(THREE, kit) {
  const base = ilha(THREE, kit);
  const root = base.root;
  const sm = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const glowTex = (c0, c1) => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d"), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, c0); gr.addColorStop(0.35, c1); gr.addColorStop(1, c1.replace(/[\d.]+\)$/, "0)")); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(cv); };
  const ponto = glowTex("rgba(255,255,255,1)", "rgba(255,230,160,0.5)");

  // ---------- luz de Deus ----------
  const ceuLuz = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex("rgba(255,240,190,1)", "rgba(255,200,110,0.45)"), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false }));
  ceuLuz.scale.set(520, 400, 1); ceuLuz.position.set(-10, 28, -330);   // bem longe, junto do céu (perto dava faixa escura com o desfoque) ceuLuz.visible = false; root.add(ceuLuz);
  const facho = new THREE.SpotLight(0xffd47a, 0, 16, 0.42, 0.7, 1.1); facho.position.set(-0.6, 9, 1.5); facho.target.position.set(0, 2.2, -0.4); root.add(facho); root.add(facho.target);
  const NP = 120, pg = new THREE.BufferGeometry(), pp = new Float32Array(NP * 3), ps = [];
  for (let i = 0; i < NP; i++) ps.push([Math.random() * 6.28, 0.6 + Math.random() * 2.2, Math.random() * 4, 0.4 + Math.random() * 0.8]);
  pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
  const part = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.16, map: ponto, color: 0xffe6a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(part);

  // ---------- brilhinhos (sininhos) ----------
  const NB = 70, bg = new THREE.BufferGeometry(), bp = new Float32Array(NB * 3), bs = [];
  for (let i = 0; i < NB; i++) { const a = Math.random() * 6.28, e = Math.random() * 1.2 - 0.2; bs.push([Math.cos(a) * Math.cos(e), Math.sin(e) + 0.3, Math.sin(a) * Math.cos(e) * 0.6, 1.6 + Math.random() * 2.2]); }
  bg.setAttribute("position", new THREE.BufferAttribute(bp, 3));
  const brilhos = new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.2, map: ponto, color: 0xfff2c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(brilhos);

  // ---------- balões de comentário ----------
  const cards = COMENTARIOS.map(([nome, txt, cor], i) => {
    const cv = document.createElement("canvas"); cv.width = 640; cv.height = 170; const g = cv.getContext("2d");
    g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.roundRect(8, 12, 624, 150, 40); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.roundRect(0, 0, 624, 150, 40); g.fill();
    g.fillStyle = cor; g.beginPath(); g.arc(75, 75, 42, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.font = "bold 44px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(nome[1].toUpperCase(), 75, 78);
    g.textAlign = "left"; g.fillStyle = "#555"; g.font = "bold 30px sans-serif"; g.fillText(nome, 138, 50);
    g.fillStyle = "#000"; g.font = "bold 36px sans-serif"; g.fillText(txt, 138, 102);
    g.fillStyle = "#e8433a"; g.font = "34px sans-serif"; g.fillText("♥", 580, 50);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx; })(), transparent: true, opacity: 0, depthTest: false, fog: false, toneMapped: false }));
    sp.renderOrder = 20; sp.visible = false; root.add(sp);
    const lado = i % 2 ? 1 : -1;
    return { sp, sx: lado * 0.52, sy: 0.6 - i * 0.2 };   // posição NA TELA (fração da meia-largura/meia-altura)
  });

  function atualizar(t, ctx = {}) {
    base.atualizar(t, ctx);
    const m = ctx?.marcos || {};
    // luz de Deus: sobe em ~0,8 s, fica forte ~2 s e assenta num brilho suave
    const L = m.luz ?? 1e9, sobe = sm(L, L + 0.8, t), assenta = 1 - 0.55 * sm(L + 2.6, L + 4.2, t), k = sobe * assenta;
    ceuLuz.visible = k > 0.01; part.visible = k > 0.01; ceuLuz.material.opacity = 0.95 * k;
    facho.intensity = 34 * k;
    part.material.opacity = 0.9 * k;
    for (let i = 0; i < NP; i++) { const s = ps[i]; const y = ((t - L) * s[3] + s[2]) % 5; pp.set([Math.cos(s[0] + t * 0.3) * s[1], 0.3 + y, -0.4 + Math.sin(s[0] + t * 0.3) * s[1] * 0.7], i * 3); }
    pg.attributes.position.needsUpdate = true;
    // brilhinhos em cada marco "brilho" (vários separados por ";" viram brilho, brilho2, …)
    const tb = Object.entries(m).filter(([kk]) => kk.startsWith("brilho")).map(([, v]) => v).filter((v) => t >= v).sort((a, b) => b - a)[0];
    brilhos.visible = tb != null && t - tb < 2.2;
    if (tb != null && t - tb < 2.2) { const d = t - tb; brilhos.material.opacity = 1 - d / 2.2;
      for (let i = 0; i < NB; i++) { const s = bs[i]; bp.set([s[0] * s[3] * d, 2.4 + s[1] * s[3] * d - 0.6 * d * d, -0.2 + s[2] * s[3] * d], i * 3); }
      bg.attributes.position.needsUpdate = true; } else brilhos.material.opacity = 0;
    // comentários: um a cada 0,45 s, com "pulinho"; sobem devagar e somem juntos ~5 s depois
    const C = m.comentarios ?? 1e9;
    if (typeof window !== 'undefined') window.__dbgCards = { t, C, keys: Object.keys(m).join(',') };
    cards.forEach((c, i) => { const t0 = C + i * 0.45, u = t - t0;
      const vida = 2.55 - i * 0.4;   // todos somem juntos antes da próxima fala
      if (u < 0 || u > vida) { c.sp.visible = false; return; }
      c.sp.visible = true; const pop = u < 0.35 ? Math.sin((u / 0.35) * Math.PI * 0.5) * (1 + 0.25 * Math.sin((u / 0.35) * Math.PI)) : 1;
      const sai = 1 - sm(vida - 0.4, vida, u);
      c.sp.material.opacity = Math.min(1, u / 0.15) * sai;
      c.pop = pop; c.u = u; });
  }
  // depois que a câmera do quadro está pronta: os balões ficam presos a ela, a 3 m (sempre inteiros na tela)
  function aposCamera(t, cam) {
    const d = 3, hh = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * d, hw = hh * cam.aspect, w = hw * 0.8;
    root.updateMatrixWorld();
    cards.forEach((c) => { if (!c.sp.visible) return;
      const pos = new THREE.Vector3(c.sx * hw, (c.sy + 0.02 * c.u) * hh, -d);
      c.sp.position.copy(root.worldToLocal(cam.localToWorld(pos))); c.sp.scale.set(w * c.pop, w * 0.266 * c.pop, 1); });
  }
  // pra onde ele olha quando mostra algo (o resto do tempo: na pessoa, na câmera)
  function olharExtra(t, m = {}) {
    const L = m.luz ?? 1e9, C = m.comentarios ?? 1e9;
    const wl = sm(L + 0.1, L + 0.5, t) * (1 - sm(L + 1.6, L + 2.1, t));          // olha pra luz lá em cima
    if (wl > 0) return { yaw: -0.15, pitch: -0.5, w: wl };
    const w1 = sm(C + 0.05, C + 0.4, t) * (1 - sm(C + 0.8, C + 1.05, t));        // 1º comentário (esquerda da tela)
    if (w1 > 0) return { yaw: -0.45, pitch: -0.18, w: w1 };
    const w2 = sm(C + 0.85, C + 1.15, t) * (1 - sm(C + 1.6, C + 2.0, t));        // 2º (direita), depois volta pra pessoa
    if (w2 > 0) return { yaw: 0.45, pitch: -0.12, w: w2 };
    return null;
  }
  return { ...base, root, atualizar, aposCamera, olharExtra };
}
