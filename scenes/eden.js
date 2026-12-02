// "No princípio o mundo não era como você vê hoje… sem morte, sem sofrimento."
// Jardim perfeito (rio, árvores com frutas, flores, carneirinhos, Adão em paz).
// [acao: queda] -> o homem vira as costas e se afasta; o mundo perde a cor:
// céu fica cinza, grama seca, árvores perdem as folhas, flores murcham,
// rachaduras e ruínas aparecem.
import { ceu, luzes, criar, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "eden", nome: "Éden e a queda", tipo: "acao" };

export function sons(m, c) {
  return m.queda ? [{ som: "queda", t: m.queda + 1.5, vol: 0.2 }] : [];
}
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(77);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceuM = ceu(THREE, { topo: 0x5aa8f0, horizonte: 0xfff0c8 }, { topo: 0x3a3a46, horizonte: 0x8a6a5a });
  root.add(ceuM);

  // chão com duas paletas (vivo -> seco); o rio vira leito escuro
  const tiles = [];
  const chao = new Batch({ radius: 0.04 });
  for (let x = -18; x <= 18; x++)
    for (let z = -22; z <= 10; z++) {
      const rio = Math.abs(z + 6 + Math.sin(x * 0.35) * 1.6) < 1.2;
      const vivo = rio ? 0x4aa8e0 : jitter(0x6cc050, r, 0.08);
      const seco = rio ? 0x4a4038 : jitter(r() < 0.12 ? 0x3a3430 : 0x8a7a5a, r, 0.08);
      const h = rio ? 0.3 : 0.5;
      chao.add(x, rio ? -0.35 : -0.25, z, 0.98, h, 0.98, vivo);
      tiles.push([vivo, seco]);
    }
  const chaoM = chao.build();
  root.add(chaoM);
  const cA = new THREE.Color(), cB = new THREE.Color();
  function pintarChao(k) {
    tiles.forEach(([a, b], i) => {
      cA.set(a); cB.set(b); cA.lerp(cB, k);
      chaoM.setColorAt(i, cA);
    });
    chaoM.instanceColor.needsUpdate = true;
  }

  // árvores: tronco + copa (a copa encolhe/cai na queda) + frutas vermelhas
  const copas = [];
  const troncos = new Batch({ radius: 0.05 });
  const posArv = [[-7, -9], [6, -11], [-11, -3], [10, -4], [-3, -15], [12, -16], [-14, -14], [2, -19]];
  posArv.forEach(([x, z], i) => {
    const s = 0.45;
    for (let k = 0; k < 6; k++) troncos.add(x, k * s + s / 2, z, s * 1.1, s, s * 1.1, jitter(0x7a4a2a, r, 0.06));
    const copa = new Batch({ radius: 0.05 });
    for (let a = -3; a <= 3; a++) for (let b = -2; b <= 3; b++) for (let c = -3; c <= 3; c++) {
      if (Math.hypot(a, b * 1.2, c) > 3.2 || r() < 0.12) continue;
      const fruta = r() < 0.07;
      copa.cube(a * s, b * s, c * s, s * (fruta ? 0.8 : 1.02), fruta ? 0xe0302a : jitter([0x4f9a3c, 0x5fae45, 0x438a33][i % 3], r, 0.06));
    }
    const m = copa.build();
    m.position.set(x, 6 * s + s, z);
    root.add(m);
    copas.push(m);
  });
  root.add(troncos.build());
  // galhos secos (aparecem quando a copa some)
  const galhos = new Batch({ radius: 0.03 });
  posArv.forEach(([x, z], i) => {
    for (const [dx, dy, ang] of [[0.5, 3.2, 0.6], [-0.5, 3.0, -0.7], [0.2, 3.6, 0.2]]) galhos.add(x + dx, dy, z, 0.18, 1.4, 0.18, 0x4a3022, ang + i);
  });
  const galhosM = galhos.build();
  galhosM.visible = false;
  root.add(galhosM);

  // flores (murcham)
  const flores = new Batch({ radius: 0.02 });
  for (let i = 0; i < 160; i++) {
    const x = -14 + r() * 28, z = -18 + r() * 26;
    if (Math.abs(z + 6 + Math.sin(x * 0.35) * 1.6) < 1.6) continue;
    flores.add(x, 0.12, z, 0.06, 0.25, 0.06, 0x3f8a33);
    flores.cube(x, 0.28, z, 0.15, [0xf06a8a, 0xf2c94a, 0xffffff, 0xb89ae0][i % 4]);
  }
  const floresM = flores.build();
  root.add(floresM);

  // ruínas e rachaduras (surgem do chão)
  const ruinas = new Batch({ radius: 0.04 });
  for (const [x, z, h] of [[-5, -13, 3], [-4, -13, 1], [7, -8, 2], [8.2, -8, 4], [-12, -8, 2], [3, -16, 3]])
    for (let k = 0; k < h; k++) ruinas.add(x + (r() - 0.5) * 0.2, k * 0.9 + 0.45, z, 0.9, 0.9, 0.9, jitter(0x8a8580, r, 0.08));
  const ruinasM = ruinas.build();
  root.add(ruinasM);
  const rach = new Batch({ radius: 0.02 });
  for (let i = 0; i < 40; i++) rach.add(-10 + r() * 20, 0.03, -14 + r() * 16, 0.12, 0.06, 1.2 + r() * 1.5, 0x241e1a, r() * 3);
  const rachM = rach.build();
  root.add(rachM);

  // carneirinhos (vão embora na queda)
  const carneiros = [[-2.5, -1.5], [3.2, -2.5], [1.5, -4.2]].map(([x, z], i) => {
    const g = new THREE.Group();
    const corpo = box(0.9, 0.6, 1.2, 0xf4f0e8, { radius: 0.14 });
    corpo.position.y = 0.7;
    const cab = box(0.42, 0.42, 0.42, 0x3a3030, { radius: 0.08 });
    cab.position.set(0, 0.95, 0.7);
    g.add(corpo, cab);
    for (const [px, pz] of [[0.3, 0.4], [-0.3, 0.4], [0.3, -0.4], [-0.3, -0.4]]) {
      const p = box(0.14, 0.4, 0.14, 0x3a3030, { radius: 0.03 });
      p.position.set(px, 0.2, pz);
      g.add(p);
    }
    g.position.set(x, 0, z);
    g.rotation.y = i * 2.1;
    root.add(g);
    return g;
  });

  const adao = criar(THREE, kit, "adao");
  root.add(adao.root);

  const L = luzes(THREE, root, { ceuCor: 0xfff4dc, chaoCor: 0x6a8a50, hemi: 1.3, solCor: 0xfff0d0, sol: 2.4, pos: [-6, 10, 10], area: 18 });
  const corSolA = new THREE.Color(0xfff0d0), corSolB = new THREE.Color(0x9aa0b0);

  let M = { queda: null };
  let C = { inicio: 0, fim: 10 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tq = marcos?.queda ?? M.queda ?? C.inicio + (C.fim - C.inicio) * 0.45;
    const D2 = Math.max(1, C.fim - tq);
    const q = clamp01((t - tq) / D2); // 0..1 ao longo da 2ª fala
    const k = ease.inOut(smooth(0.15, 0.75, q)); // quanto o mundo já "caiu"

    ceuM.userData.mistura(k);
    pintarChao(k);
    L.sol.color.copy(corSolA).lerp(corSolB, k);
    L.sol.intensity = 2.4 - k * 1.2;
    L.hemi.intensity = 1.3 - k * 0.45;
    copas.forEach((c, i) => {
      const kk = clamp01(k * 1.3 - i * 0.04);
      c.scale.setScalar(Math.max(0.0001, 1 - kk));
      c.position.y = 3.15 - kk * 1.5;
    });
    galhosM.visible = k > 0.35;
    floresM.scale.y = Math.max(0.05, 1 - k);
    ruinasM.scale.y = Math.max(0.0001, k);
    ruinasM.position.y = 0;
    rachM.visible = k > 0.2;

    // carneirinhos pastando; na queda se afastam
    carneiros.forEach((g, i) => {
      g.position.y = Math.abs(Math.sin(t * 2 + i)) * 0.03;
      g.children[1].position.y = 0.9 + Math.sin(t * 1.3 + i) * 0.08;
      const foge = smooth(0.1, 0.6, q);
      g.position.x += 0; // posição base no construtor
      g.visible = foge < 0.98;
      g.scale.setScalar(1 - foge * 0.999);
    });

    // Adão: anda em paz entre os animais; depois vira as costas e se afasta (cabeça baixa)
    const antes = t < tq;
    if (antes) {
      const u = clamp01((t - C.inicio) / Math.max(0.5, tq - C.inicio));
      adao.root.position.set(-1.5 + u * 2.2, 0, 1.0 - u * 0.6);
      adao.root.rotation.y = 1.3;
      adao.pose(t, { andar: 0.8, fase: t * 0.9, cabeca: { yaw: -0.5, pitch: 0.1 }, bracos: { lx: -0.1, lz: 0.2, le: 0, rx: -0.1, rz: -0.2, re: 0 }, expr: { smile: 0.9 } });
    } else {
      const vira = smooth(0.0, 0.12, q);
      const anda = smooth(0.1, 1, q);
      adao.root.position.set(0.7 - anda * 1.0, 0, 0.4 - anda * 6.5);
      adao.root.rotation.y = 1.3 + vira * (Math.PI - 1.3 + 0.15);
      adao.pose(t, { andar: anda > 0 && anda < 1 ? 0.7 : 0, fase: t * 0.8, cabeca: { pitch: 0.35 * vira }, lean: 0.1 * vira, expr: { smile: 0, triste: vira } });
    }
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { queda: marcos?.queda ?? null };
    const tq = M.queda ?? inicio + (fim - inicio) * 0.45;
    const D1 = tq - inicio, D2 = fim - tq;
    return [
      // 1. o jardim, de cima, descendo devagar
      { inicio, fim: inicio + D1 * 0.5, fn: plano(THREE, [-7, 9, 12], [-6, 6.5, 10], [0, 1, -6], [0, 1.2, -5], 46) },
      // 2. Adão sorrindo entre os carneirinhos
      { inicio: inicio + D1 * 0.5, fim: tq, fn: plano(THREE, [-5.5, 3.6, 10.5], [-4.5, 3.4, 9.6], [-0.4, 2.4, 0.4], [0.4, 2.4, 0.2], 40) },
      // 3. ele vira as costas (atrás dele, vendo o jardim mudar)
      { inicio: tq, fim: tq + D2 * 0.4, fn: plano(THREE, [2.6, 3.6, 8.6], [2.2, 3.8, 7.4], [0.0, 2.3, -3], [-0.2, 2.2, -5], 42) },
      // 4. aberto: o mundo em ruínas, céu cinzento
      { inicio: tq + D2 * 0.4, fim: tq + D2 * 0.75, fn: plano(THREE, [-9, 6, 10], [-8, 5, 8.5], [1, 1.2, -8], [1, 1.2, -9], 46) },
      // 5. baixo: árvore seca e as ruínas
      { inicio: tq + D2 * 0.75, fim, fn: plano(THREE, [-1.0, 1.8, -1.5], [-1.4, 1.7, -2.5], [-7, 3.0, -9.5], [-7, 3.2, -10], 44) },
    ];
  }

  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -4) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
