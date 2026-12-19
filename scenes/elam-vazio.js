// ELAM 06: "Todo ser humano tem um espaço no coração do tamanho exato de Mim…" / [acao: nada] "Nada mais consegue
// preencher." — Deus DESENHA na tela: no céu do Elam, a luz traça um coração liso com um espaço redondo no meio; a luz
// se encaixa perfeitamente nele. Depois ela sai e outras coisas tentam entrar (celular, troféu, moedas, controle,
// sacola): nenhuma encaixa e todas quicam pra fora.
import { palcoElam } from "./_elam-palco.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";
import { pecas } from "./_redondo.js";

export const perfil = { id: "elam-vazio", nome: "O espaço do tamanho de Deus", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.3, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const { rb, bola, cil, anel, em } = pecas(THREE, kit);
  const palco = palcoElam(THREE, kit);
  const root = palco.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const S = 1.15, CEN = v3(0, 2.6, 0), HR = 0.4, HY = 0.12;
  const sh = new THREE.Shape();
  sh.moveTo(0, -1.0 * S); sh.bezierCurveTo(-0.2 * S, -0.75 * S, -1.15 * S, -0.25 * S, -1.0 * S, 0.35 * S); sh.bezierCurveTo(-0.9 * S, 0.95 * S, -0.15 * S, 1.0 * S, 0, 0.45 * S);
  sh.bezierCurveTo(0.15 * S, 1.0 * S, 0.9 * S, 0.95 * S, 1.0 * S, 0.35 * S); sh.bezierCurveTo(1.15 * S, -0.25 * S, 0.2 * S, -0.75 * S, 0, -1.0 * S);
  const furo = new THREE.Path(); furo.absarc(0, HY, HR, 0, Math.PI * 2, true); sh.holes.push(furo);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 6, curveSegments: 48 }); geo.translate(0, 0, -0.175);
  const matC = new THREE.MeshStandardMaterial({ color: 0xff8a9a, emissive: 0xc83a5a, emissiveIntensity: 0.45, roughness: 0.85, transparent: true, opacity: 0 });
  const cor = new THREE.Mesh(geo, matC); cor.position.copy(CEN); root.add(cor);
  // contorno de luz do espaço (anel que brilha) e brilho do coração
  const aro = new THREE.Mesh(new THREE.TorusGeometry(HR + 0.03, 0.035, 12, 64), new THREE.MeshBasicMaterial({ color: 0xffe6a0, transparent: true, opacity: 0, toneMapped: false }));
  aro.position.copy(CEN).add(v3(0, HY, 0.2)); root.add(aro);
  const luzC = new THREE.PointLight(0xff9ab0, 0, 6, 1.4); luzC.position.copy(CEN).add(v3(0, 0, 1.5)); root.add(luzC);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.1, luz: 1.2, alcance: 3 }); root.add(orbe.root, orbe.trilha);
  // as coisas que tentam preencher
  const coisas = [];
  const cel = new THREE.Group(); cel.add(rb(0.42, 0.78, 0.08, 0x2a2a36, 0.06)); cel.add(em(rb(0.36, 0.66, 0.02, 0x5ab4f0, 0.04, { emissive: 0x2a6aa8, emissiveIntensity: 0.8 }), 0, 0, 0.05)); coisas.push(cel);
  const trofeu = new THREE.Group(); trofeu.add(em(cil(0.26, 0.12, 0.42, 0xf2c94a, { metalness: 0.4, roughness: 0.35 }), 0, 0.2, 0)); trofeu.add(em(cil(0.05, 0.05, 0.25, 0xf2c94a), 0, -0.1, 0)); trofeu.add(em(rb(0.38, 0.12, 0.3, 0xa87a2a, 0.04), 0, -0.26, 0));
  for (const s of [-1, 1]) trofeu.add(em(anel(0.1, 0.025, 0xf2c94a), 0.3 * s, 0.25, 0)); coisas.push(trofeu);
  const moedas = new THREE.Group(); for (let i = 0; i < 5; i++) moedas.add(em(cil(0.3, 0.3, 0.07, 0xe8b830, { metalness: 0.5, roughness: 0.3 }), (i % 2) * 0.03, i * 0.08 - 0.16, 0)); moedas.rotation.x = 0.4; coisas.push(moedas);
  const ctrl = new THREE.Group(); ctrl.add(rb(0.8, 0.32, 0.2, 0x3a3a4a, 0.14)); for (const s of [-1, 1]) ctrl.add(em(bola(0.16, 0.16, 0.13, 0x3a3a4a), 0.36 * s, -0.08, 0));
  ctrl.add(em(bola(0.05, 0.05, 0.03, 0xd8553f), 0.22, 0.04, 0.11)); ctrl.add(em(bola(0.05, 0.05, 0.03, 0x5aa8e8), 0.3, -0.04, 0.11)); coisas.push(ctrl);
  const sacola = new THREE.Group(); sacola.add(rb(0.6, 0.66, 0.26, 0xe86aa8, 0.06)); sacola.add(em(anel(0.15, 0.025, 0x8a3a6a), 0, 0.4, 0)); coisas.push(sacola);
  coisas.forEach((g) => { g.scale.setScalar(1.15); root.add(g); });
  const ORIG = [v3(-3.4, 4.6, 1.2), v3(3.4, 4.2, 1.0), v3(-3.2, 0.8, 1.4), v3(3.3, 1.0, 1.2), v3(0.2, 5.2, 1.4)];
  const furoW = CEN.clone().add(v3(0, HY, 0.25));
  let C = { inicio: 0, fim: 14 }, M = { nada: null };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    palco.base.atualizar(t, {});
    const tn = marcos?.nada ?? M.nada ?? C.inicio + (C.fim - C.inicio) * 0.62;
    const u1 = clamp01((t - C.inicio) / Math.max(0.5, tn - C.inicio)), u2 = clamp01((t - tn) / Math.max(0.5, C.fim - tn));
    // parte 1: a luz desenha o coração (contorno) e se encaixa no espaço
    const desenha = smooth(0.02, 0.45, u1);
    matC.opacity = desenha; matC.transparent = desenha < 0.99; matC.depthWrite = desenha >= 0.99; cor.scale.setScalar(0.7 + 0.3 * ease.inOut(desenha)); cor.rotation.y = Math.sin(t * 0.5) * 0.12;
    aro.material.opacity = smooth(0.4, 0.55, u1) * (0.7 + 0.3 * Math.sin(t * 5)); aro.rotation.y = cor.rotation.y;
    luzC.intensity = 2.2 * desenha;
    const encaixa = ease.inOut(smooth(0.6, 0.85, u1)), sai = ease.inOut(smooth(0.0, 0.15, u2));
    const caminho = (tt) => {
      const a = (tt - C.inicio) * 2.4, k = smooth(0.02, 0.45, clamp01((tt - C.inicio) / Math.max(0.5, tn - C.inicio)));
      const contorno = CEN.clone().add(v3(Math.sin(a) * 1.35, Math.cos(a) * 1.15 + 0.1, 0.45));
      const p = contorno.lerp(furoW, encaixa);
      return p.lerp(CEN.clone().add(v3(-2.2, 2.4, 1.0)), sai);
    };
    orbe.mover(caminho, t, { visivel: smooth(0.0, 0.04, u1) * (1 - smooth(0.12, 0.2, u2)) });
    // parte 2: cada coisa voa até o espaço, bate e quica pra fora
    coisas.forEach((g, i) => {
      const a0 = 0.12 + i * 0.15, k = clamp01((u2 - a0) / 0.2);
      g.visible = u2 > a0 - 0.02;
      const vai = ease.inOut(smooth(0, 0.55, k)), volta = smooth(0.55, 1, k);
      const quase = furoW.clone().add(v3(0, 0, 0.55));
      const fora = ORIG[i].clone().multiplyScalar(1.25).add(v3(0, 0, 0.6));
      const p = ORIG[i].clone().lerp(quase, vai).lerp(fora, volta);
      p.x += Math.sin(k * 40) * 0.05 * smooth(0.5, 0.6, k) * (1 - smooth(0.6, 0.75, k));
      g.position.copy(p); g.rotation.set(Math.sin(t + i) * 0.2, t * 0.8 + i, Math.sin(t * 1.3 + i) * 0.2 + volta * 2);
    });
    aro.scale.setScalar(1 + 0.08 * Math.sin(t * 6) * (u2 > 0 ? 1 : 0));
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; M = { nada: marcos?.nada ?? null };
    const tn = M.nada ?? inicio + (fim - inicio) * 0.62;
    return [
      { inicio, fim: tn, fn: plano(THREE, [0.3, 2.6, 9.6], [0.2, 2.6, 7.8], [0, 2.6, 0], [0, 2.6, 0], 40) },
      { inicio: tn, fim, fn: plano(THREE, [1.4, 1.8, 9.8], [1.0, 2.0, 8.6], [0, 2.7, 0], [0, 2.7, 0], 46) },
    ];
  }
  return { root, atualizar, planos, estilo: { ...palco.base.estilo, ao: null }, nevoa: palco.base.nevoa, ancoras: { centro: () => v3(0, 2.6, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
