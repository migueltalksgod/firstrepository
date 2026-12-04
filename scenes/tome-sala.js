// Ep19: "After I rose from the dead, I walked into the room where My disciples were hiding behind locked doors,
// but Thomas wasn't there that night." (Jo 20:19,24) Discípulos assustados na sala trancada; Jesus aparece no meio
// com um brilho; eles se levantam alegres. Uma almofada vazia (o lugar de Tomé) em destaque no fim.
import { montarCenaculo, discipulos, criar, planosProporcionais, plano } from "./_cenaculo.js";
import { textoGlow } from "./_luz.js";
export const perfil = { id: "tome-sala", nome: "Jesus aparece aos discípulos", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.35, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const S = montarCenaculo(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ds = discipulos(THREE, kit); ds.forEach((d) => root.add(d.root));
  const jesus = criar(THREE, kit, "jesus"); root.add(jesus.root);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,250,235,1)", "rgba(255,230,170,0.5)"), transparent: true, depthWrite: false, toneMapped: false })); root.add(halo);
  const vazio = box(1.2, 0.3, 1.2, 0xb89a3a, { radius: 0.1 }); vazio.position.set(-5.0, 0.15, 4.0); root.add(vazio);
  const pos = [[-3.0, 0.6, 0.6], [-2.0, 2.4, 0.3], [2.0, 2.4, -0.3], [3.0, 0.6, -0.7], [-1.2, -1.8, 0]];
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const aparece = smooth(0.25, 0.4, u), alegria = smooth(0.4, 0.55, u);
    jesus.root.position.set(0, 0, 0.2); jesus.root.rotation.y = 0; jesus.root.visible = aparece > 0.05;
    jesus.root.scale.setScalar(0.6 + 0.4 * aparece);
    jesus.pose(t, { bracos: { lx: -0.4 - 0.5 * alegria, lz: 0.4 * alegria, le: 0, rx: -0.4 - 0.5 * alegria, rz: -0.4 * alegria, re: 0 }, expr: { smile: 0.85 } });
    halo.position.set(0, 2.2, 0.3); halo.scale.setScalar(4.5 * aparece * (1 - 0.5 * alegria)); halo.material.opacity = aparece * (1 - 0.6 * alegria);
    ds.forEach((d, i) => {
      const [x, z, ry] = pos[i]; d.root.position.set(x, 0, z); d.root.rotation.y = Math.atan2(-x, -z + 0.2) * alegria + ry * (1 - alegria) + Math.PI * (1 - alegria);
      d.pose(t + i, { bracos: { lx: -0.6 * (1 - alegria) - 1.2 * alegria, lz: 0.1 + 0.3 * alegria, le: 0.8 * (1 - alegria), rx: -0.6 * (1 - alegria) - 1.2 * alegria, rz: -0.1 - 0.3 * alegria, re: 0.8 * (1 - alegria) }, expr: { triste: 0.6 * (1 - aparece), susto: 0.6 * aparece * (1 - alegria), smile: 0.9 * alegria } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.8, 3.6, 8.4], [0.6, 3.3, 7.4], [0, 2.0, 0.4], [0, 2.2, 0.4], 50) },
      { de: 0.6, fn: plano(THREE, [-6.0, 2.6, 8.6], [-5.8, 2.4, 8.0], [-5.0, 0.6, 4.0], [-5.0, 0.7, 4.0], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
