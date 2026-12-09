// Ep7b (novo): "He saw every time you'd bad-mouth Him and run from Him…"
// Praça em frente a uma igrejinha branca. O Miguel (mais novo, antes de crer) está no banco com um colega;
// a Bíblia que alguém deixou no banco ele empurra para longe com cara de deboche, os dois riem, e ele vira
// as costas para a igreja. A luz (Jesus) fica parada perto da torre da igreja, observando tudo, no quadro.
import { ceu, chao, luzes, arvore, flores, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "t7-miguel-zomba", nome: "O Miguel debocha e foge", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "ironico" }, { t: fr(c, 0.3), expr: "risada", transicao: 0.2 }, { t: fr(c, 0.62), expr: "desconfiado", transicao: 0.3 }];
}
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(7606);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x5a9ae8, horizonte: 0xe0f0ff }));
  root.add(chao(kit, { de: -18, ate: 18, deZ: -16, ateZ: 12, f: (x, z, rr) => (Math.abs(z + 4) < 1.5 ? 0xb0aca4 : jitter(0x6ab84e, rr, 0.08)) }));
  root.add(flores(kit, 50, { x0: -12, x1: 12, z0: -1, z1: 9, semente: 76, evitar: (x, z) => Math.abs(x) < 3 && z < 3 }));
  const b = new Batch({ radius: 0.04 });
  // igrejinha branca do outro lado da rua (z = -10)
  const ZI = -10;
  for (let x = -3; x <= 3; x++) for (let y = 0; y < 5; y++) {
    const porta = Math.abs(x) <= 0 && y < 2, jan = Math.abs(x) === 2 && (y === 2 || y === 3);
    if (porta) continue;
    b.add(x, y + 0.5, ZI, 1, 1, 1, jan ? 0x7ab0e0 : jitter(0xf6f2ea, r, 0.02));
  }
  b.add(0, 1.0, ZI - 0.1, 1, 2, 0.2, 0x8a5a34);
  for (let k = 0; k < 4; k++) b.add(0, 5.4 + k * 0.6, ZI, 7.4 - k * 2, 0.6, 1.6, 0xb84a3a);
  for (let y = 0; y < 3; y++) b.add(0, 7.6 + y, ZI, 1.6, 1, 1.6, 0xf6f2ea); // torre
  b.add(0, 11.3, ZI, 0.3, 1.6, 0.3, 0xf2c230); b.add(0, 11.6, ZI, 1.0, 0.3, 0.3, 0xf2c230); // cruz
  // banco da praça (assento a 0,62)
  b.add(0, 0.55, -0.9, 4.4, 0.14, 1.0, 0x9a6a3e); b.add(0, 1.2, -1.45, 4.4, 1.0, 0.14, 0x9a6a3e);
  for (const x of [-1.9, 1.9]) b.add(x, 0.25, -0.9, 0.18, 0.5, 0.9, 0x3a3a3a);
  // poste de luz
  b.add(-4, 2.2, -2.5, 0.2, 4.4, 0.2, 0x2a2a2a); b.add(-4, 4.5, -2.5, 0.6, 0.4, 0.6, 0xf2ece0);
  root.add(b.build());
  root.add(arvore(kit, 6, -4, { esc: 1.1, semente: 77 }), arvore(kit, -7, -6, { esc: 1.3, semente: 78 }));
  luzes(THREE, root, { ceuCor: 0xf0f6ff, chaoCor: 0x6a8a50, hemi: 1.2, solCor: 0xfff0d0, sol: 2.0, pos: [-5, 9, 9], area: 12 });
  const amigo = criar(THREE, kit, "aluno1", { semente: 7607 });
  root.add(amigo.root);
  // Bíblia (capa marrom, cruz dourada) no banco
  const biblia = new THREE.Group();
  const capa = box(0.5, 0.12, 0.65, 0x5a2a1a, { radius: 0.03 }); biblia.add(capa);
  const paginas = box(0.45, 0.1, 0.6, 0xf6f0dc, { radius: 0.01 }); paginas.position.set(0.03, 0, 0); biblia.add(paginas);
  const cz1 = box(0.06, 0.02, 0.3, 0xf2c230); cz1.position.y = 0.07; biblia.add(cz1);
  const cz2 = box(0.2, 0.02, 0.06, 0xf2c230); cz2.position.set(0, 0.07, -0.06); biblia.add(cz2);
  root.add(biblia);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 3, alcance: 7 });
  root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 4 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const empurra = smooth(0.18, 0.32, u), ri = smooth(0.28, 0.4, u) * (1 - smooth(0.6, 0.7, u)), vira = smooth(0.6, 0.78, u);
    const balanco = Math.max(0, Math.sin(t * 14)) * 0.05 * ri;
    // a Bíblia é empurrada até a ponta do banco e cai na grama
    const bx = 0.7 + 1.3 * empurra, cai = smooth(0.32, 0.4, u);
    biblia.position.set(bx + 0.3 * cai, 0.68 - 0.6 * cai, -0.8 + 0.4 * cai); biblia.rotation.set(0, 0.2, -1.2 * cai);
    amigo.root.position.set(-1.3, 0.62, -0.95); amigo.root.rotation.y = 0.35;
    amigo.pose(t, { sentado: true, lean: balanco, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.7 * ri, rz: -0.1, re: 0.4 * ri }, cabeca: { yaw: 0.5 }, expr: { smile: 0.4 + 0.6 * ri, aberta: 0.5 * ri } });
    // a luz parada perto da torre, observando
    orbe.mover((tt) => v3(-1.6 + Math.sin(tt * 0.8) * 0.15, 8.6 + Math.sin(tt * 1.3) * 0.12, ZI + 1.2), t, { visivel: 1 });
    const bracos = { lx: -0.3, lz: 0.1, le: 0, rx: -0.5 - 0.6 * empurra * (1 - smooth(0.34, 0.45, u)), rz: -0.5 * empurra * (1 - smooth(0.34, 0.45, u)), re: 0 };
    const olhar = { yaw: 0.5 * (1 - empurra) - 0.6 * ri * (1 - vira) - 0.9 * vira, pitch: 0.25 * (1 - empurra) - 0.05 };
    return { miguel: { pos: v3(0.2, 0.62, -0.9), rot: [0, 0.05 - 0.9 * vira, 0], pose: { bracos, lean: 0.02 + balanco }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // o banco, os dois e a igreja ao fundo com a luz perto da torre
      { de: 0, fn: plano(THREE, [1.6, 2.6, 7.6], [1.3, 2.7, 6.9], [-0.3, 3.8, -3.0], [-0.3, 3.9, -3.0], 50) },
      // o Miguel vira as costas para a igreja; a luz continua lá, no alto do quadro
      { de: 0.56, fn: plano(THREE, [-4.6, 2.8, 7.6], [-4.2, 2.9, 7.0], [-0.4, 4.0, -3.0], [-0.4, 4.2, -3.2], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0.2, 0.62, -0.9], rotY: 0 } }, exposicao: 1.0 };
}
