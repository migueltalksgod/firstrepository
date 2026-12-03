// Ep6: "Eu criei a Emma porque Eu a amo, mesmo sabendo que ela não Me amaria de volta."
// Quarto de bebê à noite: a Emma bebê sentada no berço; uma bola de luz (Deus) entra pela janela,
// dá voltas ao redor dela; a bebê sorri e estica os bracinhos.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "emma-berco", nome: "Emma bebê no berço", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.12), vol: 0.25 }, { som: "brilho", t: fr(c, 0.55), vol: 0.18 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box, ease } = kit;
  const root = new THREE.Group();
  const r = rng(808);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const casa = new Batch({ radius: 0.02, roughness: 0.9 });
  for (let x = -3; x <= 3; x += 0.5) for (let z = -3; z <= 3; z += 0.5) casa.add(x, -0.05, z, 0.5, 0.1, 0.5, jitter(0x8a6a50, r, 0.05));
  for (let x = -3; x <= 3; x += 0.5) for (let z = -3; z <= 3; z += 0.5) casa.add(x, 4.05, z, 0.5, 0.1, 0.5, 0xf2dce8);
  for (let x = -3; x <= 3; x += 0.5) for (let y = 0; y <= 3.5; y += 0.5) {
    const janela = x > 0.9 && x < 2.6 && y > 1.2 && y < 2.6;
    if (!janela) casa.add(x, y + 0.25, -3, 0.5, 0.5, 0.1, jitter(y < 1 ? 0xd8a8c0 : 0xe8c4d8, r, 0.03));
  }
  for (let z = -3; z <= 3; z += 0.5) for (let y = 0; y <= 3.5; y += 0.5) casa.add(-3, y + 0.25, z, 0.1, 0.5, 0.5, jitter(0xdcb8cc, r, 0.03));
  // tapete redondo
  for (let x = -1.5; x <= 1.5; x += 0.25) for (let z = -1.5; z <= 1.5; z += 0.25) if (x * x + z * z < 2.2) casa.add(x, 0.02, z + 0.6, 0.25, 0.04, 0.25, (Math.round(Math.hypot(x, z) * 3) % 2) ? 0xf2e6a8 : 0xa8d8e8);
  root.add(casa.build());
  // janela com céu e lua
  const mold = new Batch({ radius: 0.01 });
  for (const [x, y, sx, sy] of [[1.75, 1.15, 1.8, 0.1], [1.75, 2.65, 1.8, 0.1], [0.9, 1.9, 0.1, 1.6], [2.6, 1.9, 0.1, 1.6]]) mold.add(x, y, -2.98, sx, sy, 0.12, 0xffffff);
  root.add(mold.build());
  const ceu = box(1.7, 1.5, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: 0x18224a }), castShadow: false }); ceu.position.set(1.75, 1.9, -3.08);
  const lua = box(0.3, 0.3, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: 0xfff4c8 }), castShadow: false }); lua.position.set(2.2, 2.3, -3.06);
  root.add(ceu, lua);
  // berço de madeira clara
  const berco = new Batch({ radius: 0.03 });
  berco.add(0, 0.55, -0.6, 1.9, 0.12, 1.2, 0xf2e2c8);              // estrado
  berco.add(0, 0.68, -0.6, 1.8, 0.14, 1.1, 0xffffff);              // colchão
  for (const [x, z] of [[-0.95, -1.2], [0.95, -1.2], [-0.95, 0.0], [0.95, 0.0]]) berco.add(x, 0.75, z, 0.12, 1.5, 0.12, 0xe8d0a8);
  for (const z of [-1.2, 0.0]) { berco.add(0, 1.45, z, 2.0, 0.1, 0.1, 0xe8d0a8); for (let x = -0.75; x <= 0.76; x += 0.25) berco.add(x, 1.05, z, 0.06, 0.75, 0.06, 0xf2e2c8); }
  for (const x of [-0.95, 0.95]) { berco.add(x, 1.45, -0.6, 0.1, 0.1, 1.2, 0xe8d0a8); for (let z = -1.0; z <= -0.19; z += 0.25) berco.add(x, 1.05, z, 0.06, 0.75, 0.06, 0xf2e2c8); }
  berco.add(-0.5, 0.85, -0.95, 0.5, 0.2, 0.3, 0xf8d0e0);           // travesseirinho
  root.add(berco.build());
  // ursinho e cubos de letras
  const urso = new Batch({ radius: 0.04 });
  urso.add(0.55, 0.9, -0.4, 0.3, 0.32, 0.22, 0xc8884a); urso.add(0.55, 1.16, -0.4, 0.26, 0.24, 0.22, 0xc8884a);
  urso.cube(0.45, 1.3, -0.4, 0.08, 0xb87838); urso.cube(0.65, 1.3, -0.4, 0.08, 0xb87838);
  for (const [x, z, c] of [[-1.6, 1.4, 0xe85a5a], [-1.2, 1.7, 0x5aa8e8], [-1.45, 1.55, 0xf2c94a]]) urso.cube(x, 0.2, z, 0.38, c);
  root.add(urso.build());
  // móbile de estrelas que gira
  const mobile = new THREE.Group();
  const ms = new Batch({ radius: 0.02, emissive: 0xffe090, emissiveIntensity: 0.4 });
  for (let i = 0; i < 5; i++) { const a = i * 1.256; ms.cube(Math.cos(a) * 0.45, -0.35 - (i % 2) * 0.12, Math.sin(a) * 0.45, 0.14, [0xffe090, 0xa8d8f0, 0xf8b8d0][i % 3]); ms.add(Math.cos(a) * 0.45, -0.12, Math.sin(a) * 0.45, 0.02, 0.4, 0.02, 0xdddddd); }
  ms.add(0, 0.0, 0, 1.0, 0.05, 0.05, 0xe8d0a8); ms.add(0, 0.0, 0, 0.05, 0.05, 1.0, 0xe8d0a8);
  mobile.add(ms.build()); mobile.position.set(0, 2.45, -0.6); root.add(mobile);
  // bebê Emma (a mesma Emma, pequenininha, de pijama lilás)
  const bebe = criar(THREE, kit, "emma", { escala: 0.5, mochila: null, roupa: { tronco: 0xd8c4f4, calca: 0xd8c4f4, meia: 0xffffff, sapato: 0xffffff } });
  bebe.root.position.set(0, 0.75, -0.35);
  root.add(bebe.root);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 4, alcance: 5 });
  root.add(orbe.root, orbe.trilha);
  root.add(new THREE.HemisphereLight(0xb8c4ff, 0x5a4a5a, 1.0));
  const lua2 = new THREE.DirectionalLight(0xc8d4ff, 1.2); lua2.position.set(3, 5, 4); root.add(lua2);
  const abaj = new THREE.PointLight(0xffc890, 6, 7, 1.4); abaj.position.set(-1.6, 2.2, 1.0); root.add(abaj);

  let C = { inicio: 0, fim: 8 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const entra = ease.inOut(smooth(0.0, 0.3, u));
    const janela = v3(1.75, 1.9, -3.2), giro0 = v3(1.1, 1.5, -0.6);
    if (entra < 1) return janela.clone().lerp(giro0, entra).add(v3(0, Math.sin(entra * 3.14) * 0.6, 0));
    const a = (t - (C.inicio + (C.fim - C.inicio) * 0.3)) * 1.6;
    return v3(Math.cos(a) * 1.1, 1.5 + Math.sin(a * 2) * 0.18, -0.6 - Math.sin(a) * 0.75);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0.0, 0.06, u) });
    const op = orbe.root.position;
    const alegria = smooth(0.32, 0.5, u);
    const estica = smooth(0.45, 0.6, u);
    const yaw = Math.atan2(op.x - bebe.root.position.x, op.z - bebe.root.position.z);
    bebe.root.rotation.y = 0.2;
    bebe.pose(t, {
      bracos: { lx: -1.1 - 1.5 * estica + Math.sin(t * 5) * 0.15 * estica, lz: 0.2 + 0.3 * estica, le: 0, rx: -1.1 - 1.5 * estica + Math.cos(t * 5) * 0.15 * estica, rz: -0.2 - 0.3 * estica, re: 0 },
      cabeca: { yaw: Math.sin(t * 1.3) * 0.15, pitch: -0.15 * estica },
      expr: { smile: 0.3 + 0.7 * alegria, aberta: 0.5 * alegria },
    });
    mobile.rotation.y = t * 0.4;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // o quarto: berço, janela e a luz entrando
      { de: 0, fn: plano(THREE, [-1.2, 2.3, 3.6], [-0.9, 2.2, 3.1], [0.6, 1.5, -1.6], [0.4, 1.4, -1.2], 46) },
      // a bebê com a luz girando em volta
      { de: 0.45, fn: plano(THREE, [-1.3, 2.2, 3.8], [-1.0, 2.1, 3.3], [0, 1.45, -0.6], [0, 1.4, -0.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -0.6) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
