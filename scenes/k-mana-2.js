// "…Whenever they tried to save some for later, it spoiled. Whoever walked out empty-handed the next morning found more."
// 1) Dentro da tenda (noite): o pão guardado num jarro fica verde e cheio de bichinhos; o homem faz cara de nojo/tristeza.
// 2) Amanhecer: o povo sai das tendas de mãos vazias e encontra o chão coberto de pão; ajoelham e recolhem, sorrindo.
import { montarDeserto, criar, planosProporcionais, plano } from "./_deserto-k.js";
export const perfil = { id: "k-mana-2", nome: "Pão guardado estraga / quem confia acha de novo", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, smooth, clamp01, rng } = kit;
  const D = montarDeserto(THREE, kit); const root = D.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // interior da tenda (longe, x = -60): tecido, jarro com pães, lamparina
  const T = new THREE.Group(); T.position.set(-60, 0, 0); root.add(T);
  const tb = new Batch({ radius: 0.03 }); const r = rng(77);
  for (let x = -4; x <= 4; x += 1) for (let z = -4; z <= 3; z += 1) tb.add(x, -0.05, z, 1, 0.1, 1, 0xb89a6a);
  for (let x = -4; x <= 4; x += 1) for (let y = 0; y < 6; y++) tb.add(x, y + 0.5, -4, 1, 1, 0.2, (x + y) % 2 ? 0xa86a4a : 0x9a5e40);
  for (let z = -4; z <= 3; z += 1) for (let y = 0; y < 6; y++) { tb.add(-4, y + 0.5, z, 0.2, 1, 1, 0xa86a4a); tb.add(4, y + 0.5, z, 0.2, 1, 1, 0xa86a4a); }
  tb.add(0, 0.5, -1.2, 1.4, 1.0, 1.4, 0x8a6a4a);
  T.add(tb.build());
  const jarro = box(0.9, 1.0, 0.9, 0xb8643a, { radius: 0.2 }); jarro.position.set(0, 1.5, -1.2); T.add(jarro);
  const paes = []; for (let i = 0; i < 7; i++) { const p = box(0.34, 0.14, 0.34, 0xfffaf0, { radius: 0.05 }); p.position.set(-0.35 + (i % 3) * 0.32 + (r() - 0.5) * 0.1, 2.05 + Math.floor(i / 3) * 0.12, -1.2 + (r() - 0.5) * 0.3); p.material = p.material.clone(); T.add(p); paes.push(p); }
  const bichos = []; for (let i = 0; i < 14; i++) { const b = box(0.06, 0.04, 0.1, 0x2a2a1a); T.add(b); bichos.push(b); }
  const lamp = new THREE.PointLight(0xffb060, 9, 9, 1.3); lamp.position.set(1.4, 2.6, 0.6); T.add(lamp);
  const homem = criar(THREE, kit, "hebreu3"); T.add(homem.root); homem.root.position.set(-1.9, 0, 0.5); homem.root.rotation.y = 2.3;
  const branco = new THREE.Color(0xfffaf0), verde = new THREE.Color(0x7a9a3a);
  let C = { inicio: 0, fim: 12 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const podre = smooth(0.12, 0.36, u);
    paes.forEach((p) => p.material.color.copy(branco).lerp(verde, podre));
    bichos.forEach((b, i) => { b.visible = podre > 0.4; b.position.set(-0.4 + ((i * 0.37 + t * 0.2 * (i % 2 ? 1 : -1)) % 0.8), 2.2 + (i % 3) * 0.05, -1.4 + (i % 4) * 0.12); b.rotation.y = t * 2 + i; });
    homem.pose(t, { lean: 0.15, bracos: { lx: -0.9, lz: 0.2, le: 0, rx: -0.4, rz: -0.15, re: 0 }, cabeca: { pitch: 0.35, yaw: 0.2 }, expr: { smile: 0, triste: 0.6 + 0.4 * podre, bravo: 0.3 * podre, aberta: 0.3 * podre } });
    // manhã: saem das tendas de mãos vazias e recolhem
    D.cair(t * 0.3); D.mana.visible = false;
    const sai = smooth(0.42, 0.62, u);
    D.povo.forEach((b, i) => {
      const [tx, tz] = D.TENDAS[i % D.TENDAS.length];
      const x0 = tx, z0 = tz + 1.6, x1 = -6 + (i % 4) * 3.6, z1 = -0.5 - Math.floor(i / 4) * 3.2;
      const k = smooth(0, 1, sai);
      b.root.position.set(x0 + (x1 - x0) * k, 0, z0 + (z1 - z0) * k);
      b.root.rotation.y = k < 0.98 ? Math.atan2(x1 - x0, z1 - z0) : Math.sin(i * 2) * 0.7;
      const pega = k > 0.98 ? Math.max(0, Math.sin(t * 1.5 + i)) : 0;
      b.pose(t + i, { andar: k > 0.02 && k < 0.98 ? 1 : 0, fase: t * 1.6 + i, lean: 0.55 * pega, bracos: { lx: -0.2 - 0.8 * pega, lz: 0.15, le: 0, rx: -0.2 - 0.8 * pega, rz: -0.15, re: 0 }, cabeca: { pitch: 0.2 * pega }, expr: { smile: 0.4 + 0.5 * k, aberta: 0.2 * k } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-60 + 2.8, 3.2, 4.6], [-60 + 2.4, 3.0, 4.0], [-60 + 0.2, 1.9, -1.2], [-60 + 0.1, 1.9, -1.2], 46) },
      { de: 0.42, fn: plano(THREE, [-8, 6, 13], [-6.5, 5, 11.5], [0, 2.0, -4], [0, 2.2, -3], 46) },
      { de: 0.72, fn: plano(THREE, [-1.5, 2.4, 6.8], [-1.0, 2.3, 6.2], [-1.0, 1.6, -1.5], [-1.0, 1.8, -1.5], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -3) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
