// Ep18: "A crack in a wall doesn't come from the picture hanging on it."
// Close na parede da sala com o quadro da família (pai, mãe e Miguel desenhados). Uma rachadura cresce pela parede,
// passando ao lado do quadro; o quadro continua inteiro e reto.
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
export const perfil = { id: "parede-rachada", nome: "A rachadura e o quadro", tipo: "acao" };
export function sons(m, c) { return [{ som: "batida", t: c.inicio + (c.fim - c.inicio) * 0.2, vol: 0.12 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(1819);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const b = new Batch({ radius: 0.02 });
  for (let x = -6; x <= 6; x++) for (let y = 0; y < 10; y++) b.add(x, y + 0.5, 0, 1, 1, 0.3, jitter(0xe8d8b8, r, 0.02));
  b.add(0, 0.2, 0.3, 13, 0.4, 0.2, 0xf4f0e8);
  for (let x = -6; x <= 6; x++) for (let z = 0; z <= 8; z++) b.add(x, -0.05, z + 0.5, 1, 0.1, 1, jitter(0xa8784a, r, 0.05));
  root.add(b.build());
  // quadro: moldura + fundo + 3 figuras (pai alto, mãe, Miguel menor com cabelo cacheado)
  const q = new THREE.Group(); q.position.set(0.9, 4.6, 0.25); root.add(q);
  q.add(Object.assign(box(2.6, 2.0, 0.12, 0x7a4a2a), {}));
  const fundo = box(2.3, 1.7, 0.05, 0xbfe0f0); fundo.position.z = 0.07; q.add(fundo);
  const fig = (x, h, cor, cab, cabelo) => { const c = box(0.4, h, 0.04, cor); c.position.set(x, -0.75 + h / 2, 0.11); q.add(c); const k = box(0.32, 0.32, 0.04, cab); k.position.set(x, -0.75 + h + 0.17, 0.11); q.add(k); const hh = box(0.36, 0.12, 0.05, cabelo); hh.position.set(x, -0.75 + h + 0.32, 0.12); q.add(hh); };
  fig(-0.6, 0.95, 0x6a8a4a, 0xf0c09a, 0x3e2311); fig(0.6, 0.85, 0xe07a8a, 0xf0c09a, 0xc8934a); fig(0, 0.55, 0xf2c230, 0xf0c09a, 0x6a3a1e);
  // rachadura: segmentos escuros que aparecem em sequência (de baixo para cima, à esquerda do quadro)
  const pts = [[-1.2, 0.4], [-1.0, 1.1], [-1.4, 1.8], [-1.1, 2.6], [-1.5, 3.3], [-1.2, 4.0], [-1.6, 4.8], [-1.3, 5.6], [-1.8, 6.4], [-1.5, 7.2], [-2.0, 8.0], [-1.7, 8.9]];
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const L = Math.hypot(x1 - x0, y1 - y0);
    const s = box(0.08, L, 0.05, 0x3a2a20); s.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.17); s.rotation.z = Math.atan2(x0 - x1, y1 - y0);
    root.add(s); segs.push(s);
  }
  const hemi = new THREE.HemisphereLight(0xfff4e0, 0x8a6a4a, 1.2); root.add(hemi);
  const sol = new THREE.DirectionalLight(0xfff0d0, 1.4); sol.position.set(-4, 8, 8); root.add(sol, sol.target);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = smooth(0.05, 0.6, u) * segs.length;
    segs.forEach((s, i) => (s.visible = i < k));
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-0.6, 3.0, 7.0], [-0.4, 3.6, 6.2], [-0.6, 3.0, 0], [-0.2, 4.0, 0], 46) },
      { de: 0.62, fn: plano(THREE, [0.9, 4.6, 4.6], [0.9, 4.6, 4.0], [0.9, 4.6, 0], [0.9, 4.6, 0], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
