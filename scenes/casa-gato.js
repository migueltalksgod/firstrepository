// Ep16: "And the cat got the blame. And ever since, every time she pets him, your stomach hurts."
// A mãe no sofá fazendo carinho no gato no colo; o Miguel no pufe ao lado, com a mão na barriga, triste.
import { montarSala, gato, criar, planosProporcionais, plano } from "./_casa.js";

export const perfil = { id: "casa-gato", nome: "A mãe faz carinho no gato", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }, { t: c.inicio + (c.fim - c.inicio) * 0.6, expr: "preocupacao", transicao: 0.5 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const S = montarSala(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pufe = box(1.0, 0.62, 1.0, 0x5a9ad8, { radius: 0.2 }); pufe.position.set(2.6, 0.31, -2.4); root.add(pufe);
  const G = gato(THREE, kit); root.add(G.g);
  const mae = criar(THREE, kit, "mae2"); root.add(mae.root);
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    G.mexer(t);
    mae.root.position.set(-1.6, 0.55, -4.0); mae.root.rotation.y = 0.15;
    const afaga = Math.sin(t * 3) * 0.18;
    mae.pose(t, { sentado: true, bracos: { lx: -0.9 + afaga, lz: -0.15, le: 0.6, rx: -0.7, rz: 0.2, re: 0.7 }, cabeca: { pitch: 0.45, yaw: 0.1 }, expr: { smile: 0.8 } });
    // gato deitado no colo da mãe
    G.g.position.set(-1.45, 1.0, -3.1); G.g.rotation.set(0, 1.3, 0);
    return { miguel: { pos: v3(2.6, 0.62, -2.4), rot: [0, -0.35, 0],
      pose: { bracos: { lx: -0.55, lz: -0.55, le: 0, rx: 0.05, rz: -0.12, re: 0 } },
      olhar: { yaw: -0.75, pitch: 0.1 + 0.1 * smooth(0.5, 0.7, u) } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-3.4, 2.8, 4.2], [-3.0, 2.7, 3.6], [-1.3, 1.6, -3.4], [-1.3, 1.6, -3.4], 42) },
      { de: 0.45, fn: plano(THREE, [-0.4, 3.0, 4.8], [0.0, 2.9, 4.2], [1.6, 1.8, -2.8], [1.8, 1.9, -2.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [2.6, 0.62, -2.4], rotY: 0 } }, exposicao: 1.0 };
}
