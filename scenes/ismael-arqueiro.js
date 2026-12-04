// Ep18: "And I took care of that boy every single day after that, until he grew up..." (Gn 21:20: "became an archer")
// Fim de tarde no deserto: Ismael adulto com o arco, puxa a corda e mira; a luz paira ao lado dele.
import { montarBerseba, criar, planosProporcionais, plano } from "./_agar.js";
import { criarOrbe } from "./_luz.js";
export const perfil = { id: "ismael-arqueiro", nome: "Ismael cresce", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const D = montarBerseba(THREE, kit, { tarde: true });
  const root = D.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const crianca = criar(THREE, kit, "ismael"), homem = criar(THREE, kit, "ismaelAdulto"); root.add(crianca.root, homem.root);
  const arco = new THREE.Group();
  for (let i = -3; i <= 3; i++) { const s = box(0.1, 0.32, 0.1, 0x6a4024); s.position.set(0, i * 0.28, -Math.abs(i) * 0.06 + 0.2); s.rotation.x = i * 0.12; arco.add(s); }
  const corda = box(0.02, 1.9, 0.02, 0xe8e0d0); corda.position.z = -0.05; arco.add(corda);
  root.add(arco);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.8, luz: 3, alcance: 5 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 9 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const cresce = smooth(0.3, 0.45, u), mira = 0;
    crianca.root.visible = cresce < 0.5; homem.root.visible = cresce >= 0.5;
    crianca.root.position.set(0, 0, 0); crianca.root.rotation.y = 0.6; crianca.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.4, rz: -0.1, re: 0.2 }, expr: { smile: 0.7 } });
    homem.root.position.set(0, 0, 0); homem.root.rotation.y = 0.6 + 0.9 * mira;
    homem.pose(t, { bracos: { lx: -1.5 * mira - 0.1, lz: 0.1, le: 0, rx: -1.4 * mira - 0.1, rz: -0.3 * mira, re: 1.6 * mira }, cabeca: { yaw: -0.3 * mira }, expr: { smile: 0.5, bravo: 0.15 * mira } });
    arco.visible = homem.root.visible; arco.position.set(0.55, 1.4, 0.75); arco.rotation.y = 0.6;
    orbe.mover(() => v3(-1.4, 3.2 + Math.sin(t * 2) * 0.15, 0.4), t, { visivel: 1 });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [1.2, 2.6, 7.4], [1.0, 2.6, 6.6], [0, 1.6, 0], [0, 1.9, 0], 44) },
      { de: 0.5, fn: plano(THREE, [5.4, 2.7, 4.6], [5.0, 2.6, 4.2], [0.6, 2.2, 0.4], [0.6, 2.3, 0.4], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
