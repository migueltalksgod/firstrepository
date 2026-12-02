// Ep8: "Há dois desejos brigando dentro de você." Um jardim dentro de um grande coração voxel:
// de um lado uma planta dourada luminosa (o desejo de estar perto de Deus), do outro um
// espinheiro escuro (o prazer do momento). Os dois se empurram, balançando.
// [acao: ruim] -> um regador "alimenta" o espinheiro: ele cresce e enrosca, dominando o jardim.
// [acao: bom]  -> o regador alimenta a planta dourada: ela cresce, floresce e brilha; o espinheiro encolhe.
import { ceu, luzes, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "dois-desejos", nome: "Os dois desejos", tipo: "acao" };
export function sons(m) { const s = []; if (m.bom) s.push({ som: "brilho", t: m.bom + 2, vol: 0.3 }); return s; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(848);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x2a1a4a, horizonte: 0x6a3a6a }));
  // canteiro dentro de um coração (moldura vermelha)
  const can = new Batch({ radius: 0.04 });
  for (let x = -10; x <= 10; x++) for (let z = -9; z <= 9; z++) {
    const X = x / 9, Y = -z / 9 + 0.1;
    const f = Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y;
    if (f >= 0) continue;
    const borda = f > -0.12;
    can.add(x * 0.5, borda ? 0.35 : 0.0, z * 0.5, 0.5, borda ? 0.7 : 0.3, 0.5, borda ? jitter(0xd02a3a, r, 0.06) : jitter(0x5a3a2a, r, 0.06));
  }
  root.add(can.build());
  // planta dourada (cresce por escala)
  const boa = new THREE.Group();
  const bb = new Batch({ radius: 0.03, emissive: 0x6a5000, emissiveIntensity: 0.5 });
  for (let y = 0; y < 8; y++) bb.add(0, y * 0.3 + 0.15, 0, 0.18, 0.3, 0.18, 0x6ab84a);
  for (let k = 0; k < 6; k++) { const ang = k * 1.05, h = 0.6 + k * 0.3; bb.add(Math.cos(ang) * 0.35, h, Math.sin(ang) * 0.35, 0.5, 0.08, 0.25, 0x7ac85a, ang); }
  for (let i = 0; i < 12; i++) { const a = i * 0.52; bb.cube(Math.cos(a) * 0.35, 2.55 + Math.sin(i) * 0.1, Math.sin(a) * 0.35, 0.28, 0xffd84a); }
  bb.cube(0, 2.6, 0, 0.35, 0xfff0a0);
  boa.add(bb.build());
  boa.position.set(-0.95, 0.15, 0.4);
  root.add(boa);
  const luzBoa = new THREE.PointLight(0xffd870, 0, 6, 1.4); root.add(luzBoa);
  // espinheiro escuro (galhos tortos com espinhos)
  const ruim = new THREE.Group();
  const rb = new Batch({ radius: 0.02 });
  for (let g = 0; g < 7; g++) {
    let x = 0, y = 0.1, z = 0, ang = g * 0.9;
    for (let s = 0; s < 9; s++) {
      x += Math.cos(ang) * 0.18; z += Math.sin(ang) * 0.18; y += 0.22; ang += (r() - 0.5) * 1.2;
      rb.add(x, y, z, 0.14, 0.24, 0.14, jitter(0x2a1a2a, r, 0.1), ang);
      if (s % 2) rb.add(x + 0.1, y, z, 0.18, 0.04, 0.04, 0x6a1a2a, ang + 1);
    }
  }
  ruim.add(rb.build());
  ruim.position.set(0.95, 0.15, 0.4);
  root.add(ruim);
  // regador
  const reg = new THREE.Group();
  const rc = box(0.6, 0.5, 0.4, 0x5a8ad8, { radius: 0.08 }); reg.add(rc);
  const bico = box(0.5, 0.1, 0.1, 0x4a7ac8, { radius: 0.03 }); bico.position.set(0.45, 0.15, 0); bico.rotation.z = 0.5; reg.add(bico);
  root.add(reg);
  const gotas = new Batch({ radius: 0.02, emissive: 0x2a4a8a, emissiveIntensity: 0.6 });
  for (let i = 0; i < 12; i++) gotas.cube((r() - 0.5) * 0.3, -i * 0.15, (r() - 0.5) * 0.3, 0.07, 0x8ac8ff);
  const gotasM = gotas.build(); root.add(gotasM);
  root.add(new THREE.HemisphereLight(0xd8c8ff, 0x3a2a3a, 1.2));
  const key = new THREE.DirectionalLight(0xfff0e0, 1.8); key.position.set(-3, 7, 8); root.add(key);

  let M = { ruim: null, bom: null };
  let C = { inicio: 0, fim: 8 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tr = marcos?.ruim ?? M.ruim, tb = marcos?.bom ?? M.bom;
    let sBoa = 1, sRuim = 1, alvo = null, prog = 0;
    if (tb != null && t >= tb - 0.05) {
      // alimentar o bom: o espinheiro (já grande) encolhe, a planta dourada cresce
      prog = clamp01((t - tb) / 8);
      const k = smooth(0.15, 0.9, prog);
      sRuim = 1.9 - 1.3 * k; sBoa = 1 + 1.1 * k; alvo = boa;
    } else if (tr != null && t >= tr - 0.05) {
      prog = clamp01((t - tr) / 8);
      const k = smooth(0.15, 0.9, prog);
      sRuim = 1 + 0.9 * k; sBoa = 1 - 0.3 * k; alvo = ruim;
    }
    // os dois se empurram, balançando
    const emp = Math.sin(t * 1.6) * 0.12;
    boa.scale.setScalar(sBoa); ruim.scale.setScalar(sRuim);
    boa.rotation.z = -0.1 + emp; ruim.rotation.z = 0.1 + emp;
    boa.rotation.y = t * 0.2;
    luzBoa.position.set(-0.95, 2.5 * sBoa, 0.9);
    luzBoa.intensity = 2 + 4 * (sBoa - 1);
    reg.visible = gotasM.visible = !!alvo && prog > 0.05 && prog < 0.85;
    if (alvo) {
      const p = alvo.position.clone().add(v3(-0.9, 3.2 * alvo.scale.x * 0.7 + 1.2, 0));
      reg.position.copy(p); reg.rotation.z = -0.5;
      gotasM.position.copy(p).add(v3(0.8, -0.2, 0));
      gotasM.children?.length;
      gotasM.position.y -= (t * 2) % 0.6;
    }
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { ruim: marcos?.ruim ?? null, bom: marcos?.bom ?? null };
    const D = fim - inicio;
    return [
      { inicio, fim: inicio + D * 0.5, fn: plano(THREE, [0, 4.6, 11.5], [0, 4.2, 10.0], [0, 2.0, 0], [0, 2.1, 0], 40) },
      { inicio: inicio + D * 0.5, fim, fn: plano(THREE, [2.2, 3.0, 9.0], [-2.2, 3.2, 9.0], [0, 2.2, 0], [0, 2.4, 0], 44) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
