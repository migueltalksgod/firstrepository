// "Para o Vitor eu não adiei: resolvi de uma vez por todas."
// Jardim luminoso sobre nuvens; Vitor, feliz e em paz, corre até Jesus e o abraça.
import { ceu, luzes, criar, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "vitor-ceu", nome: "Vitor em paz com Jesus", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease } = kit;
  const root = new THREE.Group();
  const r = rng(303);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x9fc8f4, horizonte: 0xfff4d8 }));

  // ilha de grama clarinha com caminho dourado
  const g = new Batch({ radius: 0.04 });
  for (let x = -12; x <= 12; x++)
    for (let z = -12; z <= 8; z++) {
      if (Math.hypot(x / 12, (z + 2) / 10) > 1) continue;
      const caminho = Math.abs(x - Math.sin(z * 0.4) * 0.6) < 1.1;
      g.add(x, -0.25, z, 1, 0.5, 1, caminho ? jitter(0xf2d68a, r, 0.05) : jitter(0x8ad86a, r, 0.06));
    }
  root.add(g.build());
  root.add(flores(kit, 140, { x0: -11, x1: 11, z0: -11, z1: 7, semente: 31, cores: [0xffffff, 0xffd6e8, 0xfff2a0, 0xd8c8ff], evitar: (x, z) => Math.abs(x) < 1.6 }));
  // nuvens voxel ao redor
  const nuv = new Batch({ radius: 0.2, emissive: 0x332f28 });
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.28, d = 13 + r() * 12;
    const cx = Math.cos(a) * d, cz = Math.sin(a) * d - 4, cy = -2 + r() * 5;
    for (let k = 0; k < 7; k++) nuv.cube(cx + (r() - 0.5) * 3, cy + (r() - 0.5) * 0.8, cz + (r() - 0.5) * 2, 1.2 + r() * 1.2, 0xffffff);
  }
  root.add(nuv.build());
  // árvores de flores brancas
  const arv = new Batch({ radius: 0.05 });
  for (const [x, z] of [[-6, -6], [6, -7], [-8, 1], [8, 0]]) {
    for (let k = 0; k < 5; k++) arv.add(x, k * 0.45 + 0.22, z, 0.45, 0.45, 0.45, 0x9a6a4a);
    for (let a = -2; a <= 2; a++) for (let b = -1; b <= 2; b++) for (let c = -2; c <= 2; c++)
      if (Math.hypot(a, b, c) < 2.4) arv.cube(x + a * 0.45, 2.9 + b * 0.45, z + c * 0.45, 0.46, r() < 0.3 ? 0xffd6e8 : 0xfff8f0);
  }
  root.add(arv.build());

  const jesus = criar(THREE, kit, "jesus");
  const vitor = criar(THREE, kit, "vitor");
  root.add(jesus.root, vitor.root);
  luzes(THREE, root, { ceuCor: 0xfffaf0, chaoCor: 0xd8e8c0, hemi: 1.5, solCor: 0xfff4e0, sol: 2.2, pos: [-4, 9, 10], area: 12 });

  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    const corre = ease.inOut(smooth(0.22, 0.6, u));
    const abraco = smooth(0.58, 0.66, u);
    const abre = smooth(0.15, 0.3, u);

    jesus.root.position.set(0, 0, -5.2);
    jesus.root.rotation.y = 0;
    jesus.pose(t, {
      bracos: abraco > 0.5
        ? { lx: -1.25, lz: -0.35, le: 0, rx: -1.25, rz: 0.35, re: 0 } // abraça
        : { lx: -0.4 * abre, lz: 0.1 + 0.9 * abre, le: 0, rx: -0.4 * abre, rz: -0.1 - 0.9 * abre, re: 0 },
      lean: 0.18 * abraco,
      cabeca: { pitch: 0.3 * abraco },
      expr: { smile: 0.8 + 0.2 * abraco, fechados: 0.6 * abraco },
    });
    // Vitor olha ao redor maravilhado, depois corre e abraça
    vitor.root.position.set(Math.sin(u * 3) * 0.2 * (1 - corre), 0, 1.5 - corre * 5.85);
    vitor.root.rotation.y = Math.sin(t * 1.5) * 0.5 * (1 - smooth(0.16, 0.24, u)) + Math.PI * smooth(0.16, 0.24, u);
    vitor.pose(t, {
      andar: corre > 0.01 && corre < 0.99 ? 1.2 : 0, fase: t * 2.4,
      bracos: abraco > 0.5 ? { lx: -1.2, lz: -0.3, le: 0, rx: -1.2, rz: 0.3, re: 0 } : { lx: -0.2, lz: 0.4 * (1 - corre), le: 0, rx: -0.2, rz: -0.4 * (1 - corre), re: 0 },
      cabeca: { pitch: -0.25 * (1 - corre) - 0.3 * abraco, yaw: 0 },
      expr: { smile: 1, aberta: 0.35, fechados: 0.7 * abraco },
    });
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // 1. Vitor maravilhado no jardim (de frente)
      { de: 0, fn: plano(THREE, [1.5, 2.8, 8.4], [1.2, 2.7, 7.6], [0, 1.8, 1.5], [0, 1.9, 1.4], 40) },
      // 2. aberto: ele corre pelo caminho até Jesus
      { de: 0.24, fn: plano(THREE, [-6.5, 4.2, 5.5], [-6.0, 4.0, 4.0], [0, 2.0, -2.0], [0, 2.2, -3.5], 44) },
      // 3. o abraço (perto, de lado)
      { de: 0.62, fn: plano(THREE, [8.2, 3.5, -2.6], [7.4, 3.4, -3.1], [0, 2.3, -4.7], [0, 2.4, -4.7], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
