// STORY DE ANO NOVO (01/jan/2027): cenário NOVO. O Elam sentado num banco de madeira no alto de uma COLINA à noite,
// a cidade iluminada lá embaixo, céu com estrelas e FOGOS explodindo atrás dele (poucos na contagem, o céu enche no
// "HAPPY NEW YEAR" [acao: fogos], e continuam até o fim). A luz colorida dos fogos pisca de leve no rosto dele, e uma
// luz quente de frente mantém o rosto sempre iluminado. Vaga-lumes na grama. Nenhum elemento reaproveitado.
import { pecas } from "./_redondo.js";
import { matTex, vagalumes, ceuSol, ESTILO_NOITE } from "./_elam-mundos.js";

export const perfil = { id: "elam-anonovo", nome: "Colina à noite com fogos (Ano Novo)" };

export function construir(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const r = kit.rng(2027);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ASSENTO = 0.62;

  // ---- céu noturno + estrelas ----
  ceuSol(THREE, root, { baixo: [0.07, 0.07, 0.2], alto: [0.01, 0.015, 0.06], sol: [0, -0.6, -0.8], corSol: [0.1, 0.1, 0.22] });
  { const N = 1400, p = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const a = r() * Math.PI * 2, el = 0.08 + r() * 1.3, R = 180; p[i * 3] = Math.cos(a) * Math.cos(el) * R; p[i * 3 + 1] = Math.sin(el) * R; p[i * 3 + 2] = -Math.abs(Math.sin(a)) * Math.cos(el) * R - 20; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    root.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.55, sizeAttenuation: true, transparent: true, opacity: 0.85, fog: false }))); }

  // ---- a colina (o topo é onde o Elam está) ----
  const colina = new THREE.Mesh(new THREE.SphereGeometry(42, 96, 48), matTex(THREE, "grama", [40, 20], { corTex: "#3f6e3c" }));
  colina.position.set(0, -42, -4); colina.receiveShadow = true; root.add(colina);
  // tufinhos e florzinhas na grama
  for (let i = 0; i < 40; i++) { const x = -7 + r() * 14, z = -5 + r() * 9; const y = Math.sqrt(Math.max(0, 42 * 42 - x * x - (z + 4) * (z + 4))) - 42;
    root.add(em(bola(0.12 + r() * 0.1, 0.07, 0.12, [0x4f8a48, 0x5a9a50, 0x6aa85a][i % 3]), x, y + 0.03, z));
    if (i % 3 === 0) root.add(em(bola(0.06, 0.06, 0.06, [0xf2e6a0, 0xffffff, 0xe8a0c8][i % 3], { emissive: 0x332a18, emissiveIntensity: 0.3 }), x + 0.15, y + 0.1, z)); }

  // ---- o banco de madeira + cobertor dobrado e caneca ao lado ----
  const mad = 0x8a5a36;
  root.add(em(rb(2.2, 0.14, 0.7, mad, 0.04), 0, ASSENTO - 0.07, -0.35));
  root.add(em(rb(2.2, 0.5, 0.1, mad, 0.04), 0, ASSENTO + 0.35, -0.72, -0.15, 0, 0));
  for (const [x, z] of [[-0.95, -0.1], [0.95, -0.1], [-0.95, -0.6], [0.95, -0.6]]) root.add(em(rb(0.12, ASSENTO - 0.12, 0.12, 0x6a4428, 0.03), x, (ASSENTO - 0.12) / 2, z));
  root.add(em(rb(0.55, 0.16, 0.45, 0xb8443a, 0.06), 0.82, ASSENTO + 0.08, -0.38));      // cobertor xadrez dobrado
  root.add(em(rb(0.56, 0.04, 0.46, 0xe8d2a0, 0.02), 0.82, ASSENTO + 0.1, -0.38));
  root.add(em(cil(0.09, 0.08, 0.18, 0xf2f2f2), -0.85, ASSENTO + 0.09, -0.3));            // caneca de chocolate quente
  const vapor = []; for (let i = 0; i < 3; i++) { const v = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false })); root.add(v); vapor.push(v); }

  // ---- a cidade lá embaixo (janelas acesas) ----
  const cidade = new THREE.Group(); root.add(cidade);
  // (só LUZES no horizonte, sem prédios: de longe a cidade é um tapete de luzinhas)
  const janelaMat = [0xffd89a, 0xffc070, 0xfff0c8, 0x9ad0ff].map((c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, fog: false }));
  const vale = new THREE.Mesh(new THREE.CircleGeometry(320, 64), new THREE.MeshBasicMaterial({ color: 0x0a0e1e, fog: false })); vale.rotation.x = -Math.PI / 2; vale.position.set(0, -10.5, -40); cidade.add(vale);   // o chão escuro do vale, onde a cidade fica
  for (let i = 0; i < 1100; i++) { const a = -1.25 + r() * 2.5, R = 110 + r() * 150; const l = new THREE.Mesh(new THREE.SphereGeometry(0.3 + r() * 0.35, 6, 4), janelaMat[i % 4]); l.position.set(Math.sin(a) * R, -10.2 + r() * 1.2, -Math.cos(a) * R); cidade.add(l); }
  const fogos = fogosNoCeu(THREE, kit, root);
  const poeira = vagalumes(THREE, kit, root, { n: 26, centro: [0, 0.8, 0.5], raio: [4.5, 0.8, 2.5], cor: 0xffe89a, tam: 0.035, semente: 2027 });

  // ---- luz: fria da lua/céu + quente de frente no rosto ----
  root.add(new THREE.HemisphereLight(0xdfe2ff, 0x2a3a28, 1.15));
  const frente = new THREE.PointLight(0xfff2e4, 9, 14, 1.4); frente.position.set(0.6, 3.6, 4.6); root.add(frente);
  const contra = new THREE.DirectionalLight(0x9ab0ff, 1.1); contra.position.set(-4, 8, -10); root.add(contra);

  function atualizar(t, ctx = {}) {
    fogos.atualizar(t, ctx);
    vapor.forEach((v, i) => { const u = ((t * 0.5 + i / 3) % 1); v.position.set(-0.85 + 0.04 * Math.sin(t * 2 + i), ASSENTO + 0.22 + u * 0.35, -0.3); v.material.opacity = 0.3 * (1 - u); v.scale.setScalar(0.8 + u); });
    poeira.atualizar(t, { forca: 0.7 });
  }
  atualizar(0);
  return {
    root, atualizar,
    ancoras: { assento: () => V(0, ASSENTO, -0.35), ceu: () => V(0, 18, -40), centro: () => V(0, ASSENTO, 0), estrela: () => V(0, 18, -40), lanterna: () => V(0, 18, -40) },
    lugares: { principal: { pos: [0, ASSENTO, -0.35], rotY: 0 } },
    nevoa: { cor: 0x0a0c20, densidade: 0.0015 },
    estilo: ESTILO_NOITE,
  };
}

export function sons() { return []; }

// FOGOS DE ARTIFÍCIO reutilizáveis (story de Ano Novo): poucos antes da contagem, o céu enche no [acao: fogos] e continuam
export function fogosNoCeu(THREE, kit, root, { centro = [0, 0, -42] } = {}) {
  const r = kit.rng(4027);
  const brilhoTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const g = cv.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.7)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv); })();
  const CORES = [[1.0, 0.82, 0.35], [1.0, 1.0, 1.0], [1.0, 0.45, 0.7], [0.45, 0.75, 1.0], [0.6, 1.0, 0.6], [1.0, 0.55, 0.3]];
  const NP = 90, POOL = 16, dirs = [];
  for (let i = 0; i < NP; i++) { const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u); dirs.push([s * Math.cos(a), u, s * Math.sin(a), 0.75 + r() * 0.35]); }
  const pool = [];
  for (let k = 0; k < POOL; k++) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
    const m = new THREE.PointsMaterial({ size: 1.1, map: brilhoTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
    const pts = new THREE.Points(g, m); pts.visible = false; pts.frustumCulled = false; root.add(pts);
    const fog = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); fog.visible = false; root.add(fog);
    pts.renderOrder = 20; fog.renderOrder = 20;   // desenhados por último: nada de quadrado escuro em volta
    pool.push({ pts, fog });
  }
  const foguetes = []; for (let k = 0; k < POOL; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex, color: 0xffe8b0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); s.scale.setScalar(0.9); s.visible = false; s.renderOrder = 20; root.add(s); foguetes.push(s); }
  const luzFogo = new THREE.PointLight(0xffffff, 0, 60, 1.2); luzFogo.position.set(0, 14, -18); root.add(luzFogo);

  let agenda = null;
  function montaAgenda(M) {
    const ev = [], rr = kit.rng(77), add = (t0, grande) => ev.push({ t0, x: centro[0] - 22 + rr() * 44, y: 16 + rr() * 12, z: centro[2] - rr() * 14, cor: CORES[Math.floor(rr() * CORES.length)], R: grande ? 9 + rr() * 4 : 6 + rr() * 3 });
    const tf = M.fogos ?? 3.0;
    add(0.2, false); add(1.3, false);                                             // alguns antes da contagem
    for (let i = 0; i < 7; i++) add(tf - 0.05 + i * 0.18, true);                 // o céu enche no "HAPPY NEW YEAR"
    for (let t = tf + 1.6; t < 40; t += 0.9 + rr() * 0.9) add(t, rr() < 0.4);   // e continua até o fim
    return ev;
  }
  function atualizar(t, ctx = {}) {
    if (!agenda || ctx?.marcos) agenda = montaAgenda(ctx?.marcos || {});
    let brilho = 0, cor = [1, 1, 1];
    const ativos = agenda.filter((e) => t >= e.t0 - 1.0 && t < e.t0 + 2.6);
    pool.forEach((p, k) => { p.pts.visible = false; p.fog.visible = false; foguetes[k].visible = false; });
    ativos.slice(-POOL).forEach((e, k) => {
      const p = pool[k], d = t - e.t0;
      if (d < 0) { const u = 1 + d / 1.0; const f = foguetes[k]; f.visible = true; f.position.set(e.x + 0.5 * Math.sin(u * 3), -6 + (e.y + 6) * (1 - (1 - u) * (1 - u)), e.z); return; }   // subindo
      const a = p.pts.geometry.attributes.position, q = a.array, ex = d * (1.35 - 0.35 * Math.min(1, d / 1.6));
      for (let i = 0; i < NP; i++) { const di = dirs[i]; q[i * 3] = e.x + di[0] * e.R * di[3] * Math.min(1, ex); q[i * 3 + 1] = e.y + di[1] * e.R * di[3] * Math.min(1, ex) - 1.6 * d * d; q[i * 3 + 2] = e.z + di[2] * e.R * di[3] * Math.min(1, ex) * 0.6; }
      a.needsUpdate = true; p.pts.visible = true;
      const fade = Math.max(0, 1 - Math.max(0, d - 0.6) / 2.0);
      p.pts.material.color.setRGB(e.cor[0], e.cor[1], e.cor[2]); p.pts.material.opacity = fade; p.pts.material.size = 1.1 * (0.7 + 0.5 * fade);
      p.fog.visible = false && d < 0.9; p.fog.position.set(e.x, e.y, e.z); p.fog.scale.setScalar(e.R * 1.6); p.fog.material.color.setRGB(e.cor[0], e.cor[1], e.cor[2]); p.fog.material.opacity = 0.35 * Math.max(0, 1 - d / 0.9);
      const b = Math.max(0, 1 - d / 0.7); if (b > brilho) { brilho = b; cor = e.cor; }
    });
    luzFogo.intensity = 14 * brilho; luzFogo.color.setRGB(cor[0], cor[1], cor[2]);
  }
  return { atualizar };
}
