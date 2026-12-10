// Último plano ("You were the answer to his prayer." + cauda): só o bilhete do Miguel na porta da geladeira,
// na luz do amanhecer, com a câmera se aproximando devagar até o texto ficar bem legível.
import { montarCozinha, planosProporcionais, plano } from "./_cozinha.js";
export const perfil = { id: "k-final", nome: "Final: o bilhete do Miguel", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.3, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "comovido" }]; }
export function construir(THREE, kit) {
  const { clamp01, smooth } = kit;
  const K = montarCozinha(THREE, kit, { dia: true, amanhecer: true }); const root = K.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  K.lista.visible = false; K.bilhete.visible = true;
  // luz quente do amanhecer batendo no bilhete (cresce devagar)
  const luzB = new THREE.PointLight(0xffd9a0, 0, 6, 1.4); luzB.position.set(5.4, 3.2, -2.4); root.add(luzB);
  // grãozinhos de poeira na luz
  const poeira = [];
  for (let i = 0; i < 14; i++) { const p = kit.box(0.025, 0.025, 0.025, 0xfff2d0, { castShadow: false, emissive: 0x9a8a60 }); root.add(p); poeira.push({ p, f: i * 1.7, x: 5.6 + (i % 5) * 0.32, y: 1.3 + (i % 7) * 0.22 }); }
  let C = { inicio: 0, fim: 8 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    luzB.intensity = 1.5 + 2 * smooth(0, 0.6, u);
    for (const d of poeira) d.p.position.set(d.x + Math.sin(t * 0.4 + d.f) * 0.15, d.y + Math.sin(t * 0.3 + d.f * 2) * 0.12, -3.6 + Math.cos(t * 0.35 + d.f) * 0.3);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [6.3, 2.0, -0.9], [6.3, 1.92, -1.6], [6.3, 1.9, -4.15], [6.3, 1.85, -4.15], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(6.3, 2, -4.15) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
