// Ep5: "Jesus andou na terra por 33 anos, fez milagres e falou a verdade, e mesmo assim muitos não creram."
// Rua de uma vila antiga (casas de pedra, palmeiras, barracas). Jesus anda entre o povo,
// cura um cego (que abre os olhos e pula de alegria); alguns sorriem, outros viram as costas e vão embora.
// [acao: luz] -> "era Eu mesmo andando entre todos": Jesus abraça as crianças, o povo se junta,
// luz dourada do fim de tarde.
import { ceu, chao, luzes, criar, arvore, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "jesus-caminha", nome: "Jesus andando entre o povo", tipo: "acao" };
export function sons(m, c) {
  const s = [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.22, vol: 0.3 }];
  if (m.luz) s.push({ som: "brilho", t: m.luz + 0.2, vol: 0.2 });
  return s;
}
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(733);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6a9ae0, horizonte: 0xffd8a0 }));
  // rua de terra batida com pedras
  root.add(chao(kit, { de: -20, ate: 20, deZ: -24, ateZ: 14, s: 1, f: (x, z, rr) => (Math.abs(x) < 3 ? (rr() < 0.25 ? 0xb8a080 : 0xc8b090) : rr() < 0.2 ? 0x9ab86a : 0xb8a878) }));
  // casas de pedra dos dois lados
  const casas = new Batch({ radius: 0.05 });
  const corC = [0xe8d8b8, 0xd8c4a0, 0xf0e2c8, 0xc8b08a];
  for (const lado of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const cx = lado * (6 + (i % 2) * 1.5), cz = 8 - i * 5.5, w = 4, h = 3 + (i % 3), d = 4;
      for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) {
        if (x > 0 && x < w - 1 && z > 0 && z < d - 1 && y < h - 1) continue;
        const porta = lado === -1 ? x === w - 1 && z === 1 && y < 2 : x === 0 && z === 1 && y < 2;
        const jan = y === 2 && (z === 2) && (x === 0 || x === w - 1);
        if (porta) continue;
        casas.add(cx + (x - w / 2) * 1 * lado, y + 0.5, cz + (z - d / 2), 1, 1, 1, jan ? 0x4a3a2a : jitter(corC[i % 4], r, 0.04));
      }
      // toldo colorido
      casas.add(cx - lado * 2.6, 2.3, cz - 0.5, 1.2, 0.12, 2.6, [0xd8584a, 0x4a8ad8, 0xe8b84a, 0x6ab86a][i % 4]);
    }
  root.add(casas.build());
  // barracas com frutas
  const barr = new Batch({ radius: 0.04 });
  for (const [x, z] of [[-3.8, 2], [3.8, -6]]) {
    barr.add(x, 0.5, z, 1.6, 1, 1, 0x8a5a34);
    for (let k = 0; k < 8; k++) barr.cube(x - 0.6 + (k % 4) * 0.4, 1.1, z - 0.2 + Math.floor(k / 4) * 0.4, 0.3, [0xe0602a, 0x8ac83a, 0xf2c94a, 0x9a3a8a][k % 4]);
  }
  root.add(barr.build());
  root.add(arvore(kit, -9, -12, { esc: 1.2, semente: 41, folhas: [0x6a9a3a, 0x5a8a30] }));
  root.add(arvore(kit, 10, -16, { esc: 1.1, semente: 42, folhas: [0x6a9a3a, 0x5a8a30] }));

  const jesus = criar(THREE, kit, "jesus");
  const cego = criar(THREE, kit, "hebreu1", { semente: 701 });
  const criancas = ["menino", "menina"].map((n, i) => criar(THREE, kit, n, { semente: 710 + i }));
  const povo = ["hebreu2", "hebreu3", "marta", "maria", "mae", "hebreu1", "hebreu2", "povo1"].map((n, i) => criar(THREE, kit, n, { semente: 720 + i }));
  root.add(jesus.root, cego.root, ...criancas.map((b) => b.root), ...povo.map((b) => b.root));
  // aura dourada suave atrás de Jesus (só no momento "era Eu mesmo")
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,230,150,0.75)"); gr.addColorStop(1, "rgba(255,200,100,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  aura.scale.set(5, 5, 1);
  root.add(aura);

  const L = luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x9a8a6a, hemi: 1.25, solCor: 0xffe0b0, sol: 2.4, pos: [-6, 9, 12], area: 16 });

  let M = { luz: null };
  let C = { inicio: 0, fim: 12 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tl = marcos?.luz ?? M.luz ?? C.inicio + (C.fim - C.inicio) * 0.6;
    const u = clamp01((t - C.inicio) / Math.max(0.5, tl - C.inicio)); // 0..1 até o marco
    const luz = smooth(tl - 0.2, tl + 1.0, t);
    L.sol.color.setHex(0xffe0b0).lerp(new THREE.Color(0xffc070), luz);

    // Jesus anda pela rua; para diante do cego e toca os olhos dele
    const anda = Math.min(u / 0.25, 1);
    const jz = 6 - anda * 4 - (u > 0.55 ? (u - 0.55) * 4 : 0);
    jesus.root.position.set(0, 0, luz > 0 ? 0.5 : jz);
    const toca = smooth(0.25, 0.32, u) * (1 - smooth(0.42, 0.5, u));
    jesus.root.rotation.y = luz > 0 ? 0 : Math.PI + (u > 0.22 && u < 0.5 ? -0.9 : 0);
    jesus.pose(t, {
      andar: luz > 0 ? 0 : (anda < 1 || u > 0.55 ? 0.7 : 0), fase: t * 0.9,
      bracos: luz > 0
        ? { lx: -1.0, lz: 0.65, le: 0, rx: -1.0, rz: -0.65, re: 0 }
        : { lx: -0.1, lz: 0.1, le: 0, rx: -0.15 - 1.4 * toca, rz: -0.1, re: 0 },
      cabeca: { pitch: 0.1 * toca + 0.15 * luz },
      expr: { smile: 0.6 + 0.3 * luz },
    });
    // cego: sentado no chão perto da barraca, depois de pé, pulando de alegria
    const curado = smooth(0.38, 0.45, u);
    cego.root.position.set(-1.6, Math.max(0, Math.sin(t * 8)) * 0.25 * smooth(0.45, 0.55, u) * (1 - luz), 1.8);
    cego.root.rotation.y = 1.2;
    cego.pose(t, {
      sentado: curado < 0.5,
      bracos: { lx: -0.2 - 2.5 * curado, lz: 0.2 + 0.3 * curado, le: 0, rx: -0.2 - 2.5 * curado, rz: -0.2 - 0.3 * curado, re: 0 },
      cabeca: { pitch: -0.2 },
      expr: { fechados: 1 - curado, smile: 0.2 + 0.8 * curado, aberta: 0.4 * curado },
    });
    // crianças correm até Jesus no final
    criancas.forEach((b, i) => {
      const k = smooth(tl, tl + 1.4, t);
      const lado = i ? 1 : -1;
      b.root.position.set(lado * (3.4 - 2.3 * k), 0, 0.9 + (1 - k) * 2);
      b.root.rotation.y = k < 0.99 ? -lado * 1.2 : Math.PI;
      b.pose(t, { andar: k > 0.01 && k < 0.99 ? 1.2 : 0, fase: t * 2.2, bracos: { lx: -0.2 - 1.0 * k, lz: 0.2, le: 0, rx: -0.2 - 1.0 * k, rz: -0.2, re: 0 }, cabeca: { pitch: -0.3 * k }, expr: { smile: 1, aberta: 0.3 } });
      b.root.visible = t > tl - 0.1;
    });
    // povo: metade se alegra (braços para cima), metade vira as costas e vai embora
    povo.forEach((b, i) => {
      const crente = i % 2 === 0;
      const lado = i % 4 < 2 ? -1 : 1;
      const x0 = lado * (2.4 + (i % 3) * 0.6), z0 = 3 - Math.floor(i / 2) * 1.8;
      if (luz > 0) {
        // todos se juntam em volta
        const a = (i / povo.length) * Math.PI * 0.95 - Math.PI * 0.47;
        b.root.position.set(Math.sin(a) * 3.0, 0, 0.3 - Math.cos(a) * 2.6);
        b.root.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a) - 0.5);
        b.root.visible = crente || i < 5;
        b.pose(t + i, { bracos: { lx: -0.4, lz: 0.2, le: 0, rx: -0.4, rz: -0.2, re: 0 }, expr: { smile: 0.9 } });
        return;
      }
      b.root.visible = true;
      const vai = crente ? 0 : smooth(0.5, 0.95, u);
      b.root.position.set(x0 + lado * vai * 6, Math.max(0, Math.sin(t * 7 + i)) * 0.12 * (crente ? curado : 0), z0 - vai * 2);
      b.root.rotation.y = crente || vai < 0.05 ? -lado * 1.3 : lado * 1.6;
      b.pose(t + i, {
        andar: vai > 0.02 && vai < 0.98 ? 0.8 : 0, fase: t * 1.3,
        bracos: crente ? { lx: -0.2 - 2.4 * curado, lz: 0.2 + 0.3 * curado, le: 0, rx: -0.2 - 2.4 * curado, rz: -0.2 - 0.3 * curado, re: 0 } : { lx: -0.1, lz: 0.1, le: 0, rx: -0.1, rz: -0.1, re: 0 },
        cabeca: { pitch: crente ? -0.1 : 0.2 },
        expr: crente ? { smile: 0.4 + 0.6 * curado, aberta: 0.3 * curado } : { smile: 0, bravo: 0.6 },
      });
    });
    aura.visible = luz > 0.01;
    aura.material.opacity = 0.9 * luz;
    aura.position.copy(jesus.root.position).add(v3(0, 2.4, -0.4));
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { luz: marcos?.luz ?? null };
    const tl = M.luz ?? inicio + (fim - inicio) * 0.6;
    const D = tl - inicio;
    return [
      // aberto: a rua da vila, Jesus chegando entre o povo
      { inicio, fim: inicio + D * 0.25, fn: plano(THREE, [5, 5.5, 14], [4, 4.6, 12], [0, 1.6, 2], [0, 1.8, 1.5], 44) },
      // a cura do cego
      { inicio: inicio + D * 0.25, fim: inicio + D * 0.55, fn: plano(THREE, [-2.6, 8.5, 10.8], [-2.4, 8.1, 10.2], [-0.9, 1.3, 1.9], [-0.9, 1.5, 1.9], 50) },
      // muitos viram as costas e vão embora
      { inicio: inicio + D * 0.55, fim: tl, fn: plano(THREE, [0.5, 3.4, -6.5], [0.3, 3.2, -5.8], [0, 1.6, 2.5], [0, 1.7, 2.5], 44) },
      // "era Eu mesmo": de frente para Jesus com as crianças, luz dourada
      { inicio: tl, fim, fn: plano(THREE, [0.3, 6.0, 9.6], [0.2, 5.6, 8.8], [0, 1.8, 0.3], [0, 2.0, 0.3], 42) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
