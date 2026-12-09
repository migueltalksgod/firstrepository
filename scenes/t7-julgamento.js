// Ep7b (novo): "Once, a thief was arrested and convicted. The sentence: death on a cross."
// Pátio de pedra à noite, com tochas. O ladrão sai de fininho com um saco; dois soldados aparecem e o
// seguram pelos braços (o saco cai e as moedas rolam). Depois, diante do juiz no alto da escadaria,
// o juiz se levanta e aponta para ele: o ladrão ergue o rosto, assustado, e baixa a cabeça.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "t7-julgamento", nome: "O ladrão é preso e julgado", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.2), vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(7101);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x0e1030, horizonte: 0x3a2a50 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -10, ateZ: 12, f: (x, z, rr) => jitter((x + z) % 2 ? 0x8a8278 : 0x7a7268, rr, 0.05) }));
  const b = new Batch({ radius: 0.05 });
  // muro do fundo com colunas
  for (let x = -12; x <= 12; x++) for (let y = 0; y < 7; y++) b.add(x, y + 0.5, -8, 1, 1, 1, jitter(0xb8a888, r, 0.05));
  for (const x of [-6, -2.5, 2.5, 6]) { for (let y = 0; y < 6; y++) b.add(x, y + 0.5, -6.6, 0.9, 1, 0.9, jitter(0xe0d4bc, r, 0.03)); b.add(x, 6.2, -6.6, 1.3, 0.4, 1.3, 0xe0d4bc); }
  // escadaria e plataforma do juiz
  for (let k = 0; k < 4; k++) b.add(0, k * 0.35 + 0.17, -4.2 - k * 0.5, 7, 0.35, 3 - k * 0.5 + 0.5, jitter(0xcfc4ae, r, 0.03));
  b.add(0, 1.6, -5.7, 1.6, 0.35, 1.0, 0x6a3a22); // cadeira do juiz
  b.add(0, 2.4, -6.15, 1.6, 1.6, 0.25, 0x6a3a22);
  // estandartes vermelhos
  for (const x of [-4.2, 4.2]) b.add(x, 4.4, -7.45, 1.4, 3.4, 0.1, 0xa82a2a);
  // tochas
  const tochas = [];
  for (const [x, z] of [[-6, -6.0], [6, -6.0], [-8, 2], [8, 2]]) {
    b.add(x, 1.4, z, 0.2, 2.8, 0.2, 0x4a3020);
    const fogo = box(0.35, 0.45, 0.35, 0xffb040, { radius: 0.08, emissive: 0xff8a20, emissiveIntensity: 2.5 }); fogo.position.set(x, 3.0, z); root.add(fogo);
    const pl = new THREE.PointLight(0xffa040, 6, 9, 1.4); pl.position.set(x, 3.3, z + 0.3); root.add(pl); tochas.push([fogo, pl]);
  }
  root.add(b.build());
  luzes(THREE, root, { ceuCor: 0x6a6aa8, chaoCor: 0x4a3a30, hemi: 0.9, solCor: 0xa8b0e8, sol: 0.8, pos: [-6, 9, 8], area: 12 });
  const frente = new THREE.PointLight(0xffd8a8, 5, 14, 1.3); frente.position.set(2, 4, 5); root.add(frente);
  const rostoL = new THREE.PointLight(0xffc890, 7, 8, 1.3); rostoL.position.set(1.2, 4.6, -2.6); root.add(rostoL);
  const ladrao = criar(THREE, kit, "ladrao");
  const s1 = criar(THREE, kit, "soldado"), s2 = criar(THREE, kit, "soldado", { semente: 791 });
  const juiz = criar(THREE, kit, "paiVelho", { semente: 7102 });
  root.add(ladrao.root, s1.root, s2.root, juiz.root);
  // saco de moedas
  const saco = box(0.45, 0.5, 0.4, 0x9a7a4a, { radius: 0.12 }); root.add(saco);
  const moedas = [];
  for (let i = 0; i < 7; i++) { const m = box(0.14, 0.04, 0.14, 0xf2c230, { radius: 0.02, emissive: 0x6a4a00, emissiveIntensity: 0.4 }); root.add(m); moedas.push(m); }
  let C = { inicio: 0, fim: 7 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    for (const [f, pl] of tochas) { const k = 1 + 0.05 * Math.sin(t * 7 + f.position.x); f.scale.set(1, k, 1); pl.intensity = 6 * k; }
    const julg = u > 0.36; // depois do corte: diante do juiz
    if (!julg) {
      const anda = smooth(0.0, 0.18, u), pego = smooth(0.17, 0.24, u);
      const x = 4.0 - 3.2 * anda;
      ladrao.root.position.set(x, 0, 2.2); ladrao.root.rotation.y = -Math.PI / 2 + 0.6 * pego;
      ladrao.pose(t, { andar: anda < 0.98 ? 0.8 : 0, fase: t * 1.6, lean: 0.25 * (1 - pego),
        bracos: { lx: -0.3 + 0.6 * pego, lz: 0.1 + 0.5 * pego, le: 0, rx: -0.5 * (1 - pego) + 0.3 * pego, rz: -0.1 - 0.5 * pego, re: 0 },
        cabeca: { yaw: -0.6 * (1 - pego) + 0.5 * pego, pitch: 0.1 }, expr: { smile: 0.3 * (1 - pego), susto: pego, triste: 0 } });
      const vem = smooth(0.1, 0.2, u);
      s1.root.position.set(x - 3.0 + 2.1 * vem, 0, 1.4); s1.root.rotation.y = Math.PI / 2 - 0.3;
      s2.root.position.set(x - 3.2 + 2.0 * vem, 0, 3.0); s2.root.rotation.y = Math.PI / 2 + 0.5;
      for (const s of [s1, s2]) s.pose(t, { andar: vem > 0.02 && vem < 0.98 ? 1 : 0, fase: t * 2, bracos: { lx: -1.1 * vem, lz: 0.2, le: 0, rx: -1.1 * vem, rz: -0.2, re: 0 }, expr: { smile: 0, bravo: 0.7 } });
      // o saco cai e as moedas se espalham
      const cai = smooth(0.18, 0.23, u);
      saco.position.set(x + 0.35, 1.6 * (1 - cai) + 0.25 * cai, 2.5); saco.rotation.z = 1.2 * cai;
      moedas.forEach((m, i) => { const a = i * 0.9, d = 0.2 + 0.9 * smooth(0.2, 0.3, u) * (0.5 + (i % 3) * 0.3); m.visible = cai > 0.5; m.position.set(x + 0.35 + Math.cos(a) * d, 0.03, 2.5 + Math.sin(a) * d); });
      juiz.root.position.set(0, -50, 0);
    } else {
      const levanta = smooth(0.55, 0.65, u), aponta = smooth(0.6, 0.7, u), ergue = smooth(0.62, 0.7, u) * (1 - smooth(0.85, 0.95, u));
      ladrao.root.position.set(0, 0, 0.4); ladrao.root.rotation.y = Math.PI;
      ladrao.pose(t, { bracos: { lx: 0.3, lz: 0.25, le: 0, rx: 0.3, rz: -0.25, re: 0 }, lean: 0.12, cabeca: { pitch: 0.45 - 0.75 * ergue },
        expr: { triste: 0.8, susto: 0.8 * ergue, smile: 0, fechados: 0.3 * (1 - ergue) } });
      s1.root.position.set(-1.1, 0, 0.7); s1.root.rotation.y = Math.PI; s2.root.position.set(1.1, 0, 0.7); s2.root.rotation.y = Math.PI;
      for (const [s, l] of [[s1, 1], [s2, -1]]) s.pose(t, { bracos: l > 0 ? { lx: -0.1, lz: 0.1, le: 0, rx: -0.4, rz: 0.45, re: 0 } : { lx: -0.4, lz: -0.45, le: 0, rx: -0.1, rz: -0.1, re: 0 }, expr: { smile: 0, bravo: 0.6 } });
      juiz.root.position.set(0, 1.4 + 0.02, -5.5 + 0.3 * levanta); juiz.root.rotation.y = 0;
      juiz.pose(t, { sentado: levanta < 0.5, bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -1.35 * aponta, rz: -0.1, re: 0 }, cabeca: { pitch: 0.25 }, expr: { smile: 0, bravo: 0.5, triste: 0.2 } });
      saco.position.set(0, -50, 0); moedas.forEach((m) => (m.visible = false));
    }
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // de lado: o ladrão sai de fininho e é pego pelos soldados
      { de: 0, fn: plano(THREE, [3.0, 4.2, 16.5], [2.4, 4.0, 15.0], [1.4, 2.6, 2.0], [1.0, 2.6, 2.0], 46) },
      // diante do juiz (por trás dos soldados)
      { de: 0.36, fn: plano(THREE, [5.2, 5.4, 9.5], [4.6, 5.3, 8.6], [0, 3.2, -2.6], [0, 3.4, -2.8], 46) },
      // o rosto do ladrão ouvindo a sentença
      { de: 0.66, fn: plano(THREE, [3.4, 4.4, -4.4], [3.0, 4.35, -4.0], [0, 3.3, 0.4], [0, 3.3, 0.4], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
