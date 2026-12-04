// Ep19: "He fell to his knees and said, 'My Lord and my God.'" (Jo 20:28)
// Tomé ajoelhado (sentado nos calcanhares, inclinado) diante de Jesus, mãos juntas; Jesus põe a mão no ombro dele.
import { montarCenaculo, criar, planosProporcionais, plano } from "./_cenaculo.js";
import { textoGlow } from "./_luz.js";
export const perfil = { id: "tome-joelhos", nome: "Meu Senhor e meu Deus", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.6, vol: 0.22 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const S = montarCenaculo(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jesus = criar(THREE, kit, "jesus"), tome = criar(THREE, kit, "tome"); root.add(jesus.root, tome.root);
  const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,245,225,1)", "rgba(255,200,120,0.5)"), transparent: true, depthWrite: false, toneMapped: false })); root.add(brilho);
  let C = { inicio: 0, fim: 6 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const desce = smooth(0.05, 0.3, u), mao = smooth(0.5, 0.65, u);
    jesus.root.position.set(-0.9, 0, 0.6); jesus.root.rotation.y = Math.PI / 2 - 0.3;
    jesus.pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -0.3 - 1.0 * mao, rz: -0.1 + 0.2 * mao, re: 0.3 * mao }, cabeca: { pitch: 0.35 }, expr: { smile: 0.9 } });
    tome.root.position.set(0.7, -0.75 * desce, 0.9); tome.root.rotation.y = -Math.PI / 2 - 0.3;
    tome.pose(t, { sentado: desce > 0.5, lean: 0.3 * desce, bracos: { lx: -1.25 * desce, lz: -0.35 * desce, le: 0, rx: -1.25 * desce, rz: 0.35 * desce, re: 0 }, cabeca: { pitch: -0.35 * desce }, expr: { lagrima: 0.7, smile: 0.6, fechados: 0.3 * mao } });
    brilho.position.set(0.7, 2.4 - 0.6 * desce, 0.9); brilho.scale.setScalar(1.8 * mao); brilho.material.opacity = 0.7 * mao;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [1.2, 2.6, 6.8], [1.0, 2.5, 6.0], [0, 1.8, 0.7], [0, 1.8, 0.7], 44) },
      { de: 0.5, fn: plano(THREE, [-2.2, 2.2, 4.0], [-1.9, 2.2, 3.6], [0.6, 1.7, 0.9], [0.6, 1.7, 0.9], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
