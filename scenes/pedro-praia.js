// Ep13: "E mesmo assim, a história dele não terminou com aquele erro. Jesus lhe deu uma nova chance." (Jo 21)
// Amanhecer na praia: o barco no mar, uma fogueira de brasas com peixes. Jesus espera junto ao fogo.
// Pedro chega pela areia, cabisbaixo; Jesus põe a mão no ombro dele, Pedro levanta o rosto e sorri.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "pedro-praia", nome: "Jesus e Pedro na praia", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01, ease } = kit;
  const root = new THREE.Group();
  const r = rng(2121);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6a8ad8, horizonte: 0xffb878 }));
  // areia (perto) e mar (fundo)
  root.add(chao(kit, { de: -20, ate: 20, deZ: -4, ateZ: 14, s: 1, f: (x, z, rr) => jitter(0xe8d0a0, rr, 0.05) }));
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshStandardMaterial({ color: 0x3a7ab8, roughness: 0.35, metalness: 0.1 }));
  mar.rotation.x = -Math.PI / 2; mar.position.set(0, -0.05, -34); root.add(mar);
  const ondas = [];
  for (let i = 0; i < 8; i++) { const o = box(4 + (i % 3), 0.06, 0.25, 0xe8f4ff, { castShadow: false }); o.position.set(-14 + i * 4, 0.02, -4.6 - (i % 2) * 0.6); root.add(o); ondas.push(o); }
  // sol nascendo
  const sol = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,240,200,1)", "rgba(255,170,90,0.5)"), transparent: true, depthWrite: false, toneMapped: false }));
  sol.position.set(-6, 3.5, -55); sol.scale.setScalar(16); root.add(sol);
  // barco
  const b = new Batch({ radius: 0.06 });
  b.add(5, 0.35, -9, 4.2, 0.7, 1.6, 0x8a5a34); b.add(5, 0.75, -9, 4.4, 0.15, 1.8, 0x6a4024); b.add(5, 2.4, -9, 0.15, 3.2, 0.15, 0x6a4024);
  root.add(b.build());
  // fogueira de brasas com peixes
  const f = new Batch({ radius: 0.04 });
  for (let a = 0; a < 8; a++) f.add(Math.cos(a * 0.785) * 0.6, 0.12, 0.8 + Math.sin(a * 0.785) * 0.6, 0.26, 0.24, 0.26, 0x6a6058);
  for (let i = 0; i < 6; i++) f.add((r() - 0.5) * 0.6, 0.1, 0.8 + (r() - 0.5) * 0.6, 0.22, 0.14, 0.22, 0xff6a20);
  for (const x of [-0.2, 0.2]) { f.add(x, 0.32, 0.8, 0.14, 0.12, 0.6, 0x9aa6b0); f.add(x, 0.32, 1.12, 0.2, 0.12, 0.12, 0x9aa6b0); }
  root.add(f.build());
  const brasa = new THREE.PointLight(0xff8a40, 6, 6, 1.5); brasa.position.set(0, 0.8, 0.8); root.add(brasa);
  luzes(THREE, root, { ceuCor: 0xffe0c0, chaoCor: 0xc8b088, hemi: 1.15, solCor: 0xffc890, sol: 2.2, pos: [-5, 6, 10], area: 14 });
  const jesus = criar(THREE, kit, "jesus"), pedro = criar(THREE, kit, "pedro");
  root.add(jesus.root, pedro.root);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    ondas.forEach((o, i) => { o.position.z = -4.6 - (i % 2) * 0.6 + Math.sin(t * 1.2 + i) * 0.25; });
    const vem = ease.inOut(smooth(0.0, 0.4, u));
    pedro.root.position.set(-5.5 + vem * 4.6, 0, 3.4 - vem * 0.6);
    pedro.root.rotation.y = vem < 0.98 ? 1.35 : 0.85;
    const mao = smooth(0.45, 0.56, u);
    const ergue = smooth(0.58, 0.72, u);
    pedro.pose(t, {
      andar: vem > 0.02 && vem < 0.98 ? 0.8 : 0, fase: vem * 5,
      bracos: { lx: 0.05, lz: 0.1, le: 0, rx: 0.05, rz: -0.1, re: 0 },
      cabeca: { pitch: 0.4 * (1 - ergue) - 0.08 * ergue, yaw: 0.2 * ergue },
      expr: { smile: 0.9 * ergue, triste: 0.7 * (1 - ergue), lagrima: 0.5 * (1 - ergue) * (1 - mao) },
    });
    jesus.root.position.set(0.9, 0, 2.5); jesus.root.rotation.y = -0.9;
    jesus.pose(t, {
      bracos: { lx: -0.2 - 0.3 * (1 - mao), lz: 0.15, le: 0, rx: -0.2 - 1.25 * mao, rz: -0.12 + 0.25 * mao, re: 0.25 * mao },
      cabeca: { pitch: 0.12, yaw: 0 }, expr: { smile: 0.75 },
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-0.6, 3.2, 12.5], [-0.3, 3.0, 11.2], [-1.4, 2.0, 2.4], [0, 2.1, 2.6], 44) },
      // a mão no ombro: os rostos dos dois
      { de: 0.48, fn: plano(THREE, [0.0, 2.9, 9.4], [0.0, 2.95, 8.7], [0, 2.8, 2.6], [0, 2.85, 2.6], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
