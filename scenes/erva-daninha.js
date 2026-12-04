// Ep15: "Você é um menino com uma erva daninha no coração, Miguel. O que se faz com uma erva daninha enquanto ela é pequena?"
// Num jardim ao entardecer, o Miguel sentado numa pedra diante de um canteiro em forma de coração cheio de flores.
// No meio, uma erva daninha escura começa a brotar e a crescer; o Miguel olha para ela, preocupado.
import { ceu, chao, luzes, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "erva-daninha", nome: "A erva daninha no coração", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + D * 0.5, expr: "preocupacao", transicao: 0.5 }];
}
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(1717);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6a7ad0, horizonte: 0xffc890 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -14, ateZ: 14, s: 1, f: (x, z, rr) => jitter(rr() < 0.2 ? 0x6aa84a : 0x7ab85a, rr, 0.05) }));
  // canteiro em forma de coração (terra) com flores
  const HC = v3(0, 0, 3.2), esc = 0.16;
  const dentro = (x, z) => { const X = (x - HC.x) / (esc * 16), Y = -(z - HC.z) / (esc * 16) + 0.15; return Math.pow(X * X + Y * Y - 0.3, 3) - X * X * Y * Y * Y < 0; };
  const b = new Batch({ radius: 0.04 });
  for (let x = -3.4; x <= 3.4; x += 0.4) for (let z = 0.6; z <= 6.2; z += 0.4) if (dentro(x, z)) b.add(x, 0.06, z, 0.4, 0.14, 0.4, jitter(0x5a3e28, r, 0.06));
  for (let i = 0; i < 26; i++) { let x, z; do { x = (r() - 0.5) * 5.4; z = 1 + r() * 4.6; } while (!dentro(x, z) || Math.hypot(x, z - 3.4) < 0.7);
    b.add(x, 0.35, z, 0.08, 0.5, 0.08, 0x4a8a3a); b.add(x, 0.65, z, 0.3, 0.22, 0.3, [0xf06a8a, 0xf2c94a, 0xffffff, 0xb89ae0][i % 4]); }
  // pedra para sentar
  b.add(0, 0.31, -0.1, 1.0, 0.62, 0.9, 0x9a948a);
  root.add(b.build());
  root.add(flores(kit, 40, { x0: -12, x1: 12, z0: -12, z1: 12, semente: 77, evitar: (x, z) => Math.abs(x) < 4 && z > -1.5 && z < 7 }));
  // a erva daninha (cresce no centro do coração)
  const erva = new THREE.Group(); erva.position.set(0, 0.1, 3.4); root.add(erva);
  const folhas = [];
  for (let i = 0; i < 7; i++) { const f = box(0.12, 0.9, 0.12, i % 2 ? 0x2a3a1e : 0x3a2a3a, { radius: 0.03 }); f.position.y = 0.45; const g = new THREE.Group(); g.add(f); g.rotation.set(0.35 * Math.cos(i), (i / 7) * Math.PI * 2, 0.35 * Math.sin(i)); erva.add(g); folhas.push(g); }
  const espinho = box(0.22, 0.22, 0.22, 0x5a2a4a, { radius: 0.05 }); espinho.position.y = 0.95; erva.add(espinho);
  luzes(THREE, root, { ceuCor: 0xffe0c0, chaoCor: 0x7a9a5a, hemi: 1.2, solCor: 0xffc890, sol: 2.2, pos: [-5, 7, 10], area: 12 });
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const cresce = 0.15 + 0.85 * smooth(0.05, 0.75, u);
    erva.scale.set(cresce * 1.4, cresce * 1.6, cresce * 1.4);
    erva.rotation.y = Math.sin(t * 1.5) * 0.08;
    return { miguel: { pos: v3(0, 0.62, -0.1), rot: [0, 0, 0], pose: { bracos: { lx: -0.15, lz: 0.14, le: 0, rx: -0.15, rz: -0.14, re: 0 }, lean: 0.08 }, olhar: { yaw: 0, pitch: 0.32 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.2, 3.4, 9.6], [-1.8, 3.2, 8.6], [0, 1.4, 2.0], [0, 1.4, 2.4], 46) },
      // a erva daninha crescendo, de perto, com o Miguel ao fundo
      { de: 0.5, fn: plano(THREE, [1.4, 1.4, 6.6], [1.2, 1.3, 6.0], [0, 1.0, 2.4], [0, 1.1, 2.2], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, -0.1], rotY: 0 } }, exposicao: 1.0 };
}
