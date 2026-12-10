// "A job is just bread… When it spoils, like the saved bread, you think it's all over. Bread runs out… I never do."
// A mesa da cozinha vazia, com as contas e um pão no prato. O pão vai ficando velho (cinza-esverdeado)… e, no fim,
// a luz do amanhecer entra pela janela e ilumina a mesa inteira.
import { montarCozinha, planosProporcionais, plano } from "./_cozinha.js";
export const perfil = { id: "k-contas", nome: "Mesa com contas e o pão; amanhece", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.8, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "pensativo" }]; }
export function construir(THREE, kit) {
  const { box, smooth, clamp01 } = kit;
  const K = montarCozinha(THREE, kit, {}); const root = K.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const prato = box(0.9, 0.05, 0.9, 0xf4f4f4, { radius: 0.05 }); prato.position.set(0.6, 1.97, -0.3); root.add(prato);
  const pao = box(0.7, 0.3, 0.4, 0xd89a4a, { radius: 0.12 }); pao.material = pao.material.clone(); pao.position.set(0.6, 2.15, -0.3); root.add(pao);
  const novo = new THREE.Color(0xd89a4a), velho = new THREE.Color(0x8a8a5a);
  let C = { inicio: 0, fim: 12 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    pao.material.color.copy(novo).lerp(velho, smooth(0.45, 0.75, u)); pao.scale.y = 1 - 0.25 * smooth(0.45, 0.75, u);
    const am = smooth(0.8, 0.97, u); K.amanhecer(am); K.luzLamp.intensity = 16 * (1 - 0.6 * am); K.hemi.intensity = 0.75 + 0.6 * am;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [2.8, 4.6, 4.2], [2.2, 4.3, 3.4], [0, 2.0, -1.2], [0.3, 2.0, -0.8], 46) },
      { de: 0.42, fn: plano(THREE, [-1.6, 3.6, 3.0], [-1.2, 3.4, 2.4], [0.6, 2.1, -0.4], [0.6, 2.1, -0.4], 44) },
      { de: 0.78, fn: plano(THREE, [3.5, 5.0, 7.5], [3.0, 4.8, 6.8], [-1.5, 3.0, -3.5], [-2.0, 3.4, -4.0], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
