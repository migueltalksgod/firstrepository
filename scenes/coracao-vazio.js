// Ep6: "Todo ser humano tem um espaço no coração do tamanho de Deus, que só Ele pode preencher."
// Um grande coração voxel flutuando no céu estrelado, com um espaço vazio em forma de cruz
// que brilha suave. A Emma olha para ele. [acao: nada] -> coisas tentam preencher o espaço
// (celular, controle de videogame, troféu, moedas, presente) e não encaixam: batem e caem.
import { ceu, luzes, criar, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "coracao-vazio", nome: "O espaço no coração", tipo: "acao" };
export function sons(m, c) { return m.nada ? [0, 1, 2, 3].map((k) => ({ som: "queda", t: m.nada + 0.6 + k * 1.1, vol: 0.12 })) : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box, ease } = kit;
  const root = new THREE.Group();
  const r = rng(616);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x0c1030, horizonte: 0x3a2a6a }));
  const est = new Batch({ radius: 0.01, emissive: 0xffffff, emissiveIntensity: 0.8 });
  for (let i = 0; i < 400; i++) { const a = r() * 6.28, b = r() * 1.4, d = 40 + r() * 20; est.cube(Math.cos(a) * Math.cos(b) * d, Math.sin(b) * d - 5, Math.sin(a) * Math.cos(b) * d - 10, 0.15 + r() * 0.15, 0xffffff); }
  root.add(est.build());
  // chão: plataforma de nuvem onde a Emma está
  const nuv = new Batch({ radius: 0.25 });
  for (let i = 0; i < 40; i++) nuv.cube((r() - 0.5) * 9, -0.4 + r() * 0.3, 2 + (r() - 0.5) * 5, 1.2 + r(), 0xe8e4f4);
  root.add(nuv.build());
  // coração voxel com o buraco em forma de cruz
  const cor = new Batch({ radius: 0.04 });
  const furo = (x, y) => (Math.abs(x) <= 1 && y >= -4 && y <= 4) || (Math.abs(y - 1.5) <= 1 && Math.abs(x) <= 3);
  for (let x = -9; x <= 9; x++) for (let y = -9; y <= 8; y++) {
    const X = x / 8, Y = y / 8 + 0.15;
    const dentro = Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y < 0;
    if (!dentro || furo(x, y)) continue;
    for (let z = -1; z <= 1; z++) cor.add(x * 0.4, y * 0.4, z * 0.4, 0.4, 0.4, 0.4, jitter(z === 1 ? 0xe0303a : 0xb8202a, r, 0.06));
  }
  const coracao = new THREE.Group();
  coracao.add(cor.build());
  // borda dourada do espaço vazio (brilho suave)
  const borda = new Batch({ radius: 0.02, emissive: 0xffc860, emissiveIntensity: 0.35 });
  for (let x = -4; x <= 4; x++) for (let y = -5; y <= 6; y++) if (!furo(x, y) && (furo(x + 1, y) || furo(x - 1, y) || furo(x, y + 1) || furo(x, y - 1))) borda.add(x * 0.4, y * 0.4, 0.62, 0.4, 0.4, 0.06, 0xffd890);
  coracao.add(borda.build());
  coracao.position.set(0, 5.2, -4);
  root.add(coracao);
  const luzC = new THREE.PointLight(0xff6070, 8, 14, 1.4); luzC.position.set(0, 5, -1); root.add(luzC);
  // coisas que tentam preencher o espaço
  const coisas = [];
  const mk = (partes) => { const g = new THREE.Group(); partes.forEach(([sx, sy, sz, c, x = 0, y = 0, z = 0, e = 0]) => { const b = box(sx, sy, sz, c, { radius: 0.04, emissive: e ? c : 0, emissiveIntensity: e }); b.position.set(x, y, z); g.add(b); }); root.add(g); coisas.push(g); return g; };
  mk([[0.5, 0.9, 0.08, 0x222228], [0.42, 0.72, 0.02, 0x4ab8f0, 0, 0.02, 0.05, 0.6]]); // celular
  mk([[1.0, 0.4, 0.3, 0x3a3a48], [0.2, 0.2, 0.1, 0xd84a4a, 0.25, 0.05, 0.17], [0.2, 0.2, 0.1, 0x4ad84a, -0.25, 0.05, 0.17]]); // controle
  mk([[0.5, 0.15, 0.5, 0xc8a030, 0, -0.4], [0.15, 0.4, 0.15, 0xe8b840, 0, -0.15], [0.6, 0.5, 0.6, 0xf0c440, 0, 0.3]]); // troféu
  mk([[0.5, 0.12, 0.5, 0xf2c94a, 0, 0], [0.5, 0.12, 0.5, 0xf2c94a, 0.05, 0.13], [0.5, 0.12, 0.5, 0xf2c94a, -0.04, 0.26]]); // moedas
  mk([[0.7, 0.6, 0.7, 0x8a4ad8], [0.72, 0.1, 0.12, 0xf2c94a, 0, 0.1], [0.12, 0.62, 0.72, 0xf2c94a, 0, 0]]); // presente
  const emma = criar(THREE, kit, "emma");
  root.add(emma.root);
  root.add(new THREE.HemisphereLight(0xb8b0ff, 0x2a2050, 1.1));
  const key = new THREE.DirectionalLight(0xffe8f0, 1.8); key.position.set(-3, 6, 8); root.add(key);

  let M = { nada: null };
  let C = { inicio: 0, fim: 10 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tn = marcos?.nada ?? M.nada ?? C.inicio + (C.fim - C.inicio) * 0.55;
    coracao.position.y = 5.2 + Math.sin(t * 1.2) * 0.12;
    coracao.rotation.y = Math.sin(t * 0.5) * 0.12;
    const bate = 1 + Math.max(0, Math.sin(t * 5)) * 0.03;
    coracao.scale.setScalar(bate);
    // cada coisa voa até o espaço, bate e cai girando
    coisas.forEach((g, i) => {
      const t0 = tn + 0.2 + i * 1.1;
      const k = clamp01((t - t0) / 0.7), q = clamp01((t - t0 - 0.7) / 1.0);
      g.visible = t > t0 - 0.05 && q < 1;
      const de = v3((i % 2 ? 1 : -1) * 4.5, 1.5 + i * 0.3, 1.5), alvo = v3(0, 5.6, -3.2);
      const p = de.clone().lerp(alvo, ease.out ? ease.out(k) : k);
      if (q > 0) p.add(v3((i % 2 ? -1 : 1) * q * 2, -q * q * 6, q * 1.5));
      g.position.copy(p);
      g.rotation.set(q * 6, t * 0.8 + i, q * 4);
    });
    emma.root.position.set(-0.6, 0, 2.2);
    emma.root.rotation.y = Math.PI + 0.2;
    const olha = smooth(tn, tn + 0.5, t);
    emma.pose(t, { bracos: { lx: -0.2, lz: 0.15, le: 0, rx: -0.2 - 0.9 * (1 - olha) * smooth(C.inicio + 1, C.inicio + 2, t), rz: -0.15, re: 0 }, cabeca: { pitch: -0.45 }, expr: { smile: 0.1, triste: 0.5 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { nada: marcos?.nada ?? null };
    const tn = M.nada ?? inicio + (fim - inicio) * 0.55;
    return [
      // de trás da Emma, olhando o coração enorme no céu
      { inicio, fim: inicio + (tn - inicio) * 0.5, fn: plano(THREE, [3.0, 1.6, 8.5], [2.6, 1.9, 7.7], [-0.4, 3.6, -3], [-0.4, 4.0, -3], 50) },
      // de frente para o coração: o espaço em forma de cruz brilhando
      { inicio: inicio + (tn - inicio) * 0.5, fim: tn, fn: plano(THREE, [0.6, 5.4, 7.5], [0.3, 5.3, 6.4], [0, 5.3, -4], [0, 5.3, -4], 40) },
      // as coisas tentando encaixar e caindo
      { inicio: tn, fim, fn: plano(THREE, [2.6, 4.0, 8.5], [2.0, 4.2, 7.8], [0, 4.2, -2.5], [0, 4.4, -2.5], 48) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 3, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.05 };
}
