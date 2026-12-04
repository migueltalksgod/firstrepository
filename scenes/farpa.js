// Ep16: "A secret is like a splinter... it gets red, it's sore, and it hurts a bit more every day until somebody pulls it out."
// Close numa mão de criança aberta sobre a mesa do quarto: uma farpa de madeira enfiada na palma;
// a pele em volta vai ficando vermelha e inchada (dias passando: a janela escurece e clareia);
// no fim uma pinça chega e tira a farpa.
import { montarQuarto, E } from "./_quarto.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "farpa", nome: "A farpa na mão", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.93), vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const Q = montarQuarto(THREE, kit, { tarde: true });
  const root = Q.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // mesa em primeiro plano
  const mesa = box(4.4, 0.25, 3.0, 0xc8945a, { radius: 0.04 }); mesa.position.set(0, 1.5, 1.5); root.add(mesa);
  for (const [x, z] of [[-2, 0.2], [2, 0.2], [-2, 2.8], [2, 2.8]]) { const p = box(0.2, 1.4, 0.2, 0x8a5a34); p.position.set(x, 0.7, z); root.add(p); }
  // mão (palma para cima): palma, 4 dedos, polegar, punho com manga amarela
  const pele = 0xf0c09a;
  const mao = new THREE.Group(); mao.position.set(0, 1.72, 1.5); root.add(mao);
  const palma = box(1.0, 0.22, 1.1, pele, { radius: 0.08 }); mao.add(palma);
  for (let i = 0; i < 4; i++) { const d = box(0.2, 0.2, 0.62, pele, { radius: 0.07 }); d.position.set(-0.36 + i * 0.24, 0.0, -0.82 + (i === 0 || i === 3 ? 0.08 : 0)); mao.add(d); }
  const pol = box(0.24, 0.22, 0.5, pele, { radius: 0.08 }); pol.position.set(0.62, 0, -0.05); pol.rotation.y = -0.6; mao.add(pol);
  const punho = box(0.9, 0.3, 0.6, pele, { radius: 0.08 }); punho.position.set(0, 0, 0.8); mao.add(punho);
  const manga = box(1.15, 0.5, 0.9, 0xf2c230, { radius: 0.1 }); manga.position.set(0, 0.05, 1.45); mao.add(manga);
  // vermelhidão (cresce) e a farpa
  const verm = box(0.5, 0.03, 0.5, 0xe8504a, { radius: 0.01 }); verm.position.set(0.05, 0.12, -0.05); verm.material.transparent = true; mao.add(verm);
  const inch = box(0.3, 0.1, 0.3, 0xe86a5a, { radius: 0.12 }); inch.position.set(0.05, 0.13, -0.05); mao.add(inch);
  const farpa = box(0.1, 0.1, 0.6, 0x9a6a3a); farpa.rotation.x = 0.25; mao.add(farpa);
  // pinça
  const pinca = new THREE.Group(); root.add(pinca);
  for (const s of [-1, 1]) { const h = box(0.06, 0.06, 1.3, 0xc8ccd4, { radius: 0.02 }); h.position.set(s * 0.06, 0, -0.6); h.rotation.y = -s * 0.05; pinca.add(h); }
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const piora = smooth(0.12, 0.75, u), sai = smooth(0.84, 0.94, u), cura = smooth(0.94, 1, u);
    const s = 0.4 + 0.6 * piora;
    verm.scale.set(0.8 * s, 0.03, 0.8 * s); verm.material.opacity = (0.15 + 0.45 * piora) * (1 - 0.6 * cura);
    inch.visible = false;
    farpa.position.set(0.05, 0.22 + 0.5 * sai, -0.05 - 0.15 * sai); farpa.visible = u < 0.99;
    const chega = smooth(0.74, 0.84, u);
    pinca.position.set(0.05 + 2.5 * (1 - chega), 2.05 + 0.5 * sai + 1.2 * (1 - chega), 1.45 - 1.4 * (1 - chega)); pinca.rotation.set(-0.5, 0.4, 0);
    pinca.visible = chega > 0.01 && cura < 0.95;
    mao.position.y = 1.72 + Math.sin(t * 7) * 0.012 * piora; // latejando
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.6, 4.8, 4.8], [0.5, 4.5, 4.4], [0.05, 1.75, 1.3], [0.05, 1.75, 1.35], 36) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
