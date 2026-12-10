// en22: "She hasn't gotten out of bed in two weeks. I call her, but she doesn't come… so I bring her water and food…"
// TRÊS MANHÃS seguidas no quarto da mãe (cenário liso): relógio redondo marcando 6:30, luz dourada da manhã.
// Em cada manhã o Miguel entra num passo vivo, deixa um COPO D'ÁGUA CHEIO e um prato no criado-mudo e olha pra mãe.
// A mãe fica na cama, encolhida, virada pra janela. A câmera fecha no copo a cada vez (detalhe plantado BEM claro).
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { montarQuartoMae } from "./d-quarto-mae.js";
import { pecas } from "./_redondo.js";

export const perfil = { id: "d-manhas", nome: "Três manhãs: o copo d'água", tipo: "acao" };
export function sons(m, c) {
  const d = c.fim - c.inicio;
  return [0, 1, 2].map((k) => ({ som: "passaro", t: c.inicio + d * (k / 3 + 0.05), vol: 0.1 }));
}
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }]; }

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const Q = montarQuartoMae(THREE, kit, { dia: true });
  const E = 1.7, root = new THREE.Group(); Q.root.scale.setScalar(E); root.add(Q.root);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, bola, cil, em } = pecas(THREE, kit);
  // manhã: luz dourada entrando pela janela
  Q.lua.color.set(0xffc880); Q.lua.intensity = 2.8; Q.lua.position.set(3, 5, -1);
  const sol = new THREE.PointLight(0xffd8a0, 7, 14, 1.4); sol.position.set(1.6, 3.6, -3.6); Q.root.add(sol);
  // relógio redondo na parede (6:30)
  const rel = new THREE.Group();
  rel.add(em(cil(0.5, 0.5, 0.1, 0xfff8ea), 0, 0, 0, Math.PI / 2)); rel.add(em(kit.box(0.04, 0.04, 0.04, 0xf2c230), 0, 0, 0.07));
  const ponteiroH = rb(0.06, 0.28, 0.03, 0x2a2a30, 0.02), ponteiroM = rb(0.05, 0.4, 0.03, 0x2a2a30, 0.02);
  ponteiroH.geometry.translate(0, 0.12, 0); ponteiroM.geometry.translate(0, 0.18, 0);
  ponteiroH.position.z = ponteiroM.position.z = 0.07; rel.add(ponteiroH, ponteiroM);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 12, 36), kit.mat(0xe86a7a)); rel.add(aro);
  rel.position.set(-0.6, 4.1, -4.9); Q.root.add(rel);
  // prato com torrada (comida) que o Miguel deixa junto com o copo
  const prato = new THREE.Group();
  prato.add(em(cil(0.24, 0.2, 0.05, 0xffffff), 0, 0.025, 0));
  prato.add(em(rb(0.22, 0.07, 0.18, 0xd8964a, 0.03), 0, 0.08, 0));
  prato.add(em(bola(0.05, 0.03, 0.05, 0xe84a5a), 0.08, 0.12, 0.03));
  Q.root.add(prato);
  const pratoMao = prato.clone(); Q.root.add(pratoMao);
  const copoMao = Q.copo.clone(); Q.root.add(copoMao);
  const mae = criar(THREE, kit, "mae2"); Q.root.add(mae.root); mae.root.scale.setScalar(1.3 / E);
  const mig = criar(THREE, kit, "miguelPe"); Q.root.add(mig.root); mig.root.scale.setScalar(1.3 / E);
  const NS = { copo: v3(-1.4, 1.53, -3.05), prato: v3(-1.9, 1.53, -3.45) }; // em cima do criado-mudo

  let C = { inicio: 0, fim: 9 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = Math.min(2, Math.floor(u * 3)), w = u * 3 - k; // manhã k (0..2), progresso w (0..1)
    // relógio 6:30 (o ponteiro dos minutos anda um pouquinho em cada manhã)
    ponteiroH.rotation.z = -(6.5 / 12) * Math.PI * 2; ponteiroM.rotation.z = -(0.5 + w * 0.05) * Math.PI * 2;
    // mãe: encolhida, virada pra janela, respiração lenta; na 3ª manhã um suspiro
    const suspiro = k === 2 ? Math.exp(-Math.pow((w - 0.7) / 0.08, 2)) : 0;
    mae.root.position.set(1.7, 1.22, -3.3); mae.root.rotation.y = -1.1;
    mae.pose(t, { sentado: true, vivo: true, squash: -0.05 * suspiro, lean: 0.32, bracos: { lx: -0.55, lz: 0.25, le: 1.0, rx: -0.55, rz: -0.25, re: 1.0 },
      cabeca: { yaw: -0.15, pitch: 0.42 }, expr: { smile: 0, triste: 0.9, fechados: 0.55 } });
    // Miguel: entra (0–0.32), estende e deixa copo e prato (0.36–0.6), dá um passinho atrás e olha pra mãe (0.66–1)
    const vai = smooth(0.02, 0.32, w), poe = smooth(0.36, 0.58, w), recua = smooth(0.66, 0.82, w);
    const x = -3.9 + 0.95 * vai - 0.3 * recua, z = 1.8 - 4.75 * vai + 0.35 * recua;
    mig.root.position.set(x, 0, z);
    mig.root.rotation.y = vai < 0.97 ? Math.PI * 0.92 : Math.PI / 2 - 0.15 + 0.55 * recua;
    const andando = (vai > 0.02 && vai < 0.97) || (recua > 0.02 && recua < 0.98);
    const estende = Math.sin(Math.PI * poe);
    const chega = Math.exp(-Math.pow((w - 0.33) / 0.03, 2));
    mig.pose(t, { andar: andando ? 1 : 0, fase: t * 2.6, vivo: true, squash: -0.07 * chega,
      bracos: { lx: -0.55 - 0.85 * estende, lz: 0.1, le: 0.5 * (1 - estende), rx: -0.55 - 0.85 * estende, rz: -0.1, re: 0.5 * (1 - estende) },
      cabeca: { yaw: recua > 0.2 ? 0.55 * recua : 0, pitch: -0.05 + 0.2 * estende }, expr: { smile: 0.05, triste: 0.65 } });
    // copo e prato: nas mãos até pousar; depois ficam no criado-mudo (com um "plim" elástico ao pousar)
    const pousou = poe >= 0.55;
    const maos = v3(0.55, 1.32 + 0.15 * estende, 0).applyAxisAngle(v3(0, 1, 0), mig.root.rotation.y).add(mig.root.position);
    copoMao.visible = pratoMao.visible = !pousou;
    copoMao.position.lerpVectors(maos.clone().add(v3(0, 0, 0.12)), NS.copo, smooth(0.15, 0.55, poe));
    pratoMao.position.lerpVectors(maos.clone().add(v3(0, -0.05, -0.14)), NS.prato, smooth(0.15, 0.55, poe));
    Q.copo.visible = prato.visible = pousou;
    Q.copo.position.copy(NS.copo); prato.position.copy(NS.prato);
    const plim = pousou ? Math.exp(-((poe - 0.55) * 20)) * Math.sin((w - 0.5) * 60) * 0.12 : 0;
    Q.copo.scale.set(1 - plim * 0.5, 1 + plim, 1 - plim * 0.5);
    Q.cortE.rotation.z = Math.sin(t * 1.3) * 0.04; Q.cortD.rotation.z = -Math.sin(t * 1.1 + 1) * 0.04;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    const W = (a) => a.map((v) => v * E);
    const L = [];
    // cada manhã: plano aberto do Miguel entrando → fecha devagar no criado-mudo quando ele deixa o copo
    const abertos = [
      [W([-0.6, 3.9, 4.9]), W([-0.5, 3.7, 4.3]), W([-0.2, 1.5, -2.6]), W([-0.3, 1.5, -2.8])],
      [W([-0.2, 2.9, 2.8]), W([-0.4, 2.8, 2.3]), W([-1.6, 1.5, -2.2]), W([-1.6, 1.5, -2.6])],
      [W([1.0, 3.4, 2.4]), W([0.7, 3.2, 1.9]), W([-1.3, 1.5, -2.6]), W([-1.4, 1.5, -2.8])],
    ];
    for (let k = 0; k < 3; k++) {
      const [p0, p1, a0, a1] = abertos[k];
      L.push({ de: k / 3, fn: plano(THREE, p0, p1, a0, a1, 46) });
      // fechando no copo (bem claro): câmera baixa, de frente pro criado-mudo
      L.push({ de: k / 3 + 0.36 / 3, fn: plano(THREE, W([0.6, 2.9, 0.4]), W([0.25, 2.7, -0.1]), W([-2.0, 1.45, -3.0]), W([-1.8, 1.5, -3.1]), 46) });
    }
    return planosProporcionais(L, inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.004, max: 0.01 }, quente: 0.45 } };
}
