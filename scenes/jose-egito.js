// Ep15 (Gn 42:6): José, governador do Egito, no trono; os irmãos famintos chegam com sacos vazios
// e se curvam com o rosto em terra, sem reconhecê-lo.
import { montarPalacio, criar, plano, planosProporcionais, colarOuro, IRMAOS } from "./_jose.js";

export const perfil = { id: "jose-egito", nome: "José governador; os irmãos se curvam", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease, box } = kit;
  const P = montarPalacio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jose = criar(THREE, kit, "joseEgito"); colarOuro(kit, jose);
  const irmaos = IRMAOS.map((n) => criar(THREE, kit, n));
  const sacos = irmaos.map(() => { const s = box(0.5, 0.5, 0.4, 0xb89a6a, { radius: 0.12 }); root.add(s); return s; });
  root.add(jose.root, ...irmaos.map((b) => b.root));
  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    jose.root.position.set(0, 1.6, -5.0); jose.root.rotation.y = 0;
    jose.pose(t, { sentado: true, bracos: { lx: -0.5, lz: 0.2, le: 0.4, rx: -0.5, rz: -0.2, re: 0.4 }, cabeca: { pitch: 0.12 + 0.1 * smooth(0.6, 0.8, u) }, expr: { smile: 0, triste: 0.3 * smooth(0.6, 0.85, u) } });
    const anda = ease.inOut(smooth(0.0, 0.45, u));
    const curva = smooth(0.48, 0.62, u);
    irmaos.forEach((b, i) => {
      const x = -3.2 + i * 1.6, z = 6.5 - anda * 5.5;
      b.root.position.set(x, -0.9 * curva, z); b.root.rotation.y = Math.PI;
      b.pose(t + i, { andar: anda > 0.01 && anda < 0.99 ? 0.7 : 0, fase: t * 1.3 + i, lean: 0.15 + 1.0 * curva, bracos: { lx: -0.4 - 1.6 * curva, lz: 0.2, le: 0.3, rx: -0.4 - 1.6 * curva, rz: -0.2, re: 0.3 }, cabeca: { pitch: 0.2 + 0.4 * curva }, expr: { triste: 0.8, smile: 0 } });
      sacos[i].position.set(x + 0.6, 0.25, z + 0.2);
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // dos irmãos para o trono: o governador lá em cima
      { de: 0, fn: plano(THREE, [0.6, 7.2, 14.0], [0.4, 6.8, 12.4], [0, 2.4, -2.6], [0, 2.8, -3.4], 46) },
      // o governador olha para os irmãos curvados (ele os reconhece)
      { de: 0.55, fn: plano(THREE, [3.4, 3.6, 0.6], [3.0, 3.6, 0.2], [0, 3.4, -4.6], [0, 3.5, -4.6], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
