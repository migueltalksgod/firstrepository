// "Pelo vasto mar que eu abri para o meu povo atravessar": paredes de água dos
// dois lados, o povo andando pelo chão seco, Moisés à frente com o cajado erguido.
import { ceu, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "mar-aberto", nome: "O mar aberto", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(919);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x3a5aa8, horizonte: 0xffb070 }));
  // leito seco (areia molhada) e paredes de água de voxels
  const g = new Batch({ radius: 0.04 });
  for (let x = -3; x <= 3; x++) for (let z = -40; z <= 12; z++) g.add(x, -0.25, z, 1, 0.5, 1, jitter(0xc8a878, r, 0.06));
  root.add(g.build());
  const agua = new Batch({ radius: 0.06, emissive: 0x0a2a4a, emissiveIntensity: 0.6 });
  for (const lado of [-1, 1])
    for (let z = -40; z <= 12; z++)
      for (let y = 0; y < 9; y++)
        for (let k = 0; k < 3; k++) {
          const x = lado * (3.8 + k + (y > 6 ? (y - 6) * 0.3 : 0)) + Math.sin(z * 0.5 + y) * 0.15;
          const c = y === 8 ? 0xe8f6ff : jitter(k === 0 ? 0x3a8ad8 : 0x2a6ab8, r, 0.08);
          agua.cube(x, y + 0.5, z, 1.02, c);
        }
  const aguaM = agua.build();
  aguaM.material.transparent = true;
  aguaM.material.opacity = 0.92;
  root.add(aguaM);
  // peixinhos dentro da parede
  for (let i = 0; i < 10; i++) {
    const p = box(0.4, 0.2, 0.15, 0xf2a03a, { radius: 0.05 });
    p.position.set((i % 2 ? 1 : -1) * 3.35, 1.5 + (i % 4), -6 - i * 2.5);
    p.rotation.y = Math.PI / 2;
    root.add(p);
  }
  const moises = criar(THREE, kit, "moises");
  const cajado = box(0.14, 3.4, 0.14, 0x6a4a2a, { radius: 0.04 });
  cajado.position.y = 1.1;
  moises.bracos[1].segura.add(cajado);
  root.add(moises.root);
  const povo = ["hebreu1", "hebreu2", "hebreu3", "menino", "mae", "hebreu1", "hebreu2", "hebreu3", "menino", "hebreu2"].map((n, i) => {
    const b = criar(THREE, kit, n, { semente: 300 + i });
    root.add(b.root);
    return b;
  });
  luzes(THREE, root, { ceuCor: 0xffe0c8, chaoCor: 0x8a7a5a, hemi: 1.2, solCor: 0xffd8a8, sol: 2.2, pos: [-3, 10, 14], area: 16 });

  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const andar = (t - C.inicio) * 1.1;
    moises.root.position.set(0, 0, 2 + andar);
    moises.pose(t, {
      andar: 0.6, fase: andar * 0.7,
      bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -2.6, rz: -0.15, re: 0 },
      cabeca: { pitch: -0.1 }, expr: { smile: 0.5 },
    });
    povo.forEach((b, i) => {
      const fila = Math.floor(i / 2), lado = i % 2 ? 1 : -1;
      b.root.position.set(lado * 1.1 + Math.sin(i) * 0.2, 0, -1.5 - fila * 2.2 + andar);
      b.pose(t + i, { andar: 0.7, fase: andar * 0.8 + i * 0.3, cabeca: { yaw: lado * 0.4 * Math.sin(t * 0.7 + i), pitch: -0.15 }, expr: { smile: 0.7, susto: 0.3 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    const z = (u) => 2 + u * (fim - inicio) * 1.1;
    return planosProporcionais([
      // do alto, olhando o corredor no mar
      { de: 0, fn: (t, u) => ({ pos: v3(0, 13, 14 + (t - inicio) * 1.1), alvo: v3(0, 0, -10 + (t - inicio) * 1.1), fov: 48 }) },
      // à frente de Moisés, de baixo, com as paredes de água
      { de: 0.5, fn: (t, u) => ({ pos: v3(1.6, 1.6, 9 + (t - inicio) * 1.1), alvo: v3(0, 3.0, 1.8 + (t - inicio) * 1.1), fov: 46 }) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
