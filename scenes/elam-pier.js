// Cenário do Elam (opção 2, 16/dez/2026): a PONTA DE UM PÍER de madeira sobre um lago calmo, à noite.
// A água é escura e meio transparente: as estrelas do céu real aparecem nela como reflexo. Lanterna num poste,
// barquinho amarrado, juncos na margem e colinas ao fundo — com o mesmo céu, luz e acabamento da ilha do Elam.
import { palcoElam, liso } from "./_elam-palco.js";

export const perfil = { id: "elam-pier", nome: "Píer do lago" };

export function construir(THREE, kit) {
  const { base, root } = palcoElam(THREE, kit);
  const r = kit.rng(5523);
  const box = (sx, sy, sz, c, rad = 0.05, o = {}) => kit.box(sx, sy, sz, c, { radius: rad, ...o });

  // ---- o píer: tábuas lisas e arredondadas indo para trás (margem) ----
  const tons = [0x8a5a3a, 0x7d5034, 0x94633f];
  for (let k = 0; k < 22; k++) {
    const t = box(3.2, 0.14, 0.5, tons[k % 3], 0.05); t.position.set(0, -0.07, 1.6 - k * 0.56); t.rotation.y = (r() - 0.5) * 0.02; root.add(t);
  }
  for (const x of [-1.5, 1.5]) for (let k = 0; k < 6; k++) { // pilares
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 2.2, 14), liso(THREE, 0x5e3d28));
    p.position.set(x, -1.05, 1.5 - k * 2.3); p.castShadow = true; root.add(p);
  }
  // banquinho de madeira onde ele senta (topo ≈ 0.62)
  const banco = box(1.6, 0.16, 0.8, 0x9b6a44, 0.06); banco.position.set(0, 0.54, -0.42); root.add(banco);
  for (const x of [-0.65, 0.65]) { const pe = box(0.14, 0.5, 0.7, 0x7d5034, 0.04); pe.position.set(x, 0.23, -0.42); root.add(pe); }
  // poste com lanterna quente
  const poste = box(0.14, 2.6, 0.14, 0x5e3d28, 0.03); poste.position.set(1.4, 1.3, 1.3); root.add(poste);
  const braco = box(0.5, 0.08, 0.08, 0x5e3d28, 0.02); braco.position.set(1.2, 2.5, 1.3); root.add(braco);
  const lant = new THREE.Group(); lant.position.set(0.98, 2.35, 1.3); root.add(lant);
  const vidro = box(0.26, 0.34, 0.26, 0xffe2a0, 0.06, { emissive: 0xffb050, emissiveIntensity: 2.4 }); vidro.position.y = -0.2; lant.add(vidro);
  const luzLant = new THREE.PointLight(0xffb565, 3.2, 8, 1.5); luzLant.position.set(0.98, 2.0, 1.3); root.add(luzLant);
  // barquinho amarrado ao lado
  const barco = new THREE.Group(); barco.position.set(-2.6, -0.62, 0.4); barco.rotation.y = 0.25; root.add(barco);
  const casco = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), liso(THREE, 0x3f6e9e, { side: THREE.DoubleSide }));
  casco.scale.set(0.75, 0.45, 1.7); barco.add(casco);
  // por dentro: fundo de madeira e um banquinho (para não parecer um disco)
  const fundo = new THREE.Mesh(new THREE.CircleGeometry(1, 32), liso(THREE, 0x7a5236)); fundo.rotation.x = -Math.PI / 2; fundo.scale.set(0.62, 1.5, 1); fundo.position.y = -0.18; barco.add(fundo);
  const assentoB = box(1.3, 0.08, 0.3, 0x9b6a44, 0.03); assentoB.position.set(0, -0.08, 0.2); barco.add(assentoB);
  const borda = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 10, 40), liso(THREE, 0xf2e6d6)); borda.rotation.x = Math.PI / 2; borda.scale.set(0.75, 1.7, 1); barco.add(borda);
  const corda = box(0.9, 0.03, 0.03, 0xd9c7a0, 0.01); corda.position.set(-1.95, -0.25, 0.5); corda.rotation.z = 0.5; root.add(corda);

  // ---- o lago: água escura e semitransparente (as estrelas de baixo aparecem como reflexo) ----
  const agua = new THREE.Mesh(new THREE.CircleGeometry(120, 64), new THREE.MeshStandardMaterial({ color: 0x0b1a3a, roughness: 0.12, metalness: 0.5, transparent: true, opacity: 0.72, depthWrite: false }));
  agua.rotation.x = -Math.PI / 2; agua.position.y = -0.62; agua.renderOrder = -5; root.add(agua);
  // brilhos da lanterna na água (faixa de reflexo tremendo)
  const brilhos = [];
  for (let i = 0; i < 14; i++) {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.05), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    b.rotation.x = -Math.PI / 2; b.position.set(0.9 + (r() - 0.5) * 0.4, -0.6, 2.2 + i * 0.45); root.add(b); brilhos.push(b);
  }
  // juncos e margem lá atrás
  const margem = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), liso(THREE, 0x2a4a2c, { roughness: 1 }));
  margem.scale.set(22, 2, 6); margem.position.set(0, -1.6, -13); root.add(margem);
  for (let i = 0; i < 28; i++) {
    const j = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.9 + r() * 0.6, 4, 8), liso(THREE, [0x4f7a3a, 0x5d8a44, 0x3f6a33][i % 3]));
    j.position.set((r() - 0.5) * 16, -0.3, -7.2 - r() * 1.6); j.rotation.z = (r() - 0.5) * 0.3; root.add(j);
  }
  // colinas no horizonte
  for (const [x, z, s, c] of [[-26, -60, 22, 0x15291f], [12, -70, 28, 0x112319], [38, -58, 18, 0x18301f]]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), liso(THREE, c, { roughness: 1 }));
    m.scale.set(s, s * 0.3, s * 0.5); m.position.set(x, -2, z); root.add(m);
  }

  function atualizar(t, o = {}) {
    base.atualizar(t, o);
    lant.rotation.z = Math.sin(t * 0.9) * 0.04; luzLant.intensity = 3.2 + Math.sin(t * 6.3) * 0.2;
    barco.rotation.z = Math.sin(t * 0.7) * 0.03; barco.position.y = -0.62 + Math.sin(t * 0.9) * 0.02;
    brilhos.forEach((b, i) => { b.position.x = 0.9 + Math.sin(t * 1.3 + i * 0.9) * 0.18; b.material.opacity = 0.25 + 0.25 * Math.sin(t * 2 + i); });
  }
  atualizar(0);
  return { ...base, root, atualizar, lugares: { principal: { pos: [0, 0.62, -0.42], rotY: -0.3 } } };
}
