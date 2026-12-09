// Ep7b (novo): "he knew there was no way to undo the damage he'd done to the people he robbed… no way to earn
// their forgiveness, son." Manhã numa vila antiga: a porta de uma casinha está quebrada, o baú aberto e vazio.
// Uma mãe sentada no degrau chora abraçada ao filho; um velho olha o pote vazio. De longe, atrás de um muro,
// o ladrão observa com o saco na mão, baixa a cabeça arrependido e deixa o saco cair.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "t7-vitimas", nome: "As vítimas do ladrão", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.86), vol: 0.15 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(7303);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x7aa8e0, horizonte: 0xffe0b8 }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: -16, ateZ: 14, f: (x, z, rr) => jitter(Math.abs(z - 1) < 2 ? 0xc8b088 : 0xa89a6a, rr, 0.06) }));
  const b = new Batch({ radius: 0.05 });
  // casinha de adobe (fachada voltada para +z), porta arrombada
  const ZC = -3;
  for (let x = -4; x <= 4; x++) for (let y = 0; y < 5; y++) {
    if (Math.abs(x) <= 0 && y < 3) continue; // vão da porta
    if (x === 2 && y === 2) continue; // janelinha
    b.add(x, y + 0.5, ZC, 1, 1, 1, jitter(0xd8b888, r, 0.05));
  }
  for (let x = -4.5; x <= 4.5; x += 1) b.add(x, 5.15, ZC + 0.2, 1, 0.3, 1.5, 0xa8845a);
  b.add(0, 1.5, ZC - 0.4, 1, 3, 0.1, 0x2a2018); // escuro lá dentro
  b.add(0, 0.17, ZC + 0.9, 3.0, 0.35, 1.0, jitter(0xb89a72, r, 0.04)); // degrau
  // porta caída torta no chão
  const porta = box(1.0, 0.12, 2.6, 0x7a5232, { radius: 0.03 }); porta.position.set(1.6, 0.2, ZC + 2.4); porta.rotation.set(0.12, 0.5, 0.08); root.add(porta);
  // baú aberto, vazio, e pote de barro tombado
  b.add(-2.4, 0.4, ZC + 1.6, 1.2, 0.8, 0.8, 0x6a4024); b.add(-2.4, 0.81, ZC + 1.6, 1.0, 0.02, 0.6, 0x1a1410);
  const tampa = box(1.2, 0.12, 0.8, 0x7a4a2a, { radius: 0.02 }); tampa.position.set(-2.4, 1.15, ZC + 1.15); tampa.rotation.x = -1.2; root.add(tampa);
  const pote = box(0.55, 0.6, 0.55, 0xb8603a, { radius: 0.14 }); pote.position.set(2.8, 0.28, ZC + 1.2); pote.rotation.z = 1.4; root.add(pote);
  // muro baixo (lá longe), atrás do qual o ladrão espia
  for (let x = 6; x <= 11; x++) for (let y = 0; y < 2; y++) b.add(x, y + 0.5, 4, 1, 1, 1, jitter(0xc8b494, r, 0.05));
  // palmeira simples e varal
  for (let y = 0; y < 8; y++) b.add(-6.5 + y * 0.06, y * 0.5 + 0.25, -4, 0.4, 0.5, 0.4, jitter(0x8a6a44, r, 0.05));
  for (let k = 0; k < 6; k++) { const a = k * 1.05; b.add(-6.0 + Math.cos(a) * 1.0, 4.2 - 0.25, -4 + Math.sin(a) * 1.0, 1.6, 0.18, 0.6, jitter(0x4a9a3c, r, 0.08)); }
  root.add(b.build());
  luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x8a7a5a, hemi: 1.15, solCor: 0xffe4b8, sol: 2.0, pos: [-4, 9, 10], area: 14 });
  const mae = criar(THREE, kit, "serva", { semente: 7304 }), filho = criar(THREE, kit, "menino", { semente: 7305 });
  const velho = criar(THREE, kit, "paiVelho", { semente: 7306, roupa: { tunica: true, tronco: 0xd8c4a0, cinto: 0x5a3a20, sandalia: 0x5a3a20 } });
  const ladrao = criar(THREE, kit, "ladrao");
  root.add(mae.root, filho.root, velho.root, ladrao.root);
  const rostoL = new THREE.PointLight(0xffe0c0, 5, 7, 1.3); rostoL.position.set(6.4, 4.2, 2.6); root.add(rostoL);
  const saco = box(0.45, 0.5, 0.4, 0x9a7a4a, { radius: 0.12 }); root.add(saco);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const solu = 0.5 + 0.5 * Math.sin(t * 5.5);
    // a mãe sentada no degrau, chorando, abraçando o filho
    mae.root.position.set(-0.4, 0.36, ZC + 1.05); mae.root.rotation.y = 0.15;
    mae.pose(t, { sentado: true, lean: 0.2 + 0.03 * solu, bracos: { lx: -0.9, lz: -0.5, le: 0.9, rx: -0.6, rz: 0.1, re: 0.6 }, cabeca: { pitch: 0.35, yaw: 0.25 },
      expr: { triste: 1, fechados: 0.7, lagrima: 1, smile: 0 } });
    filho.root.position.set(0.55, 0, ZC + 1.65); filho.root.rotation.y = -0.6;
    filho.pose(t, { bracos: { lx: -0.6, lz: 0.6, le: 0.4, rx: -0.6, rz: -0.2, re: 0.4 }, cabeca: { pitch: 0.15, yaw: -0.2 }, expr: { triste: 1, lagrima: 0.6, smile: 0 } });
    // o velho olhando o pote vazio
    velho.root.position.set(3.4, 0, ZC + 2.4); velho.root.rotation.y = -2.4;
    velho.pose(t, { lean: 0.25, bracos: { lx: -0.4, lz: 0.1, le: 0.2, rx: -0.2, rz: -0.1, re: 0 }, cabeca: { pitch: 0.4 }, expr: { triste: 0.9, smile: 0 } });
    // o ladrão espiando atrás do muro; abaixa a cabeça e deixa o saco cair
    const baixa = smooth(0.62, 0.78, u), cai = smooth(0.82, 0.9, u);
    ladrao.root.position.set(8.4, 0, 4.9); ladrao.root.rotation.y = Math.PI + 0.75;
    ladrao.pose(t, { bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.5 * (1 - cai), rz: -0.15, re: 0.3 * (1 - cai) }, lean: 0.1 * baixa,
      cabeca: { pitch: -0.05 + 0.5 * baixa, yaw: 0.1 }, expr: { triste: 0.4 + 0.6 * baixa, fechados: 0.4 * baixa, smile: 0 } });
    const m = new THREE.Vector3(); ladrao.bracos[1].segura.getWorldPosition(m);
    if (cai < 0.05) saco.position.copy(m).add(v3(0, -0.2, 0)); else saco.position.set(m.x, Math.max(0.25, m.y - 0.2 - 2.5 * cai), m.z);
    saco.rotation.z = 0.8 * cai;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // a casa arrombada: porta no chão, baú vazio, a mãe chorando
      { de: 0, fn: plano(THREE, [-4.6, 5.0, 14.5], [-3.8, 4.6, 13.0], [0, 2.2, -2.0], [0, 2.1, -2.0], 46) },
      // a mãe e o filho, de perto
      { de: 0.33, fn: plano(THREE, [-3.4, 3.4, 5.4], [-3.0, 3.3, 4.8], [0.0, 2.4, -1.8], [0.0, 2.4, -1.8], 44) },
      // o ladrão atrás do muro, olhando para a casa: baixa a cabeça e solta o saco
      { de: 0.6, fn: plano(THREE, [3.6, 4.0, -0.8], [4.0, 3.9, -0.3], [8.4, 3.4, 4.9], [8.4, 3.2, 4.9], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
