// Ep6: Miguel tenta falar de Deus para a Emma (com a Bíblia na mão); ela sorri gentil,
// balança a cabeça e dá de ombros. Miguel fica frustrado.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-emma", nome: "Escola: Miguel e Emma", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "alegria" }, { t: fr(c, 0.4), expr: "surpresa", transicao: 0.3 }, { t: fr(c, 0.55), expr: "preocupacao", transicao: 0.5 }, { t: fr(c, 0.8), expr: "pensativo", transicao: 0.5 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const emma = criar(THREE, kit, "emma");
  emma.root.position.set(0.8, 0.62, -1.05);
  root.add(emma.root);
  // Biblinha azul nas mãos do Miguel
  const bib = new THREE.Group();
  const capa = box(0.32, 0.42, 0.08, 0x2a4a8a, { radius: 0.02 }); bib.add(capa);
  const cz = box(0.04, 0.16, 0.01, 0xe8b84a); cz.position.set(0, 0.04, 0.045); bib.add(cz);
  const cx = box(0.12, 0.04, 0.01, 0xe8b84a); cx.position.set(0, 0.08, 0.045); bib.add(cx);
  root.add(bib);
  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const mostra = smooth(0.05, 0.18, u) * (1 - smooth(0.6, 0.72, u));
    const nega = smooth(0.38, 0.45, u) * (1 - smooth(0.6, 0.66, u));
    const ombros = smooth(0.62, 0.7, u) * (1 - smooth(0.85, 0.95, u));
    emma.pose(t, {
      sentado: true,
      bracos: { lx: -0.15 - 0.4 * ombros, lz: 0.15 + 0.6 * ombros, le: 0, rx: -0.15 - 0.4 * ombros, rz: -0.15 - 0.6 * ombros, re: 0 },
      cabeca: { yaw: -0.7 + Math.sin(t * 9) * 0.25 * nega + 0.4 * smooth(0.75, 0.9, u), pitch: 0.05 },
      expr: { smile: 0.75, aberta: 0.15 * ombros },
    });
    // a Bíblia vai à frente quando o Miguel mostra
    bib.position.set(-0.55 + 0.25 * mostra, 1.2 + 0.3 * mostra, -0.5 + 0.2 * mostra);
    bib.rotation.set(-0.3, -0.6 * mostra, 0);
    const olhar = { yaw: 0.6, pitch: -0.05 + 0.25 * smooth(0.8, 0.95, u) };
    const bracos = { lx: -0.15, lz: 0.1, le: 0, rx: -0.5 - 0.6 * mostra, rz: -0.05 + 0.3 * mostra, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.15, 0], pose: { bracos, lean: 0.04 }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-4.0, 3.2, 7.0], [-3.3, 2.9, 6.1], [0.1, 1.5, -1.1], [0.1, 1.6, -1.0], 42) },
      { de: 0.32, fn: plano(THREE, [3.4, 2.5, 4.8], [3.0, 2.5, 4.3], [0.6, 1.8, -1.0], [0.6, 1.85, -1.0], 40) },
      { de: 0.6, fn: plano(THREE, [-0.2, 2.4, 5.6], [-0.1, 2.3, 4.9], [0.1, 1.8, -1.1], [0.1, 1.85, -1.1], 40) },
      { de: 0.8, fn: plano(THREE, [-2.8, 2.1, 3.0], [-2.5, 2.05, 2.7], [-0.6, 1.85, -1.15], [-0.6, 1.8, -1.15], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
