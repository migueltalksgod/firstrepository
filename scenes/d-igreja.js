// en22: "Aquela senhora da igreja disse isso pra sua mãe no domingo…"
// Porta da igreja num domingo de sol, cenário ARREDONDADO: porta em arco, degraus redondos, rosácea, arbustos-bola.
// A senhora segura as mãos da mãe e fala; a mãe abaixa a cabeça; o Miguel ao lado olha pra mãe, preocupado.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
export const perfil = { id: "d-igreja", nome: "Porta da igreja", tipo: "acao" };
export function sons(m, c) { return [{ som: "passaro", t: c.inicio + 0.5, vol: 0.12 }]; }
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, anel, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // céu e chão
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(120, 24, 16), new THREE.MeshBasicMaterial({ color: 0x9ccaf0, side: THREE.BackSide })); root.add(ceu);
  root.add(em(cil(30, 30, 0.4, 0x8cc86a), 0, -0.2, 0));
  root.add(em(rb(16, 0.2, 5, 0xe8dcc8, 0.1), 0, 0.05, 1.5)); // calçada
  const cen = new THREE.Group(); cen.scale.setScalar(0.55); cen.position.z = -0.6; root.add(cen);
  // igreja: fachada creme arredondada, torre com cúpula, porta em arco, rosácea
  cen.add(em(rb(14, 10, 2, 0xf4e8d4, 0.6), 0, 5, -5.5));
  cen.add(em(rb(4.2, 6, 2.2, 0xf0e2cc, 0.6), 0, 12.5, -5.6));
  cen.add(em(bola(2.3, 2.0, 2.3, 0xd8794a), 0, 15.5, -5.6));
  cen.add(em(rb(0.3, 2.2, 0.3, 0xf2c230, 0.1), 0, 18.4, -5.6)); cen.add(em(rb(1.3, 0.3, 0.3, 0xf2c230, 0.1), 0, 18.8, -5.6));
  const porta = new THREE.Group();
  porta.add(em(rb(3.4, 4.6, 0.3, 0x9a5a32, 0.2), 0, 2.3, 0)); porta.add(em(cil(1.7, 1.7, 0.3, 0x9a5a32), 0, 4.6, 0, Math.PI / 2));
  porta.add(em(anel(1.85, 0.16, 0xe8d2b0), 0, 4.6, 0.12)); porta.add(em(rb(0.08, 5.5, 0.32, 0x6a3a1e, 0.03), 0, 3, 0.02));
  porta.add(em(bola(0.12, 0.12, 0.12, 0xf2c230), -0.35, 2.3, 0.2)); porta.add(em(bola(0.12, 0.12, 0.12, 0xf2c230), 0.35, 2.3, 0.2));
  porta.position.set(0, 1.2, -4.4); cen.add(porta);
  for (let k = 0; k < 3; k++) cen.add(em(rb(7 - k * 1.2, 0.4, 1.2, 0xe0d4c0, 0.18), 0, 0.2 + k * 0.4, -3.2 - k * 0.4));
  const ros = new THREE.Group(); ros.add(em(cil(1.3, 1.3, 0.2, 0x4a7ac8, { emissive: 0x2a4a8a, emissiveIntensity: 0.25 }), 0, 0, 0, Math.PI / 2));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ros.add(em(bola(0.32, 0.32, 0.08, [0xe86a5a, 0xf2c230, 0x6ac08a, 0xb87ae0][i % 4]), Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0.12)); }
  ros.add(em(bola(0.32, 0.32, 0.1, 0xf6f0e0), 0, 0, 0.14)); ros.add(em(anel(1.35, 0.14, 0xe8d2b0), 0, 0, 0.1));
  ros.position.set(0, 9.6, -4.4); cen.add(ros);
  for (const x of [-4.6, 4.6]) { cen.add(em(rb(1.4, 3.2, 0.2, 0x7ab0e0, 0.5, { emissive: 0x2a5a8a, emissiveIntensity: 0.2 }), x, 5.2, -4.45)); cen.add(em(cil(0.7, 0.7, 0.2, 0x7ab0e0), x, 6.8, -4.45, Math.PI / 2)); }
  // arbustos-bola, vasos redondos, árvore redonda e um banco curvo
  for (const [x, z, s] of [[-3.8, -3.6, 1.1], [3.8, -3.6, 1.1], [-6.2, -3.3, 1.4], [6.2, -3.3, 1.4]]) { cen.add(em(cil(0.7 * s, 0.55 * s, 0.9 * s, 0xc8744a), x, 0.45 * s, z)); cen.add(em(bola(0.95 * s, 0.85 * s, 0.95 * s, 0x5aa84a), x, 1.5 * s, z)); cen.add(em(bola(0.18, 0.18, 0.18, 0xf27a9a), x + 0.4 * s, 1.9 * s, z + 0.6 * s)); }
  for (const x of [-11, 11]) { cen.add(em(capsula(0.45, 3.5, 0x8a5a32), x, 2.2, -1)); cen.add(em(bola(2.6, 2.3, 2.6, 0x6ab850), x, 6, -1)); cen.add(em(bola(1.7, 1.5, 1.7, 0x7ac860), x + 1.2, 7, 0)); }
  // personagens
  const sen = criar(THREE, kit, "senhora"), mae = criar(THREE, kit, "mae2"), mig = criar(THREE, kit, "miguelPe");
  for (const b of [sen, mae, mig]) root.add(b.root);
  let C = { inicio: 0, fim: 6 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const fala = Math.sin(t * 5) * 0.5 + 0.5;
    sen.root.position.set(1.05, 0, 0.2); sen.root.rotation.y = -1.25;
    sen.pose(t, { vivo: true, bracos: { lx: -0.95, lz: 0.05, le: 0.55, rx: -0.95 - 0.12 * fala, rz: -0.05, re: 0.55 }, cabeca: { yaw: 0.05, pitch: 0.05 + 0.04 * fala }, expr: { smile: 0.4, aberta: 0.25 * fala } });
    const baixa = smooth(0.2, 0.5, u);
    mae.root.position.set(-0.75, 0, 0.45); mae.root.rotation.y = 1.15;
    mae.pose(t, { vivo: true, lean: 0.12 * baixa, bracos: { lx: -0.8, lz: 0.05, le: 0.45, rx: -0.8, rz: -0.05, re: 0.45 }, cabeca: { yaw: -0.2, pitch: 0.12 + 0.32 * baixa }, expr: { smile: 0.1, triste: 0.5 + 0.45 * baixa } });
    mig.root.position.set(-2.3, 0, 1.5); mig.root.rotation.y = 0.75;
    mig.pose(t, { vivo: true, bracos: { lx: 0.05, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0.2 }, cabeca: { yaw: 0.35, pitch: -0.35 }, expr: { smile: 0, triste: 0.7 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    // trecho curto (volta da igreja em "At church, they say it's a punishment"): a senhora falando e a mãe baixando a cabeça
    if (fim - inicio < 4) return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.2, 3.1, 9.6], [-1.7, 3.0, 8.8], [0.3, 2.2, 0.2], [0.2, 2.2, 0.2], 44) },
    ], inicio, fim);
    return planosProporcionais([
      // a igreja (aberto, descendo do sino até a porta) → a senhora falando com a mãe → o Miguel ouvindo, triste
      { de: 0, fn: plano(THREE, [-3.4, 6.5, 14.0], [-2.6, 3.0, 11.0], [0, 7.5, -4.0], [-0.7, 2.3, 0.3], 46) },
      { de: 0.34, fn: plano(THREE, [-1.4, 2.8, 7.0], [-1.0, 2.7, 6.3], [0.5, 2.3, 0.2], [0.4, 2.3, 0.2], 44) },
      { de: 0.67, fn: plano(THREE, [1.6, 2.4, 6.8], [1.1, 2.3, 6.2], [-2.3, 2.1, 1.5], [-2.3, 2.1, 1.5], 44) },
    ], inicio, fim);
  }
  const hemi = new THREE.HemisphereLight(0xfff4e0, 0x8ab86a, 1.4); root.add(hemi);
  const sol = new THREE.DirectionalLight(0xffe2b8, 2.6); sol.position.set(-6, 12, 10); sol.castShadow = true;
  Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -4 }); sol.shadow.mapSize.set(2048, 2048); root.add(sol);
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { foco: 9.8, abertura: 0.005, max: 0.012 }, quente: 0.4 } };
}
