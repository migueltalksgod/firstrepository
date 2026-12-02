// Base do pátio da escola (usada por escola-vitor, escola-john e escola-amigos).
// Prédio da escola ao fundo, pátio de cimento, canteiro de grama, árvore,
// banco, crianças (figurantes) passeando. Cada variante define a coreografia.
import { ceu, chao, luzes, arvore, flores, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export function montarPatio(THREE, kit, { tarde = false } = {}) {
  const { Batch, box, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(404);
  const ceuM = ceu(THREE, tarde ? { topo: 0x6a8fd8, horizonte: 0xffc58a } : { topo: 0x6fb2f2, horizonte: 0xd8ecff });
  root.add(ceuM);

  // chão: cimento do pátio perto do prédio, grama na frente
  root.add(chao(kit, { de: -16, ate: 16, deZ: -9, ateZ: 12, s: 1, f: (x, z) => (z < 1.5 ? (Math.abs(x) % 4 === 0 || z % 4 === 0 ? 0xb9b4ac : 0xcfcac2) : 0x7cc25a) }));
  // calçadinha de grama irregular
  root.add(flores(kit, 60, { x0: -14, x1: 14, z0: 3, z1: 11, semente: 12, evitar: (x, z) => Math.abs(x) < 3 && z < 6 }));

  // prédio da escola (fachada voltada para +z)
  const pred = new Batch({ radius: 0.04 });
  const Z = -8;
  for (let x = -14; x <= 14; x += 1)
    for (let y = 0; y < 7; y += 1) {
      const janela = y >= 2 && y <= 3 && (((x + 14) % 4) === 1 || ((x + 14) % 4) === 2);
      const janela2 = y >= 5 && y <= 5 && (((x + 14) % 4) === 1 || ((x + 14) % 4) === 2);
      const porta = Math.abs(x) <= 1 && y < 3;
      if (porta) continue;
      const cor = janela || janela2 ? 0x9fd0f0 : y === 0 || y === 6 ? 0xb06a4a : jitter(0xf0dcb4, r, 0.04);
      pred.add(x, y + 0.5, Z, 1, 1, 1, cor);
    }
  // telhado e porta
  for (let x = -15; x <= 15; x += 1) pred.add(x, 7.3, Z + 0.3, 1, 0.6, 1.8, 0xc0553a);
  pred.add(0, 1.5, Z - 0.2, 3, 3, 0.6, 0x6b4a2e);
  pred.add(0, 3.4, Z + 0.3, 3.6, 0.3, 1, 0xc0553a);
  // relógio/escudo da escola (círculo de voxels) acima da porta
  for (let a = 0; a < 16; a++) pred.cube(Math.cos((a / 16) * 6.283) * 0.7, 4.8 + Math.sin((a / 16) * 6.283) * 0.7, Z + 0.55, 0.28, 0x3a5fa8);
  pred.add(0, 4.8, Z + 0.52, 1.1, 1.1, 0.1, 0xffffff);
  root.add(pred.build());

  // cesta de basquete, árvores, cerca
  const quadra = new Batch({ radius: 0.03 });
  quadra.add(9, 2, -5, 0.2, 4, 0.2, 0x555b66);
  quadra.add(9, 4.2, -4.8, 1.6, 1.1, 0.12, 0xffffff);
  quadra.add(9, 3.8, -4.4, 0.7, 0.08, 0.7, 0xe0662a);
  for (let x = -16; x <= 16; x += 1.2) quadra.add(x, 0.6, 11.5, 0.15, 1.2, 0.15, 0xf2efe8);
  quadra.add(0, 1.0, 11.5, 32, 0.12, 0.12, 0xf2efe8);
  quadra.add(0, 0.5, 11.5, 32, 0.12, 0.12, 0xf2efe8);
  root.add(quadra.build());
  root.add(arvore(kit, -6.5, -2.5, { esc: 1.1, semente: 21 }));
  root.add(arvore(kit, 7, 4.5, { esc: 1.2, semente: 22 }));
  root.add(arvore(kit, -11, 5, { esc: 1.3, semente: 23 }));

  // banco do pátio (assento a 0.62 de altura, como o banquinho da ilha)
  const banco = new Batch({ radius: 0.04 });
  for (let i = -6; i <= 6; i++) banco.add(i * 0.25, 0.56, -1.0, 0.25, 0.12, 0.9, jitter(0xb8743e, r, 0.05));
  for (let i = -6; i <= 6; i++) banco.add(i * 0.25, 1.25, -1.48, 0.25, 0.7, 0.1, jitter(0xb8743e, r, 0.05));
  for (const x of [-1.4, 1.4]) for (const z of [-1.35, -0.65]) banco.add(x, 0.25, z, 0.14, 0.5, 0.14, 0x555b66);
  root.add(banco.build());

  const L = luzes(THREE, root, tarde
    ? { ceuCor: 0xffe0c0, chaoCor: 0x6a7a50, hemi: 1.1, solCor: 0xffc88a, sol: 2.4, pos: [-6, 6, 9], area: 14 }
    : { ceuCor: 0xe6f0ff, chaoCor: 0x6a7a50, hemi: 1.25, solCor: 0xfff2dc, sol: 2.3, pos: [-5, 10, 9], area: 14 });

  // figurantes ao fundo (andam de um lado para o outro ou conversam)
  const extras = [];
  const roteiros = [
    ["aluno2", [-9, -5.5], [-3, -5.5], 0.18],
    ["aluno3", [4, -6], [10, -4], 0.14],
    ["aluno6", [-12, -3], [-12, -3], 0],
    ["aluno7", [-11, -3.4], [-11, -3.4], 0],
    ["aluno9", [12, 2], [5, -2], 0.12],
    ["aluno4", [3, -6.5], [3, -6.5], 0],
  ];
  for (const [nome, a, b, vel] of roteiros) {
    const bo = criar(THREE, kit, nome);
    root.add(bo.root);
    extras.push({ bo, a, b, vel, nome });
  }
  function atualizarExtras(t) {
    extras.forEach((e, i) => {
      if (!e.vel) {
        // conversando: viram um para o outro
        e.bo.root.position.set(e.a[0], 0, e.a[1]);
        e.bo.root.rotation.y = i % 2 ? -1.2 : 1.2;
        e.bo.pose(t, { cabeca: { yaw: Math.sin(t * 0.7 + i) * 0.2 }, expr: { smile: 0.6, aberta: Math.max(0, Math.sin(t * 6 + i)) * 0.3 } });
        return;
      }
      const dist = Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1]);
      const ida = (t * e.vel * 3) / dist;
      const k = ida % 2 < 1 ? ida % 1 : 1 - (ida % 1);
      const sentido = ida % 2 < 1 ? 1 : -1;
      e.bo.root.position.set(e.a[0] + (e.b[0] - e.a[0]) * k, 0, e.a[1] + (e.b[1] - e.a[1]) * k);
      e.bo.root.rotation.y = Math.atan2((e.b[0] - e.a[0]) * sentido, (e.b[1] - e.a[1]) * sentido);
      e.bo.pose(t, { andar: 1, fase: t * e.vel * 3 * 1.4, expr: { smile: 0.5 } });
    });
  }
  return { root, atualizarExtras, luz: L, extras };
}

export { criar, planosProporcionais, plano };
