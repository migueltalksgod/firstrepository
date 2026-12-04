// Ep15 (Gn 45:15 / 50:21): José desce do trono, chora e abraça os irmãos; depois as famílias deles
// recebem pão e grãos.
import { montarPalacio, criar, plano, planosProporcionais, colarOuro, IRMAOS } from "./_jose.js";

export const perfil = { id: "jose-abraco", nome: "José perdoa e abraça os irmãos", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.3, vol: 0.3 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease, box } = kit;
  const P = montarPalacio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jose = criar(THREE, kit, "joseEgito"); colarOuro(kit, jose);
  const irmaos = IRMAOS.map((n) => criar(THREE, kit, n));
  const familia = ["mae", "menino", "maria", "menina"].map((n, i) => criar(THREE, kit, n, { semente: 1700 + i }));
  const paes = familia.map(() => { const p = box(0.5, 0.3, 0.4, 0xc8843a, { radius: 0.12 }); root.add(p); return p; });
  root.add(jose.root, ...irmaos.map((b) => b.root), ...familia.map((b) => b.root));
  let C = { inicio: 0, fim: 8 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const desce = ease.inOut(smooth(0.0, 0.18, u));
    const abr = smooth(0.18, 0.3, u);
    const ergue = smooth(0.2, 0.35, u);
    const fam = smooth(0.55, 0.75, u);
    // José desce do trono e vai até o irmão mais velho (Eliabe, no centro)
    jose.root.position.set(0, 1.0 * (1 - desce), -3.4 + 4.2 * desce); jose.root.rotation.y = 0;
    jose.pose(t, { andar: desce > 0.01 && desce < 0.99 ? 0.8 : 0, fase: t * 1.4, bracos: abr > 0 ? { lx: -1.25 * abr, lz: -0.35 * abr, le: 0, rx: -1.25 * abr, rz: 0.35 * abr, re: 0 } : { lx: -0.2, lz: 0.1, le: 0, rx: -0.2, rz: -0.1, re: 0 }, expr: { smile: 0.6 * abr, fechados: 0.6 * abr, lagrima: 0.9 } });
    const pos = [[0, 2.2], [-2.2, 2.0], [-1.2, 3.9], [-3.8, 2.6], [1.3, 4.4]];
    irmaos.forEach((b, i) => {
      b.root.position.set(pos[i][0], -0.9 * (1 - ergue), pos[i][1]); b.root.rotation.y = Math.PI;
      const abraco = i === 0 ? abr : 0;
      b.pose(t + i, { lean: 1.0 * (1 - ergue), bracos: abraco > 0 ? { lx: -1.2 * abraco, lz: -0.3 * abraco, le: 0, rx: -1.2 * abraco, rz: 0.3 * abraco, re: 0 } : { lx: -0.3, lz: 0.2, le: 0.2, rx: -0.3, rz: -0.2, re: 0.2 }, cabeca: { pitch: 0.3 * (1 - ergue) }, expr: { triste: 0.6 * (1 - ergue), smile: 0.7 * ergue, lagrima: 0.6 * ergue, fechados: 0.4 * abraco } });
    });
    familia.forEach((b, i) => {
      b.root.position.set(-4.6 + i * 3.0, 0, 8.5 - 3.0 * fam); b.root.rotation.y = Math.PI;
      b.pose(t + i, { andar: fam > 0.01 && fam < 0.99 ? 0.8 : 0, fase: t * 1.5 + i, bracos: { lx: -1.1 * fam, lz: 0.2, le: 0.4, rx: -1.1 * fam, rz: -0.2, re: 0.4 }, expr: { smile: 0.9 } });
      paes[i].visible = fam > 0.3; paes[i].position.copy(b.root.position).add(v3(0, b.root.scale.y * 1.9, 0.55));
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // o abraço, de perto
      { de: 0, fn: plano(THREE, [5.6, 3.9, 3.7], [5.0, 3.7, 3.4], [0, 2.8, 1.5], [0, 2.9, 1.5], 44) },
      // as famílias recebendo pão
      { de: 0.55, fn: plano(THREE, [-3.2, 7.6, -3.2], [-2.8, 7.2, -2.6], [-0.6, 1.4, 5.6], [-0.6, 1.5, 5.2], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
