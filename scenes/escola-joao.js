// Ep5: "Ele disse que o Senhor não existe porque ninguém nunca viu."
// Pátio da escola: Miguel no banco, João em pé na frente dele, aponta para o céu,
// balança a cabeça e ri ("ninguém nunca viu!"). Miguel escuta, preocupado.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-joao", nome: "Escola: João diz que Deus não existe", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "atento" }, { t: fr(c, 0.35), expr: "preocupacao", transicao: 0.5 }, { t: fr(c, 0.75), expr: "tristeza", transicao: 0.6 }];
}

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const joao = criar(THREE, kit, "joao");
  root.add(joao.root);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const aponta = smooth(0.12, 0.25, u) * (1 - smooth(0.55, 0.65, u));
    const abre = smooth(0.6, 0.72, u);
    const ri = smooth(0.7, 0.8, u);
    joao.root.position.set(1.0, 0, 0.35);
    joao.root.rotation.y = -0.85 + Math.sin(t * 1.3) * 0.05;
    joao.pose(t, {
      bracos: { lx: -0.15 - 0.6 * abre, lz: 0.12 + 0.7 * abre, le: 0, rx: -0.15 - 2.75 * aponta - 0.6 * abre, rz: -0.12 - 0.7 * abre, re: 0 },
      cabeca: { pitch: -0.45 * aponta + 0.05, yaw: Math.sin(t * 7) * 0.18 * smooth(0.45, 0.55, u) * (1 - abre) },
      lean: -0.05 * ri + Math.max(0, Math.sin(t * 16)) * 0.03 * ri,
      expr: { smile: 0.55 + 0.4 * ri, aberta: 0.35 * ri + Math.max(0, Math.sin(t * 9)) * 0.25 * (1 - ri) },
    });
    // Miguel no banco: olha para o João, depois para o céu (para onde ele aponta), depois baixa a cabeça
    const ceu = smooth(0.2, 0.3, u) * (1 - smooth(0.5, 0.6, u));
    const baixa = smooth(0.78, 0.9, u);
    const olhar = { yaw: 0.65 - 0.3 * ceu, pitch: -0.1 - 0.45 * ceu + 0.25 * baixa };
    const bracos = { lx: -0.15, lz: 0.1, le: 0, rx: -0.15, rz: -0.1, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0, 0], pose: { bracos, lean: 0.03 + 0.05 * baixa }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-4.0, 3.2, 7.2], [-3.2, 2.8, 6.2], [0.2, 1.5, -0.6], [0.2, 1.6, -0.5], 42) },
      { de: 0.3, fn: plano(THREE, [0.3, 2.3, 5.4], [0.2, 2.3, 4.9], [0.2, 2.3, -0.4], [0.2, 2.4, -0.4], 46) },
      { de: 0.66, fn: plano(THREE, [-3.0, 2.2, 3.0], [-2.7, 2.15, 2.7], [-0.55, 1.8, -1.15], [-0.55, 1.75, -1.15], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
