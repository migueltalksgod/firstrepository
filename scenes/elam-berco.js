// ELAM 06: "Eu criei a Ava porque amo ela… mesmo sabendo que ela não iria Me amar de volta." — quarto de bebê LISO à
// noite: a Ava bebê no berço; a bola de luz (Deus) entra pela janela redonda, gira em volta dela; ela sorri e estica
// os bracinhos.
import { criar, planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { criarOrbe } from "./_luz.js";
import { ESTILO_NOITE, vagalumes, matTex } from "./_elam-mundos.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 1.6;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-berco", nome: "Ava bebê no berço", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.12), vol: 0.25 }, { som: "brilho", t: fr(c, 0.55), vol: 0.18 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const { rb, bola, cil, capsula, anel, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // quarto: chão de madeira clara, paredes lilás-claras de cantos redondos, tapete redondo
  const piso = new THREE.Mesh(new THREE.BoxGeometry(24, 0.2, 24), matTex(THREE, "madeira", [8, 8], { corTex: "#c8955e" })); piso.position.y = -0.1; piso.receiveShadow = true; root.add(piso);
  const pf = new THREE.Mesh(new THREE.BoxGeometry(14, 10, 0.3), matTex(THREE, "papel", [5, 3.5], { corTex: "#e4d2ee" })); pf.position.set(0, 5, -3.2); pf.receiveShadow = true; root.add(pf);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 10, 14), matTex(THREE, "papel", [5, 3.5], { corTex: "#dccaea" })); pl.position.set(-3.6, 5, 0); pl.receiveShadow = true; root.add(pl);
  root.add(em(rb(0.12, 0.3, 14, 0xffffff, 0.04), -3.42, 0.15, 0));
  // cortinas na janela, prateleira com livrinhos e bichinhos, quadrinho e nuvem de luz na parede
  for (const sx of [-1, 1]) { const ct = new THREE.Group(); for (let k = 0; k < 4; k++) ct.add(em(capsula(0.11, 2.2, k % 2 ? 0xf8e8f0 : 0xf0d8e6), k * 0.2, 0, 0)); ct.position.set(1.8 + sx * 1.25 - 0.3, 2.3, -2.95); root.add(ct); }
  root.add(em(capsula(0.05, 3.4, 0xd8c0a0), 1.8, 3.55, -2.95, 0, 0, Math.PI / 2));
  root.add(em(rb(1.8, 0.1, 0.4, 0xe8d0b0, 0.03), -1.6, 2.6, -2.95)); for (let k = 0; k < 5; k++) root.add(em(rb(0.12, 0.32, 0.26, [0xe85a5a, 0x5aa8e8, 0xf2c94a, 0x5fae5a, 0xb89ae0][k], 0.02), -2.3 + k * 0.16, 2.81, -2.95));
  root.add(em(bola(0.16, 0.16, 0.14, 0xf2e6d0), -1.1, 2.82, -2.95)); root.add(em(bola(0.14, 0.12, 0.12, 0xa8d8f0), -0.85, 2.78, -2.95));
  root.add(em(rb(0.9, 0.7, 0.06, 0xffffff, 0.04), -1.6, 1.6, -3.02)); root.add(em(rb(0.75, 0.55, 0.05, 0xa8d0e8, 0.03), -1.6, 1.6, -2.98));
  root.add(em(rb(9, 0.4, 0.34, 0xffffff, 0.1), 0, 0.2, -3.0));
  root.add(em(cil(1.9, 1.9, 0.04, 0xa8d8e8), 0, 0.02, 0.8)); root.add(em(cil(1.3, 1.3, 0.05, 0xf2e6a8), 0, 0.03, 0.8));
  // janela redonda com céu, lua e estrelas
  root.add(em(anel(0.95, 0.12, 0xffffff), 1.8, 2.4, -3.02));
  const ceu = new THREE.Mesh(new THREE.CircleGeometry(0.92, 40), new THREE.MeshBasicMaterial({ color: 0x1a2458 })); ceu.position.set(1.8, 2.4, -3.06); root.add(ceu);
  const lua = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({ color: 0xfff4c8 })); lua.position.set(2.15, 2.75, -3.05); root.add(lua);
  const estrelinhas = []; for (const [x, y] of [[1.4, 2.8], [1.6, 2.0], [2.3, 2.1], [1.2, 2.3], [1.9, 1.75], [2.5, 2.5]]) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.03, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); s.position.set(x, y, -3.05); root.add(s); estrelinhas.push(s); }
  const brilhos = vagalumes(THREE, kit, root, { n: 22, centro: [0.4, 1.8, -0.8], raio: [2.2, 1.0, 1.6], cor: 0xdfe8ff, tam: 0.025, semente: 31 });
  // berço liso: estrado, colchão, grades de cilindros e corrimão arredondado
  const berco = new THREE.Group();
  berco.add(em(rb(2.2, 0.16, 1.3, 0xf2e2c8, 0.06), 0, 0.6, 0)); berco.add(em(rb(2.05, 0.18, 1.18, 0xffffff, 0.08), 0, 0.75, 0));
  for (const z of [-0.62, 0.62]) { berco.add(em(capsula(0.06, 2.1, 0xe8cfa8), 0, 1.55, z, 0, 0, Math.PI / 2)); for (let x = -0.9; x <= 0.91; x += 0.22) berco.add(em(cil(0.035, 0.035, 0.9, 0xf2e2c8), x, 1.1, z)); }
  for (const x of [-1.1, 1.1]) { berco.add(em(cil(0.07, 0.07, 1.7, 0xe8cfa8), x, 0.85, -0.62)); berco.add(em(cil(0.07, 0.07, 1.7, 0xe8cfa8), x, 0.85, 0.62)); berco.add(em(capsula(0.06, 1.2, 0xe8cfa8), x, 1.55, 0, Math.PI / 2)); }
  berco.add(em(rb(0.6, 0.22, 0.4, 0xf8d0e0, 0.1), -0.6, 0.94, -0.2));
  berco.position.set(0, 0, -0.6); root.add(berco);
  // ursinho de bolinhas, cubos macios e móbile de estrelas
  const urso = new THREE.Group(); urso.add(em(bola(0.2, 0.22, 0.16, 0xc8884a), 0, 0.2, 0)); urso.add(em(bola(0.17, 0.16, 0.15, 0xc8884a), 0, 0.5, 0));
  for (const s of [-1, 1]) urso.add(em(bola(0.06, 0.06, 0.04, 0xb87838), 0.12 * s, 0.64, 0)); urso.position.set(0.6, 0.84, -0.75); root.add(urso);
  for (const [x, z, c] of [[-2.0, 1.4, 0xe85a5a], [-1.55, 1.75, 0x5aa8e8], [-1.8, 1.55, 0xf2c94a]]) root.add(em(rb(0.42, 0.42, 0.42, c, 0.12), x, 0.21, z, 0, x));
  const mobile = new THREE.Group();
  for (let i = 0; i < 5; i++) { const a = i * 1.256; mobile.add(em(cil(0.008, 0.008, 0.4), Math.cos(a) * 0.45, -0.2, Math.sin(a) * 0.45)); mobile.add(em(bola(0.08, 0.08, 0.08, [0xffe090, 0xa8d8f0, 0xf8b8d0][i % 3], { emissive: 0xffe090, emissiveIntensity: 0.4 }), Math.cos(a) * 0.45, -0.42, Math.sin(a) * 0.45)); }
  mobile.add(em(anel(0.45, 0.02, 0xe8cfa8), 0, 0, 0, Math.PI / 2)); mobile.position.set(0, 2.55, -0.6); root.add(mobile);
  // abajur
  const abaj = new THREE.Group(); abaj.add(em(cil(0.08, 0.12, 0.9, 0xd8c4a8), 0, 0.45, 0)); abaj.add(em(cil(0.3, 0.45, 0.45, 0xfff0d0, { emissive: 0xffd8a0, emissiveIntensity: 0.8 }), 0, 1.1, 0)); abaj.position.set(-2.4, 0, -1.6); root.add(abaj);
  // Ava bebê (pijama lilás-claro, sem mochila/tiara)
  const bebe = criar(THREE, kit, "ava", { escala: 0.5, mochila: null, tiara: 0xf8b8d0, roupa: { tronco: 0xd8c4f4, calca: 0xd8c4f4, meia: 0xffffff, sapato: 0xffffff } });
  bebe.root.position.set(0, 0.84, -0.5); root.add(bebe.root);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 4, alcance: 5 }); root.add(orbe.root, orbe.trilha);
  root.add(new THREE.HemisphereLight(0xc8ccff, 0x6a5a6a, 1.0));
  const luaL = new THREE.DirectionalLight(0xc8d4ff, 1.0); luaL.position.set(3, 5, 4); root.add(luaL);
  const quente = new THREE.PointLight(0xffc890, 6, 7, 1.4); quente.position.set(-2.4, 1.6, -1.2); root.add(quente);
  let C = { inicio: 0, fim: 8 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio)); const entra = ease.inOut(smooth(0.0, 0.3, u));
    const janela = v3(1.8, 2.4, -3.3), giro0 = v3(1.1, 1.6, -0.6);
    if (entra < 1) return janela.clone().lerp(giro0, entra).add(v3(0, Math.sin(entra * 3.14) * 0.5, 0));
    const a = (t - (C.inicio + (C.fim - C.inicio) * 0.3)) * 1.6; return v3(Math.cos(a) * 1.1, 1.6 + Math.sin(a * 2) * 0.15, -0.6 - Math.sin(a) * 0.75);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0.0, 0.06, u) });
    const alegria = smooth(0.32, 0.5, u), estica = smooth(0.45, 0.6, u);
    bebe.root.rotation.y = 0.2;
    bebe.pose(t, { sentado: true, bracos: { lx: -1.0 - 1.5 * estica + Math.sin(t * 5) * 0.15 * estica, lz: 0.2 + 0.3 * estica, le: 0, rx: -1.0 - 1.5 * estica + Math.cos(t * 5) * 0.15 * estica, rz: -0.2 - 0.3 * estica, re: 0 },
      cabeca: { yaw: Math.sin(t * 1.3) * 0.15, pitch: -0.15 * estica }, expr: { smile: 0.3 + 0.7 * alegria, aberta: 0.5 * alegria, brilho: alegria } });
    mobile.rotation.y = t * 0.4; brilhos.atualizar(t, { forca: 0.6 + 0.6 * alegria, junta: 0.4 * alegria });
    estrelinhas.forEach((s, i) => (s.material.opacity = 0.55 + 0.45 * Math.sin(t * 2.6 + i * 1.9)));
    quente.intensity = 6 + Math.sin(t * 1.3) * 0.6;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.4, 2.5, 4.4], [-1.1, 2.35, 3.8], [0.7, 1.7, -1.8], [0.4, 1.5, -1.2], 46) },
      { de: 0.45, fn: plano(THREE, [-1.3, 2.2, 4.0], [-1.0, 2.1, 3.4], [0, 1.4, -0.6], [0, 1.35, -0.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, ancoras: { centro: () => v3(0, 1, -0.6) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
