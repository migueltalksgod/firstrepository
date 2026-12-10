// "I'm the One who woke you up, son… not a miracle on the spot." (até "You were…", quando entra o k-final)
// Quarto de madrugada: a bola de luz (Deus) entra pela janela e para perto do Miguel; ele acorda, sorri.
import { montarQuarto } from "./_quarto.js";
import { planosProporcionais, plano } from "./_cozinha.js";
import { criarOrbe } from "./_luz.js";
export const perfil = { id: "k-acordar", nome: "A luz acorda o Miguel; a lista volta", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.5, vol: 0.3 }]; }
export function expressoes(m, c) { const d = c.fim - c.inicio; return [{ t: c.inicio, expr: "paz" }, { t: c.inicio + d * 0.2, expr: "surpresa", transicao: 0.4 }, { t: c.inicio + d * 0.35, expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const Q = montarQuarto(THREE, kit, { tarde: false, pufe: [0, 0], luz: 0.5 }); root.add(Q.root);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.1, luz: 4, alcance: 7 }); root.add(orbe.root, orbe.trilha);
  const janela = v3(2.8, 3.4, -5.0), perto = v3(-1.0, 2.6, 1.2);
  let C = { inicio: 0, fim: 16 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(smooth(0.02, 0.3, u));
    orbe.mover(() => { const p = janela.clone().lerp(perto, k); p.y += Math.sin(t * 1.6) * 0.06; p.x += Math.sin(k * Math.PI) * 1.2; return p; }, t, { visivel: 1 });
    return { miguel: { pos: v3(0, 0.62, 0), rot: [0, 0.2, 0], pose: { bracos: { lx: -0.1, lz: 0.14, le: 0, rx: -0.1, rz: -0.14, re: 0 }, lean: -0.02 }, olhar: { yaw: -0.5 * k, pitch: 0.25 * k } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [2.4, 2.8, 5.8], [2.0, 2.7, 5.2], [0, 2.2, 0], [-0.4, 2.3, 0.2], 48) },
      { de: 0.4, fn: plano(THREE, [-2.6, 2.4, 5.2], [-2.3, 2.4, 4.7], [-0.4, 2.2, 0.3], [-0.4, 2.2, 0.3], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: 0 } }, exposicao: 1.0 };
}
