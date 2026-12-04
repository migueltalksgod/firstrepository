// Ep19: "A doubt is a knock on My door... Thomas knocked, and I opened."
// Ao entardecer, Tomé bate numa porta de madeira (três batidas); a porta se abre com luz quente e Jesus o recebe de braços abertos.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
export const perfil = { id: "tome-porta", nome: "Tomé bate à porta", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [0.2, 0.26, 0.32].map((f) => ({ som: "batida", t: fr(c, f), vol: 0.3 })).concat([{ som: "brilho", t: fr(c, 0.62), vol: 0.25 }]); }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(1920);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x5a6ac8, horizonte: 0xffa878 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -8, ateZ: 14, s: 1, f: (x, z, rr) => jitter(0xc8b088, rr, 0.06) }));
  const b = new Batch({ radius: 0.04 });
  for (let x = -6; x <= 6; x++) for (let y = 0; y < 6; y++) { const porta = x >= 0 && x <= 1 && y < 3; if (!porta) b.add(x, y + 0.5, -1, 1, 1, 0.8, jitter(0xd8c4a0, r, 0.05)); }
  b.add(0.5, 3.2, -0.6, 2.6, 0.3, 0.4, 0x8a6a4a);
  root.add(b.build());
  const interior = box(2.0, 3.0, 0.1, 0xfff0c8, { emissive: 0xffd890 }); interior.position.set(0.5, 1.5, -1.25); root.add(interior);
  const pivo = new THREE.Group(); pivo.position.set(-0.5, 0, -0.62); root.add(pivo);
  const folha = box(2.0, 3.0, 0.2, 0x7a4a26, { radius: 0.03 }); folha.position.set(1.0, 1.5, 0); pivo.add(folha);
  for (const y of [0.8, 2.2]) { const f = box(2.0, 0.12, 0.24, 0x4a2a14); f.position.set(1.0, y, 0); pivo.add(f); }
  const luz = new THREE.PointLight(0xffd890, 0, 9, 1.3); luz.position.set(0.5, 1.6, 0.4); root.add(luz);
  const raio = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,245,220,1)", "rgba(255,210,140,0.5)"), transparent: true, depthWrite: false, toneMapped: false })); raio.position.set(0.5, 1.6, -0.6); root.add(raio);
  luzes(THREE, root, { ceuCor: 0xffe0c0, chaoCor: 0xb89a70, hemi: 1.0, solCor: 0xffc080, sol: 1.8, pos: [-6, 6, 10], area: 12 });
  const tome = criar(THREE, kit, "tome"), jesus = criar(THREE, kit, "jesus"); root.add(tome.root, jesus.root);
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const bate = u > 0.18 && u < 0.36 ? Math.abs(Math.sin((u - 0.18) / 0.06 * Math.PI)) : 0;
    const abre = smooth(0.58, 0.72, u), sai = smooth(0.7, 0.85, u);
    pivo.rotation.y = -1.6 * abre;
    luz.intensity = 8 * abre; raio.scale.setScalar(3.5 * abre); raio.material.opacity = 0.8 * abre;
    tome.root.position.set(0.6, 0, 1.6); tome.root.rotation.y = Math.PI;
    tome.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -1.3 - 0.25 * bate - 0.2 * (1 - abre) * (u > 0.15 ? 1 : 0), rz: 0.0, re: 0.6 * (1 - abre) }, cabeca: { pitch: 0.1 } });
    jesus.root.position.set(0.5, 0, -1.5 + 1.6 * sai); jesus.root.rotation.y = 0; jesus.root.visible = abre > 0.3;
    jesus.pose(t, { bracos: { lx: -0.6 * sai, lz: 0.6 * sai, le: 0, rx: -0.6 * sai, rz: -0.6 * sai, re: 0 }, expr: { smile: 0.9 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-4.4, 2.8, 7.8], [-4.0, 2.7, 7.2], [0.5, 1.8, 0.4], [0.5, 1.8, 0.2], 44) },
      { de: 0.6, fn: plano(THREE, [3.4, 2.7, 5.6], [3.0, 2.6, 5.0], [0.5, 2.0, -0.2], [0.5, 2.1, 0.0], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
