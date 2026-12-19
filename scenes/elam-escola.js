// ELAM 06: "Eu tento falar do Senhor pra ela, mas ela nunca acredita." — no banco do pátio, o Elam mostra a Bíblia
// para a Ava; ela sorri gentil, balança a cabeça e dá de ombros. Ele fica preocupado.
import { planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { patioElam, ELAM_POS, AVA_POS } from "./_elam-escola.js";
import { biblia } from "./_elam-mundos.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 1.35;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-escola", nome: "Escola: Elam e Ava", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { const bola = []; for (let k = Math.ceil(c.inicio * 3.2 / Math.PI); k * Math.PI / 3.2 < c.fim; k++) bola.push({ som: "bola", t: k * Math.PI / 3.2, vol: 0.12, dur: 0.35 }); return [...[], ...bola]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "alegria" }, { t: fr(c, 0.42), expr: "surpresa", transicao: 0.3 }, { t: fr(c, 0.56), expr: "preocupacao", transicao: 0.4 }, { t: fr(c, 0.82), expr: "pensativo", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = patioElam(THREE, kit);
  const { root, ava } = P;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ava.root.position.set(...AVA_POS); ava.root.rotation.y = -0.45;
  const bib = biblia(THREE, kit); bib.scale.setScalar(1.25); root.add(bib);
  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizar(t);
    const mostra = smooth(0.04, 0.16, u) * (1 - smooth(0.62, 0.74, u));
    const nega = smooth(0.36, 0.43, u) * (1 - smooth(0.58, 0.64, u));
    const ombros = smooth(0.6, 0.68, u) * (1 - smooth(0.86, 0.96, u));
    ava.pose(t, { sentado: true,
      bracos: { lx: -0.2 - 0.35 * ombros, lz: 0.15 + 0.55 * ombros, le: 0, rx: -0.2 - 0.35 * ombros, rz: -0.15 - 0.55 * ombros, re: 0 },
      cabeca: { yaw: -0.55 + Math.sin(t * 9) * 0.28 * nega + 0.35 * smooth(0.76, 0.9, u), pitch: 0.04 },
      expr: { smile: 0.75, aberta: 0.15 * ombros } });
    bib.position.set(-0.35 + 0.55 * mostra, 1.45 + 0.35 * mostra, -0.35 + 0.25 * mostra);
    bib.rotation.set(-0.25, -0.5 * mostra + 0.3, 0);
    const olhar = { yaw: 0.55, pitch: -0.05 + 0.25 * smooth(0.8, 0.95, u) };
    const bracos = { lx: -0.15, lz: 0.1, le: 0, rx: -0.55 - 0.55 * mostra, rz: -0.05 + 0.28 * mostra, re: 0 };
    return { miguel: { pos: v3(...ELAM_POS), rot: [0, 0.3, 0], pose: { bracos, lean: 0.04 }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.6, 2.9, 9.2], [-1.0, 2.7, 8.0], [0.1, 1.9, -1.0], [0.1, 1.95, -1.0], 40) },
      { de: 0.34, fn: plano(THREE, [3.6, 2.6, 6.4], [3.2, 2.6, 5.8], [0.9, 2.2, -1.0], [0.9, 2.25, -1.0], 38) },
      { de: 0.6, fn: plano(THREE, [-0.6, 2.5, 7.0], [-0.5, 2.45, 6.2], [0.1, 2.0, -1.0], [0.1, 2.05, -1.0], 38) },
      { de: 0.8, fn: plano(THREE, [-3.6, 2.4, 4.6], [-3.3, 2.35, 4.2], [-0.8, 2.15, -1.1], [-0.8, 2.1, -1.1], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: { ...P.estilo, ao: { raio: 0.6, forca: 0.55 } }, nevoa: P.nevoa, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: ELAM_POS, rotY: 0 } }, exposicao: 1.0 };
}
