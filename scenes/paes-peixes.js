// "Os cinco pães e dois peixes que se multiplicaram para alimentar 5.000 pessoas":
// encosta verde, multidão sentada, um menino entrega a cesta, Jesus abençoa e os
// cestos se enchem de pão e peixe.
import { ceu, chao, luzes, criar, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "paes-peixes", nome: "Pães e peixes", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.45, vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(1212);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6aa6e8, horizonte: 0xfff0d0 }));
  root.add(chao(kit, { de: -18, ate: 18, deZ: -18, ateZ: 10, f: (x, z, rr) => (rr() < 0.1 ? 0x8ac860 : 0x7cbf55) }));
  root.add(flores(kit, 80, { x0: -16, x1: 16, z0: -16, z1: 8, semente: 44 }));
  // lago ao fundo
  const lago = new Batch({ radius: 0.04 });
  for (let x = -18; x <= 18; x++) for (let z = -30; z <= -20; z++) lago.add(x, -0.3, z, 1, 0.3, 1, jitter(0x4a9ae0, r, 0.05));
  root.add(lago.build());
  // cestos que se enchem
  const cestos = [];
  for (let i = 0; i < 5; i++) {
    const g = new THREE.Group();
    const cesto = box(0.8, 0.45, 0.8, 0xb8844a, { radius: 0.1 });
    cesto.position.y = 0.22;
    g.add(cesto);
    const pilha = new Batch({ radius: 0.05 });
    for (let k = 0; k < 9; k++) pilha.add((r() - 0.5) * 0.5, 0.5 + (k % 3) * 0.14, (r() - 0.5) * 0.5, 0.32, 0.16, 0.22, k % 4 === 0 ? 0xc8d0d8 : 0xe0a858, r() * 3);
    const pm = pilha.build();
    g.add(pm);
    g.userData.pilha = pm;
    g.position.set(-3 + i * 1.5, 0, 0.2 + (i % 2) * 0.6);
    root.add(g);
    cestos.push(g);
  }
  const jesus = criar(THREE, kit, "jesus");
  const menino = criar(THREE, kit, "menino");
  root.add(jesus.root, menino.root);
  const cestoMenino = box(0.6, 0.35, 0.5, 0xb8844a, { radius: 0.08 });
  root.add(cestoMenino);
  // multidão sentada
  const nomes = ["hebreu1", "hebreu2", "hebreu3", "mae", "menino", "marta", "maria", "adao"];
  const gente = [];
  for (let i = 0; i < 24; i++) {
    const b = criar(THREE, kit, nomes[i % nomes.length], { semente: 400 + i, escala: 0.9 });
    const fila = Math.floor(i / 6), col = i % 6;
    b.root.position.set(-6 + col * 2.4 + (fila % 2) * 1.2, 0.05, 3.5 + fila * 2.0);
    b.root.rotation.y = Math.PI + (col - 2.5) * 0.12;
    root.add(b.root);
    gente.push(b);
  }
  luzes(THREE, root, { ceuCor: 0xfff4e0, chaoCor: 0x6a8a4a, hemi: 1.25, solCor: 0xfff0d0, sol: 2.3, pos: [-4, 10, 12], area: 16 });

  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const entrega = ease.inOut(smooth(0.05, 0.25, u));
    const abencoa = smooth(0.28, 0.4, u) * (1 - smooth(0.62, 0.7, u));
    const enche = smooth(0.42, 0.8, u);
    jesus.root.position.set(0, 0, -1.6);
    jesus.root.rotation.y = 0;
    jesus.pose(t, {
      bracos: abencoa > 0.05 ? { lx: -2.2 * abencoa - 0.1, lz: 0.2, le: 0, rx: -2.2 * abencoa - 0.1, rz: -0.2, re: 0 } : { lx: -1.1 * entrega, lz: -0.2 * entrega, le: 0, rx: -1.1 * entrega, rz: 0.2 * entrega, re: 0 },
      cabeca: { pitch: -0.5 * abencoa + 0.2 * (1 - abencoa) * entrega },
      expr: { smile: 0.8, fechados: 0.6 * abencoa },
    });
    menino.root.position.set(-0.8, 0, 0.6 - entrega * 0.8);
    menino.root.rotation.y = Math.PI;
    menino.pose(t, { bracos: { lx: -1.2 * (1 - smooth(0.25, 0.3, u)), lz: -0.2, le: 0, rx: -1.2 * (1 - smooth(0.25, 0.3, u)), rz: 0.2, re: 0 }, cabeca: { pitch: -0.3 }, expr: { smile: 1 } });
    const pc = u < 0.27 ? menino.bracos[0].segura.getWorldPosition(new THREE.Vector3()) : v3(0, 1.4, -0.9);
    cestoMenino.position.copy(pc).add(v3(-0.2, 0.05, 0));
    cestos.forEach((c, i) => {
      const k = clamp01(enche * 1.6 - i * 0.12);
      c.userData.pilha.scale.set(1, Math.max(0.001, k), 1);
      c.userData.pilha.visible = k > 0.01;
    });
    gente.forEach((b, i) => {
      b.pose(t + i, { sentado: true, bracos: enche > 0.7 && i % 3 === 0 ? { lx: -1.2, lz: -0.1, le: 0, rx: -0.15, rz: -0.1, re: 0 } : { lx: -0.15, lz: 0.1, le: 0, rx: -0.15, rz: -0.1, re: 0 }, cabeca: { yaw: Math.sin(t * 0.5 + i) * 0.2 }, expr: { smile: 0.4 + 0.6 * enche, susto: 0.4 * smooth(0.45, 0.6, u) * (1 - smooth(0.7, 0.8, u)) } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [3.4, 3.0, 2.6], [3.0, 3.0, 2.1], [-0.4, 2.0, -0.8], [-0.3, 2.2, -0.9], 42) },
      { de: 0.4, fn: plano(THREE, [2.4, 3.4, 3.0], [2.2, 3.4, 2.6], [-0.2, 2.6, -1.6], [-0.2, 2.8, -1.6], 44) },
      { de: 0.72, fn: plano(THREE, [0, 10, -10], [0, 9, -9], [0, 0.5, 4], [0, 0.5, 4], 48) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
