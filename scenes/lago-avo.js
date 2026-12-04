// Ep20: "The day at the lake with Grandpa. We caught 7 fish, and he laughed so hard he fell in the water."
// No píer: o Miguel e o avô pescando, o balde cheio de peixes; o avô ri tanto que tomba para a frente e cai na água;
// ele aparece rindo com o boné torto; o Miguel dá risada.
import { montarLagoAvo, vara, criar, planosProporcionais, plano } from "./_lagoavo.js";
export const perfil = { id: "lago-avo", nome: "O avô cai no lago", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.62), vol: 0.25 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "alegria" }, { t: fr(c, 0.62), expr: "surpresa", transicao: 0.15 }, { t: fr(c, 0.72), expr: "risada", transicao: 0.3 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const L = montarLagoAvo(THREE, kit);
  const root = L.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const avo = criar(THREE, kit, "avo"); root.add(avo.root);
  const vm = vara(THREE, kit), va = vara(THREE, kit); root.add(vm, va);
  const respingos = [];
  for (let i = 0; i < 10; i++) { const s = box(0.18, 0.18, 0.18, 0xd8f0ff, { radius: 0.05 }); s.visible = false; root.add(s); respingos.push(s); }
  let C = { inicio: 0, fim: 9 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const ri = smooth(0.3, 0.4, u) * (1 - smooth(0.58, 0.6, u)), cai = smooth(0.58, 0.66, u), volta = smooth(0.72, 0.85, u);
    const sac = Math.abs(Math.sin(t * 9)) * 0.12 * ri;
    // avô: sentado à direita do Miguel; ri balançando, tomba para a frente e cai; depois a cabeça aparece na água
    if (cai < 0.99) {
      avo.root.position.set(1.0, 0.6 - 1.2 * cai, -6.2 - 1.6 * cai); avo.root.rotation.set(0, Math.PI, 0); avo.root.rotateX(0.9 * cai);
    } else {
      avo.root.position.set(1.0, -1.7 + 0.6 * volta, -8.4); avo.root.rotation.set(0, Math.PI, 0);
    }
    avo.pose(t, { sentado: cai < 0.99, lean: -0.25 * ri + sac, bracos: { lx: -0.9 - 1.4 * (cai > 0.99 ? volta : 0), lz: -0.3, le: 0.3, rx: -0.9 - 1.4 * (cai > 0.99 ? volta : 0), rz: 0.3, re: 0.3 }, cabeca: { pitch: -0.2 * ri }, expr: { smile: 1, aberta: 0.7 * Math.max(ri, volta), fechados: 0.6 * ri } });
    va.position.set(1.2, 1.5, -6.6); va.rotation.set(-0.5, 0, 0); va.visible = cai < 0.3;
    vm.position.set(-0.2, 1.5, -6.6); vm.rotation.set(-0.5, 0, 0);
    respingos.forEach((s, i) => { const k = clamp01((u - 0.64) / 0.12); s.visible = k > 0 && k < 1; const a = i * 0.63; s.position.set(1.0 + Math.cos(a) * 1.4 * k, 0.1 + Math.sin(k * Math.PI) * (1.2 + (i % 3) * 0.4), -8.4 + Math.sin(a) * 1.4 * k); });
    return { miguel: { pos: v3(-0.4, 0.62, -6.0), rot: [0, Math.PI, 0], pose: { bracos: { lx: -1.0, lz: -0.2, le: 0, rx: -1.0, rz: 0.2, re: 0 } }, olhar: { yaw: u < 0.6 ? -0.5 : -0.3, pitch: u > 0.62 ? -0.2 : 0.05 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.6, 2.4, -12.6], [0.4, 2.3, -11.8], [0.3, 1.6, -6.2], [0.3, 1.6, -6.2], 44) },
      { de: 0.6, fn: plano(THREE, [-3.6, 2.6, -11.0], [-3.2, 2.5, -10.4], [0.4, 0.6, -7.6], [0.4, 0.9, -7.8], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.4, 0.62, -6.0], rotY: 0 } }, exposicao: 1.0 };
}
