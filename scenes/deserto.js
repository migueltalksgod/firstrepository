// Ep5: o povo no deserto. Três momentos (marcos do roteiro):
//   início     -> de dia: o maná (pãezinhos brancos) cai do céu; o povo recolhe em cestos, olhando para cima.
//   [acao: noite]   -> anoitece: a enorme coluna de fogo aquece o acampamento; o povo ao redor.
//   [acao: bezerro] -> mesmo assim duvidaram: um bezerro de ouro no pedestal, o povo em volta;
//                      Moisés de longe, triste.
import { ceu, chao, luzes, criar, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "deserto", nome: "Deserto: maná, coluna de fogo, bezerro", tipo: "acao" };
export function sons(m, c) {
  const s = [{ som: "brilho", t: c.inicio + 0.3, vol: 0.25 }];
  if (m.noite) s.push({ som: "grilos", t: m.noite, vol: 0.2, dur: 3 });
  return s;
}
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(515);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceuM = ceu(THREE, { topo: 0x6aa8ea, horizonte: 0xffe2b0 }, { topo: 0x0e1640, horizonte: 0x3a2a5a });
  root.add(ceuM);
  // areia com dunas suaves
  root.add(chao(kit, { de: -24, ate: 24, deZ: -30, ateZ: 14, s: 1, f: (x, z, rr) => (rr() < 0.1 ? 0xd8b47a : (Math.sin(x * 0.3) + Math.cos(z * 0.25)) > 0.8 ? 0xe8c890 : 0xe0bd84) }));
  const dunas = new Batch({ radius: 0.1 });
  for (let i = 0; i < 18; i++) {
    const x = -26 + i * 3 + (r() - 0.5) * 2, z = -22 - r() * 6, h = 1.5 + r() * 2.5;
    for (let k = 0; k < 3; k++) dunas.add(x, (h * (1 - k / 3)) / 2, z + k * 1.5, 3.5 - k * 0.6, h * (1 - k / 3), 2, jitter(0xdcb47c, r, 0.05));
  }
  root.add(dunas.build());
  // tendas
  const tendas = new Batch({ radius: 0.04 });
  const corT = [0xc8a878, 0xa86a4a, 0xe0d0b0, 0x8a6a8a];
  for (const [x, z, i] of [[-7, -6, 0], [-3.5, -9, 1], [2.5, -10, 2], [7, -7, 3], [-10, -2, 1], [10, -2, 0], [-6, -13, 2], [6, -14, 3]]) {
    for (let k = 0; k < 5; k++) tendas.add(x, 0.3 + k * 0.42, z, 3.2 - k * 0.62, 0.42, 2.6, jitter(corT[i], r, 0.04));
    tendas.add(x, 0.5, z + 1.31, 0.7, 1.0, 0.05, 0x3a2a1a);
  }
  root.add(tendas.build());

  // maná: pãezinhos brancos caindo (duas camadas que descem em loop) + no chão
  const mana = new THREE.Group();
  for (let c = 0; c < 2; c++) {
    const b = new Batch({ radius: 0.03, emissive: 0x333333 });
    for (let i = 0; i < 260; i++) b.add((r() - 0.5) * 22, r() * 9, -10 + r() * 16, 0.16, 0.08, 0.16, r() < 0.5 ? 0xfffaf0 : 0xf4ead2, r() * 3);
    const m = b.build();
    m.userData.off = c * 4.5;
    mana.add(m);
  }
  root.add(mana);
  const manaChao = new Batch({ radius: 0.02 });
  for (let i = 0; i < 300; i++) manaChao.add((r() - 0.5) * 20, 0.04, -8 + r() * 14, 0.15, 0.06, 0.15, 0xfffaf0, r() * 3);
  const manaChaoM = manaChao.build();
  root.add(manaChaoM);

  // coluna de fogo (cubos laranja/amarelo que tremulam) + luz
  const fogo = new THREE.Group();
  const chamas = [];
  for (let y = 0; y < 26; y++)
    for (let k = 0; k < 5; k++) {
      const s = 1.1 - Math.abs(Math.sin(y * 0.4)) * 0.2;
      const c = box(s * (0.7 + r() * 0.5), 0.8, s * (0.7 + r() * 0.5), [0xffd24a, 0xff9a2a, 0xff6a1a, 0xfff0a0][(y + k) % 4], { radius: 0.12, emissive: [0xffc040, 0xff8020, 0xff5010, 0xffe090][(y + k) % 4], emissiveIntensity: 0.55 });
      c.position.set((r() - 0.5) * 1.6, y * 0.75 + 0.4, (r() - 0.5) * 1.6);
      c.userData = { base: c.position.clone(), f: r() * 6 };
      fogo.add(c);
      chamas.push(c);
    }
  fogo.position.set(0, 0, -6);
  root.add(fogo);
  const luzFogo = new THREE.PointLight(0xff9a40, 0, 30, 1.2);
  luzFogo.position.set(0, 4, -5);
  root.add(luzFogo);

  // bezerro de ouro num pedestal
  const bez = new THREE.Group();
  const ouro = { radius: 0.06, roughness: 0.3, emissive: 0x4a3000, extra: { metalness: 0.5 } };
  const ped = box(2.4, 1.2, 1.8, 0x9a8a70, { radius: 0.05 }); ped.position.y = 0.6; bez.add(ped);
  const corpo = box(1.8, 0.9, 0.9, 0xe8b830, ouro); corpo.position.set(0, 2.0, 0); bez.add(corpo);
  const cab = box(0.7, 0.7, 0.7, 0xf0c440, ouro); cab.position.set(1.1, 2.6, 0); bez.add(cab);
  for (const z of [-0.25, 0.25]) { const ch = box(0.12, 0.45, 0.12, 0xfff0a0, ouro); ch.position.set(1.15, 3.1, z); ch.rotation.z = -0.3; bez.add(ch); }
  for (const [x, z] of [[-0.6, -0.3], [-0.6, 0.3], [0.6, -0.3], [0.6, 0.3]]) { const p = box(0.22, 0.6, 0.22, 0xe0b028, ouro); p.position.set(x, 1.4, z); bez.add(p); }
  bez.position.set(2.5, 0, -2);
  bez.rotation.y = -0.6;
  root.add(bez);

  const moises = criar(THREE, kit, "moises");
  const cajado = box(0.14, 3.4, 0.14, 0x6a4a2a, { radius: 0.04 });
  cajado.position.y = 1.1;
  moises.bracos[1].segura.add(cajado);
  root.add(moises.root);
  const nomes = ["hebreu1", "hebreu2", "hebreu3", "menino", "mae", "hebreu2", "hebreu1", "menina", "hebreu3", "marta"];
  const povo = nomes.map((n, i) => { const b = criar(THREE, kit, n, { semente: 500 + i }); root.add(b.root); return b; });
  // cestos de quem recolhe o maná
  const cestos = povo.slice(0, 6).map(() => { const c = box(0.6, 0.35, 0.5, 0xa8783a, { radius: 0.06 }); root.add(c); return c; });

  const L = luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0xc8a070, hemi: 1.3, solCor: 0xfff0d0, sol: 2.4, pos: [-6, 10, 12], area: 18 });
  const solDia = new THREE.Color(0xfff0d0), solNoite = new THREE.Color(0x6a7ab8);

  let M = { noite: null, bezerro: null };
  let C = { inicio: 0, fim: 12 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tn = marcos?.noite ?? M.noite ?? C.inicio + (C.fim - C.inicio) * 0.33;
    const tb = marcos?.bezerro ?? M.bezerro ?? C.inicio + (C.fim - C.inicio) * 0.7;
    const noite = smooth(tn - 0.4, tn + 0.8, t);
    const fase = t < tn ? 0 : t < tb ? 1 : 2;
    ceuM.userData.mistura(noite);
    L.sol.color.copy(solDia).lerp(solNoite, noite);
    L.sol.intensity = 2.4 - noite * 1.9;
    L.hemi.intensity = 1.3 - noite * 0.95;

    // maná
    mana.visible = fase === 0;
    mana.children.forEach((m) => (m.position.y = 9 - ((t * 1.6 + m.userData.off) % 9)));
    manaChaoM.visible = fase === 0;
    // fogo
    fogo.visible = fase >= 1;
    const fk = fase === 1 ? 1 : 0.35;
    luzFogo.intensity = fase >= 1 ? 25 * fk : 0;
    chamas.forEach((c) => {
      c.position.copy(c.userData.base);
      c.position.x += Math.sin(t * 5 + c.userData.f) * 0.15;
      c.position.y += Math.sin(t * 3 + c.userData.f) * 0.12;
      c.scale.setScalar(0.85 + 0.25 * Math.abs(Math.sin(t * 6 + c.userData.f)));
    });
    fogo.position.set(fase === 2 ? -9 : 0, 0, fase === 2 ? -16 : -6);
    bez.visible = fase === 2;

    // povo
    povo.forEach((b, i) => {
      const ang = (i / povo.length) * Math.PI * 2;
      if (fase === 0) {
        // espalhados recolhendo: abaixam, olham para cima, sorriem
        const x = -6 + (i % 5) * 3 + Math.sin(i * 3) * 0.6, z = -1 - Math.floor(i / 5) * 3.2;
        b.root.position.set(x, 0, z);
        b.root.rotation.y = Math.sin(i * 2) * 0.8;
        const pega = Math.max(0, Math.sin(t * 1.5 + i));
        b.pose(t + i, { lean: 0.5 * pega, bracos: { lx: -0.9, lz: 0.1, le: 0, rx: -0.9, rz: -0.1, re: 0 }, cabeca: { pitch: -0.5 * (1 - pega) }, expr: { smile: 0.9, aberta: 0.3 } });
        if (cestos[i]) { cestos[i].visible = true; cestos[i].position.set(x + Math.sin(b.root.rotation.y) * 0.7, 0.7 - 0.25 * pega, z + Math.cos(b.root.rotation.y) * 0.7); cestos[i].rotation.y = b.root.rotation.y; }
      } else if (fase === 1) {
        // em volta do fogo, aquecendo as mãos, olhando para cima
        const R = 4.5 + (i % 2) * 1.2;
        b.root.position.set(Math.sin(ang) * R, 0, -6 + Math.cos(ang) * R);
        b.root.rotation.y = ang + Math.PI;
        b.pose(t + i, { bracos: { lx: -1.2, lz: 0.15, le: 0, rx: -1.2, rz: -0.15, re: 0 }, cabeca: { pitch: -0.55 }, expr: { smile: 0.8, susto: 0.3 } });
        if (cestos[i]) cestos[i].visible = false;
      } else {
        // em volta do bezerro de ouro, braços para cima, dançando
        const R = 3.2 + (i % 3) * 0.8;
        const a = ang + t * 0.35;
        b.root.position.set(2.5 + Math.sin(a) * R, Math.max(0, Math.sin(t * 7 + i)) * 0.15, -2 + Math.cos(a) * R);
        b.root.rotation.y = a + Math.PI;
        b.pose(t + i, { bracos: { lx: -2.6, lz: 0.3, le: 0, rx: -2.6, rz: -0.3, re: 0 }, cabeca: { pitch: -0.2 }, expr: { smile: 0.8, aberta: 0.4 } });
        if (cestos[i]) cestos[i].visible = false;
      }
    });
    // Moisés: de dia à frente do povo; no fogo, perto da coluna; no bezerro, de longe e triste
    if (fase === 2) {
      moises.root.position.set(-5.5, 0, 3);
      moises.root.rotation.y = 1.9;
      moises.pose(t, { bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.4, rz: -0.12, re: 0 }, cabeca: { pitch: 0.25 }, expr: { smile: 0, triste: 1 } });
    } else {
      moises.root.position.set(fase === 1 ? -2.5 : 3.0, 0, fase === 1 ? -2 : 1.0);
      moises.root.rotation.y = fase === 1 ? 2.6 : -0.6;
      moises.pose(t, { bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -2.4, rz: -0.15, re: 0 }, cabeca: { pitch: -0.3 }, expr: { smile: 0.6 } });
    }
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { noite: marcos?.noite ?? null, bezerro: marcos?.bezerro ?? null };
    const tn = M.noite ?? inicio + (fim - inicio) * 0.33;
    const tb = M.bezerro ?? inicio + (fim - inicio) * 0.7;
    const meio = (a, b) => a + (b - a) * 0.5;
    return [
      // maná: aberto, o acampamento e o pão caindo
      { inicio, fim: meio(inicio, tn), fn: plano(THREE, [-8, 6, 13], [-6.5, 5, 11.5], [0, 2.5, -3], [0, 2.8, -3], 46) },
      // maná: perto, gente recolhendo e olhando para cima
      { inicio: meio(inicio, tn), fim: tn, fn: plano(THREE, [-1.5, 1.6, 5.5], [-1.2, 1.7, 4.8], [-1.0, 2.4, -1.5], [-1.0, 2.6, -1.5], 42) },
      // noite: de baixo, a coluna de fogo enorme
      { inicio: tn, fim: meio(tn, tb), fn: plano(THREE, [10, 3, 15], [9, 3.4, 13.5], [0, 7, -6], [0, 8.5, -6], 50) },
      // noite: o povo em volta do fogo
      { inicio: meio(tn, tb), fim: tb, fn: plano(THREE, [-6, 4, 6], [-5.4, 3.8, 5.2], [0, 2, -6], [0, 2.4, -6], 44) },
      // bezerro: perto do ídolo e da dança
      { inicio: tb, fim: meio(tb, fim), fn: plano(THREE, [-2.5, 9.5, 12.5], [-2.0, 9.0, 11.5], [2.5, 1.6, -2], [2.5, 1.8, -2], 42) },
      // Moisés de longe, triste
      { inicio: meio(tb, fim), fim, fn: plano(THREE, [-8.5, 2.6, 6.5], [-8.0, 2.6, 6.0], [-5.5, 2.6, 3], [-5.4, 2.6, 3], 38) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -3) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
