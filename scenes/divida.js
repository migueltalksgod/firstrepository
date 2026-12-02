// Ep7: "O pecado é a dívida que todo ser humano tem comigo… uma dívida que ninguém consegue pagar."
// Fim de tarde acinzentado: uma fila de pessoas de todas as idades caminha curvada, cada uma
// carregando nas costas uma caixa escura e pesada presa por correntes. Ao fundo, um enorme
// pergaminho com linhas e marcas vermelhas (a conta). Ninguém consegue largar a caixa.
import { ceu, chao, luzes, criar, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "divida", nome: "A dívida", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(727);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x4a4a60, horizonte: 0xb89a8a }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: -22, ateZ: 12, s: 1, f: (x, z, rr) => (Math.abs(z - 1) < 1.3 ? (rr() < 0.2 ? 0x8a7a6a : 0x9a8a78) : rr() < 0.15 ? 0x6a7a5a : 0x7a8868) }));
  // pergaminho gigante ao fundo
  const perg = new Batch({ radius: 0.04 });
  for (let y = 0; y < 14; y++) perg.add(0, 1 + y * 0.6, -12, 14, 0.6, 0.2, jitter(0xe8dcc0, r, 0.03));
  perg.add(0, 9.6, -12, 15, 0.9, 0.9, 0x8a5a34);
  perg.add(0, 0.7, -12, 15, 0.9, 0.9, 0x8a5a34);
  for (let i = 0; i < 12; i++) {
    perg.add(-2 + (r() - 0.5) * 1.5, 1.6 + i * 0.62, -11.85, 6 + r() * 3, 0.1, 0.05, 0x3a2a1a);
    perg.add(4.5, 1.6 + i * 0.62, -11.85, 1.4, 0.12, 0.05, 0xc0202a);
  }
  root.add(perg.build());
  // fila de pessoas carregando caixas
  const nomes = ["hebreu1", "povo2", "menino", "povo3", "velha", "povo1", "aluno2", "pai", "menina", "povo4"];
  const gente = nomes.map((n, i) => {
    const b = criar(THREE, kit, n, { semente: 800 + i });
    const adulto = !["menino", "menina", "aluno2"].includes(n);
    const caixa = new THREE.Group();
    const c = box(adulto ? 1.1 : 0.8, adulto ? 1.0 : 0.75, adulto ? 0.8 : 0.6, 0x2a2228, { radius: 0.05 });
    caixa.add(c);
    for (const y of [-0.2, 0.2]) { const corr = box(adulto ? 1.15 : 0.85, 0.08, adulto ? 0.85 : 0.65, 0x8a8a90, { radius: 0.02 }); corr.position.y = y; caixa.add(corr); }
    root.add(b.root, caixa);
    return { b, caixa, adulto };
  });
  luzes(THREE, root, { ceuCor: 0xd0c8d8, chaoCor: 0x6a6a5a, hemi: 1.15, solCor: 0xffd8b8, sol: 1.8, pos: [-6, 7, 10], area: 16 });

  let C = { inicio: 0, fim: 12 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    gente.forEach(({ b, caixa, adulto }, i) => {
      const x = -12 + i * 2.6 + (t - C.inicio) * 0.45;
      b.root.position.set(x, 0, 1 + Math.sin(i * 2) * 0.3);
      b.root.rotation.y = Math.PI / 2;
      b.pose(t + i, { andar: 0.45, fase: t * 0.7 + i * 0.3, lean: 0.28, bracos: { lx: 0.35, lz: 0.2, le: 0, rx: 0.35, rz: -0.2, re: 0 }, cabeca: { pitch: 0.1 }, expr: { smile: 0, triste: 0.9 } });
      const h = adulto ? 2.75 : 1.85;
      caixa.position.set(x - 0.6, h, b.root.position.z);
      caixa.rotation.set(0, 0, -0.28 + Math.sin(t * 1.4 + i) * 0.03);
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    const D = fim - inicio;
    return [
      // aberto: a fila e o pergaminho da dívida ao fundo
      { inicio, fim: inicio + D * 0.4, fn: (t, u) => ({ pos: v3(-6 + u * 2, 5.5, 13), alvo: v3(-1 + u * 2, 3, -4), fov: 46 }) },
      // de perto: os rostos cansados, as caixas pesadas
      { inicio: inicio + D * 0.4, fim: inicio + D * 0.72, fn: (t, u) => { const x = -2 + (t - inicio) * 0.45; return { pos: v3(x + 6.0, 4.6, 14.0), alvo: v3(x, 2.2, 1), fov: 40 }; } },
      // a conta: o pergaminho com as marcas vermelhas
      { inicio: inicio + D * 0.72, fim, fn: (t, u) => ({ pos: v3(2, 4 + u * 1.5, 0), alvo: v3(1.5, 5 + u * 1.5, -12), fov: 44 }) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
