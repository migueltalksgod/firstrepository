// Ep8: "Um filho pediu ao pai a parte da herança e saiu de casa."
// Na porta da casa, o pai (barba grisalha) entrega um saco de moedas ao filho, que sorri,
// vira as costas e vai embora pela estrada. O pai fica olhando, triste, com a mão estendida.
import { montarFazenda, criar, plano } from "./_fazenda.js";

export const perfil = { id: "samuel-irmaos", nome: "O filho sai de casa", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box, ease } = kit;
  const F = montarFazenda(THREE, kit);
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pai = criar(THREE, kit, "paiVelho"), filho = criar(THREE, kit, "filho");
  root.add(pai.root, filho.root);
  const saco = box(0.5, 0.55, 0.4, 0xc8a050, { radius: 0.12 });
  const moeda = box(0.2, 0.06, 0.2, 0xf2c94a, { radius: 0.03, emissive: 0x6a4a00 });
  saco.add(moeda); moeda.position.y = 0.32;
  root.add(saco);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const da = smooth(0.1, 0.3, u);
    const vai = ease.inOut(smooth(0.4, 1, u));
    pai.root.position.set(F.casa.x, 0, F.casa.z + 0.4);
    pai.root.rotation.y = -0.5;
    pai.pose(t, { bracos: { lx: -0.15 - 0.9 * smooth(0.7, 0.85, u), lz: 0.1, le: 0, rx: -0.2 - 1.0 * da * (1 - smooth(0.35, 0.45, u)), rz: -0.1, re: 0 }, cabeca: { pitch: 0.1 }, expr: { smile: 0.4 * (1 - u), triste: smooth(0.4, 0.7, u) } });
    const fx = F.casa.x - 1.6 - vai * 4, fz = F.casa.z + 1.3 + vai * 9;
    filho.root.position.set(fx, 0, fz);
    filho.root.rotation.y = vai > 0.02 ? Math.PI * 0.12 + 0.3 : 1.2;
    filho.pose(t, { andar: vai > 0.02 && vai < 0.98 ? 1 : 0, fase: t * 1.2, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * da * (1 - vai), rz: -0.1, re: 0 }, expr: { smile: 0.9 } });
    const mPai = v3(F.casa.x - 0.6, 1.9, F.casa.z + 1.0), mFilho = filho.root.position.clone().add(v3(0.4, 1.6, 0.3));
    saco.position.copy(u < 0.3 ? mPai.lerp(mFilho, da) : mFilho);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    const D = fim - inicio;
    return [
      { inicio, fim: inicio + D * 0.4, fn: plano(THREE, [-3.5, 3.8, 13.5], [-2.8, 3.6, 12.5], [3.6, 2.5, 1.5], [3.6, 2.6, 1.5], 42) },
      { inicio: inicio + D * 0.4, fim, fn: plano(THREE, [-6.5, 4.5, -2.5], [-6.5, 4.8, -3.0], [-1, 1.8, 6], [-1.5, 1.8, 10], 44) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
