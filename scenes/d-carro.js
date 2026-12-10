// en22: "…e ela chorou o caminho todo até em casa."
// Dentro do carro, fim de tarde dourado. Cenário ARREDONDADO: bancos fofos, painel curvo, volante-anel, janelas
// arredondadas com a rua passando. A mãe dirige chorando em silêncio; o Miguel, no banco de trás, olha pra ela.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
export const perfil = { id: "d-carro", nome: "Carro: a mãe chorando", tipo: "acao" };
export function sons(m, c) { return [{ som: "vento", t: c.inicio, vol: 0.08, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) {
  const { rb, bola, cil, capsula, anel, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // carro (frente = -z). Carroceria por dentro: assoalho, teto, portas com janelas grandes arredondadas
  const car = new THREE.Group(); root.add(car);
  const geo = new THREE.Group(); geo.scale.setScalar(0.85); car.add(geo);
  geo.add(em(rb(5.2, 0.4, 9, 0x3a3a48, 0.2), 0, 0.2, 0));
  geo.add(em(rb(5.2, 0.3, 7, 0xe8e0d4, 0.15), 0, 5.6, 0.4));
  for (const x of [2.6]) { geo.add(em(rb(0.3, 2.4, 9, 0xc8463a, 0.14), x, 1.4, 0)); geo.add(em(rb(0.3, 0.5, 9, 0xc8463a, 0.14), x, 5.3, 0)); for (const z of [-2.6, 1.2]) geo.add(em(rb(0.3, 2.9, 0.5, 0xc8463a, 0.14), x, 4.0, z)); }
  geo.add(em(rb(5.2, 3.0, 0.4, 0xc8463a, 0.2), 0, 1.6, 4.4));
  // painel curvo, volante, retrovisor
  geo.add(em(rb(5.0, 1.2, 1.6, 0x4a4a5a, 0.5), 0, 2.6, -3.9));
  geo.add(em(bola(0.4, 0.25, 0.15, 0x7ac0e0, { emissive: 0x3a8ab0, emissiveIntensity: 0.6 }), 0.4, 3.0, -3.1));
  const vol = new THREE.Group(); vol.add(em(anel(0.62, 0.09, 0x2a2a30), 0, 0, 0)); vol.add(em(cil(0.16, 0.16, 0.12, 0x2a2a30), 0, 0, 0, Math.PI / 2));
  vol.position.set(-1.25, 3.05, -2.75); vol.rotation.x = -0.45; geo.add(vol);
  geo.add(em(rb(0.9, 0.38, 0.12, 0x2a2a30, 0.12), 0, 4.95, -3.3)); geo.add(em(rb(0.78, 0.26, 0.04, 0xbfe0f0, 0.1, { emissive: 0x6a9ab0, emissiveIntensity: 0.3 }), 0, 4.95, -3.23));
  // bancos fofos (frente e trás)
  for (const x of [-1.25, 1.25]) { geo.add(em(rb(1.9, 0.6, 1.8, 0xe0a050, 0.28), x, 1.55, -1.3)); geo.add(em(rb(1.9, 2.0, 0.55, 0xe0a050, 0.26), x, 2.7, -0.35)); }
  geo.add(em(rb(4.6, 0.6, 1.8, 0xe0a050, 0.28), 0, 1.55, 2.4)); geo.add(em(rb(4.6, 2.4, 0.55, 0xe0a050, 0.26), 0, 2.9, 3.4));
  // lá fora: rua dourada passando (casas redondas, árvores-bola, postes) — se move pra trás
  const fora = new THREE.Group(); root.add(fora);
  fora.add(em(rb(400, 0.2, 14, 0x6a6a72, 0.1), 0, -0.6, 0));
  for (let i = -20; i <= 20; i++) for (const lado of [-1, 1]) {
    const x = lado * (12 + (i % 3)), z = i * 7;
    if ((i + lado) % 2 === 0) { fora.add(em(bola(2.6, 2.2, 2.6, [0x6ab850, 0x7ac860, 0x5aa848][Math.abs(i) % 3]), x, 3.5, z)); fora.add(em(capsula(0.4, 2, 0x8a5a32), x, 1, z)); }
    else { fora.add(em(rb(5, 4.5, 5, [0xf2d6b0, 0xe8b8a0, 0xc8d8f0, 0xf6e6c8][Math.abs(i) % 4], 1.0), x + lado * 2, 2, z)); fora.add(em(bola(3.4, 1.6, 3.4, 0xc86a4a), x + lado * 2, 4.8, z)); }
  }
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf6c890, side: THREE.BackSide })); root.add(ceu);
  root.add(em(bola(6, 6, 1, 0xfff0c0, { emissive: 0xffd890, emissiveIntensity: 1.2 }), -40, 14, -120));
  // personagens: mãe dirigindo (banco da esquerda), Miguel no banco de trás à direita
  const mae = criar(THREE, kit, "mae2"); car.add(mae.root);
  const mig = criar(THREE, kit, "miguelPe"); car.add(mig.root);
  function atualizar(t) {
    fora.position.z = (t * 9) % 14; // a rua passa
    const sol = Math.sin(t * 0.9) * 0.5 + 0.5;
    car.position.y = Math.sin(t * 7) * 0.02; // o carro chacoalha de leve
    mae.root.position.set(-1.06, 1.58, -1.0); mae.root.rotation.y = Math.PI;
    mae.pose(t, { sentado: true, vivo: true, squash: -0.03 * Math.max(0, Math.sin(t * 3.1)), lean: 0.05, bracos: { lx: -1.15, lz: 0.18, le: 0.4, rx: -1.15, rz: -0.25, re: 0.4 },
      cabeca: { yaw: 0.35 + Math.sin(t * 0.7) * 0.05, pitch: 0.12 }, expr: { smile: 0, triste: 1, lagrima: 0.9, fechados: 0.2 } });
    mig.root.position.set(-0.9, 1.58, 2.05); mig.root.rotation.y = Math.PI;
    mig.pose(t, { sentado: true, vivo: true, bracos: { lx: 0.1, lz: 0.1, le: 0.2, rx: 0.1, rz: -0.1, re: 0.2 }, cabeca: { yaw: 0.1, pitch: -0.05 }, expr: { smile: 0, triste: 0.8 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    return planosProporcionais([
      // do lado do passageiro da frente, olhando pra trás: a mãe de perfil chorando e o Miguel atrás olhando pra ela
      { de: 0, fn: plano(THREE, [-6.6, 2.9, 2.4], [-6.0, 2.8, 2.0], [-0.9, 2.5, 1.2], [-0.9, 2.5, 1.2], 46) },
      { de: 0.5, fn: plano(THREE, [-6.0, 3.1, -4.4], [-5.4, 3.0, -3.9], [-1.0, 2.8, -0.9], [-1.0, 2.8, -0.9], 44) },
    ], inicio, fim);
  }
  const hemi = new THREE.HemisphereLight(0xffe8c8, 0x6a5a4a, 1.3); root.add(hemi);
  const sol = new THREE.DirectionalLight(0xffc888, 2.4); sol.position.set(-8, 6, -10); root.add(sol);
  const dentro = new THREE.PointLight(0xffe0c0, 6, 14, 1.2); dentro.position.set(-3.5, 3.6, -1.0); root.add(dentro);
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { foco: 7.0, abertura: 0.006, max: 0.012 }, quente: 0.5 } };
}
