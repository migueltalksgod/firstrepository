// Ep15 (teaser de 2 s e Gn 37:24): José no fundo do poço seco, olhando para cima, com a túnica colorida rasgada;
// os irmãos na borda olham para baixo. A câmera desce rápido em direção a ele.
import { montarDeserto, criar, plano, planosProporcionais, tunicaColorida, IRMAOS } from "./_jose.js";

export const perfil = { id: "jose-poco", nome: "José no poço", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { clamp01 } = kit;
  const D = montarDeserto(THREE, kit, { tarde: true });
  const root = D.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jose = criar(THREE, kit, "jose"); tunicaColorida(kit, jose); root.add(jose.root);
  const irmaos = IRMAOS.slice(0, 4).map((n) => criar(THREE, kit, n)); irmaos.forEach((b) => root.add(b.root));
  let C = { inicio: 0, fim: 2 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    jose.root.position.set(0, -2.6, 0.2); jose.root.rotation.y = 0.1;
    jose.pose(t, { bracos: { lx: -2.5 + Math.sin(t * 5) * 0.15, lz: 0.25, le: 0, rx: -2.6 - Math.sin(t * 5) * 0.15, rz: -0.25, re: 0 }, cabeca: { pitch: -0.55 }, expr: { triste: 0.8, aberta: 0.4, lagrima: 0.6 } });
    irmaos.forEach((b, i) => {
      const ang = -2.3 + i * 0.55;
      b.root.position.set(Math.cos(ang) * 2.5, 0, Math.sin(ang) * 2.5);
      b.root.rotation.y = Math.atan2(-Math.cos(ang), -Math.sin(ang));
      b.pose(t + i, { bracos: { lx: -0.6, lz: -0.3, le: 1.2, rx: -0.6, rz: 0.3, re: 1.2 }, cabeca: { pitch: 0.5 }, lean: 0.12, expr: { bravo: 0.7, smile: 0 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([{ de: 0, fn: plano(THREE, [0.3, 6.4, 6.2], [0.2, 4.6, 3.8], [0, -0.6, 0], [0, -0.5, 0.1], 46) }], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
