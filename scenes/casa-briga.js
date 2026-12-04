// Ep18: "But they always fought after I got a bad grade. Or when my room was a mess."
// Sala: ao fundo, o pai e a mãe de pé discutindo (gesticulando); em primeiro plano o Miguel no pufe,
// segurando o boletim, de cabeça baixa.
import { montarSala, criar, planosProporcionais, plano } from "./_casa.js";
export const perfil = { id: "casa-briga", nome: "Os pais discutindo", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }, { t: c.inicio + (c.fim - c.inicio) * 0.6, expr: "preocupacao", transicao: 0.5 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const S = montarSala(THREE, kit, { parede: 0xd8c8a8 });
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pai = criar(THREE, kit, "pai"), mae = criar(THREE, kit, "mae2"); root.add(pai.root, mae.root);
  const pufe = box(1.0, 0.62, 1.0, 0x5a9ad8, { radius: 0.2 }); pufe.position.set(-1.6, 0.31, 2.2); root.add(pufe);
  const boletim = box(0.6, 0.04, 0.8, 0xf6f4ee, { radius: 0.01 }); root.add(boletim);
  const notaV = box(0.2, 0.05, 0.12, 0xd8302a); boletim.add(notaV); notaV.position.set(0.12, 0.03, -0.2);
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const g1 = Math.sin(t * 3.1), g2 = Math.sin(t * 2.6 + 1);
    pai.root.position.set(1.6, 0, -2.6); pai.root.rotation.y = -1.2;
    pai.pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -0.9 - 0.4 * Math.max(0, g1), rz: -0.2, re: 0.5 }, cabeca: { pitch: -0.05 }, expr: { bravo: 0.6, aberta: 0.4 * Math.max(0, g1), smile: 0 } });
    mae.root.position.set(-0.4, 0, -2.4); mae.root.rotation.y = 1.3;
    mae.pose(t, { bracos: { lx: -0.8 - 0.5 * Math.max(0, g2), lz: 0.3, le: 0.6, rx: -0.3, rz: -0.1, re: 0 }, expr: { bravo: 0.5, triste: 0.3, aberta: 0.4 * Math.max(0, g2), smile: 0 } });
    boletim.position.set(-1.6, 1.45, 3.1); boletim.rotation.set(-0.6, 0, 0);
    return { miguel: { pos: v3(-1.6, 0.62, 2.2), rot: [0, 0.35, 0], pose: { bracos: { lx: -1.0, lz: -0.1, le: 0, rx: -1.0, rz: 0.1, re: 0 } },
      olhar: { yaw: u < 0.5 ? 0 : 0.35, pitch: 0.1 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-4.4, 2.8, 7.8], [-4.0, 2.7, 7.2], [-0.4, 1.8, -0.4], [-0.6, 1.8, 0.0], 46) },
      { de: 0.5, fn: plano(THREE, [-3.4, 2.1, 7.4], [-3.2, 2.1, 6.8], [-1.2, 2.0, 1.4], [-1.2, 2.0, 1.4], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-1.6, 0.62, 2.2], rotY: 0 } }, exposicao: 1.0 };
}
