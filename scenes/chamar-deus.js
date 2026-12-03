// Ep8: "Sim, Meu filho. O pecado te afasta de Mim, mas quanto mais você Me chama, menos ele te afasta de Mim."
// Campo à noite: o Miguel sentado na grama; uma nuvem escura (o pecado) vem se arrastando e cobrindo
// a luz em volta dele. Ele olha para cima e chama: a bola de luz desce, fica ao lado dele e a
// escuridão recua, dissolvendo.
import { ceu, chao, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "chamar-deus", nome: "Chamar Deus afasta a escuridão", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
const CHAMA = 0.42;
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.2, dur: Math.max(1, c.fim - c.inicio) }, { som: "brilho", t: fr(c, CHAMA + 0.05), vol: 0.3 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "preocupacao" }, { t: fr(c, CHAMA - 0.08), expr: "determinacao", transicao: 0.4 }, { t: fr(c, CHAMA + 0.2), expr: "aliviado", transicao: 0.5 }, { t: fr(c, 0.8), expr: "sorriso", transicao: 0.5 }]; }
export function construir(THREE, kit) {
  const { Batch, rng, smooth, clamp01, ease } = kit;
  const root = new THREE.Group();
  const r = rng(707);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x141a44, horizonte: 0x3a3a7a }));
  const est = new Batch({ radius: 0.01, emissive: 0xffffff, emissiveIntensity: 0.8 });
  for (let i = 0; i < 300; i++) { const a = r() * 6.28, b = 0.1 + r() * 1.3, d = 40 + r() * 15; est.cube(Math.cos(a) * Math.cos(b) * d, Math.sin(b) * d, Math.sin(a) * Math.cos(b) * d - 10, 0.15 + r() * 0.15, 0xffffff); }
  root.add(est.build());
  root.add(chao(kit, { de: -20, ate: 20, deZ: -22, ateZ: 14, s: 1, f: (x, z, rr) => (rr() < 0.15 ? 0x3a6a4a : 0x4a7a52) }));
  root.add(flores(kit, 40, { x0: -8, x1: 8, z0: -6, z1: 6, evitar: (x, z) => Math.abs(x) < 1.5 && Math.abs(z) < 1.5 }));
  // nuvem escura: blocos que se arrastam de trás/da esquerda e cercam o Miguel
  const nuvem = new THREE.Group();
  const nb = [];
  for (let i = 0; i < 70; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x14101e, roughness: 1, transparent: true, opacity: 0.85 }));
    const a = -0.6 + r() * 3.6, d = 1.6 + r() * 2.2; const s = 0.5 + r() * 0.9;
    m.scale.setScalar(s); m.userData = { a, d, s, h: r() * 1.4, f: r() * 6 }; nuvem.add(m); nb.push(m);
  }
  root.add(nuvem);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 6, alcance: 8 });
  root.add(orbe.root, orbe.trilha);
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x2a3a3a, 0.9));
  const lua = new THREE.DirectionalLight(0xb8c8ff, 1.0); lua.position.set(-4, 8, 8); root.add(lua);
  let C = { inicio: 0, fim: 8 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(smooth(CHAMA, CHAMA + 0.18, u));
    const a = (t - C.inicio) * 1.2;
    return v3(-5, 9, 2).lerp(v3(-1.7 + Math.cos(a) * 0.2, 2.7 + Math.sin(a * 1.5) * 0.15, 0.2), k);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const fecha = smooth(0.0, CHAMA, u), recua = ease.inOut(smooth(CHAMA + 0.1, CHAMA + 0.4, u));
    nb.forEach((m) => {
      const d = m.userData;
      const dist = d.d + 6 * (1 - fecha) + 9 * recua;
      m.position.set(Math.sin(d.a + Math.PI) * dist, d.h + 0.4 + Math.sin(t * 0.8 + d.f) * 0.15, Math.cos(d.a + Math.PI) * dist - 0.4);
      m.rotation.set(t * 0.2 + d.f, t * 0.15 + d.f, 0);
      m.material.opacity = 0.85 * (1 - recua);
      m.scale.setScalar(d.s * (1 - 0.6 * recua));
    });
    orbe.mover(caminho, t, { visivel: smooth(CHAMA - 0.02, CHAMA + 0.04, u) });
    const olhar = u < CHAMA - 0.1 ? { yaw: 0.5 * Math.sin(t * 0.8), pitch: -0.2 } : u < CHAMA + 0.18 ? { yaw: -0.4, pitch: 0.55 } : { yaw: -0.55, pitch: 0.15 };
    return { miguel: { pos: v3(0, 0.05, -0.4), rot: [0, 0, 0], olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // aberto: o Miguel pequeno, a escuridão chegando em volta
      { de: 0, fn: plano(THREE, [-3.0, 4.6, 9.5], [-2.4, 3.8, 8.0], [0, 1.0, -0.6], [0, 1.1, -0.6], 44) },
      // ele chama, a luz desce e a escuridão recua
      { de: CHAMA - 0.04, fn: plano(THREE, [-2.6, 2.4, 6.2], [-2.0, 2.3, 5.4], [-0.4, 1.7, -0.4], [-0.4, 1.6, -0.4], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.05, -0.4], rotY: 0 } }, nevoa: { cor: 0x141a44, densidade: 0.02 }, exposicao: 1.1 };
}
