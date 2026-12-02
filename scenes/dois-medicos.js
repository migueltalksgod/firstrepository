// O médico de verdade avisa os pacientes; do outro lado da rua, o "assassino
// disfarçado de médico" sorri na porta da clínica escura (cena leve, sem violência).
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "dois-medicos", nome: "O médico e o impostor", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(616);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x7aa8e0, horizonte: 0xf0e0d0 }));
  root.add(chao(kit, { de: -16, ate: 16, deZ: -10, ateZ: 10, f: (x, z) => (Math.abs(z) < 2 ? 0x9a9aa2 : z < 0 ? 0xc8c0b4 : 0x7cb85a) }));
  const b = new Batch({ radius: 0.04 });
  // clínica boa (clara, cruz verde) à esquerda
  for (let x = -10; x <= -3; x++) for (let y = 0; y < 5; y++) {
    const jan = y >= 1 && y <= 2 && (x === -9 || x === -8 || x === -5 || x === -4);
    const porta = (x === -7 || x === -6) && y < 2;
    if (porta) continue;
    b.add(x, y + 0.5, -4, 1, 1, 1, jan ? 0xbfe4ff : jitter(0xf6f4ee, r, 0.02));
  }
  for (const [x, y] of [[-6.5, 4.0], [-6.5, 3.4], [-6.5, 4.6], [-7.1, 4.0], [-5.9, 4.0]]) b.add(x, y + 0.2, -3.45, 0.6, 0.6, 0.2, 0x3aa85a);
  // clínica falsa (escura, letreiro roxo) à direita
  for (let x = 3; x <= 10; x++) for (let y = 0; y < 5; y++) {
    const jan = y >= 1 && y <= 2 && (x === 4 || x === 9);
    const porta = (x === 6 || x === 7) && y < 2;
    if (porta) continue;
    b.add(x, y + 0.5, -4, 1, 1, 1, jan ? 0x3a2a4a : jitter(0x4a4a58, r, 0.04));
  }
  b.add(6.5, 1.0, -4.3, 2, 2, 0.4, 0x120c18);
  for (const [x, y] of [[6.0, 4.0], [7.0, 4.0], [6.5, 4.5], [6.5, 3.5]]) b.add(x, y + 0.2, -3.45, 0.6, 0.6, 0.2, 0x8a4ab0);
  root.add(b.build());
  const neon = new THREE.PointLight(0xb070ff, 4, 6, 1.5);
  neon.position.set(6.5, 3.5, -2.8);
  root.add(neon);

  const bom = criar(THREE, kit, "medico");
  const mau = criar(THREE, kit, "impostor");
  const fila = ["povo1", "povo2", "povo3", "povo4"].map((n, i) => criar(THREE, kit, n, { semente: 200 + i }));
  root.add(bom.root, mau.root, ...fila.map((f) => f.root));
  luzes(THREE, root, { ceuCor: 0xeef4ff, chaoCor: 0x8a8a7a, hemi: 1.2, solCor: 0xfff0dc, sol: 2.2, pos: [-4, 9, 9], area: 14 });

  let C = { inicio: 0, fim: 9 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const avisa = smooth(0.45, 0.55, u);
    // fila de pacientes andando para a clínica falsa; quando o médico avisa, param e olham
    fila.forEach((f, i) => {
      const anda = ease.inOut(smooth(0.0, 0.55, u));
      const x = -2.5 + i * -1.4 + anda * 5.5;
      f.root.position.set(x, 0, 0.6 + (i % 2) * 0.5);
      const vira = smooth(0.55, 0.7, u);
      f.root.rotation.y = Math.PI / 2 - vira * (Math.PI * 0.85);
      f.pose(t + i, { andar: anda > 0.01 && anda < 0.99 && vira < 0.1 ? 0.8 : 0, fase: t * 1.1 + i * 0.3, expr: { smile: 0.4 * (1 - vira), susto: vira * 0.6 } });
    });
    bom.root.position.set(-6.0 + avisa * 1.6, 0, -1.8 + avisa * 1.2);
    bom.root.rotation.y = 0.6;
    bom.pose(t, {
      andar: avisa > 0.02 && avisa < 0.98 ? 1 : 0, fase: t * 2,
      bracos: { lx: -0.1 - 2.6 * avisa + Math.sin(t * 9) * 0.25 * avisa, lz: 0.3 * avisa + 0.1, le: 0, rx: -0.1 - 1.4 * avisa, rz: -0.1, re: 0 },
      expr: { susto: avisa * 0.6, aberta: avisa * 0.5, smile: 0.3 * (1 - avisa) },
    });
    mau.root.position.set(6.5, 0, -2.8);
    mau.root.rotation.y = -0.4;
    mau.pose(t, {
      bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.9, rz: -0.6, re: 0 }, // convida com o braço
      cabeca: { yaw: Math.sin(t * 0.8) * 0.1 },
      expr: { smile: 0.9, fechados: 0.35, bravo: 0.25 },
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.5, 7.5, 21], [-1.2, 6.5, 19], [-0.5, 2.0, -2], [-0.3, 2.0, -2], 46) },
      { de: 0.28, fn: plano(THREE, [3.6, 3.4, 2.4], [3.9, 3.3, 1.8], [6.5, 3.0, -2.8], [6.5, 3.1, -2.8], 40) },
      { de: 0.5, fn: plano(THREE, [-2.0, 3.0, 5.4], [-2.3, 3.0, 4.8], [-4.6, 2.6, -0.8], [-4.4, 2.7, -0.6], 40) },
      { de: 0.74, fn: plano(THREE, [1.0, 3.6, 9.5], [0.6, 3.4, 8.6], [0, 1.8, 0], [0, 1.8, 0], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
