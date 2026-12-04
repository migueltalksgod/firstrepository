// Ep15 (Gn 37:4): "a inveja só faz placar" — fim de tarde no pasto, os irmãos juntos, de cara fechada;
// um deles risca marcas numa pedra (contando), enquanto José passa ao longe com a túnica colorida.
import { montarFazenda } from "./_fazenda.js";
import { criar, plano, planosProporcionais, tunicaColorida, IRMAOS } from "./_jose.js";

export const perfil = { id: "jose-irmaos", nome: "Os irmãos com inveja", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const F = montarFazenda(THREE, kit, { tarde: true });
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jose = criar(THREE, kit, "jose"); tunicaColorida(kit, jose);
  const irmaos = IRMAOS.map((n) => criar(THREE, kit, n));
  root.add(jose.root, ...irmaos.map((b) => b.root));
  const pedra = box(1.6, 1.3, 0.5, 0x9a948a, { radius: 0.1 }); pedra.position.set(-1.2, 0.65, 1.2); root.add(pedra);
  const marcas = [];
  for (let i = 0; i < 9; i++) { const m = box(0.06, 0.5, 0.04, 0x3a3430); m.position.set(-1.75 + i * 0.13, 0.75, 1.46); m.rotation.z = i % 5 === 4 ? 1.1 : 0; root.add(m); marcas.push(m); }
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = Math.floor(smooth(0.05, 0.85, u) * marcas.length + 0.001);
    marcas.forEach((m, i) => (m.visible = i < Math.max(3, k)));
    const pos = [[-1.2, 2.4, 0], [0.4, 2.9, -0.4], [1.8, 2.6, -0.7], [-2.7, 2.9, 0.4], [3.1, 2.3, -0.9]];
    irmaos.forEach((b, i) => {
      b.root.position.set(pos[i][0], 0, pos[i][1]); b.root.rotation.y = pos[i][2];
      const risca = i === 0;
      b.pose(t + i, {
        bracos: risca ? { lx: -0.3, lz: 0.1, le: 0, rx: -1.0 + Math.sin(t * 9) * 0.15, rz: -0.1, re: 0.6 } : { lx: -0.6, lz: -0.3, le: 1.2, rx: -0.6, rz: 0.3, re: 1.2 },
        lean: risca ? 0.25 : 0, cabeca: { yaw: risca ? 0 : -0.5, pitch: risca ? 0.3 : 0 },
        expr: { bravo: 0.7, smile: 0 },
      });
    });
    const anda = u;
    jose.root.position.set(-10 + anda * 16, 0, -8); jose.root.rotation.y = Math.PI / 2;
    jose.pose(t, { andar: 0.8, fase: t * 1.6, bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.1, rz: -0.1, re: 0 }, expr: { smile: 0.8 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-0.6, 3.8, 12.6], [-0.4, 3.6, 11.4], [-0.2, 2.2, 1.0], [-0.2, 2.3, 0.8], 46) },
      // os rostos dos irmãos de lado (o close nas marcas da pedra ficava atrás de um irmão)
      { de: 0.6, fn: plano(THREE, [2.2, 3.5, 10.4], [1.6, 3.4, 9.2], [-0.3, 2.8, 2.6], [-0.5, 2.8, 2.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
