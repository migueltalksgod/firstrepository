// Ep8: "O que parecia tão bom no começo não o fez feliz. E é assim que o pecado funciona:
// promete muito, mas não entrega o que você realmente precisa."
// Fundo do mar: um peixinho vê uma isca dourada e brilhante balançando. Ele se aproxima animado,
// morde… o brilho some e aparece o anzol cinza. O peixe fica preso e é puxado para cima.
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "isca", nome: "A isca brilhante", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
const MORDE = 0.58;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.05), vol: 0.2 }, { som: "queda", t: fr(c, MORDE), vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(888);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // água: fundo azul + areia + algas + pedras
  const fundo = new THREE.Mesh(new THREE.SphereGeometry(60, 16, 12), new THREE.MeshBasicMaterial({ color: 0x1a5a8a, side: THREE.BackSide, fog: false }));
  root.add(fundo);
  const b = new Batch({ radius: 0.05 });
  for (let x = -14; x <= 14; x += 1) for (let z = -14; z <= 8; z += 1) b.add(x, -0.3 + Math.sin(x * 0.7) * 0.08 + Math.cos(z * 0.5) * 0.08, z, 1, 0.4, 1, jitter(0xd8c08a, r, 0.06));
  for (let i = 0; i < 18; i++) { const x = (r() - 0.5) * 18, z = -10 + r() * 14, h = 1 + r() * 3; for (let k = 0; k < h / 0.4; k++) b.add(x + Math.sin(k * 0.8) * 0.15, k * 0.4, z, 0.25, 0.4, 0.25, jitter(0x3a9a5a, r, 0.1)); }
  for (let i = 0; i < 10; i++) b.add((r() - 0.5) * 16, 0.1, -8 + r() * 10, 0.8 + r(), 0.6, 0.7 + r() * 0.6, jitter(0x7a8a90, r, 0.08));
  for (let i = 0; i < 8; i++) { const x = (r() - 0.5) * 14, z = -6 + r() * 8; b.add(x, 0.15, z, 0.3, 0.3, 0.3, 0xe86a8a); b.add(x + 0.25, 0.35, z, 0.25, 0.5, 0.25, 0xf28aa0); }
  root.add(b.build());
  // peixe
  const peixe = new THREE.Group();
  const pb = new Batch({ radius: 0.05 });
  pb.add(0, 0, 0, 1.0, 0.7, 0.45, 0xf28a2a); pb.add(-0.62, 0, 0, 0.3, 0.55, 0.12, 0xf2a24a);
  pb.add(-0.85, 0, 0, 0.25, 0.75, 0.1, 0xe8782a); pb.add(0, 0.45, 0, 0.45, 0.25, 0.08, 0xe8782a);
  pb.add(0.2, 0, 0, 0.12, 0.72, 0.47, 0xffffff); pb.add(-0.2, 0, 0, 0.12, 0.72, 0.47, 0xffffff);
  pb.add(0.33, 0.12, 0.23, 0.14, 0.14, 0.03, 0xffffff); pb.add(0.35, 0.12, 0.25, 0.08, 0.08, 0.03, 0x111111);
  pb.add(0.33, 0.12, -0.23, 0.14, 0.14, 0.03, 0xffffff); pb.add(0.35, 0.12, -0.25, 0.08, 0.08, 0.03, 0x111111);
  pb.add(0.5, -0.1, 0, 0.06, 0.1, 0.25, 0x8a2a1a);
  peixe.add(pb.build()); root.add(peixe);
  // isca brilhante (um docinho dourado) com o anzol dentro
  const isca = new THREE.Group();
  const doce = new Batch({ radius: 0.06, emissive: 0xffb020, emissiveIntensity: 0.9 });
  doce.add(0, 0, 0, 0.5, 0.4, 0.4, 0xffd040); doce.add(-0.35, 0, 0, 0.2, 0.3, 0.3, 0xff6a8a); doce.add(0.35, 0, 0, 0.2, 0.3, 0.3, 0xff6a8a);
  const doceM = doce.build(); isca.add(doceM);
  const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,240,180,1)", "rgba(255,200,80,0.6)"), transparent: true, depthWrite: false, toneMapped: false }));
  brilho.scale.setScalar(2.2); isca.add(brilho);
  const anzol = new THREE.Group();
  const ab = new Batch({ radius: 0.01 });
  ab.add(0, 0.25, 0, 0.06, 0.6, 0.06, 0x9aa0a8); ab.add(0, -0.08, 0, 0.06, 0.06, 0.06, 0x9aa0a8);
  ab.add(0.12, -0.1, 0, 0.22, 0.06, 0.06, 0x9aa0a8); ab.add(0.22, 0.02, 0, 0.06, 0.24, 0.06, 0x9aa0a8); ab.add(0.17, 0.12, 0, 0.08, 0.06, 0.06, 0x9aa0a8);
  anzol.add(ab.build()); isca.add(anzol);
  const linha = box(0.02, 20, 0.02, 0xdddddd); linha.position.y = 10.4; isca.add(linha);
  root.add(isca);
  // bolhas
  const bolhas = []; for (let i = 0; i < 30; i++) { const s = box(0.1, 0.1, 0.1, 0xcfefff, { radius: 0.04 }); s.userData = { x: (r() - 0.5) * 12, z: -6 + r() * 8, v: 0.3 + r() * 0.5, o: r() * 10 }; root.add(s); bolhas.push(s); }
  // raios de luz de cima
  root.add(new THREE.HemisphereLight(0x8ad0ff, 0x2a4a5a, 1.4));
  const sol = new THREE.DirectionalLight(0xcfefff, 1.6); sol.position.set(-2, 10, 6); root.add(sol);
  const luzI = new THREE.PointLight(0xffc860, 5, 6, 1.4); isca.add(luzI);
  let C = { inicio: 0, fim: 10 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const vem = ease.inOut(smooth(0.05, MORDE, u));
    const preso = smooth(MORDE, MORDE + 0.03, u);
    const sobe = ease.in(smooth(MORDE + 0.1, 1, u)) * 3.5;
    const I = v3(1.0, 2.4 + Math.sin(t * 1.5) * 0.12 * (1 - preso) + sobe, 0);
    isca.position.copy(I); isca.rotation.z = Math.sin(t * 1.2) * 0.1 * (1 - preso);
    const some = smooth(MORDE, MORDE + 0.05, u);
    doceM.visible = some < 0.5; brilho.material.opacity = 1 - some; luzI.intensity = 5 * (1 - some);
    brilho.scale.setScalar(2.2 * (1 + Math.sin(t * 6) * 0.08));
    // peixe: nada em zigue-zague, se aproxima, morde; depois é puxado e se debate
    const P0 = v3(-2.0, 1.5, 0.6);
    const boca = I.clone().add(v3(-0.55, -0.05, 0));
    const p = P0.clone().lerp(boca, vem).add(v3(0, Math.sin(t * 2.2) * 0.25 * (1 - vem), Math.sin(t * 1.3) * 0.4 * (1 - vem)));
    if (preso > 0) p.copy(boca);
    peixe.position.copy(p);
    peixe.rotation.set(Math.sin(t * 18) * 0.25 * preso, Math.sin(t * 7) * 0.15 * (1 - preso), 0.35 * preso + Math.sin(t * 20) * 0.2 * preso);
    peixe.children[0].scale.set(1, 1, 1);
    bolhas.forEach((s) => { const d = s.userData; s.position.set(d.x + Math.sin(t + d.o) * 0.2, ((t * d.v + d.o) % 8), d.z); });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // o peixinho e a isca brilhando ao longe
      { de: 0, fn: plano(THREE, [-0.5, 2.9, 11.5], [-0.3, 2.8, 10.5], [-0.5, 2.0, 0], [-0.2, 2.1, 0], 46) },
      // de perto: ele chega e morde
      { de: 0.42, fn: plano(THREE, [-0.3, 2.7, 6.4], [-0.1, 2.7, 5.8], [0.2, 2.4, 0], [0.4, 2.4, 0], 42) },
      // o brilho some: era um anzol; ele é puxado para cima
      { de: 0.72, fn: plano(THREE, [-0.4, 3.0, 6.0], [-0.4, 4.4, 6.0], [0.5, 3.0, 0], [0.5, 5.0, 0], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, nevoa: { cor: 0x1a5a8a, densidade: 0.045 }, exposicao: 1.0 };
}
