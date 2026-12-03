// Ep13: "Reconhecer seus erros e tentar mudar é importante, mas viver se condenando não apaga o passado…"
// O quarto no fim do dia, mais escuro. O Miguel sentado no pufe segura no colo uma pedra cinza enorme
// (a culpa); uma nuvenzinha cinza chove em cima dele. Ele está cabisbaixo, cansado.
import { montarQuarto, planosProporcionais, plano } from "./_quarto.js";

export const perfil = { id: "culpa", nome: "A pedra da culpa", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }, { t: c.inicio + (c.fim - c.inicio) * 0.5, expr: "preocupacao", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, clamp01 } = kit;
  const Q = montarQuarto(THREE, kit, { tarde: true, pufe: [0, 0], luz: 0.75 });
  const root = Q.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const r = rng(77);
  // a pedra (voxels cinza-escuros irregulares)
  const pedra = new Batch({ radius: 0.06 });
  for (let x = -2; x <= 2; x++) for (let y = 0; y <= 2; y++) for (let z = -1; z <= 1; z++)
    if (Math.hypot(x / 2.4, (y - 1) / 1.5, z / 1.3) < 1 && r() > 0.08) pedra.add(x * 0.26, y * 0.26, z * 0.26, 0.28, 0.28, 0.28, jitter(0x8a8a94, r, 0.12));
  const pedraG = pedra.build();
  pedraG.position.set(0, 0.78, 0.85);
  root.add(pedraG);
  // nuvenzinha cinza + gotas
  const nuvem = new Batch({ radius: 0.12 });
  for (let i = 0; i < 14; i++) nuvem.add((r() - 0.5) * 1.6, (r() - 0.5) * 0.35, (r() - 0.5) * 0.8, 0.5, 0.4, 0.5, jitter(0x6a6e7a, r, 0.08));
  const nuvemG = nuvem.build();
  nuvemG.position.set(0, 3.55, 0.1);
  root.add(nuvemG);
  const gotas = [];
  for (let i = 0; i < 16; i++) {
    const g = box(0.04, 0.16, 0.04, 0x8ab0e0, { castShadow: false });
    g.userData = { x: (r() - 0.5) * 1.4, z: (r() - 0.5) * 0.7 + 0.1, f: r() };
    root.add(g); gotas.push(g);
  }
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    nuvemG.position.x = Math.sin(t * 0.6) * 0.08;
    gotas.forEach((g) => {
      const k = (t * 1.3 + g.userData.f) % 1;
      g.position.set(g.userData.x + nuvemG.position.x, 3.3 - k * 1.0, g.userData.z);
      g.visible = k < 0.92;
    });
    return {
      miguel: {
        pos: v3(0, 0.62, 0), rot: [0, 0, 0],
        // braços retos para frente, apoiados na pedra; ombros caídos
        pose: { bracos: { lx: -0.75, lz: 0.32, le: 0, rx: -0.75, rz: -0.32, re: 0 }, lean: 0.12 + 0.03 * u },
        olhar: { yaw: 0.05, pitch: 0.24 },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.4, 2.3, 6.2], [-2.0, 2.2, 5.4], [0, 1.9, 0.3], [0, 1.9, 0.3], 46) },
      { de: 0.5, fn: plano(THREE, [-1.2, 1.8, 5.4], [-1.0, 1.85, 4.8], [0, 1.85, 0.3], [0, 1.95, 0.3], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: 0 } }, exposicao: 0.95 };
}
