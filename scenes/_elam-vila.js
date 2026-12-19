// (19/dez) Vila bíblica LISA do universo do Elam: chão de terra clara contínuo, estrada suave, casinhas de barro de
// cantos bem redondos com portas em arco, palmeiras de copa redonda, morros suaves e céu quente. Com { noite: true }
// vira a mesma vila à noite (céu azul-escuro com estrelas, janelas acesas).
import { pecas } from "./_redondo.js";
import { ceuGrad, nuvens, chaoLiso, ESTILO_DIA, ESTILO_NOITE, passaros, vagalumes, andarNuvens } from "./_elam-mundos.js";
import { criar } from "../engine/lib/cenario.js";

export function casinha(THREE, kit, { cor = 0xe8cfa4, porta = 0x8a5a36, janelaAcesa = false } = {}) {
  const { rb, bola, cil, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(rb(3.6, 2.8, 3.0, cor, 0.5), 0, 1.4, 0));
  g.add(em(rb(3.8, 0.3, 3.2, 0xd8b88a, 0.14), 0, 2.85, 0));
  const pt = new THREE.Group(); pt.add(em(rb(1.0, 1.5, 0.12, porta, 0.06), 0, 0.75, 0)); pt.add(em(cil(0.5, 0.5, 0.12, porta), 0, 1.5, 0, Math.PI / 2));
  pt.position.set(0, 0, 1.52); g.add(pt);
  const jan = em(rb(0.6, 0.6, 0.1, janelaAcesa ? 0xffd890 : 0x5a4a3a, 0.2, janelaAcesa ? { emissive: 0xffb860, emissiveIntensity: 1.2 } : {}), 1.1, 1.7, 1.52); g.add(jan);
  g.scale.setScalar(1.8); // (19/dez) os personagens adultos têm ~3,5 de altura: casa proporcional (porta ~3,6)
  return { g, porta: pt, janela: jan };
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
  if (noite) ceuGrad(THREE, root, [0.16, 0.18, 0.4], [0.04, 0.06, 0.18]); else ceuGrad(THREE, root, [1.0, 0.82, 0.6], [0.48, 0.66, 0.94]);
  if (noite) { const r = kit.rng(77); const pos = []; for (let i = 0; i < 900; i++) { const th = r() * Math.PI * 2, ph = 0.08 + r() * 1.3, R = 150; pos.push(Math.cos(th) * Math.cos(ph) * R, Math.sin(ph) * R, Math.sin(th) * Math.cos(ph) * R); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    var stMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, sizeAttenuation: true, fog: false, transparent: true }); const st = new THREE.Points(gg, stMat); st.renderOrder = -9; root.add(st);
    const lua = em(bola(4, 4, 4, 0xfff2c8, { emissive: 0xfff0c0, emissiveIntensity: 1.0 }), 30, 42, -110); root.add(lua);
  }
  const nv = noite ? [] : nuvens(THREE, kit, root, [[-16, 15, -42, 2.6], [14, 18, -48, 3.0], [30, 13, -40, 2.2]]);
  chaoLiso(THREE, kit, root, noite ? 0x9a8a6a : 0xdcc496);
  const estrada = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 60), new THREE.MeshStandardMaterial({ color: noite ? 0xb0a080 : 0xecd8b0, roughness: 1 }));
  estrada.rotation.x = -Math.PI / 2; estrada.position.set(0.4, 0.01, 0); estrada.receiveShadow = true; root.add(estrada);
  for (const [x, z, sx, sy, c] of [[-26, -40, 22, 7, 0x9ab86a], [20, -46, 26, 8, 0xa8c078], [0, -60, 34, 10, 0x8aa85a], [-40, -20, 16, 5, 0xa8c078], [38, -18, 16, 5, 0x9ab86a]])
    root.add(em(bola(sx, sy, sx * 0.5, noite ? new THREE.Color(c).multiplyScalar(0.45).getHex() : c), x, -sy * 0.3, z));
  for (const [x, z] of [[3.6, 1.8], [-3.4, 3.6], [5.2, -3.5], [-5.0, -2.0]]) root.add(em(bola(0.4, 0.25, 0.35, 0xb8a078), x, 0.12, z));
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
  return { root, estilo: noite ? ESTILO_NOITE : ESTILO_DIA, atualizar };
}
export function luzVila(THREE, root, noite = false) {
  root.add(new THREE.HemisphereLight(noite ? 0x8a9ad8 : 0xfff0d8, noite ? 0x3a3428 : 0x9a8a5a, noite ? 0.75 : 1.2));
  const l = new THREE.DirectionalLight(noite ? 0xb8c8ff : 0xffd8a8, noite ? 0.9 : 2.5); l.position.set(-6, 9, 9); l.castShadow = true;
  Object.assign(l.shadow.camera, { left: -10, right: 10, top: 10, bottom: -6, near: 1, far: 40 }); l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0005; root.add(l);
}
