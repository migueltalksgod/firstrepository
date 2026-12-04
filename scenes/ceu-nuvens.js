// Ep20: "in the pictures, heaven is just clouds and people in white robes playing harps. Forever."
// O céu "de desenho": nuvens brancas fofas, figuras de túnica branca tocando harpa; o Miguel sentado numa nuvem
// segurando uma harpa, entediado, olhando de um lado para o outro.
import { ceu } from "../engine/lib/cenario.js";
import { luzCeu, criar, planosProporcionais, plano } from "./_ceu.js";
export const perfil = { id: "ceu-nuvens", nome: "O céu de desenho", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "duvida" }, { t: c.inicio + (c.fim - c.inicio) * 0.55, expr: "confuso", transicao: 0.5 }]; }
function harpa(THREE, kit) {
  const { box } = kit;
  const g = new THREE.Group();
  const ouro = 0xe8c050;
  const base = box(0.16, 1.4, 0.16, ouro, { radius: 0.04 }); base.position.set(-0.35, 0.7, 0); g.add(base);
  const topo = box(0.8, 0.14, 0.14, ouro, { radius: 0.04 }); topo.position.set(0.02, 1.38, 0); topo.rotation.z = -0.25; g.add(topo);
  const frente = box(0.14, 1.2, 0.14, ouro, { radius: 0.04 }); frente.position.set(0.36, 0.68, 0); frente.rotation.z = 0.1; g.add(frente);
  for (let i = 0; i < 5; i++) { const c = box(0.02, 1.05 - i * 0.08, 0.02, 0xfff6e0); c.position.set(-0.22 + i * 0.13, 0.7, 0); g.add(c); }
  return g;
}
export function construir(THREE, kit) {
  const { Batch, rng, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(2001);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x8ac8ff, horizonte: 0xeef6ff }));
  const nuvem = (cx, cy, cz, esc = 1) => { const b = new Batch({ radius: 0.3, roughness: 1 }); for (let i = 0; i < 9; i++) b.add(cx + (r() - 0.5) * 3.4 * esc, cy + r() * 0.5 * esc, cz + (r() - 0.5) * 2.2 * esc, (1.6 + r()) * esc, (0.9 + r() * 0.6) * esc, (1.4 + r()) * esc, 0xffffff); return b.build(); };
  root.add(nuvem(0, 0, 0, 1.2));
  const outras = [[-6, 1.4, -5], [6, 0.8, -6], [-3, 2.6, -12], [5, 3.0, -13], [0, 4.5, -20], [-10, 0.0, -2], [10, 0.2, -1]];
  outras.forEach(([x, y, z]) => root.add(nuvem(x, y, z, 1)));
  luzCeu(THREE, root);
  const gente = outras.slice(0, 4).map(([x, y, z], i) => { const p = criar(THREE, kit, i % 2 ? "ceuBranco2" : "ceuBranco1", { semente: 2010 + i }); p.root.position.set(x, y + 0.6, z); p.root.rotation.y = -x * 0.08; root.add(p.root); const h = harpa(THREE, kit); h.position.set(x + 0.55, y + 1.0, z + 0.5); h.rotation.y = -x * 0.08; root.add(h); return p; });
  const hm = harpa(THREE, kit); hm.scale.setScalar(0.8); root.add(hm);
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    gente.forEach((p, i) => p.pose(t + i, { sentado: true, bracos: { lx: -1.1 + Math.sin(t * 6 + i) * 0.12, lz: -0.2, le: 0.4, rx: -1.1 + Math.cos(t * 6 + i) * 0.12, rz: 0.2, re: 0.4 }, cabeca: { pitch: 0.15 }, expr: { fechados: 0.7, smile: 0.4 } }));
    hm.position.set(0.55, 1.7, 1.4);
    return { miguel: { pos: v3(0, 1.05, 0.4), rot: [0, 0, 0], pose: { bracos: { lx: -0.9, lz: -0.3, le: 0, rx: -0.9, rz: 0.3, re: 0 } }, olhar: { yaw: Math.sin(t * 0.8) * 0.6, pitch: 0.1 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 3.8, 9.6], [0.3, 3.4, 8.6], [0, 2.0, -2.0], [0, 2.1, -1.0], 50) },
      { de: 0.5, fn: plano(THREE, [-2.2, 2.8, 5.6], [-1.9, 2.8, 5.0], [0.1, 2.4, 0.4], [0.1, 2.45, 0.4], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 1.05, 0.4], rotY: 0 } }, exposicao: 1.0 };
}
