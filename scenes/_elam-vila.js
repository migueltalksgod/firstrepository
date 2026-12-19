// (19/dez) Vila bíblica LISA do universo do Elam: chão de terra clara contínuo, estrada suave, casinhas de barro de
// cantos bem redondos com portas em arco, palmeiras de copa redonda, morros suaves e céu quente. Com { noite: true }
// vira a mesma vila à noite (céu azul-escuro com estrelas, janelas acesas).
import { pecas } from "./_redondo.js";
import { ceuGrad, nuvens, chaoLiso, ESTILO_DIA, ESTILO_NOITE, passaros, vagalumes, andarNuvens, matTex, chaoTex, ceuSol, arvoreLisa } from "./_elam-mundos.js";
import { criar } from "../engine/lib/cenario.js";

export function casinha(THREE, kit, { cor = 0xe8cfa4, porta = 0x8a5a36, janelaAcesa = false } = {}) {
  const { rb, bola, cil, em } = pecas(THREE, kit); const g = new THREE.Group();
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.8, 3.0), matTex(THREE, "reboco", [2, 1.5], { color: cor })); corpo.position.y = 1.4; corpo.castShadow = corpo.receiveShadow = true; g.add(corpo);
  g.add(em(rb(3.75, 0.45, 3.15, 0x9a8a72, 0.06), 0, 0.22, 0));                                       // base de pedra
  g.add(em(rb(3.85, 0.22, 3.25, 0xc8a878, 0.06), 0, 2.88, 0));                                       // laje
  g.add(em(rb(3.85, 0.35, 0.16, 0xd8b88a, 0.05), 0, 3.12, 1.55)); g.add(em(rb(3.85, 0.35, 0.16, 0xd8b88a, 0.05), 0, 3.12, -1.55)); // mureta do terraço
  for (let k = -1; k <= 1; k++) g.add(em(cil(0.07, 0.07, 0.55, 0x6a4424), k * 1.2, 2.6, 1.6, Math.PI / 2)); // vigas saindo da parede
  const pt = new THREE.Group(); pt.add(em(rb(1.0, 1.5, 0.12, porta, 0.06), 0, 0.75, 0)); pt.add(em(cil(0.5, 0.5, 0.12, porta), 0, 1.5, 0, Math.PI / 2));
  pt.add(em(rb(1.25, 0.12, 0.2, 0x8a6a48, 0.04), 0, 0.06, 0.06)); pt.position.set(0, 0, 1.52); g.add(pt);
  const jan = em(rb(0.6, 0.6, 0.1, janelaAcesa ? 0xffd890 : 0x4a3a2c, 0.12, janelaAcesa ? { emissive: 0xffb860, emissiveIntensity: 1.2 } : {}), 1.1, 1.7, 1.52); g.add(jan);
  for (const sx of [-1, 1]) g.add(em(rb(0.3, 0.66, 0.06, 0x4f7f9a, 0.03), 1.1 + sx * 0.48, 1.7, 1.56, 0, sx * 0.4, 0)); // venezianas
  g.add(em(rb(0.8, 0.12, 0.2, 0x8a6a48, 0.03), 1.1, 1.34, 1.62));
  // toldo de tecido listrado sobre a porta
  const toldo = new THREE.Group(); for (let k = 0; k < 5; k++) toldo.add(em(rb(0.3, 0.04, 0.9, k % 2 ? 0xf2e6c8 : 0xc8553a, 0.02), -0.6 + k * 0.3, 0, 0));
  toldo.position.set(0, 2.25, 1.9); toldo.rotation.x = 0.35; g.add(toldo);
  // vasos e jarro na porta
  g.add(em(cil(0.2, 0.15, 0.35, 0xb8683a), -0.9, 0.17, 1.8)); g.add(em(bola(0.3, 0.28, 0.3, 0x5a9a40), -0.9, 0.5, 1.8));
  g.add(em(bola(0.22, 0.3, 0.22, 0xa85a32), 0.85, 0.3, 1.85)); g.add(em(cil(0.08, 0.12, 0.16, 0xa85a32), 0.85, 0.62, 1.85));
  g.scale.setScalar(1.8); // (19/dez) os personagens adultos têm ~3,5 de altura: casa proporcional (porta ~3,6)
  return { g, porta: pt, janela: jan };
}
export function adereçosVila(THREE, kit, root, lista) {
  const { rb, bola, cil, anel, em } = pecas(THREE, kit);
  for (const [tipo, x, z, ry = 0] of lista) { const g = new THREE.Group();
    if (tipo === "poco") { g.add(em(cil(1.0, 1.05, 1.0, 0x9a8a72), 0, 0.5, 0)); g.add(em(cil(0.8, 0.8, 1.02, 0x2a2420), 0, 0.52, 0)); for (const sx of [-1, 1]) g.add(em(rb(0.14, 2.0, 0.14, 0x6a4424, 0.04), sx * 0.95, 1.5, 0)); g.add(em(cil(0.08, 0.08, 2.1, 0x6a4424), 0, 2.45, 0, 0, 0, Math.PI / 2)); g.add(em(cil(0.2, 0.17, 0.3, 0x8a5a36), 0.2, 1.7, 0)); }
    if (tipo === "caixas") { g.add(em(rb(0.9, 0.7, 0.7, 0xa87a4a, 0.04), 0, 0.35, 0)); g.add(em(rb(0.7, 0.6, 0.6, 0x9a6a3e, 0.04), 0.2, 1.0, 0.05, 0, 0.3, 0)); g.add(em(cil(0.35, 0.3, 0.5, 0xc8a060), -0.9, 0.25, 0.3)); for (let k = 0; k < 6; k++) g.add(em(bola(0.1, 0.1, 0.1, k % 2 ? 0xe8a030 : 0x8ab83a), -0.9 + Math.sin(k) * 0.15, 0.55, 0.3 + Math.cos(k) * 0.15)); }
    if (tipo === "jarros") { for (let k = 0; k < 3; k++) { g.add(em(bola(0.3, 0.42, 0.3, [0xb8683a, 0xa85a32, 0xc87a4a][k]), k * 0.6, 0.42, (k % 2) * 0.3)); g.add(em(cil(0.1, 0.15, 0.2, [0xb8683a, 0xa85a32, 0xc87a4a][k]), k * 0.6, 0.9, (k % 2) * 0.3)); } }
    if (tipo === "mureta") { for (let k = 0; k < 6; k++) g.add(em(rb(1.0, 0.6 + (k % 2) * 0.12, 0.6, [0xb0a088, 0x9a8a72, 0xa89880][k % 3], 0.14), k * 1.0, 0.3, 0)); }
    if (tipo === "tapete") { g.add(em(rb(1.6, 0.04, 1.0, 0x8a3a3a, 0.02), 0, 0.02, 0)); g.add(em(rb(1.3, 0.05, 0.7, 0xe8c04a, 0.02), 0, 0.03, 0)); }
    g.position.set(x, 0, z); g.rotation.y = ry; root.add(g); }
}
export function palmeira(THREE, kit, x, z, esc = 1) {
  const { bola, capsula, em } = pecas(THREE, kit); const g = new THREE.Group();
  for (let i = 0; i < 5; i++) g.add(em(capsula(0.18 * esc, 0.55 * esc, 0x9a7048), Math.sin(i * 0.5) * 0.15 * esc, (0.4 + i * 0.7) * esc, 0, 0, 0, 0.08));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.add(em(bola(0.95 * esc, 0.22 * esc, 0.4 * esc, i % 2 ? 0x5a9a40 : 0x6aaa48), Math.cos(a) * 0.8 * esc, 3.7 * esc, Math.sin(a) * 0.8 * esc, 0, -a, -0.35)); }
  g.add(em(bola(0.35 * esc, 0.3 * esc, 0.35 * esc, 0x5a9a40), 0, 3.85 * esc, 0));
  g.position.set(x, 0, z); g.scale.setScalar(1.6); g.userData.palmeira = true; return g;
}
export function vilaElam(THREE, kit, { noite = false } = {}) {
  const root = new THREE.Group(); const { bola, rb, em } = pecas(THREE, kit);
  if (noite) ceuGrad(THREE, root, [0.16, 0.18, 0.4], [0.04, 0.06, 0.18]); else ceuSol(THREE, root, { baixo: [0.98, 0.84, 0.66], alto: [0.36, 0.56, 0.88], sol: [0.5, 0.25, -0.83], corSol: [1.0, 0.85, 0.6] });
  if (noite) { const r = kit.rng(77); const pos = []; for (let i = 0; i < 900; i++) { const th = r() * Math.PI * 2, ph = 0.08 + r() * 1.3, R = 150; pos.push(Math.cos(th) * Math.cos(ph) * R, Math.sin(ph) * R, Math.sin(th) * Math.cos(ph) * R); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    var stMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, sizeAttenuation: true, fog: false, transparent: true }); const st = new THREE.Points(gg, stMat); st.renderOrder = -9; root.add(st);
    const lua = em(bola(4, 4, 4, 0xfff2c8, { emissive: 0xfff0c0, emissiveIntensity: 1.0 }), 30, 42, -110); root.add(lua);
  }
  const nv = noite ? [] : nuvens(THREE, kit, root, [[-16, 15, -42, 2.6], [14, 18, -48, 3.0], [30, 13, -40, 2.2]]);
  { const ch = chaoTex(THREE, root, "areia", 90, 45); if (noite) ch.material.color.set(0x8a8aa8); }
  const estrada = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 60), matTex(THREE, "pedra", [2, 30], { color: noite ? 0x9090a8 : 0xf0e4d0 }));
  estrada.rotation.x = -Math.PI / 2; estrada.position.set(0.4, 0.01, 0); estrada.receiveShadow = true; root.add(estrada);
  for (const [x, z, sx, sy, c] of [[-26, -40, 22, 7, 0x9ab86a], [20, -46, 26, 8, 0xa8c078], [0, -60, 34, 10, 0x8aa85a], [-40, -20, 16, 5, 0xa8c078], [38, -18, 16, 5, 0x9ab86a]])
    root.add(em(bola(sx, sy, sx * 0.5, noite ? new THREE.Color(c).multiplyScalar(0.45).getHex() : c), x, -sy * 0.3, z));
  for (const [x, z] of [[3.6, 1.8], [-3.4, 3.6], [5.2, -3.5], [-5.0, -2.0]]) root.add(em(bola(0.4, 0.25, 0.35, 0xb8a078), x, 0.12, z));
  // oliveiras ao longe (copa verde-acinzentada) e morros com casinhas distantes
  for (const [x, z, e] of [[-18, -22, 1.3], [16, -26, 1.4], [-26, -8, 1.1], [24, -12, 1.2]]) arvoreLisa(THREE, kit, root, x, z, e, [0x7a9a6a, 0x6a8a5e, 0x8aa878]);
  for (const [x, z] of [[-14, -40], [-9, -44], [10, -42], [16, -38], [3, -50]]) { const c = casinha(THREE, kit, { janelaAcesa: noite }); c.g.position.set(x, 0, z); c.g.scale.setScalar(1.2); root.add(c.g); }
  // (19/dez) VIDA: de dia pássaros, nuvens andando e uma moradora indo buscar água com o jarro; à noite vaga-lumes,
  // estrelas cintilando; sempre as palmeiras balançando com o vento
  const aves = noite ? null : passaros(THREE, kit, root, { n: 6, y: 13, z: -24, dur: 18 });
  const vaga = noite ? vagalumes(THREE, kit, root, { n: 40, centro: [0, 1.6, 1], raio: [7, 1.3, 4], cor: 0xfff0a0, tam: 0.05 }) : null;
  const mora = criar(THREE, kit, "maeElam", { semente: 611, pele: "media", cabelo: { estilo: "veu" }, veu: 0x5a8ab8, roupa: { tunica: true, tronco: 0xd8c4a0, colete: 0x8a6a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } });
  const jarro = new THREE.Group(); { const { bola: b2, cil: c2, em: e2 } = pecas(THREE, kit); jarro.add(b2(0.26, 0.32, 0.26, 0xb86a3a)); jarro.add(e2(c2(0.1, 0.14, 0.2, 0xb86a3a), 0, 0.36, 0)); }
  mora.bracos[1].segura.add(jarro); jarro.position.set(0, -0.2, 0); root.add(mora.root); mora.root.visible = !noite;
  function atualizar(t) {
    andarNuvens(nv, t, 0.28); if (aves) aves.atualizar(t); if (vaga) vaga.atualizar(t);
    if (noite && typeof stMat !== "undefined") stMat.opacity = 0.75 + 0.25 * Math.sin(t * 2.3);
    root.traverse((o) => { if (o.userData.palmeira) { if (o.userData.r0 === undefined) o.userData.r0 = o.rotation.z; o.rotation.z = o.userData.r0 + Math.sin(t * 0.9 + o.position.x) * 0.03; } });
    if (!noite) { const per = 30, u = ((t / per) % 1), ida = u < 0.5, k = ida ? u * 2 : (1 - u) * 2;
      mora.root.position.set(-12 + 24 * k, 0, -4.5); mora.root.rotation.y = ida ? Math.PI / 2 : -Math.PI / 2;
      mora.pose(t, { andar: 0.7, fase: t * 1.2, bracos: { lx: 0.05, lz: 0.1, le: 0, rx: -0.2, rz: -0.15, re: 0.3 }, expr: { smile: 0.5 } }); }
  }
  return { root, estilo: noite ? ESTILO_NOITE : { ...ESTILO_DIA, ao: { raio: 0.6, forca: 0.55 }, grade: { contraste: 1.08, saturacao: 1.0, vinheta: 0.25 } }, atualizar, nevoa: { cor: noite ? 0x1a2040 : 0xe8d8bc, densidade: noite ? 0.016 : 0.006 } };
}
export function luzVila(THREE, root, noite = false) {
  if (!noite) { const c = new THREE.DirectionalLight(0xbcd0ff, 0.9); c.position.set(6, 6, -9); root.add(c); }
  root.add(new THREE.HemisphereLight(noite ? 0x8a9ad8 : 0xfff0d8, noite ? 0x3a3428 : 0x9a8a5a, noite ? 0.75 : 0.85));
  const l = new THREE.DirectionalLight(noite ? 0xb8c8ff : 0xffd8a8, noite ? 0.9 : 2.5); l.position.set(-6, 9, 9); l.castShadow = true;
  Object.assign(l.shadow.camera, { left: -10, right: 10, top: 10, bottom: -6, near: 1, far: 40 }); l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0005; root.add(l);
}
