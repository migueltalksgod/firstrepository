// Ep7b (novo): "I don't approve of what James does to you. But I want him, too."
// Fim de tarde, calçada de uma rua tranquila. O James está sentado sozinho no meio-fio, com a lancheira azul
// do Miguel fechada no colo, cabeça baixa, chutando uma pedrinha. Em "But I want him, too" a luz (Deus)
// desce devagar e para ao lado dele; o James ergue o rosto e olha para ela, surpreso.
import { ceu, chao, luzes, arvore, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";
import { montarRua } from "./_rua7.js";

export const perfil = { id: "t7-james-sozinho", nome: "O James sozinho no meio-fio", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
const VEM = 0.62;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, VEM), vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01, ease } = kit;
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  montarRua(THREE, kit, root);
  const james = criar(THREE, kit, "james"); root.add(james.root);
  const lanche = new THREE.Group();
  const corpo = box(0.5, 0.36, 0.32, 0x3a8ad8, { radius: 0.06 }); lanche.add(corpo);
  const alca = box(0.3, 0.08, 0.08, 0x23527f, { radius: 0.03 }); alca.position.y = 0.24; lanche.add(alca);
  root.add(lanche);
  const pedra = box(0.16, 0.12, 0.16, 0x8a8a8a, { radius: 0.04 }); root.add(pedra);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.85, luz: 4, alcance: 6 });
  root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 5 };
  const SEGS = [];
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.out(smooth(VEM - 0.2, VEM + 0.12, u));
    return v3(-6, 9, 4).lerp(v3(-1.7, 3.2, 1.6), k).add(v3(0, Math.sin(t * 2) * 0.05, 0));
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const olha = smooth(VEM, VEM + 0.12, u);
    const chute = Math.max(0, Math.sin((t - C.inicio) * 2.4)) * (1 - olha);
    james.root.position.set(0, 0.24, 0.85); james.root.rotation.y = 0;
    james.pose(t, { sentado: true, lean: 0.3 * (1 - olha) + 0.05, bracos: { lx: -0.55, lz: 0.15, le: 0.3, rx: -0.55, rz: -0.15, re: 0.3 },
      cabeca: { pitch: 0.32 * (1 - olha) - 0.15 * olha, yaw: -0.55 * olha }, expr: { triste: 0.9 * (1 - olha * 0.5), smile: 0, susto: 0.5 * olha * (1 - smooth(0.85, 1, u)) } });
    const m = new THREE.Vector3(); james.ancoras.peito(); james.bracos[0].segura.getWorldPosition(m);
    const m2 = new THREE.Vector3(); james.bracos[1].segura.getWorldPosition(m2);
    lanche.position.copy(m).add(m2).multiplyScalar(0.5).add(v3(0, 0.05, 0)); lanche.rotation.set(0, 0, 0);
    pedra.position.set(0.5 + 0.25 * chute, 0.06, 2.6 + 0.2 * chute);
    orbe.mover(caminho, t, { visivel: smooth(VEM - 0.2, VEM - 0.1, u) });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // da rua: o James pequeno e sozinho no meio-fio, as casas ao fundo
      { de: 0, fn: plano(THREE, [3.4, 1.7, 10.5], [2.9, 1.7, 9.4], [0, 2.0, 0.6], [0, 2.0, 0.6], 44) },
      // a luz desce; ele ergue o rosto
      { de: VEM - 0.22, fn: plano(THREE, [3.2, 2.9, 8.0], [2.9, 2.85, 7.4], [-0.6, 2.4, 1.0], [-0.7, 2.4, 1.0], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
