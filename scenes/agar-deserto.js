// Ep18: "His name was Ishmael. One morning his mother Hagar had to take him and go, so they walked into the desert
// of Beersheba with some bread and 1 bottle of water." (Gn 21:14) Agar e o menino andando de mãos dadas pelo deserto.
import { montarBerseba, odre, criar, planosProporcionais, plano } from "./_agar.js";
export const perfil = { id: "agar-deserto", nome: "Agar e Ismael no deserto", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const D = montarBerseba(THREE, kit);
  const root = D.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const agar = criar(THREE, kit, "agar"), ismael = criar(THREE, kit, "ismael"); root.add(agar.root, ismael.root);
  const od = odre(THREE, kit, 1); root.add(od);
  const pao = box(0.4, 0.2, 0.3, 0xd8a050, { radius: 0.08 }); root.add(pao);
  // tendas de Abraão ficando para trás
  const tenda = new THREE.Group();
  for (const [x, z] of [[0, 0], [2.6, -1]]) { const t1 = box(2.2, 1.6, 2.0, 0x6a4a3a, { radius: 0.1 }); t1.position.set(x, 0.8, z); tenda.add(t1); const t2 = box(2.4, 0.3, 2.2, 0x5a3a2a); t2.position.set(x, 1.7, z); tenda.add(t2); }
  tenda.position.set(-9, 0, -7); root.add(tenda);
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const x = -5 + 8 * u, fase = u * 9;
    agar.root.position.set(x, 0, 0); agar.root.rotation.y = Math.PI / 2 - 0.25;
    agar.pose(t, { andar: 0.8, fase, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.5, rz: -0.35, re: 0.2 }, cabeca: { yaw: -0.3, pitch: 0.1 }, expr: { triste: 0.5, smile: 0 } });
    ismael.root.position.set(x + 0.2, 0, 1.1); ismael.root.rotation.y = Math.PI / 2 - 0.2;
    ismael.pose(t, { andar: 1, fase: fase * 1.3, bracos: { lx: -0.4, lz: 0.4, le: 0, rx: 0.05, rz: -0.1, re: 0 }, cabeca: { yaw: 0.4, pitch: -0.15 }, expr: { smile: 0.1, triste: 0.3 } });
    od.position.set(x - 0.35, 1.9, -0.25); od.rotation.z = 0.3;
    pao.position.set(x + 0.45, 1.4, 0.35);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.4, 3.0, 10.6], [1.2, 3.0, 10.6], [-3.4, 1.4, 0.4], [1.0, 1.4, 0.4], 44) },
      { de: 0.55, fn: plano(THREE, [8.6, 2.6, 6.4], [8.2, 2.6, 6.0], [1.4, 1.5, 0.4], [2.4, 1.5, 0.4], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
