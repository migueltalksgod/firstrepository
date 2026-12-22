// ELAM 11: o jantar — a mãe pergunta (duas vezes) se ele está bem; o pai à mesa. POV do Elam, luz quente da luminária.
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ESTILO_NOITE } from "./_elam-mundos.js";
export const perfil = { id: "elam-jantar", nome: "Jantar: a mãe pergunta se ele está bem", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const parede = matTex(THREE, "reboco", [4, 3], { corTex: "#e8d8c0" });
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(20, 9), parede); fundo.position.set(0, 4.5, -4); root.add(fundo);
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), parede); p.rotation.y = -sx * Math.PI / 2; p.position.set(sx * 6, 4.5, 1); root.add(p); }
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), matTex(THREE, "madeira", [6, 6], { corTex: "#a87a50" })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; root.add(piso);
  // janela à noite, armários
  root.add(em(rb(2.6, 2.0, 0.1, 0xf4efe6, 0.05), -2.8, 4.6, -3.95)); root.add(em(rb(2.3, 1.7, 0.12, 0x3a4a80, 0.03), -2.8, 4.6, -3.9));
  for (let i = 0; i < 3; i++) root.add(em(rb(1.2, 1.0, 0.5, 0x8aa8b8, 0.08), 1.6 + i * 1.3, 5.6, -3.7));
  // a mesa, pratos, copos, travessa
  root.add(em(rb(5.0, 0.16, 2.6, 0xb07a4a, 0.06), 0, 1.75, 0));
  for (const [x, z] of [[-1.6, 0], [1.6, 0], [0, 0.9]]) root.add(em(cil(0.42, 0.42, 0.06, 0xffffff), x, 1.87, z));
  root.add(em(cil(0.6, 0.5, 0.25, 0xf4efe6), 0, 1.95, -0.4)); root.add(em(bola(0.5, 0.2, 0.5, 0xd88a3a), 0, 2.1, -0.4));
  for (const [x, z] of [[-1.2, -0.5], [1.2, -0.5]]) root.add(em(cil(0.12, 0.1, 0.4, 0xbfe0f0), x, 2.03, z));
  for (const x of [-1.6, 1.6]) root.add(em(rb(1.0, 1.6, 0.15, 0x8a5a3a, 0.05), x * 1.35, 1.6, -0.2));
  const mae = criar(THREE, kit, "mamaeElam"); root.add(mae.root);
  const pai = criar(THREE, kit, "papaiElam"); root.add(pai.root);
  const lamp = new THREE.PointLight(0xffd8a0, 9, 14, 1.4); lamp.position.set(0, 5.2, 0.4); lamp.castShadow = true; root.add(lamp);
  root.add(em(cil(0.6, 0.9, 0.5, 0xf2c868), 0, 5.6, 0.2)); root.add(new THREE.HemisphereLight(0xfff0d8, 0x6a5040, 0.9));
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const u = kit.clamp01((t - C0.inicio) / Math.max(1, C0.fim - C0.inicio));
    mae.root.position.set(-1.6, 0.85, -1.1); mae.root.rotation.y = 0.3;
    mae.pose(t, { sentado: true, lean: 0.12 + 0.06 * Math.sin(t * 1.5), bracos: { lx: -0.7, lz: 0.05, le: 0.9, rx: -0.9 - 0.3 * Math.max(0, Math.sin(t * 2.4)), rz: -0.1, re: 0.6 }, cabeca: { pitch: -0.1, yaw: 0.1 }, expr: { triste: 0.35, smile: 0.1 } });
    pai.root.position.set(1.8, 0.85, -1.1); pai.root.rotation.y = -0.3;
    pai.pose(t + 2, { sentado: true, lean: 0.05, bracos: { lx: -0.7, lz: 0.05, le: 0.9, rx: -0.7, rz: -0.05, re: 0.9 }, cabeca: { pitch: 0.0, yaw: -0.2 * u }, expr: { smile: 0.15 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim };
    return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.3 - 0.5 * u, 3.7, 8.2 - 1.0 * u), alvo: v3(-0.5, 3.3, -1.0), fov: 46 }) }];  // do lugar do Elam, chegando na mãe
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x3a2a20, densidade: 0.002 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
