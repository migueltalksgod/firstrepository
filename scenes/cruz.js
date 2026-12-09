// A cruz (cena LEVE, sem sangue): colina ao entardecer, três cruzes de madeira.
// Jesus no centro, de túnica branca, sereno. O ladrão à DIREITA de Jesus (sem barba,
// como na referência) vira o rosto para Ele; Jesus o olha com carinho.
// O ladrão da esquerda (barbudo) fica de cabeça baixa.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { FIGURINOS } from "../engine/lib/elenco.js";

export const perfil = { id: "cruz", nome: "A cruz", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(3333);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x4a4a8a, horizonte: 0xf0a070 }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: -20, ateZ: 14, f: (x, z, rr) => {
    const h = Math.hypot(x, z + 1);
    return h < 7 ? jitter(0xa8946a, rr, 0.06) : jitter(0x8a9a5a, rr, 0.08);
  } }));
  // colina (degraus de terra)
  const col = new Batch({ radius: 0.05 });
  for (let x = -7; x <= 7; x++) for (let z = -7; z <= 5; z++) {
    const h = Math.max(0, Math.round(2.2 - Math.hypot(x, z + 1) * 0.35));
    for (let y = 0; y < h; y++) col.add(x, y + 0.5, z, 1, 1, 1, jitter(0xa8946a, r, 0.06));
  }
  root.add(col.build());
  const topoY = 2.0;
  // cruzes
  const madeira = 0x7a5232;
  const cruz = (x, z) => {
    const g = new Batch({ radius: 0.04 });
    for (let y = 0; y < 10; y++) g.add(0, y * 0.5 + 0.25, -0.1, 0.5, 0.5, 0.45, jitter(madeira, r, 0.06));
    for (let k = -4; k <= 4; k++) g.add(k * 0.5, 3.2, -0.1, 0.5, 0.45, 0.45, jitter(madeira, r, 0.06));
    g.add(0, 4.75, 0.05, 1.3, 0.5, 0.15, 0xc8a878); // plaquinha
    g.add(0, 0.6, 0.3, 0.8, 0.15, 0.4, jitter(madeira, r, 0.06)); // apoio dos pés
    const m = g.build();
    m.position.set(x, topoY - 0.6, z);
    root.add(m);
  };
  cruz(0, -1.5); cruz(-3.6, -0.6); cruz(3.6, -0.6);
  const jesus = criar(THREE, kit, "jesus", { roupa: { ...FIGURINOS.jesus.roupa, faixa: null } }); // sem a faixa vermelha (cena leve)
  const bom = criar(THREE, kit, "ladraoDir");   // à direita de Jesus (lado -x quando Ele olha para +z)
  const mau = criar(THREE, kit, "ladraoEsq");
  const pos = [[jesus, 0, -1.2], [bom, -3.6, -0.3], [mau, 3.6, -0.3]];
  for (const [b, x, z] of pos) { b.root.position.set(x, topoY + 0.15, z); root.add(b.root); }
  // cordas nos pulsos e pés dos ladrões (a túnica de Jesus continua branca e limpa)
  for (const [b] of [[bom], [mau]]) for (const br of b.bracos) {
    const c = box(0.34, 0.12, 0.34, 0xc8a070, { radius: 0.03 });
    c.position.y = 0.05;
    br.segura.add(c);
  }
  const L = luzes(THREE, root, { ceuCor: 0xffd8c0, chaoCor: 0x6a5a4a, hemi: 1.1, solCor: 0xffc890, sol: 2.0, pos: [-6, 7, 12], area: 12 });

  let C = { inicio: 0, fim: 9 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const braco = { lx: -0.05, lz: 1.5, le: 0, rx: -0.05, rz: -1.5, re: 0 }; // braços abertos (retos)
    const olha = smooth(0.25, 0.4, u);
    const responde = smooth(0.45, 0.6, u);
    jesus.pose(t, { bracos: braco, cabeca: { yaw: -0.55 * responde, pitch: 0.2 + 0.05 * Math.sin(t) }, expr: { smile: 0.25 + 0.35 * responde, fechados: 0.5 * (1 - responde) } });
    bom.pose(t, { bracos: braco, cabeca: { yaw: 0.6 * olha, pitch: 0.1 }, expr: { triste: 0.6 * (1 - responde), smile: 0.5 * responde, fechados: 0.3 * (1 - olha) } });
    mau.pose(t, { bracos: braco, cabeca: { yaw: 0.3, pitch: 0.4 }, expr: { triste: 0.4, fechados: 0.6 } });
    L.sol.intensity = 2.0 + 0.4 * responde;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // aberto: as três cruzes no alto da colina, ao entardecer
      { de: 0, fn: plano(THREE, [0, 4.2, 17], [0, 4.4, 15], [0, 4.5, -1], [0, 4.8, -1], 44) },
      // o ladrão da direita olha para Jesus
      { de: 0.3, fn: plano(THREE, [-8.6, 5.4, 8.2], [-8.0, 5.4, 7.4], [-2.0, 4.4, -0.8], [-1.8, 4.5, -0.8], 42) },
      // Jesus, sereno, olha para ele
      { de: 0.55, fn: plano(THREE, [-1.8, 5.2, 6.4], [-1.6, 5.2, 5.6], [0, 4.3, -1.2], [0, 4.4, -1.2], 40) },
      // afastando: a luz do entardecer
      { de: 0.8, fn: plano(THREE, [0, 5, 12], [0, 6, 16], [0, 4.6, -1], [0, 4.8, -1], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
