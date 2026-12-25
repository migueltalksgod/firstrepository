// STORY DE NATAL (25/dez/2026): a ilha do Elam (a mesma, aprovada) com neve caindo, uma arvorezinha de Natal com
// luzes piscando e estrela no topo, presentes no chão e uma chuva de confete/brilhos no "Merry Christmas".
// Só ACRESCENTA coisas por cima da ilha-elam (a ilha em si não muda).
import { construir as ilha } from "./ilha-elam.js";
export const perfil = { id: "elam-natal", nome: "Ilha do Elam no Natal" };

export function construir(THREE, kit) {
  const base = ilha(THREE, kit);
  const root = base.root;
  const R = 7.2;   // a ilha é uma esfera grande: altura do chão em (x, z)
  const chao = (x, z) => Math.sqrt(Math.max(0, 30 * 30 - x * x - z * z)) - 30;
  let rs = 7; const r = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);

  // ---------- arvorezinha de Natal (atrás, à esquerda do Elam) ----------
  const arv = new THREE.Group();
  const tx = -2.3, tz = -1.9; arv.position.set(tx, chao(tx, tz) - 0.05, tz);
  const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.5, 12), new THREE.MeshStandardMaterial({ color: 0x6b4428, roughness: 0.9 }));
  tronco.position.y = 0.25; arv.add(tronco);
  const verde = new THREE.MeshStandardMaterial({ color: 0x2f8a4a, roughness: 0.8 });
  [[1.15, 1.1, 0.95], [0.9, 0.95, 1.6], [0.62, 0.8, 2.15]].forEach(([rad, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 20), verde); c.position.y = y; c.castShadow = true; arv.add(c); });
  // bolinhas
  const coresB = [0xe8433a, 0xf2c230, 0x3a8ee8, 0xf5f5f5, 0xe86ad0];
  for (let i = 0; i < 16; i++) { const y = 0.6 + r() * 1.7, rad = 1.05 * (1 - (y - 0.4) / 2.2) + 0.05, a = r() * 6.28;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshStandardMaterial({ color: coresB[i % 5], roughness: 0.25, metalness: 0.3 }));
    b.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad); arv.add(b); }
  // luzinhas que piscam (espiral)
  const luzes = [];
  for (let i = 0; i < 26; i++) { const k = i / 26, y = 0.55 + k * 1.85, rad = 1.1 * (1 - (y - 0.4) / 2.25) + 0.06, a = k * 6.28 * 3.2;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: [0xffd36a, 0xff6a5a, 0x7ad0ff, 0x9aff8a][i % 4] }));
    m.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad); arv.add(m); luzes.push(m); }
  // estrela no topo
  const est = new THREE.Shape(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? 0.11 : 0.26, a = Math.PI / 2 + i * Math.PI / 5; i ? est.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : est.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const estrela = new THREE.Mesh(new THREE.ExtrudeGeometry(est, { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ color: 0xffd24a, emissive: 0xffb820, emissiveIntensity: 1.2, roughness: 0.3 }));
  estrela.position.y = 2.72; arv.add(estrela);
  const luzEst = new THREE.PointLight(0xffd27a, 2.2, 6, 1.6); luzEst.position.y = 2.7; arv.add(luzEst);
  const brilhoTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d"), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,240,190,1)"); gr.addColorStop(0.3, "rgba(255,210,110,0.5)"); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv); })();
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(1.3); halo.position.y = 2.74; /* (halo desligado: aparecia um quadrado escuro em volta) */
  root.add(arv);

  // ---------- presentes ----------
  const presentes = [];
  [[-1.5, -1.3, 0xe8433a, 0xf2c230, 0.42], [-2.9, -1.0, 0x3a8ee8, 0xf5f5f5, 0.36], [-1.9, -0.95, 0x9a4ae8, 0xffd24a, 0.3]].forEach(([x, z, c1, c2, s], i) => {
    const g = new THREE.Group(); g.position.set(x, chao(x, z), z); g.rotation.y = 0.4 * i;
    const cx = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.85, s), new THREE.MeshStandardMaterial({ color: c1, roughness: 0.5 })); cx.position.y = s * 0.425; cx.castShadow = true; g.add(cx);
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(s * 1.02, s * 0.87, s * 0.16), new THREE.MeshStandardMaterial({ color: c2, roughness: 0.4 })); f1.position.y = s * 0.425; g.add(f1);
    const f2 = f1.clone(); f2.rotation.y = Math.PI / 2; g.add(f2);
    const laco = new THREE.Mesh(new THREE.TorusGeometry(s * 0.14, s * 0.05, 8, 16), f1.material); laco.position.y = s * 0.9; g.add(laco);
    root.add(g); presentes.push(g); });

  // ---------- neve caindo ----------
  const N = 900, pos = new Float32Array(N * 3), sem = [];
  for (let i = 0; i < N; i++) { sem.push([(r() - 0.5) * 22, r() * 14, (r() - 0.5) * 16 + 1, 0.5 + r() * 0.6, r() * 6.28]); }
  const ng = new THREE.BufferGeometry(); ng.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const flocoTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const g = cv.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv); })();
  const neve = new THREE.Points(ng, new THREE.PointsMaterial({ size: 0.2, map: flocoTex, transparent: true, depthWrite: false, color: 0xffffff }));
  root.add(neve);

  // ---------- confete + brilhos (explodem no "Merry Christmas") ----------
  const NC = 160, cg = new THREE.BufferGeometry(), cpos = new Float32Array(NC * 3), ccol = new Float32Array(NC * 3), cs = [];
  const paleta = [[1, 0.3, 0.3], [1, 0.85, 0.3], [0.4, 0.75, 1], [0.6, 1, 0.5], [1, 0.5, 0.9], [1, 1, 1]];
  for (let i = 0; i < NC; i++) { const a = r() * 6.28, el = 0.3 + r() * 1.0, v = 3 + r() * 3.5; cs.push([Math.cos(a) * Math.cos(el) * v, Math.sin(el) * v + 2, Math.sin(a) * Math.cos(el) * v * 0.6 + 1.2]); const c = paleta[i % 6]; ccol.set(c, i * 3); }
  cg.setAttribute("position", new THREE.BufferAttribute(cpos, 3)); cg.setAttribute("color", new THREE.BufferAttribute(ccol, 3));
  const confete = new THREE.Points(cg, new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, depthWrite: false, map: flocoTex }));
  confete.visible = false; root.add(confete);
  let tConfete = null;

  function atualizar(t, ctx = {}) {
    base.atualizar(t, ctx);
    // neve
    for (let i = 0; i < N; i++) { const s = sem[i]; const y = ((s[1] - t * s[3]) % 14 + 14) % 14 - 1.5;
      pos[i * 3] = s[0] + Math.sin(t * 0.7 + s[4]) * 0.35; pos[i * 3 + 1] = y; pos[i * 3 + 2] = s[2] + Math.cos(t * 0.5 + s[4]) * 0.2; }
    ng.attributes.position.needsUpdate = true;
    // luzinhas piscando em ondas
    luzes.forEach((m, i) => { const k = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.3); m.scale.setScalar(0.6 + 0.8 * k); m.material.color.offsetHSL(0, 0, 0); m.visible = k > 0.12; });
    estrela.rotation.y = Math.sin(t * 1.2) * 0.5; const pul = 1 + 0.12 * Math.sin(t * 3); halo.scale.setScalar(1.3 * pul); luzEst.intensity = 2.0 + 0.6 * Math.sin(t * 3);
    // presentes dão pulinhos alternados
    presentes.forEach((g, i) => { const f = Math.max(0, Math.sin(t * 3.2 + i * 2.1)); g.children.forEach(() => {}); g.position.y = chao(g.position.x, g.position.z) + 0.06 * f * f; g.scale.set(1 + 0.05 * f, 1 - 0.06 * f, 1 + 0.05 * f); });
    // confete
    const tc = ctx?.marcos?.festa;
    if (tc != null && t >= tc) { confete.visible = true; const d = t - tc;
      for (let i = 0; i < NC; i++) { const v = cs[i]; cpos[i * 3] = v[0] * d * 0.9; cpos[i * 3 + 1] = v[1] + v[1] * 0 + (v[1] - 2) * d * 0.9 - 2.4 * d * d + 1.2; cpos[i * 3 + 2] = v[2] * d * 0.9 + 0.4; }
      cg.attributes.position.needsUpdate = true; confete.material.opacity = Math.max(0, 1 - Math.max(0, d - 2.2) / 1.2); }
    else confete.visible = false;
  }
  return { ...base, root, atualizar };
}
