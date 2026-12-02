// Ep5: Miguel tenta dizer que Deus existe; João abre os braços: "Então por que Ele não aparece?
// Se aparecesse, ninguém teria dúvida!" — e o Miguel trava (congela, olhos arregalados).
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-joao-2", nome: "Escola: Miguel trava", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.8), vol: 0.12 }]; }
export function expressoes(m, c) {
  return [
    { t: c.inicio, expr: "determinacao" },
    { t: fr(c, 0.25), expr: "surpresa", transicao: 0.3 },
    { t: fr(c, 0.55), expr: "preocupacao", transicao: 0.4 },
    { t: fr(c, 0.8), expr: "espanto", transicao: 0.25 },
  ];
}

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const joao = criar(THREE, kit, "joao");
  const o1 = criar(THREE, kit, "aluno1");
  const o2 = criar(THREE, kit, "lily");
  root.add(joao.root, o1.root, o2.root);
  let C = { inicio: 0, fim: 8 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const desafia = smooth(0.25, 0.35, u);
    const inclina = smooth(0.45, 0.6, u);
    const congela = smooth(0.78, 0.84, u);
    joao.root.position.set(1.0 - 0.25 * inclina, 0, 0.35 - 0.15 * inclina);
    joao.root.rotation.y = -0.9;
    joao.pose(t, {
      // braços abertos ("então por que Ele não aparece?") e depois mãos na cintura
      bracos: { lx: -0.2 - 0.5 * desafia, lz: 0.15 + 0.85 * desafia, le: 0, rx: -0.2 - 0.5 * desafia, rz: -0.15 - 0.85 * desafia, re: 0 },
      lean: 0.18 * inclina,
      cabeca: { pitch: 0.12 * inclina, yaw: 0 },
      expr: { smile: 0.5 + 0.3 * congela, aberta: (1 - congela) * Math.max(0, Math.sin(t * 9)) * 0.35 * desafia },
    });
    // dois colegas chegam para ver
    for (const [b, x, z, ry, d] of [[o1, 2.4, -0.6, -1.4, 0.3], [o2, 2.0, 1.4, -2.0, 0.4]]) {
      const k = smooth(d, d + 0.2, u);
      b.root.position.set(x + (1 - k) * 2.5, 0, z);
      b.root.rotation.y = k < 0.99 ? -Math.PI / 2 : ry;
      b.pose(t, { andar: k > 0.01 && k < 0.99 ? 1 : 0, fase: t * 1.6, expr: { smile: 0.3, susto: 0.5 * congela } });
    }
    // Miguel: começa explicando (braço direito à frente, reto), depois trava
    const fala = smooth(0.02, 0.1, u) * (1 - smooth(0.25, 0.32, u));
    const olhar = { yaw: 0.6 + Math.sin(t * 2.1) * 0.05 * (1 - congela), pitch: -0.12 + 0.05 * congela };
    const bracos = { lx: -0.15, lz: 0.1, le: 0, rx: -0.15 - 0.6 * fala, rz: -0.1 - 0.2 * fala, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.12 * (1 - congela), 0], pose: { bracos, lean: -0.04 * congela }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.6, 2.3, 4.6], [-2.3, 2.2, 4.1], [-0.4, 1.75, -1.0], [-0.4, 1.8, -1.0], 40) },
      { de: 0.25, fn: plano(THREE, [-1.6, 1.4, 3.8], [-1.4, 1.5, 3.4], [0.8, 2.5, 0.2], [0.75, 2.5, 0.2], 40) },
      { de: 0.55, fn: plano(THREE, [-4.2, 3.0, 6.0], [-3.8, 2.9, 5.4], [0.4, 1.5, -0.3], [0.4, 1.55, -0.3], 42) },
      // o congelamento: aproximação lenta no rosto do Miguel
      { de: 0.78, fn: plano(THREE, [-1.4, 2.0, 2.9], [-1.0, 1.95, 2.0], [-0.6, 1.85, -1.15], [-0.6, 1.85, -1.15], 36) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
