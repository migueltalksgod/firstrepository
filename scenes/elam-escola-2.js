// ELAM 06: "Sabia! Mas eu gosto dela… ela é tão legal." — os livros do Elam caem; a Ava junta e entrega pra ele;
// os dois riem juntos.
import { planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { patioElam, ELAM_POS } from "./_elam-escola.js";
import { pecas } from "./_redondo.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 1.45;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-escola-2", nome: "Escola: Ava ajuda o Elam", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { const bola = []; for (let k = Math.ceil(c.inicio * 3.2 / Math.PI); k * Math.PI / 3.2 < c.fim; k++) bola.push({ som: "bola", t: k * Math.PI / 3.2, vol: 0.12, dur: 0.35 }); return [...[], ...bola]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "surpresa" }, { t: fr(c, 0.3), expr: "alegria", transicao: 0.3 }, { t: fr(c, 0.6), expr: "risada", transicao: 0.3 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const P = patioElam(THREE, kit);
  const { root, ava } = P;
  const { rb } = pecas(THREE, kit);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const cores = [0xd8553f, 0x3f8fd8, 0xf2c94a, 0x5fae5a];
  const livros = cores.map((c, i) => { const l = rb(0.62, 0.12, 0.46, c, 0.04); root.add(l); return { l, ch: v3(-0.2 + i * 0.45 + (i % 2) * 0.1, 0.06, 0.9 + (i % 2) * 0.5), r0: i * 0.7 }; });
  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizar(t);
    const abaixa = smooth(0.0, 0.18, u) * (1 - smooth(0.32, 0.45, u));
    const entrega = ease.inOut(smooth(0.3, 0.55, u));
    const ri = smooth(0.55, 0.65, u);
    ava.root.position.set(0.9 - 0.25 * entrega, 0, 1.15 - 0.45 * entrega); ava.root.rotation.y = -Math.PI / 2 - 0.35;
    ava.pose(t, { lean: 0.55 * abaixa, bracos: { lx: -0.6 - 0.8 * abaixa - 0.6 * entrega, lz: 0.1, le: 0, rx: -0.6 - 0.8 * abaixa - 0.6 * entrega, rz: -0.1, re: 0 },
      cabeca: { yaw: 0.1, pitch: 0.35 * abaixa - 0.15 * ri + Math.sin(t * 14) * 0.04 * ri }, expr: { smile: 0.7 + 0.3 * ri, aberta: 0.55 * ri } });
    // livros: primeiro espalhados no chão; ela junta e entrega a pilha no colo do Elam
    const mao = v3(ava.root.position.x - 0.9, 1.25 - 0.55 * abaixa, ava.root.position.z - 0.25);
    const colo = v3(ELAM_POS[0] + 0.15, 0.95, ELAM_POS[2] + 0.55);
    livros.forEach((o, i) => {
      const junta = smooth(0.1 + i * 0.04, 0.3, u);
      const p = o.ch.clone().lerp(mao.clone().add(v3(0, i * 0.13, 0)), junta).lerp(colo.clone().add(v3(0, i * 0.13, 0)), entrega);
      o.l.position.copy(p); o.l.rotation.set(0, o.r0 * (1 - junta), 0);
    });
    const olhar = { yaw: 0.55 + 0.15 * (1 - entrega), pitch: 0.3 * (1 - entrega) - 0.05 };
    const bracos = { lx: -0.25 - 0.55 * entrega, lz: 0.1, le: 0, rx: -0.25 - 0.55 * entrega, rz: -0.1, re: 0 };
    return { miguel: { pos: v3(...ELAM_POS), rot: [0, 0.35, 0], pose: { bracos, lean: 0.06 + Math.sin(t * 14) * 0.03 * ri }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.4, 2.8, 7.4], [-2.0, 2.6, 6.6], [0.0, 1.3, 0.2], [0.0, 1.5, -0.2], 40) },
      { de: 0.5, fn: plano(THREE, [-1.0, 2.6, 6.6], [-0.8, 2.55, 5.9], [-0.2, 1.9, -0.5], [-0.2, 1.95, -0.5], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: { ...P.estilo, ao: { raio: 0.6, forca: 0.55 } }, nevoa: P.nevoa, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: ELAM_POS, rotY: 0 } }, exposicao: 1.0 };
}
