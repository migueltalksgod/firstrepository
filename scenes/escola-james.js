// Ep7: "Ele me provoca todo dia." O James puxa o boné/empurra o ombro do Miguel no banco,
// aponta e ri; dois colegas riem junto. Miguel abaixa a cabeça, triste.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-james", nome: "Escola: James provoca o Miguel", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.3), vol: 0.1 }]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "atento" }, { t: fr(c, 0.3), expr: "surpresa", transicao: 0.2 }, { t: fr(c, 0.45), expr: "tristeza", transicao: 0.5 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const james = criar(THREE, kit, "james");
  const a1 = criar(THREE, kit, "aluno3"), a2 = criar(THREE, kit, "aluno7");
  root.add(james.root, a1.root, a2.root);
  // lanche do Miguel que o James derruba
  const lanche = box(0.4, 0.25, 0.3, 0x3a8ad8, { radius: 0.05 });
  root.add(lanche);
  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const vem = smooth(0.0, 0.22, u);
    const empurra = smooth(0.25, 0.32, u) * (1 - smooth(0.36, 0.45, u));
    const cai = smooth(0.3, 0.42, u);
    const ri = smooth(0.4, 0.5, u);
    james.root.position.set(2.6 - 1.6 * vem, 0, 0.7 - 0.5 * vem);
    james.root.rotation.y = vem < 0.99 ? -1.4 : -1.9;
    james.pose(t, {
      andar: vem > 0.01 && vem < 0.99 ? 1 : 0, fase: t * 2,
      bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 1.3 * empurra - 1.1 * ri, rz: -0.1, re: 0 },
      lean: -0.08 * ri + Math.max(0, Math.sin(t * 15)) * 0.04 * ri,
      expr: { smile: 0.6 + 0.4 * ri, aberta: 0.45 * ri, bravo: 0.3 * (1 - ri) },
    });
    for (const [b, x, z, ry, f] of [[a1, 2.3, -0.4, -1.6, 0], [a2, 2.6, 1.6, -2.2, 1]]) {
      b.root.position.set(x, 0, z); b.root.rotation.y = ry;
      b.pose(t + f, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * ri, rz: -0.1, re: 0 }, lean: Math.max(0, Math.sin(t * 14 + f)) * 0.05 * ri, expr: { smile: 0.5 + 0.5 * ri, aberta: 0.4 * ri } });
    }
    lanche.position.set(-0.3 + 0.3 * cai, 1.0 - 0.95 * cai, -0.5 + 0.5 * cai);
    lanche.rotation.set(cai * 1.2, 0, cai * 0.8);
    const olhar = { yaw: 0.55 * (1 - smooth(0.5, 0.6, u)), pitch: -0.05 + 0.4 * smooth(0.5, 0.62, u) };
    const bracos = { lx: -0.2, lz: 0.1, le: 0, rx: -0.2, rz: -0.1, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.1 - 0.12 * empurra, -0.1 * empurra], pose: { bracos, lean: 0.03 + 0.1 * smooth(0.5, 0.65, u) }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-3.8, 3.2, 6.8], [-3.2, 2.9, 6.0], [0.4, 1.5, -0.6], [0.4, 1.6, -0.5], 42) },
      { de: 0.4, fn: plano(THREE, [-0.4, 2.0, 4.6], [-0.3, 2.0, 4.1], [1.6, 2.1, 0.2], [1.6, 2.2, 0.2], 40) },
      { de: 0.62, fn: plano(THREE, [-2.8, 2.1, 3.0], [-2.5, 2.05, 2.7], [-0.6, 1.8, -1.15], [-0.6, 1.75, -1.15], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
