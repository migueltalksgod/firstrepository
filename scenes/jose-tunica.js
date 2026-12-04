// Ep15 (Gn 37:3): Jacó dá ao filho a túnica de muitas cores; o menino gira feliz. Ao fundo, os irmãos
// mais velhos olham de braços cruzados.
import { montarFazenda } from "./_fazenda.js";
import { criar, plano, planosProporcionais, tunicaColorida, IRMAOS } from "./_jose.js";

export const perfil = { id: "jose-tunica", nome: "A túnica de muitas cores", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.25, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const F = montarFazenda(THREE, kit, { tarde: false });
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jaco = criar(THREE, kit, "paiVelho"), jose = criar(THREE, kit, "jose");
  const listras = tunicaColorida(kit, jose);
  const irmaos = IRMAOS.map((n) => criar(THREE, kit, n));
  root.add(jaco.root, jose.root, ...irmaos.map((b) => b.root));
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const veste = smooth(0.12, 0.24, u);
    listras.forEach((s, i) => { s.visible = veste > i / listras.length; });
    const gira = smooth(0.3, 0.55, u);
    jaco.root.position.set(1.4, 0, 3.6); jaco.root.rotation.y = -1.45;
    jaco.pose(t, { bracos: { lx: -1.3 + 0.9 * smooth(0.25, 0.4, u), lz: -0.2, le: 0.2, rx: -1.3 + 0.9 * smooth(0.25, 0.4, u), rz: 0.2, re: 0.2 }, expr: { smile: 0.9 } });
    jose.root.position.set(-0.4, 0.15 * Math.max(0, Math.sin(gira * Math.PI * 4)), 3.6);
    jose.root.rotation.y = 1.45 + gira * Math.PI * 2;
    jose.pose(t, { bracos: { lx: -0.4 - 1.4 * gira * (1 - gira) * 4, lz: 0.6 * gira, le: 0, rx: -0.4 - 1.4 * gira * (1 - gira) * 4, rz: -0.6 * gira, re: 0 }, expr: { smile: 0.6 + 0.4 * veste, aberta: 0.3 * gira } });
    const olham = smooth(0.5, 0.65, u);
    irmaos.forEach((b, i) => {
      b.root.position.set(-6.5 + i * 1.5, 0, -2.5 - (i % 2) * 1.2);
      b.root.rotation.y = 0.35 - i * 0.12;
      b.pose(t + i, { bracos: { lx: -0.6, lz: -0.3, le: 1.2, rx: -0.6, rz: 0.3, re: 1.2 }, cabeca: { yaw: 0.2 }, expr: { bravo: 0.3 + 0.5 * olham, smile: 0 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.8, 3.2, 11.2], [0.5, 3.0, 9.8], [0.4, 2.3, 3.6], [0.4, 2.4, 3.6], 42) },
      // por cima do ombro do menino: os irmãos olhando, de braços cruzados
      { de: 0.55, fn: plano(THREE, [2.6, 6.6, 9.4], [2.2, 6.2, 8.6], [-3.8, 2.4, -2.8], [-3.6, 2.5, -3.0], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
