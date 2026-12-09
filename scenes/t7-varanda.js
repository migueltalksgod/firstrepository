// Ep7b (novo): "that day you came to Jesus crying… do you think He stopped to ask whether you deserved forgiveness or not?"
// Noite estrelada. O Miguel está sentado no degrau da varanda de casa, chorando, cabeça baixa. Uma luz (Jesus)
// desce do céu SEM parar no caminho, direto até ele, e fica bem na frente do rosto dele; o Miguel ergue os olhos
// ainda com lágrimas; a luz se abre num brilho quente que envolve o Miguel inteiro (um abraço de luz).
import { ceu, chao, luzes, arvore, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe, textoGlow } from "./_luz.js";

export const perfil = { id: "t7-varanda", nome: "O Miguel chora na varanda e a luz vem", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.12), vol: 0.2 }, { som: "brilho", t: fr(c, 0.62), vol: 0.3 }]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "choro" }, { t: fr(c, 0.5), expr: "surpresa", transicao: 0.3 }, { t: fr(c, 0.62), expr: "choro", transicao: 0.3 }, { t: fr(c, 0.8), expr: "comovido", transicao: 0.6 }];
}
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01, ease } = kit;
  const root = new THREE.Group();
  const r = rng(7404);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x0a0c28, horizonte: 0x26305a }));
  // estrelas
  const est = new Batch({ radius: 0.0, emissive: 0xffffff, emissiveIntensity: 1.5 });
  for (let i = 0; i < 220; i++) { const a = r() * Math.PI * 2, e = 0.15 + r() * 1.2, d = 120; est.add(Math.cos(a) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(a) * Math.cos(e) * d - 20, 0.4, 0.4, 0.4, 0xffffff); }
  root.add(est.build());
  root.add(chao(kit, { de: -18, ate: 18, deZ: -12, ateZ: 14, f: (x, z, rr) => (z < -1.5 ? 0x8a7a6a : jitter(0x3f6a3a, rr, 0.08)) }));
  const b = new Batch({ radius: 0.04 });
  // fachada da casa (z = -3) com porta e janela acesa
  for (let x = -7; x <= 7; x++) for (let y = 0; y < 7; y++) {
    const porta = x >= 2 && x <= 3 && y < 4, jan = x >= -4 && x <= -2 && y >= 2 && y <= 4;
    if (porta || jan) continue;
    b.add(x, y + 0.5, -3.5, 1, 1, 1, jitter(0x8a9ac0, r, 0.03));
  }
  b.add(2.5, 2.0, -3.7, 2, 4, 0.2, 0x6a4a2e);
  b.add(2.9, 2.0, -3.55, 0.12, 0.12, 0.1, 0xd4a640);
  // varanda: piso de madeira, degrau (assento a 0,62), colunas e telhadinho
  for (let x = -6; x <= 6; x++) b.add(x, 0.31, -2.0, 1, 0.62, 2.2, jitter(0x9a6a40, r, 0.05));
  for (const x of [-5.8, 5.8]) b.add(x, 2.6, -1.0, 0.3, 4.4, 0.3, 0xf2ece0);
  for (let x = -6.5; x <= 6.5; x++) b.add(x, 4.9, -1.9, 1, 0.25, 2.6, 0x5a4a6a);
  // canteiro e caixa de correio
  for (let i = 0; i < 9; i++) b.add(-5 + i * 0.6, 0.3, 0.8, 0.55, 0.5 + (i % 3) * 0.12, 0.55, jitter(0x2f5a30, r, 0.1));
  b.add(5.0, 1.0, 2.6, 0.15, 2.0, 0.15, 0x5a4a3a); b.add(5.0, 2.1, 2.6, 0.5, 0.4, 0.8, 0x3a5aa8);
  root.add(b.build());
  root.add(arvore(kit, -9, -1, { esc: 1.2, folhas: [0x2a4a32, 0x30553a, 0x264430], tronco: 0x4a3426, semente: 74 }));
  // janela acesa
  const jan = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: 0xffd890, toneMapped: false })); jan.position.set(-3, 3.5, -3.45); root.add(jan);
  const lj = new THREE.PointLight(0xffc880, 3, 8, 1.4); lj.position.set(-3, 3.4, -2.6); root.add(lj);
  // lâmpada da varanda
  const lamp = box(0.35, 0.35, 0.35, 0xffe0a0, { radius: 0.08, emissive: 0xffd080, emissiveIntensity: 2 }); lamp.position.set(0.5, 4.55, -1.2); root.add(lamp);
  const ll = new THREE.PointLight(0xffd090, 4, 9, 1.4); ll.position.set(0.5, 4.3, -0.8); root.add(ll);
  luzes(THREE, root, { ceuCor: 0x6a7ab8, chaoCor: 0x2a2a3a, hemi: 1.1, solCor: 0x9aa8e0, sol: 0.9, pos: [-6, 10, 8], area: 12 });
  const frente = new THREE.PointLight(0xc8d0ff, 3, 10, 1.3); frente.position.set(-1.5, 3.2, 4.5); root.add(frente);
  // a luz (Jesus) e o abraço de luz
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 5, alcance: 6 });
  root.add(orbe.root, orbe.trilha);
  const abraco = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,250,235,0.9)", "rgba(255,214,140,0.45)"), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  root.add(abraco);
  const MIG = v3(0, 0.62, -0.95);
  const rostoL = new THREE.PointLight(0xffe8c8, 3.5, 5, 1.4); rostoL.position.set(-0.4, 2.7, 1.8); root.add(rostoL);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(smooth(0.08, 0.5, u));
    const ceuP = v3(-10, 16, 8), perto = v3(-0.9, 3.1, 0.4);
    const p = ceuP.clone().lerp(perto, k);
    p.y += Math.sin(k * Math.PI) * 1.5; // um arco suave, sem paradas
    if (u > 0.5) p.y += Math.sin(t * 2) * 0.05;
    return p;
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0.04, 0.1, u) });
    const abre = smooth(0.6, 0.8, u);
    abraco.position.set(0, 2.0, -0.7); abraco.scale.setScalar(0.5 + 4.5 * abre); abraco.material.opacity = 0.3 * abre;
    const ergue = smooth(0.46, 0.56, u);
    const solu = (1 - ergue * 0.6) * Math.max(0, Math.sin(t * 6)) * 0.03;
    const olhar = { yaw: -0.3 * ergue, pitch: 0.18 * (1 - ergue) - 0.2 * ergue };
    const bracos = { lx: -0.55 + 0.15 * ergue, lz: 0.15, le: 0, rx: -0.55 + 0.15 * ergue, rz: -0.15, re: 0 };
    return { miguel: { pos: MIG, rot: [0, 0, 0], pose: { bracos, lean: 0.28 * (1 - ergue) + 0.04 + solu }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // aberto e baixo: a casa, o céu estrelado e a luz vindo de longe
      { de: 0, fn: plano(THREE, [3.2, 1.6, 8.6], [2.8, 1.8, 7.8], [-1.6, 3.6, -1.0], [-0.8, 3.0, -1.0], 48) },
      // o rosto do Miguel chorando; a luz chega
      { de: 0.4, fn: plano(THREE, [-0.8, 1.7, 5.8], [-0.8, 1.75, 5.4], [-0.2, 2.3, -0.9], [-0.2, 2.35, -0.9], 46) },
      // o abraço de luz envolvendo o Miguel
      { de: 0.72, fn: plano(THREE, [-2.6, 2.6, 5.2], [-3.0, 2.8, 6.0], [0, 2.0, -0.9], [0, 2.1, -0.9], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [MIG.x, MIG.y, MIG.z], rotY: 0 } }, exposicao: 1.0 };
}
