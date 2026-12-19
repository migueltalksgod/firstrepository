// ELAM 06: "O Meu desejo é que eles Me conheçam… e saibam que Eu cuido e amo quem confia em Mim… todos os dias, e por
// toda a eternidade." — sala lisa e aconchegante à noite: a vó lendo a Bíblia na poltrona; pai, mãe e filho orando à
// mesa redonda de mãos dadas. A bola de luz passa por cada um e todos sorriem.
import { criar, planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { criarOrbe } from "./_luz.js";
import { biblia, ESTILO_NOITE, vagalumes, matTex } from "./_elam-mundos.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 1.6;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-amor", nome: "Quem confia em Deus (família)", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.1), vol: 0.18 }, { som: "brilho", t: fr(c, 0.6), vol: 0.15 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const piso = new THREE.Mesh(new THREE.BoxGeometry(34, 0.2, 34), matTex(THREE, "madeira", [10, 10], { corTex: "#a8784a" })); piso.position.y = -0.1; piso.receiveShadow = true; root.add(piso);
  const pf = new THREE.Mesh(new THREE.BoxGeometry(16, 12, 0.3), matTex(THREE, "reboco", [5, 4], { corTex: "#f0dcbc" })); pf.position.set(0, 6, -4.2); pf.receiveShadow = true; root.add(pf);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 12, 14), matTex(THREE, "reboco", [5, 4], { corTex: "#e8d0ae" })); pl.position.set(-6, 6, 0); pl.receiveShadow = true; root.add(pl);
  // lambri de madeira na parte de baixo das paredes + rodapé
  const lb = new THREE.Mesh(new THREE.BoxGeometry(16, 1.3, 0.1), matTex(THREE, "madeira", [6, 1], { corTex: "#8a5a36" })); lb.position.set(0, 0.65, -4.0); root.add(lb);
  const lb2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.3, 14), matTex(THREE, "madeira", [6, 1], { corTex: "#8a5a36" })); lb2.position.set(-5.8, 0.65, 0); root.add(lb2);
  root.add(em(rb(16, 0.1, 0.16, 0x6a4022, 0.03), 0, 1.32, -3.96)); root.add(em(rb(0.16, 0.1, 14, 0x6a4022, 0.03), -5.76, 1.32, 0));
  // cortinas, quadros de família, luminária pendente e sofá
  for (const sx of [-1, 1]) { const ct = new THREE.Group(); for (let k = 0; k < 4; k++) ct.add(em(capsula(0.13, 2.6, k % 2 ? 0x8a3a3a : 0x9a4a42), k * 0.24, 0, 0)); ct.position.set(3.2 + sx * 1.45 - 0.36, 2.8, -3.9); root.add(ct); }
  root.add(em(capsula(0.05, 3.9, 0x5a3a22), 3.2, 4.25, -3.9, 0, 0, Math.PI / 2));
  for (const [x, y, w, h, c] of [[0.6, 3.4, 0.9, 0.7, 0xe8d0a0], [1.7, 3.0, 0.6, 0.8, 0xa8c8d8], [0.4, 2.4, 0.5, 0.5, 0xd8b8c8]]) { root.add(em(rb(w + 0.12, h + 0.12, 0.06, 0x6a4022, 0.03), x, y, -4.02)); root.add(em(rb(w, h, 0.04, c, 0.02), x, y, -3.98)); }
  root.add(em(cil(0.02, 0.02, 2.0, 0x3a3a3a), 1.6, 5.2, -0.8)); root.add(em(cil(0.35, 0.6, 0.45, 0xf2e6c8, { emissive: 0xffd8a0, emissiveIntensity: 0.5 }), 1.6, 4.0, -0.8));
  const sofa = new THREE.Group(); sofa.add(em(rb(3.0, 0.6, 1.2, 0x5a7a5a, 0.2), 0, 0.5, 0)); sofa.add(em(rb(3.0, 1.0, 0.35, 0x5a7a5a, 0.18), 0, 1.1, -0.45)); for (const sx of [-1, 1]) sofa.add(em(rb(0.35, 0.8, 1.2, 0x4e6e4e, 0.16), sx * 1.4, 0.75, 0));
  sofa.add(em(rb(0.6, 0.5, 0.2, 0xe8c04a, 0.12), -0.7, 1.0, -0.15, 0.2)); sofa.position.set(5.2, 0, 1.6); sofa.rotation.y = -1.3; root.add(sofa);
  root.add(em(cil(2.6, 2.6, 0.04, 0xb85a4a), 0.8, 0.02, -0.4)); root.add(em(cil(1.9, 1.9, 0.05, 0xe8c48a), 0.8, 0.03, -0.4));
  // janela com noite, quadro com cruz, estante e plantas
  root.add(em(rb(2.2, 1.8, 0.12, 0xffffff, 0.15), 3.2, 2.9, -4.02)); root.add(em(rb(1.9, 1.5, 0.05, 0x1e2a5a, 0.12), 3.2, 2.9, -3.98));
  root.add(em(rb(1.2, 1.5, 0.08, 0x8a5a36, 0.08), -1.6, 3.1, -4.02)); root.add(em(rb(0.12, 0.9, 0.05, 0xf2e6c8, 0.02), -1.6, 3.1, -3.96)); root.add(em(rb(0.5, 0.12, 0.05, 0xf2e6c8, 0.02), -1.6, 3.3, -3.96));
  const est = new THREE.Group(); est.add(em(rb(0.6, 3.0, 1.8, 0x9a6a42, 0.08), 0, 1.5, 0));
  for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) est.add(em(rb(0.3, 0.42, 0.14, [0xd8553f, 0x3f8fd8, 0xf2c94a, 0x5fae5a][(i + k) % 4], 0.03), 0.18, 0.7 + i * 0.85, -0.6 + k * 0.36));
  est.position.set(-5.6, 0, -1.2); root.add(est);
  for (const [x, z] of [[5.6, -3.4], [-5.2, -3.6]]) { root.add(em(cil(0.3, 0.24, 0.5, 0xd8704a), x, 0.25, z)); root.add(em(bola(0.55, 0.6, 0.55, 0x4f9a3c), x, 0.95, z)); }
  // poltrona da vó
  const pol = new THREE.Group(); pol.add(em(rb(1.7, 0.5, 1.5, 0x6a8ac8, 0.2), 0, 0.45, 0)); pol.add(em(rb(1.7, 1.4, 0.4, 0x6a8ac8, 0.2), 0, 1.15, -0.6));
  for (const s of [-1, 1]) pol.add(em(rb(0.35, 0.8, 1.5, 0x5a7ab8, 0.16), 0.75 * s, 0.75, 0)); pol.position.set(-3.6, 0, 0.4); pol.rotation.y = 0.7; root.add(pol);
  const abaj = new THREE.Group(); abaj.add(em(cil(0.06, 0.1, 1.9, 0x8a7a6a), 0, 0.95, 0)); abaj.add(em(cil(0.32, 0.5, 0.5, 0xfff0d0, { emissive: 0xffd8a0, emissiveIntensity: 0.9 }), 0, 2.05, 0)); abaj.position.set(-4.8, 0, -0.8); root.add(abaj);
  // mesa redonda com cadeiras e pratos
  const mesa = new THREE.Group(); mesa.add(em(cil(1.3, 1.3, 0.14, 0xb07a4a), 0, 1.05, 0)); mesa.add(em(cil(0.15, 0.3, 1.0, 0x8a5a36), 0, 0.5, 0));
  for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * 1.1 + Math.PI; mesa.add(em(cil(0.26, 0.26, 0.03, 0xffffff), Math.sin(a) * 0.8, 1.13, Math.cos(a) * 0.8)); }
  mesa.add(em(cil(0.08, 0.08, 0.3, 0xfff4e0, { emissive: 0xffd8a0, emissiveIntensity: 0.6 }), 0, 1.27, 0)); mesa.add(em(bola(0.04, 0.08, 0.04, 0xffd27a, { emissive: 0xffb040, emissiveIntensity: 2.5 }), 0, 1.47, 0));
  mesa.position.set(1.6, 0, -0.8); root.add(mesa);
  const vo = criar(THREE, kit, "voElam"); vo.root.position.set(-3.55, 0.7, 0.45); vo.root.rotation.y = 0.7; root.add(vo.root);
  const bib = biblia(THREE, kit, 0x8a2a3a); bib.scale.setScalar(1.3); root.add(bib);
  const fam = [["paiElam", 0], ["maeElam", 1], ["filhoElam", 2]].map(([n, i]) => {
    const b = criar(THREE, kit, n); const a = (i - 1) * 1.1 + Math.PI;
    b.root.position.set(1.6 + Math.sin(a) * 1.75, 0.62, -0.8 + Math.cos(a) * 1.75); b.root.rotation.y = a + Math.PI;
    const cad = new THREE.Group(); cad.add(em(rb(0.8, 0.12, 0.8, 0x8a5a36, 0.05), 0, 0.56, 0)); cad.add(em(rb(0.8, 1.0, 0.12, 0x8a5a36, 0.05), 0, 1.05, -0.4));
    for (const [x, z] of [[-0.32, -0.32], [0.32, -0.32], [-0.32, 0.32], [0.32, 0.32]]) cad.add(em(cil(0.04, 0.04, 0.56, 0x6a4022), x, 0.28, z));
    cad.position.set(b.root.position.x, 0, b.root.position.z); cad.rotation.y = b.root.rotation.y; root.add(cad, b.root); return b;
  });
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.8, luz: 3.5, alcance: 4 }); root.add(orbe.root, orbe.trilha);
  root.add(new THREE.HemisphereLight(0xffe8d0, 0x6a5040, 0.9));
  const quente = new THREE.PointLight(0xffc890, 6, 9, 1.4); quente.position.set(-4.6, 2.2, -0.4); root.add(quente);
  const mesaL = new THREE.PointLight(0xffd8a0, 4, 6, 1.5); mesaL.position.set(1.6, 2.4, -0.6); root.add(mesaL);
  const dir = new THREE.DirectionalLight(0xfff0e0, 0.8); dir.position.set(4, 7, 6); dir.castShadow = true; dir.shadow.mapSize.set(2048, 2048); Object.assign(dir.shadow.camera, { left: -8, right: 8, top: 8, bottom: -4 }); root.add(dir);
  const poeira = vagalumes(THREE, kit, root, { n: 26, centro: [-1.2, 2.4, 0], raio: [4, 1.2, 2.2], cor: 0xffe8c0, tam: 0.02, semente: 41 });
  let C = { inicio: 0, fim: 9 };
  const pontos = [v3(-3.2, 2.6, 1.0), v3(-1.0, 2.9, 0.6), v3(0.6, 2.6, 0.9), v3(1.6, 2.8, 0.2), v3(2.9, 2.6, -0.2), v3(1.6, 3.4, -0.8)];
  const caminho = (t) => { const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio)) * (pontos.length - 1); const i = Math.min(pontos.length - 2, Math.floor(u)); const k = u - i; const s = k * k * (3 - 2 * k);
    return pontos[i].clone().lerp(pontos[i + 1], s).add(v3(0, Math.sin(t * 3) * 0.08, 0)); };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0.0, 0.06, u) });
    poeira.atualizar(t, { forca: 0.7 + 0.5 * u });
    mesaL.intensity = 4 + Math.sin(t * 11) * 0.35 + Math.sin(t * 17) * 0.2; quente.intensity = 6 + Math.sin(t * 1.1) * 0.4;
    const voOlha = smooth(0.05, 0.18, u) * (1 - smooth(0.3, 0.4, u));
    vo.pose(t, { sentado: true, bracos: { lx: -0.9, lz: 0.25, le: 0.9, rx: -0.9, rz: -0.25, re: 0.9 }, cabeca: { pitch: 0.35 - 0.5 * voOlha, yaw: -0.1 }, expr: { smile: 0.5 + 0.4 * smooth(0.05, 0.2, u), brilho: voOlha } });
    bib.position.copy(vo.root.position).add(v3(0.35, 0.75, 0.45)); bib.rotation.set(-0.9, 0.7, 0);
    fam.forEach((b, i) => { const visto = smooth(0.4 + i * 0.12, 0.5 + i * 0.12, u);
      b.pose(t + i, { sentado: true, bracos: { lx: -1.2, lz: 0.35 + 0.1 * i, le: 0, rx: -1.2, rz: -0.35 - 0.1 * i, re: 0 }, cabeca: { pitch: 0.35 - 0.3 * visto, yaw: 0 }, expr: { smile: 0.35 + 0.55 * visto, fechados: 1 - visto } }); });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-0.6, 2.6, 5.6], [-1.0, 2.5, 4.8], [-3.4, 1.9, 0.4], [-3.4, 1.9, 0.4], 42) },
      { de: 0.36, fn: plano(THREE, [4.4, 3.4, 6.4], [3.8, 3.2, 5.6], [1.4, 1.7, -0.8], [1.5, 1.75, -0.8], 42) },
      { de: 0.72, fn: plano(THREE, [-0.2, 3.6, 8.6], [-0.2, 3.5, 7.8], [-0.6, 1.8, -0.6], [-0.4, 1.8, -0.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
