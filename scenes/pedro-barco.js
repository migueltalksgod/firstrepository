// Ep17: "So did he. He went back to his boat and his nets, as if none of it had happened."
// À noite no lago: Pedro sozinho no barco, jogando a rede, de cabeça baixa; a rede volta vazia.
import { montarLago, criar, planosProporcionais, plano } from "./_lago.js";
export const perfil = { id: "pedro-barco", nome: "Pedro volta a pescar", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const L = montarLago(THREE, kit, { noite: true, fogo: false });
  const root = L.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  L.barco.position.set(0, 0, -9); L.barco.rotation.y = 0.25;
  const pedro = criar(THREE, kit, "pedro"); L.barco.add(pedro.root); pedro.root.position.set(0.3, 0.8, 0.1); pedro.root.rotation.y = 0.5;
  const rede = box(1.6, 0.05, 1.6, 0x8a7a6a, { radius: 0.02 }); rede.material.transparent = true; root.add(rede);
  let C = { inicio: 0, fim: 6 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    L.mexer(t);
    const joga = smooth(0.15, 0.3, u), puxa = smooth(0.55, 0.85, u);
    rede.position.set(-1.6 + 2.6 * joga - 2.0 * puxa, 0.0, -6.6); rede.material.opacity = joga * (1 - puxa * 0.8); rede.visible = joga > 0.02;
    pedro.pose(t, { bracos: { lx: -1.8 * (1 - joga) - 0.9 * puxa, lz: -0.1, le: 0.3 * puxa, rx: -1.8 * (1 - joga) - 0.9 * puxa, rz: 0.1, re: 0.3 * puxa }, lean: 0.2 * puxa, cabeca: { pitch: 0.35, yaw: 0.2 }, expr: { triste: 0.8, smile: 0 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [3.6, 3.0, 2.4], [3.0, 2.8, 1.6], [0.2, 2.2, -9], [0.3, 2.3, -9], 42) },
      { de: 0.55, fn: plano(THREE, [-2.6, 3.2, -1.6], [-2.2, 3.1, -2.4], [0.4, 2.6, -9], [0.4, 2.6, -9], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -9) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
