// Ep17: "And then He said, 'Feed my sheep.' He didn't fire him. He gave Peter his job back."
// Na praia, Jesus entrega um cajado de pastor a Pedro; ovelhas chegam e rodeiam Pedro, que sorri.
import { montarLago, ovelha, criar, planosProporcionais, plano } from "./_lago.js";
export const perfil = { id: "pedro-ovelhas", nome: "Apascenta as minhas ovelhas", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.35, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const L = montarLago(THREE, kit, { noite: false, fogo: true });
  const root = L.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  L.barco.position.set(7, 0, -9); L.fogueira.position.set(-3.2, 0, 0.2);
  const jesus = criar(THREE, kit, "jesus"), pedro = criar(THREE, kit, "pedro"); root.add(jesus.root, pedro.root);
  const cajado = new THREE.Group(); const hs = box(0.1, 2.6, 0.1, 0x7a4a26); hs.position.y = 1.3; const gc = box(0.1, 0.1, 0.5, 0x7a4a26); gc.position.set(0, 2.6, 0.2); cajado.add(hs, gc); root.add(cajado);
  const ovs = [[-5, 4], [6, 5], [-6, -1], [7, 1], [4, 7]].map(([x, z], i) => { const o = ovelha(THREE, kit, i); root.add(o.g); return { ...o, de: v3(x, 0, z), ate: v3(Math.cos(i * 1.3) * 2.2 + 0.9, 0, 1.6 + Math.sin(i * 1.3) * 1.6) }; });
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    L.mexer(t);
    const entrega = smooth(0.1, 0.3, u), vem = smooth(0.3, 0.8, u);
    jesus.root.position.set(-0.6, 0, 0.8); jesus.root.rotation.y = 1.2;
    jesus.pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -1.3 * (1 - entrega) - 0.2, rz: -0.1, re: 0.2 }, expr: { smile: 0.85 }, cabeca: { yaw: 0.2 } });
    pedro.root.position.set(0.9, 0, 1.2); pedro.root.rotation.y = -1.0 + 1.0 * vem;
    pedro.pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -1.3 * entrega + 0.6 * entrega, rz: -0.1, re: 0.6 * entrega }, expr: { smile: 0.3 + 0.6 * vem, lagrima: 0.3 * (1 - vem) }, cabeca: { pitch: 0.15 * vem } });
    // cajado: na mão de Jesus, depois na de Pedro
    const pj = v3(-0.1, 0.2, 1.3), pp = v3(1.35, 0.2, 1.7);
    cajado.position.copy(pj.clone().lerp(pp, entrega)); cajado.rotation.z = 0.1;
    ovs.forEach((o, i) => { const k = smooth(0.3 + i * 0.05, 0.75 + i * 0.04, u); o.g.position.copy(o.de.clone().lerp(o.ate, k)); o.g.lookAt(o.ate.x, 0, o.ate.z); if (k > 0.98) o.g.lookAt(0.9, 0, 1.2); o.andar(t, k > 0.02 && k < 0.98 ? 1 : 0); });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [1.0, 2.8, 7.6], [0.8, 2.7, 6.8], [0.2, 2.1, 1.0], [0.3, 2.2, 1.0], 42) },
      { de: 0.45, fn: plano(THREE, [-1.0, 4.4, 10.4], [-0.8, 4.2, 9.6], [0.8, 1.4, 1.6], [0.8, 1.4, 1.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
