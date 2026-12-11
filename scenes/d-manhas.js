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

  // calendário na parede com 14 dias riscados ("two weeks")
  const cal = new THREE.Group();
  cal.add(em(rb(1.1, 1.2, 0.06, 0xfffaf0, 0.08), 0, 0, 0)); cal.add(em(rb(1.1, 0.26, 0.08, 0xe86a7a, 0.08), 0, 0.5, 0.01));
  const xis = [];
  for (let d = 0; d < 21; d++) { const cx = -0.4 + (d % 7) * 0.133, cy = 0.22 - Math.floor(d / 7) * 0.26;
    cal.add(em(rb(0.09, 0.09, 0.02, 0xe8e0d0, 0.02), cx, cy, 0.04));
    if (d < 14) { const x1 = rb(0.13, 0.025, 0.02, 0xd03030, 0.01), x2 = rb(0.13, 0.025, 0.02, 0xd03030, 0.01);
      x1.position.set(cx, cy, 0.06); x2.position.set(cx, cy, 0.06); x1.rotation.z = 0.8; x2.rotation.z = -0.8; cal.add(x1, x2); xis.push(x1, x2); } }
  cal.position.set(-1.9, 3.7, -4.9); Q.root.add(cal);

  // UMA manhã, várias cenas (pedido do usuário, 11/dez/2026: troca de cena, sempre informação nova):
  // quarto escuro → calendário (2 semanas riscadas) e relógio 6:30 → Miguel chama da porta (mãos na boca) →
  // a mãe não se mexe → ele entra com copo e prato → deixa no criado-mudo (o copo de perto)
  let C = { inicio: 0, fim: 9 }; const SEGS = [];
  const PORTA = v3(-3.4, 0, 1.2), MEIO = v3(-2.0, 0, -0.3), FIM = v3(-2.6, 0, -2.95); // desvia da poltrona (-4, -1.4)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    ponteiroH.rotation.z = -(6.5 / 12) * Math.PI * 2; ponteiroM.rotation.z = -(0.5 + u * 0.03) * Math.PI * 2;
    // o último X do calendário se desenha quando a câmera chega nele
    const risca = smooth(0.2, 0.28, u); xis.slice(-2).forEach((x) => x.scale.set(Math.max(0.01, risca), 1, 1));
    mae.root.position.set(1.7, 1.22, -3.3); mae.root.rotation.y = -1.1;
    const ouve = Math.exp(-Math.pow((u - 0.5) / 0.035, 2)); // quase reage ao chamado, mas não consegue
    mae.pose(t, { sentado: true, vivo: true, lean: 0.32, bracos: { lx: -0.55, lz: 0.25, le: 1.0, rx: -0.55, rz: -0.25, re: 1.0 },
      cabeca: { yaw: -0.15 - 0.1 * ouve, pitch: 0.42 - 0.1 * ouve }, expr: { smile: 0, triste: 0.9, fechados: 0.55 - 0.25 * ouve } });
    // Miguel: chama da porta (0.35–0.55) com as mãos em volta da boca (aqui ele "infla" no chamado);
    // entra com copo e prato (0.6–0.8), pousa (0.8–0.92), dá um passinho pra trás e olha pra mãe
    const chama = smooth(0.34, 0.37, u) * (1 - smooth(0.45, 0.48, u));
    const grita = Math.exp(-Math.pow((u - 0.39) / 0.025, 2)) + Math.exp(-Math.pow((u - 0.44) / 0.025, 2));
    const vai = smooth(0.53, 0.82, u), poe = smooth(0.82, 0.9, u), recua = smooth(0.92, 0.98, u);
    const k1 = Math.min(1, vai / 0.5), k2 = Math.max(0, (vai - 0.5) / 0.5);
    const pos = (vai < 0.5 ? PORTA.clone().lerp(MEIO, k1) : MEIO.clone().lerp(FIM, k2)).add(v3(-0.3 * recua, 0, 0.35 * recua)); mig.root.position.copy(pos);
    const rSeg = vai < 0.5 ? Math.atan2(MEIO.x - PORTA.x, MEIO.z - PORTA.z) : Math.atan2(FIM.x - MEIO.x, FIM.z - MEIO.z);
    mig.root.rotation.y = u < 0.52 ? 2.31 : (vai < 0.97 ? rSeg : Math.PI / 2 - 0.15 + 0.55 * recua);
    const andando = (vai > 0.02 && vai < 0.97) || (recua > 0.02 && recua < 0.98);
    const estende = Math.sin(Math.PI * poe), leva = u >= 0.52 ? 1 : 0;
    mig.pose(t, { andar: andando ? 1 : 0, fase: t * 2.0, vivo: true, squash: 0.05 * grita,
      bracos: chama > 0.01 ? { lx: -0.55 - 1.3 * chama, lz: 0.1 - 0.4 * chama, le: 0.5 + 1.4 * chama, rx: -0.55 - 1.3 * chama, rz: -0.1 + 0.4 * chama, re: 0.5 + 1.4 * chama }
        : { lx: -0.55 - 0.85 * estende, lz: 0.1, le: 0.5 * (1 - estende), rx: -0.55 - 0.85 * estende, rz: -0.1, re: 0.5 * (1 - estende) },
      cabeca: { yaw: recua > 0.2 ? 0.55 * recua : 0, pitch: -0.05 + 0.2 * estende - 0.1 * chama }, expr: { smile: 0.05, triste: 0.65, aberta: 0.5 * chama } });
    const pousou = poe >= 0.55;
    const maos = v3(0.55, 1.32 + 0.15 * estende, 0).applyAxisAngle(v3(0, 1, 0), mig.root.rotation.y).add(mig.root.position);
    copoMao.visible = pratoMao.visible = leva && !pousou;
    copoMao.position.lerpVectors(maos.clone().add(v3(0, 0, 0.12)), NS.copo, smooth(0.15, 0.55, poe));
    pratoMao.position.lerpVectors(maos.clone().add(v3(0, -0.05, -0.14)), NS.prato, smooth(0.15, 0.55, poe));
    Q.copo.visible = prato.visible = pousou;
    Q.copo.position.copy(NS.copo); prato.position.copy(NS.prato);
    const plim = pousou ? Math.exp(-((poe - 0.55) * 20)) * Math.sin((u - 0.85) * 120) * 0.12 : 0;
    Q.copo.scale.set(1 - plim * 0.5, 1 + plim, 1 - plim * 0.5);
    Q.cortE.rotation.z = Math.sin(t * 1.3) * 0.04; Q.cortD.rotation.z = -Math.sin(t * 1.1 + 1) * 0.04;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    const W = (a) => a.map((v) => v * E);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, W([-0.6, 3.9, 4.9]), W([-0.4, 3.6, 4.2]), W([0.6, 1.6, -2.8]), W([0.8, 1.6, -3.0]), 46) },          // quarto, a mãe de costas
      { de: 0.17, fn: plano(THREE, W([-1.4, 3.7, -0.4]), W([-1.0, 3.8, -0.7]), W([-1.9, 3.7, -4.9]), W([-0.7, 4.0, -4.9]), 40) },   // calendário → relógio
      { de: 0.33, fn: plano(THREE, W([-1.0, 2.5, -1.1]), W([-1.4, 2.4, -0.8]), W([-3.4, 2.0, 1.2]), W([-3.4, 2.0, 1.2]), 44) },     // Miguel chama da porta
      { de: 0.47, fn: plano(THREE, W([-2.5, 2.9, -0.9]), W([-2.1, 2.8, -1.2]), W([1.7, 2.0, -3.3]), W([1.7, 2.0, -3.3]), 44) },     // a mãe não se mexe
      { de: 0.53, fn: plano(THREE, W([1.8, 3.1, 2.8]), W([1.6, 3.0, 0.8]), W([-3.0, 1.6, 0.8]), W([-2.4, 1.6, -2.2]), 46) },       // ele entra com copo e prato
      { de: 0.81, fn: plano(THREE, W([0.6, 2.9, 0.4]), W([0.25, 2.7, -0.1]), W([-2.0, 1.45, -3.0]), W([-1.8, 1.5, -3.1]), 46) },     // o copo no criado-mudo
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.004, max: 0.01 }, quente: 0.45 } };
}
