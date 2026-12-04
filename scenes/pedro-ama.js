// Ep17: "He asked him 3 times, 'Peter, do you love Me?'" (Jo 21:17)
// Jesus e Pedro sentados junto à fogueira na praia, de frente um para o outro; Pedro responde três vezes
// com a mão no peito, chorando de alegria no fim.
import { montarLago, criar, planosProporcionais, plano } from "./_lago.js";
export const perfil = { id: "pedro-ama", nome: "Pedro, tu me amas?", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const L = montarLago(THREE, kit, { noite: false, fogo: true });
  const root = L.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  L.barco.position.set(6, 0, -9); L.fogueira.position.set(0, 0, 1.0);
  for (const x of [-1.6, 1.6]) { const pd = box(1.0, 0.55, 0.8, 0x8a8278, { radius: 0.12 }); pd.position.set(x, 0.27, 1.0); root.add(pd); }
  const jesus = criar(THREE, kit, "jesus"), pedro = criar(THREE, kit, "pedro"); root.add(jesus.root, pedro.root);
  let C = { inicio: 0, fim: 6 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    L.mexer(t);
    const k = (u * 3) % 1, fala = Math.sin(Math.min(1, k * 1.4) * Math.PI);
    jesus.root.position.set(-1.6, 0.5, 1.0); jesus.root.rotation.y = Math.PI / 2 - 0.25;
    jesus.pose(t, { sentado: true, bracos: { lx: -0.6, lz: 0.1, le: 0.4, rx: -0.6 - 0.4 * fala, rz: -0.1, re: 0.4 }, cabeca: { pitch: 0.05, yaw: 0 }, expr: { smile: 0.7 } });
    pedro.root.position.set(1.6, 0.5, 1.0); pedro.root.rotation.y = -Math.PI / 2 + 0.25;
    pedro.pose(t, { sentado: true, bracos: { lx: -1.2 * fala, lz: -0.4 * fala, le: 1.1 * fala, rx: -0.5, rz: 0.1, re: 0.4 }, cabeca: { pitch: 0.2 - 0.25 * fala }, expr: { triste: 0.5 * (1 - u), smile: 0.2 + 0.6 * u, lagrima: 0.5 * u } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.2, 2.6, 7.6], [0.1, 2.5, 6.8], [0, 1.7, 1.0], [0, 1.8, 1.0], 44) },
      { de: 0.5, fn: plano(THREE, [-3.4, 2.5, 4.4], [-3.0, 2.5, 3.9], [1.4, 2.1, 1.0], [1.4, 2.2, 1.0], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
