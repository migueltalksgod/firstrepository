// Ep20: "I'll be there. With you. Face to face. And never in a hurry."
// O Miguel sentado na grama à beira do rio de cristal; a luz desce devagar e fica diante dele, na altura do rosto.
import { montarRio, planosProporcionais, plano } from "./_ceu.js";
import { criarOrbe } from "./_luz.js";
export const perfil = { id: "face-a-face", nome: "Face a face", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.45, vol: 0.25 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + (c.fim - c.inicio) * 0.45, expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const S = montarRio(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 4, alcance: 6 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 7 };
  const SEGS = [];
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(Math.min(1, u / 0.5));
    return v3(0.0, 6.0, 4.0).lerp(v3(-0.9, 3.4, 7.2), k).add(v3(0, Math.sin(t * 2) * 0.08, 0));
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0, 0.08, u) });
    return { miguel: { pos: v3(-3.0, 0.05, 6.5), rot: [0, 0.3, 0], pose: { bracos: { lx: -0.2, lz: 0.12, le: 0, rx: -0.2, rz: -0.12, re: 0 } }, olhar: { yaw: 0.5 * smooth(0.2, 0.5, u), pitch: 0.35 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-4.4, 3.2, 15.6], [-4.2, 3.0, 14.6], [-2.6, 2.0, 6.8], [-2.6, 2.1, 6.8], 46) },
      { de: 0.5, fn: plano(THREE, [1.0, 2.5, 13.0], [0.7, 2.4, 12.4], [-2.4, 2.1, 7.0], [-2.4, 2.15, 7.0], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-3.0, 0.05, 6.5], rotY: 0 } }, exposicao: 1.0 };
}
