// "A job is just bread… When it spoils, like the saved bread, you think it's all over. Bread runs out… I never do."
// A noite inteira passando na mesa da cozinha: o relógio gira rápido, a luminária balança, o pai mexe nas contas,
// esfrega o rosto, apoia a cabeça; o pão do prato envelhece (encolhe, mofa, uma mosca rodeia)… e, no fim, a luz do
// amanhecer entra pela janela, o pai levanta a cabeça e olha para ela.
import { montarCozinha, criar, planosProporcionais, plano } from "./_cozinha.js";
export const perfil = { id: "k-contas", nome: "A noite passa na mesa; amanhece", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.82, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "pensativo" }]; }
export function construir(THREE, kit) {
  const { box, smooth, clamp01, Batch } = kit;
  const K = montarCozinha(THREE, kit, {}); const root = K.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // pão no prato (perto do pai, à direita dele)
  const prato = box(0.9, 0.05, 0.9, 0xf4f4f4, { radius: 0.05 }); prato.position.set(0.9, 1.97, -0.6); root.add(prato);
  const pao = box(0.7, 0.3, 0.4, 0xd89a4a, { radius: 0.12 }); pao.material = pao.material.clone(); pao.position.set(0.9, 2.15, -0.6); root.add(pao);
  const novo = new THREE.Color(0xd89a4a), velho = new THREE.Color(0x8a8a5a);
  // manchas de mofo que aparecem uma a uma
  const mofo = [];
  for (const [x, z, s] of [[-0.18, 0.1, 0.12], [0.12, -0.08, 0.1], [0.22, 0.12, 0.08], [-0.05, -0.12, 0.09], [0.0, 0.14, 0.07]]) {
    const m = box(s, 0.03, s, 0x6a8a4a, { radius: 0.02, castShadow: false }); m.position.set(0.9 + x, 2.31, -0.6 + z); m.visible = false; root.add(m); mofo.push(m);
  }
  // mosca
  const mosca = box(0.08, 0.06, 0.1, 0x111111, { radius: 0.02, castShadow: false }); root.add(mosca);
  // relógio de parede (os ponteiros giram: a noite passando)
  const relogio = new THREE.Group(); relogio.position.set(-1.75, 6.3, -5.8); root.add(relogio);
  const aro = box(1.1, 1.1, 0.12, 0x3a3a44, { radius: 0.5 }); relogio.add(aro);
  const face = box(0.95, 0.95, 0.06, 0xfaf6ea, { radius: 0.45 }); face.position.z = 0.05; relogio.add(face);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const tk = box(0.05, 0.1, 0.02, 0x333333, { castShadow: false }); tk.position.set(Math.sin(a) * 0.38, Math.cos(a) * 0.38, 0.09); tk.rotation.z = -a; relogio.add(tk); }
  const ptrH = new THREE.Group(), ptrM = new THREE.Group(); ptrH.position.z = 0.1; ptrM.position.z = 0.11; relogio.add(ptrH, ptrM);
  const h = box(0.06, 0.24, 0.02, 0x222222, { castShadow: false }); h.position.y = 0.1; ptrH.add(h);
  const mm = box(0.04, 0.36, 0.02, 0xc83a2a, { castShadow: false }); mm.position.y = 0.16; ptrM.add(mm);
  // uma conta que o pai pega e larga
  const conta = box(0.55, 0.02, 0.7, 0xf4e6b0, { radius: 0.01, castShadow: false }); root.add(conta);
  // o pai, sentado à mesa
  const pai = criar(THREE, kit, "pai"); root.add(pai.root); pai.root.position.set(0, 1.0, -3.05);
  let C = { inicio: 0, fim: 12 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // a noite passa: 3h → 6h (ponteiro dos minutos dá 3 voltas)
    const horas = 3 + 3 * smooth(0.02, 0.9, u);
    ptrM.rotation.z = -(horas % 1) * Math.PI * 2; ptrH.rotation.z = -(horas / 12) * Math.PI * 2;
    // luminária balançando de leve
    K.pend.rotation.z = Math.sin(t * 1.3) * 0.035; K.pend.rotation.x = Math.sin(t * 0.9 + 1) * 0.02;
    // pão envelhecendo
    const vel = smooth(0.3, 0.75, u);
    pao.material.color.copy(novo).lerp(velho, vel); pao.scale.set(0.7 * (1 - 0.15 * vel), 0.3 * (1 - 0.3 * vel), 0.4 * (1 - 0.12 * vel));
    pao.position.y = 2.15 - 0.045 * vel;
    mofo.forEach((m, i) => { const k = smooth(0.38 + i * 0.07, 0.44 + i * 0.07, u); m.visible = k > 0.01; m.scale.set(0.1 * k + 0.0001, 0.03, 0.1 * k + 0.0001); m.position.y = pao.position.y + pao.scale.y / 2 + 0.01; });
    // mosca rodeando o pão (depois que ele estraga)
    const mv = smooth(0.5, 0.55, u) * (1 - smooth(0.86, 0.9, u));
    mosca.visible = mv > 0.01;
    mosca.position.set(0.9 + Math.cos(t * 3.1) * 0.55, 2.6 + Math.sin(t * 5.3) * 0.15, -0.6 + Math.sin(t * 3.1) * 0.4);
    mosca.rotation.y = -t * 3.1;
    // o pai: pega a conta e lê (0–0.3) · larga e esfrega o rosto (0.3–0.5) · cabeça apoiada nas mãos (0.5–0.8) · amanhece: levanta a cabeça e olha a janela
    const pega = smooth(0.04, 0.1, u) * (1 - smooth(0.28, 0.33, u));
    const esfrega = smooth(0.33, 0.38, u) * (1 - smooth(0.5, 0.55, u));
    const apoia = smooth(0.55, 0.6, u) * (1 - smooth(0.8, 0.86, u));
    const olha = smooth(0.82, 0.9, u);
    const sobe = Math.sin(t * 2.4) * 0.12 * esfrega;
    pai.pose(t, { sentado: true, lean: 0.12 + 0.1 * apoia - 0.08 * olha,
      bracos: {
        lx: -1.1 - 0.5 * pega - 1.4 * esfrega - 0.9 * apoia + 0.2 * olha, lz: 0.15 + 0.2 * esfrega, le: 0.3 + 0.4 * pega + 1.4 * esfrega + 1.1 * apoia + sobe,
        rx: -1.1 - 0.5 * pega - 1.4 * esfrega - 0.9 * apoia + 0.2 * olha, rz: -0.15 - 0.2 * esfrega, re: 0.3 + 0.4 * pega + 1.4 * esfrega + 1.1 * apoia - sobe },
      cabeca: { pitch: 0.35 * pega + 0.15 * apoia + 0.1 * (1 - olha) - 0.15 * olha, yaw: -0.75 * olha + 0.15 * Math.sin(t * 0.7) * (1 - olha) },
      expr: { smile: 0.35 * smooth(0.9, 0.97, u), triste: 0.8 * (1 - olha) + 0.2, lagrima: 0.4 * (1 - olha), fechados: 0.7 * esfrega + 0.3 * apoia, susto: 0.15 * olha } });
    // a conta acompanha as mãos quando ele pega
    if (pega > 0.02) { conta.visible = true; conta.position.set(0, 2.0 + 0.55 * pega, -1.9 + 0.45 * pega); conta.rotation.set(-0.7 * pega, 0, 0); }
    else conta.visible = false;
    // amanhecer
    const am = smooth(0.8, 0.97, u); K.amanhecer(am); K.luzLamp.intensity = 8 * (1 - 0.6 * am); K.hemi.intensity = 0.75 + 0.6 * am;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // o pai lendo a conta, a mesa cheia (plano médio, desliza)
      { de: 0, fn: plano(THREE, [2.8, 4.4, 4.6], [2.0, 4.2, 3.8], [0, 2.6, -2.0], [0.2, 2.7, -2.2], 46) },
      // o relógio girando sobre a cabeça dele
      { de: 0.22, fn: plano(THREE, [-0.3, 5.3, 1.2], [-0.5, 5.4, 0.7], [-1.5, 5.4, -4.8], [-1.6, 5.7, -5.4], 48) },
      // o pão estragando, a mosca, o pai ao fundo com a cabeça nas mãos
      { de: 0.4, fn: plano(THREE, [3.6, 3.4, 3.4], [3.2, 3.3, 2.9], [0.7, 2.3, -0.9], [0.6, 2.5, -1.4], 44) },
      // o pai cansado, cabeça apoiada (de frente, ≥ 5 m)
      { de: 0.6, fn: plano(THREE, [-1.4, 4.0, 3.2], [-1.1, 3.9, 2.7], [0, 2.9, -2.6], [0, 2.9, -2.6], 46) },
      // amanhece: a luz entra, ele levanta a cabeça e olha a janela
      { de: 0.8, fn: plano(THREE, [3.5, 4.6, 5.0], [3.0, 4.5, 4.4], [-1.2, 3.2, -3.0], [-1.6, 3.4, -3.6], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
