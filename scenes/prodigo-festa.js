// Ep8: "Longe do pai ele achou que podia fazer o que quisesse, e gastou toda a herança…"
// Noite numa cidade: o filho dá uma festa — lanternas coloridas, mesa com comida, amigos
// dançando, ele jogando moedas para o alto. Moedas vão acabando; os amigos vão embora.
// [acao: porcos] -> dia nublado num chiqueiro: ele, sujo, cuidando dos porcos.
import { ceu, chao, luzes, criar, plano } from "../engine/lib/cenario.js";
import { montarChiqueiro } from "./porcos.js";

export const perfil = { id: "prodigo-festa", nome: "A festa e o chiqueiro", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(818);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // --- festa (à esquerda do mundo, x < 0) ---
  const festa = new THREE.Group();
  root.add(festa);
  festa.add(ceu(THREE, { topo: 0x1a1a4a, horizonte: 0x6a3a6a }));
  festa.add(chao(kit, { de: -12, ate: 12, deZ: -12, ateZ: 10, s: 1, f: (x, z, rr) => (rr() < 0.2 ? 0x7a5a4a : 0x8a6a5a) }));
  const b = new Batch({ radius: 0.04 });
  b.add(0, 0.6, -1.5, 5, 0.2, 1.6, 0x8a5a34);
  for (const x of [-2.2, 2.2]) b.add(x, 0.3, -1.5, 0.2, 0.6, 1.4, 0x6a4a2a);
  for (let k = 0; k < 14; k++) b.cube(-2.2 + k * 0.34, 0.85, -1.5 + (k % 2 ? 0.3 : -0.3), 0.28, [0xd8453a, 0xf2c94a, 0x8ac83a, 0xe8b46a, 0x9a3a8a][k % 5]);
  for (let i = 0; i < 6; i++) for (let y = 0; y < 5; y++) b.add(-10 + i * 4, y + 0.5, -7, 3.6, 1, 2, jitter(0x5a4a5a, r, 0.05));
  festa.add(b.build());
  const lant = new Batch({ radius: 0.05, emissive: 0xffffff, emissiveIntensity: 0.9 });
  for (let i = 0; i < 12; i++) lant.cube(-5 + i * 0.9, 4 + Math.sin(i) * 0.3, -3, 0.35, [0xff6a6a, 0xffd06a, 0x6affb0, 0x6ab0ff][i % 4]);
  festa.add(lant.build());
  const filhoF = criar(THREE, kit, "filho");
  const amigos = ["povo2", "povo4", "povo3", "povo1"].map((n, i) => criar(THREE, kit, n, { semente: 830 + i }));
  festa.add(filhoF.root, ...amigos.map((a) => a.root));
  const moedas = [];
  for (let i = 0; i < 14; i++) { const m = box(0.18, 0.05, 0.18, 0xf2c94a, { radius: 0.03, emissive: 0x6a4a00 }); festa.add(m); moedas.push(m); }
  festa.add(new THREE.HemisphereLight(0xb8a0ff, 0x3a2a3a, 1.1));
  const pf = new THREE.PointLight(0xffb070, 18, 14, 1.3); pf.position.set(0, 4, 1); festa.add(pf);
  // --- chiqueiro (mundo separado, deslocado em x) ---
  const chq = montarChiqueiro(THREE, kit);
  chq.root.position.x = 60;
  root.add(chq.root);
  const filhoP = criar(THREE, kit, "filhoSujo");
  chq.root.add(filhoP.root);

  let M = { porcos: null };
  let C = { inicio: 0, fim: 10 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tp = marcos?.porcos ?? M.porcos ?? C.inicio + (C.fim - C.inicio) * 0.6;
    const u = clamp01((t - C.inicio) / Math.max(0.5, tp - C.inicio));
    festa.visible = t < tp - 0.02;
    chq.root.visible = !festa.visible;
    // festa: dança e moedas voando; perto do fim, os amigos vão embora e ele fica sozinho
    const vaoEmbora = smooth(0.7, 1, u);
    filhoF.root.position.set(0, Math.max(0, Math.sin(t * 7)) * 0.15 * (1 - vaoEmbora), 1);
    filhoF.root.rotation.y = 0.2;
    filhoF.pose(t, { bracos: { lx: -2.6 * (1 - vaoEmbora) - 0.1, lz: 0.3, le: 0, rx: -2.6 * (1 - vaoEmbora) - 0.1, rz: -0.3, re: 0 }, cabeca: { pitch: -0.2 * (1 - vaoEmbora) + 0.35 * vaoEmbora }, expr: { smile: 1 - 1.3 * vaoEmbora, aberta: 0.4 * (1 - vaoEmbora), triste: vaoEmbora } });
    amigos.forEach((a, i) => {
      const ang = (i / amigos.length) * Math.PI * 2 + t * 0.4;
      const R = 2.4 + vaoEmbora * 8;
      a.root.position.set(Math.sin(ang) * R, Math.max(0, Math.sin(t * 7 + i)) * 0.15 * (1 - vaoEmbora), 1 + Math.cos(ang) * R);
      a.root.rotation.y = vaoEmbora > 0.05 ? ang : ang + Math.PI;
      a.pose(t + i, { andar: vaoEmbora > 0.05 ? 1 : 0, fase: t * 1.6, bracos: { lx: -2.4 * (1 - vaoEmbora), lz: 0.3, le: 0, rx: -2.4 * (1 - vaoEmbora), rz: -0.3, re: 0 }, expr: { smile: 0.9, aberta: 0.3 } });
    });
    moedas.forEach((m, i) => {
      const k = ((t * 0.9 + i * 0.13) % 1);
      m.visible = u < 0.7 - i * 0.03;
      m.position.set(Math.sin(i * 2.3) * 1.5, 3 + 2 * Math.sin(k * Math.PI) - k * 3, 1 + Math.cos(i * 1.7) * 1.2);
      m.rotation.set(t * 4 + i, t * 3, 0);
    });
    // chiqueiro
    chq.atualizar(t);
    filhoP.root.position.set(0.5, 0, 1.5);
    filhoP.root.rotation.y = -0.4 + Math.sin(t * 0.5) * 0.3;
    filhoP.pose(t, { andar: 0.3, fase: t * 0.6, lean: 0.2, bracos: { lx: -0.6, lz: 0.1, le: 0, rx: -0.6, rz: -0.1, re: 0 }, cabeca: { pitch: 0.3 }, expr: { triste: 1, smile: 0 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { porcos: marcos?.porcos ?? null };
    const tp = M.porcos ?? inicio + (fim - inicio) * 0.6;
    const D = tp - inicio;
    return [
      { inicio, fim: inicio + D * 0.5, fn: plano(THREE, [-3.0, 8.0, 14], [-2.6, 7.4, 12.5], [0, 2.0, 0], [0, 2.2, 0], 46) },
      { inicio: inicio + D * 0.5, fim: tp, fn: plano(THREE, [2.5, 3.6, 10.0], [2.2, 3.5, 9.0], [0, 2.5, 1], [0, 2.6, 1], 40) },
      { inicio: tp, fim, fn: plano(THREE, [60 + 6, 4.5, 11], [60 + 5, 4.2, 10], [60 + 0.5, 1.8, 1], [60 + 0.5, 2.0, 1], 42) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
