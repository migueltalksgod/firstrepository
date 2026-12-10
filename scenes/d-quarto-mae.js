// en22: "She hasn't left her bed in two weeks."
// Quarto da mãe à noite, cenário ARREDONDADO: cama fofa, travesseiros redondos, janela em arco com lua,
// criado-mudo redondo com abajur. A mãe sentada na cama, encolhida e triste. O Miguel entra num trotezinho,
// deixa um copo d'água no criado-mudo (DETALHE PLANTADO) e olha pra ela.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";

export const perfil = { id: "d-quarto-mae", nome: "Quarto da mãe à noite", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.14, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }]; }

export function montarQuartoMae(THREE, kit, { dia = false } = {}) {
  const P = pecas(THREE, kit);
  const { rb, bola, cil, capsula, anel, em } = P;
  const root = new THREE.Group();
  const parede = dia ? 0xc8b8e8 : 0x6a5a98, rodape = 0xf2e8f6;
  // piso de madeira arredondado (tábuas largas de cantos macios)
  for (let i = -4; i <= 4; i++) root.add(em(rb(1.18, 0.2, 12, i % 2 ? 0xa8744a : 0x9a6a42, 0.09), i * 1.2, -0.1, 0));
  // paredes: fundo e esquerda, com cantos arredondados e uma "curva" no canto
  root.add(em(rb(11, 7, 0.5, parede, 0.25), 0, 3.4, -5.2));
  root.add(em(rb(0.5, 7, 11, parede, 0.25), -5.2, 3.4, 0.3));
  root.add(em(cil(0.9, 0.9, 7, parede), -4.7, 3.4, -4.7));
  root.add(em(rb(11, 0.4, 0.3, rodape, 0.15), 0, 0.2, -4.9));
  root.add(em(rb(0.3, 0.4, 11, rodape, 0.15), -4.9, 0.2, 0.3));
  // janela em arco com lua (ou sol) e cortinas fofinhas
  const jan = new THREE.Group();
  jan.add(em(rb(2.4, 2.2, 0.1, dia ? 0xbfe4ff : 0x1a2a5a, 0.1), 0, 0, 0));
  jan.add(em(cil(1.2, 1.2, 0.1, dia ? 0xbfe4ff : 0x1a2a5a), 0, 1.1, 0, Math.PI / 2));
  jan.add(em(anel(1.2, 0.09, 0xf6f0fa), 0, 1.1, 0.05));
  jan.add(em(rb(0.18, 2.3, 0.18, 0xf6f0fa, 0.08), -1.2, 0, 0.05));
  jan.add(em(rb(0.18, 2.3, 0.18, 0xf6f0fa, 0.08), 1.2, 0, 0.05));
  jan.add(em(rb(2.6, 0.2, 0.3, 0xf6f0fa, 0.08), 0, -1.1, 0.1));
  const astro = bola(0.35, 0.35, 0.05, dia ? 0xfff0a0 : 0xf4f0d8, { emissive: dia ? 0xffe080 : 0xe8e4c8, emissiveIntensity: 0.8 });
  jan.add(em(astro, 0.55, 1.2, 0.06));
  for (let k = 0; k < 6; k++) jan.add(em(bola(0.05, 0.05, 0.02, 0xffffff, { emissive: 0xffffff }), -0.8 + (k * 0.37) % 1.6, 0.2 + (k * 0.71) % 1.7, 0.06));
  const cortE = capsula(0.38, 2.6, 0x8a4a7a), cortD = capsula(0.38, 2.6, 0x8a4a7a);
  jan.add(em(cortE, -1.55, 0.4, 0.3)); jan.add(em(cortD, 1.55, 0.4, 0.3));
  jan.position.set(1.4, 3.6, -4.9); root.add(jan);
  // cama: base de madeira arredondada, colchão fofo, cabeceira em arco, travesseiros e edredom
  const cama = new THREE.Group();
  cama.add(em(rb(3.6, 0.7, 4.6, 0x7a4a2e, 0.3), 0, 0.35, 0));
  cama.add(em(rb(3.4, 0.55, 4.4, 0xf4eee6, 0.27), 0, 0.95, 0));
  cama.add(em(rb(3.8, 1.8, 0.4, 0x7a4a2e, 0.2), 0, 1.6, -2.3));
  cama.add(em(cil(1.9, 1.9, 0.4, 0x7a4a2e), 0, 2.5, -2.3, Math.PI / 2));
  cama.add(em(bola(0.95, 0.45, 0.45, 0xffffff), -0.8, 1.55, -1.75, 0.35));
  cama.add(em(bola(0.95, 0.45, 0.45, 0xf6eefa), 0.8, 1.55, -1.75, 0.35));
  const edredom = rb(3.5, 0.5, 2.8, dia ? 0x6a9ad8 : 0x4a6aa8, 0.24); cama.add(em(edredom, 0, 1.25, 0.75));
  cama.add(em(rb(3.52, 0.12, 0.5, 0xf4eee6, 0.06), 0, 1.5, -0.6));
  cama.position.set(1.2, 0, -2.6); root.add(cama);
  // criado-mudo redondo (à esquerda da cama), abajur de cúpula redonda e o copo d'água
  const cm = new THREE.Group();
  cm.add(em(cil(0.75, 0.7, 1.4, 0xc88a5a), 0, 0.7, 0));
  cm.add(em(cil(0.82, 0.82, 0.16, 0xd89a6a), 0, 1.45, 0));
  cm.add(em(bola(0.14, 0.14, 0.14, 0xf2c230), 0.3, 0.75, 0.68));
  cm.add(em(cil(0.08, 0.12, 0.8, 0xf6f0e6), -0.3, 1.9, -0.25));
  const cupula = cil(0.3, 0.45, 0.5, 0xffe0a8, { emissive: 0xffc070, emissiveIntensity: dia ? 0.1 : 0.7 }); cm.add(em(cupula, -0.3, 2.45, -0.25));
  cm.position.set(-1.65, 0, -3.3); root.add(cm);
  const luzAbajur = new THREE.PointLight(0xffc888, dia ? 0 : 9, 16, 1.6); luzAbajur.position.set(-1.95, 2.6, -3.2); root.add(luzAbajur);
  const copo = new THREE.Group();
  copo.add(em(cil(0.16, 0.13, 0.42, 0xdff4ff, { transparent: true, opacity: 0.45, roughness: 0.1 }), 0, 0.21, 0));
  copo.add(em(cil(0.145, 0.125, 0.3, 0x7ac8f0, { transparent: true, opacity: 0.75, emissive: 0x2a6a9a, emissiveIntensity: 0.3 }), 0, 0.16, 0));
  root.add(copo);
  // tapete redondo e uma poltrona fofinha ao fundo (preenche o quadro)
  root.add(em(cil(2.2, 2.2, 0.06, 0xd87a9a), -1.2, 0.03, 0.9));
  root.add(em(cil(1.6, 1.6, 0.07, 0xf2c0d0), -1.2, 0.05, 0.9));
  const polt = new THREE.Group();
  polt.add(em(rb(1.8, 0.9, 1.6, 0xe0a050, 0.4), 0, 0.6, 0));
  polt.add(em(rb(1.8, 1.6, 0.5, 0xe0a050, 0.24), 0, 1.3, -0.6));
  polt.add(em(capsula(0.26, 1.0, 0xd89040), -0.85, 1.1, 0.05, Math.PI / 2));
  polt.add(em(capsula(0.26, 1.0, 0xd89040), 0.85, 1.1, 0.05, Math.PI / 2));
  polt.position.set(-4.0, 0, -1.4); polt.rotation.y = 0.6; root.add(polt);
  // quadro redondo na parede
  root.add(em(cil(0.6, 0.6, 0.08, 0xf6e6c8), -2.6, 4.4, -4.9, Math.PI / 2));
  root.add(em(bola(0.28, 0.28, 0.04, 0xe86a7a), -2.6, 4.45, -4.83));
  // luzes: lua azul pela janela + ambiente suave + frente fraca pra ver os rostos
  const hemi = new THREE.HemisphereLight(dia ? 0xfff4e6 : 0x8a90d8, 0x4a3a5a, dia ? 1.4 : 0.8); root.add(hemi);
  const lua = new THREE.DirectionalLight(dia ? 0xfff0d0 : 0x9ab0ff, dia ? 2.2 : 1.1); lua.position.set(3, 6, -2); lua.castShadow = true; root.add(lua); root.add(lua.target);
  const frente = new THREE.PointLight(dia ? 0xfff2e0 : 0xc8b8ff, dia ? 6 : 5, 26, 1.2); frente.position.set(0.5, 4.5, 3.5); root.add(frente);
  return { root, cama, copo, cm, luzAbajur, cortE, cortD, astro, edredom, hemi, lua };
}

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const Q = montarQuartoMae(THREE, kit);
  // quarto em "unidades de quarto" escalado por E; os bonecos entram dentro dele com escala 1/E
  const E = 1.7, root = new THREE.Group(); Q.root.scale.setScalar(E); root.add(Q.root);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mae = criar(THREE, kit, "mae2"); Q.root.add(mae.root); mae.root.scale.setScalar(1 / E);
  const mig = criar(THREE, kit, "miguelPe"); Q.root.add(mig.root); mig.root.scale.setScalar(1 / E);
  const copoMao = Q.copo.clone(); Q.root.add(copoMao);
  let C = { inicio: 0, fim: 6 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // mãe: sentada na cama encostada nos travesseiros, encolhida, cabeça baixa; um suspiro (achata e volta) no meio
    const suspiro = Math.exp(-Math.pow((u - 0.55) / 0.06, 2));
    mae.root.position.set(1.4, 1.22, -3.25); mae.root.rotation.y = -0.45;
    mae.pose(t, { sentado: true, vivo: true, squash: -0.06 * suspiro, lean: 0.25, bracos: { lx: -0.5, lz: 0.25, le: 0.9, rx: -0.5, rz: -0.25, re: 0.9 },
      cabeca: { yaw: -0.25, pitch: 0.38 - 0.12 * suspiro }, expr: { smile: 0, triste: 0.9, fechados: 0.35 } });
    // Miguel: entra num trotezinho (0–0.35), estica o braço e põe o copo (0.35–0.55), dá um passinho pra trás e olha pra mãe
    const vai = smooth(0.0, 0.35, u), poe = smooth(0.38, 0.52, u), recua = smooth(0.58, 0.72, u);
    const x = -3.9 + 1.25 * vai - 0.35 * recua, z = 1.6 - 4.4 * vai + 0.6 * recua;
    mig.root.position.set(x, 0, z);
    mig.root.rotation.y = vai < 0.98 ? Math.PI * 0.95 : Math.PI / 2 + 0.25 * recua;
    const andando = (vai > 0.02 && vai < 0.98) || (recua > 0.02 && recua < 0.98);
    const estende = Math.sin(Math.PI * poe);
    const chega = Math.exp(-Math.pow((u - 0.36) / 0.03, 2)); // "freadinha" elástica ao chegar
    mig.pose(t, { andar: andando ? 1 : 0, fase: t * 3.2, vivo: true, squash: -0.08 * chega,
      bracos: { lx: -0.15, lz: 0.12, le: 0, rx: -0.5 - 1.0 * estende + 0.35 * (1 - poe) * vai, rz: -0.12, re: 0.25 * (1 - estende) },
      cabeca: { yaw: recua > 0.3 ? -0.5 * recua : 0, pitch: -0.1 + 0.15 * estende }, expr: { smile: 0.05, triste: 0.6 } });
    // copo: na mão até pousar; depois fica no criado-mudo
    Q.copo.position.set(-1.45, 1.53, -2.95); Q.copo.visible = poe >= 0.6;
    copoMao.visible = poe < 0.6;
    const mao = v3(-0.26, 0.95 + 0.2 * estende, 0.32 + 0.2 * estende).applyAxisAngle(v3(0, 1, 0), mig.root.rotation.y).add(mig.root.position);
    copoMao.position.lerpVectors(mao, Q.copo.position, smooth(0.2, 0.6, poe));
    // cortina balança de leve (vida no cenário)
    Q.cortE.rotation.z = Math.sin(t * 1.3) * 0.04; Q.cortD.rotation.z = -Math.sin(t * 1.1 + 1) * 0.04;
    Q.luzAbajur.intensity = 9 + Math.sin(t * 7) * 0.25;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    const W = (a) => a.map((v) => v * E);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, W([1.2, 3.4, 4.6]), W([0.8, 3.1, 3.8]), W([-0.6, 1.4, -2.2]), W([-0.6, 1.35, -2.5]), 48) },
      { de: 0.34, fn: plano(THREE, W([-1.2, 1.9, 0.9]), W([-1.4, 1.8, 0.5]), W([-2.4, 1.1, -2.9]), W([-2.3, 1.1, -3.0]), 46) },
      { de: 0.62, fn: plano(THREE, W([-1.6, 2.9, 2.4]), W([-1.2, 2.7, 1.8]), W([0.6, 1.65, -2.9]), W([0.7, 1.65, -3.0]), 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0 };
}
