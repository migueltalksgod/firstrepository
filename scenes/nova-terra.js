// Ep20: "It's a new earth. No death. No pain. And I'll wipe away every tear..." (Ap 21:4) / 1Co 2:9
// Campo florido sob céu claro: uma família se reencontra e se abraça; crianças correm; um leão deitado ao lado de um cordeiro;
// a luz passa entre todos.
import { ceu, chao, arvore, flores } from "../engine/lib/cenario.js";
import { luzCeu, brilho, criar, planosProporcionais, plano } from "./_ceu.js";
import { criarOrbe } from "./_luz.js";
export const perfil = { id: "nova-terra", nome: "A nova terra", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.4, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { box, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x8ac8ff, horizonte: 0xfff4d8 }));
  root.add(chao(kit, { de: -24, ate: 24, deZ: -30, ateZ: 14, s: 1, f: (x, z, rr) => (rr() < 0.12 ? 0x7ac850 : 0x8ad860) }));
  root.add(flores(kit, 220, { x0: -18, x1: 18, z0: -20, z1: 10, evitar: (x, z) => Math.hypot(x, z - 0.5) < 3 }));
  for (const [x, z, s] of [[-9, -8, 61], [8, -9, 62], [-13, -2, 63], [12, -3, 64], [-4, -16, 65], [5, -17, 66]]) root.add(arvore(kit, x, z, { esc: 1.2, semente: s, folhas: [0x4fae3c, 0x5fc045, 0x43a033] }));
  const sol = brilho(THREE); sol.position.set(0, 16, -40); sol.scale.setScalar(12); root.add(sol);
  luzCeu(THREE, root);
  // família: avó (velha) abraça a mãe; pai e menina
  const fam = [["velha", -1.0, 0.2, 1.2], ["mae2", -0.2, 0.2, -1.6], ["pai", 1.6, -0.6, -0.6], ["menina", 2.4, 0.4, -1.4]].map(([n, x, z, ry], i) => { const p = criar(THREE, kit, n, { semente: 2060 + i }); p.root.position.set(x, 0, z); p.root.rotation.y = ry; root.add(p.root); return p; });
  const kids = ["menino", "lily"].map((n, i) => { const p = criar(THREE, kit, n, { semente: 2070 + i }); root.add(p.root); return p; });
  // leão e cordeiro deitados
  const leao = new THREE.Group(); { const c = box(1.4, 0.8, 2.2, 0xd8a04a, { radius: 0.2 }); c.position.y = 0.4; const cab = box(0.9, 0.9, 0.8, 0xd8a04a, { radius: 0.15 }); cab.position.set(0, 0.8, 1.3); const juba = box(1.4, 1.4, 0.6, 0x9a5a2a, { radius: 0.3 }); juba.position.set(0, 0.85, 1.05); leao.add(c, juba, cab); }
  leao.position.set(-4.4, 0, -2.4); leao.rotation.y = 0.6; root.add(leao);
  const cord = new THREE.Group(); { const c = box(0.8, 0.55, 1.0, 0xf6f2ea, { radius: 0.15 }); c.position.y = 0.3; const cab = box(0.4, 0.4, 0.4, 0x3a3030, { radius: 0.08 }); cab.position.set(0, 0.5, 0.6); cord.add(c, cab); }
  cord.position.set(-3.0, 0, -1.6); cord.rotation.y = -0.4; root.add(cord);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 3, alcance: 6 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const abraca = smooth(0.15, 0.35, u);
    fam[0].pose(t, { bracos: { lx: -1.3 * abraca, lz: -0.5 * abraca, le: 0.5 * abraca, rx: -1.3 * abraca, rz: 0.5 * abraca, re: 0.5 * abraca }, expr: { smile: 0.9, lagrima: 0.4 * abraca, fechados: 0.5 * abraca } });
    fam[1].pose(t, { bracos: { lx: -1.3 * abraca, lz: -0.5 * abraca, le: 0.5 * abraca, rx: -1.3 * abraca, rz: 0.5 * abraca, re: 0.5 * abraca }, expr: { smile: 0.9, fechados: 0.5 * abraca } });
    fam[2].pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -1.2, rz: -0.5, re: 0.4 }, expr: { smile: 0.9 } });
    fam[3].pose(t, { pulo: Math.abs(Math.sin(t * 4)) * 0.2, expr: { smile: 1 } });
    kids.forEach((p, i) => { const a = t * 0.9 + i * Math.PI; p.root.position.set(Math.cos(a) * 3.6 + 0.5, 0, Math.sin(a) * 2.0 - 3.0); p.root.rotation.y = -a + (i ? 0 : Math.PI); p.pose(t, { andar: 1, fase: t * 2.2 + i, expr: { smile: 1, aberta: 0.4 } }); });
    orbe.mover((tt) => v3(Math.cos(tt * 0.7) * 2.2 + 0.4, 3.0 + Math.sin(tt * 2) * 0.2, Math.sin(tt * 0.7) * 1.4 - 0.6), t, { visivel: 1 });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 2.8, 8.6], [0.3, 2.7, 7.8], [-0.4, 1.8, 0], [-0.4, 1.8, 0], 46) },
      { de: 0.55, fn: plano(THREE, [-6.0, 3.4, 6.4], [-5.4, 3.2, 5.8], [-2.4, 1.0, -1.6], [-2.2, 1.2, -1.6], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
