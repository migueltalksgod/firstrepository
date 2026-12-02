// Ep7: "Durante a vida toda, aquele homem roubou de quem tinha e de quem não tinha."
// No mercado: o ladrão pega a bolsa de moedas do mercador rico (distraído) e depois
// o pão do cesto da senhora pobre, e foge. Depois: várias pessoas comuns fazendo coisas
// erradas pequenas ("e é assim com todo ser humano") — pegando escondido, mentindo.
import { montarMercado, criar, plano } from "./_mercado.js";

export const perfil = { id: "ladrao-rouba", nome: "O ladrão rouba", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box, ease } = kit;
  const { root } = montarMercado(THREE, kit);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ladrao = criar(THREE, kit, "ladrao");
  const merc = criar(THREE, kit, "mercador");
  const velha = criar(THREE, kit, "velha");
  const povo = ["povo1", "povo2", "povo4"].map((n, i) => criar(THREE, kit, n, { semente: 770 + i }));
  root.add(ladrao.root, merc.root, velha.root, ...povo.map((b) => b.root));
  const bolsa = box(0.35, 0.4, 0.3, 0xe8b84a, { radius: 0.08, emissive: 0x4a3000 });
  const pao = box(0.45, 0.22, 0.28, 0xd89a4a, { radius: 0.09 });
  const cesto = box(0.6, 0.35, 0.5, 0xa8783a, { radius: 0.06 });
  root.add(bolsa, pao, cesto);
  let C = { inicio: 0, fim: 8 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const a1 = ease.inOut(smooth(0.0, 0.18, u));   // chega no mercador
    const pega1 = smooth(0.18, 0.26, u);
    const a2 = ease.inOut(smooth(0.28, 0.48, u));  // vai até a senhora
    const pega2 = smooth(0.48, 0.56, u);
    const foge = ease.in(smooth(0.58, 0.75, u));
    // posições do ladrão: de trás da barraca -> mercador -> senhora -> foge
    const pA = v3(-1.5, 0, 1.5), pB = v3(-0.6, 0, -1.6), pC = v3(2.0, 0, 0.8), pD = v3(6, 0, 6);
    const p = pA.clone().lerp(pB, a1).lerp(pC, a2).lerp(pD, foge);
    ladrao.root.position.copy(p);
    const andando = (a1 > 0.01 && a1 < 0.99) || (a2 > 0.01 && a2 < 0.99) || (foge > 0.01 && foge < 0.99);
    ladrao.root.rotation.y = foge > 0.01 ? 0.6 : a2 > 0.01 && a2 < 0.99 ? 1.2 : a1 < 0.99 ? Math.PI - 0.3 : 0.4;
    ladrao.pose(t, {
      andar: andando ? (foge > 0.01 ? 1.4 : 0.6) : 0, fase: t * (foge > 0.01 ? 2.4 : 1.2),
      lean: 0.15,
      bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 1.0 * (pega1 * (1 - a2) + pega2 * (1 - foge)), rz: -0.1, re: 0 },
      cabeca: { yaw: Math.sin(t * 3) * 0.4 * (andando ? 0.5 : 1) },
      expr: { smile: 0.5, bravo: 0.2 },
    });
    // mercador distraído contando/arrumando frutas, de costas
    merc.root.position.set(0, 0, -5.2); merc.root.rotation.y = Math.PI;
    merc.pose(t, { bracos: { lx: -0.9, lz: 0.1, le: 0, rx: -0.9 + Math.sin(t * 4) * 0.2, rz: -0.1, re: 0 }, expr: { smile: 0.6 } });
    // senhora pobre sentada com o cesto
    velha.root.position.set(2.8, 0, 1.4); velha.root.rotation.y = -1.6;
    velha.pose(t, { sentado: true, bracos: { lx: -0.5, lz: 0.1, le: 0, rx: -0.5, rz: -0.1, re: 0 }, cabeca: { pitch: 0.2 }, expr: { smile: 0.3 * (1 - pega2), triste: pega2 } });
    cesto.position.set(2.3, 0.18, 1.4);
    // objetos roubados
    const mao = ladrao.root.position.clone().add(v3(Math.sin(ladrao.root.rotation.y) * 0.5, 1.3, Math.cos(ladrao.root.rotation.y) * 0.5));
    bolsa.position.copy(pega1 > 0.5 ? mao.clone().add(v3(0, -0.1, 0)) : v3(-0.5, 1.15, -3.4));
    pao.position.copy(pega2 > 0.5 ? mao.clone().add(v3(0.15, 0.15, 0)) : v3(2.3, 0.42, 1.4));
    // povo passando
    povo.forEach((b, i) => {
      const k = ((t * 0.3 + i * 0.37) % 1);
      b.root.position.set(-8 + k * 16, 0, -6.5 + i * 0.6);
      b.root.rotation.y = Math.PI / 2;
      b.pose(t + i, { andar: 0.8, fase: t * 1.2 + i, expr: { smile: 0.5 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    const D = fim - inicio;
    return [
      { inicio, fim: inicio + D * 0.28, fn: plano(THREE, [-5.5, 3.6, 6.5], [-4.8, 3.3, 5.6], [-0.6, 1.4, -1.8], [-0.6, 1.5, -1.8], 42) },
      { inicio: inicio + D * 0.28, fim: inicio + D * 0.6, fn: plano(THREE, [7.0, 4.5, 9.5], [6.4, 4.3, 8.8], [1.6, 1.2, 0.6], [1.8, 1.3, 0.6], 46) },
      { inicio: inicio + D * 0.6, fim, fn: plano(THREE, [-2, 6, 10], [-1.5, 5.4, 9], [2, 1, 2], [3, 1, 3], 46) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
