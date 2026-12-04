// Ep20: "after I made a sky with billions of stars and an ocean full of fish you've never even seen?"
// Noite no mar aberto: céu cheio de estrelas e a via-láctea; peixes coloridos saltam em arco e uma baleia sobe e mergulha.
import { ceu } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
export const perfil = { id: "criacao-ceu", nome: "Estrelas e oceano", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { box, rng, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(2002);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x070a24, horizonte: 0x2a2a6a }));
  // estrelas: pontos brilhantes numa cúpula
  const n = 1400, pos = new Float32Array(n * 3), cor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, e = 0.05 + r() * 1.3, R = 120;
    const via = i < 600; const ee = via ? 0.3 + (r() - 0.5) * 0.35 + Math.sin(a * 2) * 0.1 : e;
    pos.set([Math.cos(a) * Math.cos(ee) * R, Math.sin(ee) * R, Math.sin(a) * Math.cos(ee) * R - 20], i * 3);
    const c = via ? [0.85, 0.85, 1] : [1, 1, 0.92]; cor.set(c, i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(cor, 3));
  root.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 0.9, vertexColors: true, transparent: true, opacity: 0.95, toneMapped: false, sizeAttenuation: true })));
  const neb = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(170,150,255,0.6)", "rgba(80,60,180,0.2)"), transparent: true, depthWrite: false, toneMapped: false })); neb.position.set(-20, 40, -100); neb.scale.set(120, 50, 1); root.add(neb);
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x0e2a5a, roughness: 0.25, metalness: 0.3 })); mar.rotation.x = -Math.PI / 2; root.add(mar);
  root.add(new THREE.HemisphereLight(0x9ab0ff, 0x1a2a5a, 1.6));
  const lua = new THREE.DirectionalLight(0xc8d8ff, 1.4); lua.position.set(10, 20, 10); root.add(lua);
  const cores = [0xe86a2a, 0xf2c84a, 0x3ab0e8, 0xe84a8a, 0x5ae86a];
  const peixes = cores.map((c, i) => { const p = new THREE.Group(); const corpo = box(1.0, 0.72, 1.8, c, { radius: 0.2, emissive: 0x222222 }); const rabo = box(0.12, 0.8, 0.6, c); rabo.position.z = -1.1; p.add(corpo, rabo); root.add(p); return { p, x: -6 + i * 3, z: -4 - (i % 2) * 3, fase: i * 0.37 }; });
  const baleia = new THREE.Group(); { const c = box(3.2, 2.2, 7.0, 0x3a5a8a, { radius: 0.6 }); const barriga = box(2.6, 0.8, 5.6, 0xc8d8e8, { radius: 0.3 }); barriga.position.y = -0.9; const cauda = box(3.4, 0.3, 1.2, 0x3a5a8a, { radius: 0.15 }); cauda.position.z = -4.0; baleia.add(c, barriga, cauda); }
  root.add(baleia);
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    peixes.forEach((f, i) => { const k = ((t * 0.55 + f.fase) % 1); f.p.position.set(f.x + k * 4, Math.sin(k * Math.PI) * 3.0 - 0.5, f.z); f.p.rotation.set(-Math.cos(k * Math.PI) * 0.9, Math.PI / 2, 0); });
    const s = smooth(0.45, 0.65, u), d = smooth(0.7, 0.95, u);
    baleia.position.set(4, -3 + 4.6 * s - 4.4 * d, -13); baleia.rotation.set(-0.6 * s + 0.9 * d, -0.4, 0);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0, 2.0, 10], [0, 3.0, 9], [0, 14, -40], [0, 6, -40], 56) },
      { de: 0.45, fn: plano(THREE, [-2, 2.4, 8], [-1, 2.2, 7], [2, 1.6, -10], [4, 1.6, -12], 52) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
