// Ep13: "Você se lembra de Pedro? Ele prometeu que nunca Me abandonaria, mas, por medo, negou conhecer Jesus três vezes."
// Pátio de pedra à noite, uma fogueira. Pedro se aquece; uma serva aponta para ele ("você estava com Ele!"),
// um guarda olha. Pedro balança a cabeça e levanta as mãos — três vezes. No fim, um galo canta em cima do muro;
// Pedro olha para o galo e cobre o rosto, chorando (cena leve).
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "pedro-nega", nome: "Pedro nega Jesus", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(1212);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x0c1230, horizonte: 0x2a2a50 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -14, ateZ: 14, s: 1, f: (x, z, rr) => jitter(0x6a6258, rr, 0.08) }));
  // muros de pedra em U
  const m = new Batch({ radius: 0.05 });
  for (let x = -7; x <= 7; x++) for (let y = 0; y < 4; y++) m.add(x, y + 0.5, -5, 1, 1, 1, jitter(0x8a7e6e, r, 0.06));
  for (let z = -5; z <= 4; z++) for (let y = 0; y < 4; y++) { m.add(-7, y + 0.5, z, 1, 1, 1, jitter(0x857a6a, r, 0.06)); m.add(7, y + 0.5, z, 1, 1, 1, jitter(0x857a6a, r, 0.06)); }
  // arco/porta escura no muro do fundo e tochas
  m.add(2.5, 1.5, -4.6, 1.8, 3, 0.4, 0x2a2420);
  // anel de pedras da fogueira + lenha
  for (let a = 0; a < 10; a++) m.add(Math.cos(a * 0.628) * 0.75, 0.15, Math.sin(a * 0.628) * 0.75, 0.32, 0.3, 0.32, jitter(0x5a5048, r, 0.08));
  m.add(0, 0.12, 0, 0.9, 0.16, 0.16, 0x5a3a20); m.add(0, 0.12, 0, 0.16, 0.16, 0.9, 0x5a3a20);
  root.add(m.build());
  // chamas
  const chamas = [];
  for (let i = 0; i < 7; i++) {
    const c = box(0.22, 0.4, 0.22, i % 2 ? 0xffb030 : 0xff6a20, { emissive: i % 2 ? 0xff9a20 : 0xff5010, radius: 0.05, castShadow: false });
    c.userData = { a: i * 0.9, r: (i % 3) * 0.12 }; root.add(c); chamas.push(c);
  }
  const fogo = new THREE.PointLight(0xff9a40, 14, 12, 1.4); fogo.position.set(0, 1.0, 0); root.add(fogo);
  // galo em cima do muro (esquerda)
  const galo = new THREE.Group();
  const gb = (sx, sy, sz, c, x, y, z) => { const b = box(sx, sy, sz, c, { radius: 0.03 }); b.position.set(x, y, z); galo.add(b); return b; };
  gb(0.5, 0.4, 0.7, 0xc86a2a, 0, 0.35, 0); gb(0.1, 0.35, 0.1, 0xe8b030, -0.1, 0, 0); gb(0.1, 0.35, 0.1, 0xe8b030, 0.1, 0, 0);
  const cabG = new THREE.Group(); cabG.position.set(0, 0.6, 0.3); galo.add(cabG);
  const cab = box(0.28, 0.3, 0.28, 0xe8d8c0, { radius: 0.04 }); cab.position.y = 0.15; cabG.add(cab);
  const crista = box(0.06, 0.16, 0.22, 0xd82a2a); crista.position.set(0, 0.36, 0); cabG.add(crista);
  const bico = box(0.1, 0.05, 0.14, 0xe8b030); bico.position.set(0, 0.17, 0.2); cabG.add(bico);
  const bico2 = box(0.1, 0.04, 0.12, 0xe8b030); bico2.position.set(0, 0.11, 0.19); cabG.add(bico2);
  gb(0.4, 0.5, 0.2, 0x2a3a6a, 0, 0.55, -0.4);
  galo.position.set(-3.6, 2.2, -1.6); galo.rotation.y = 0.9; root.add(galo);
  const poste = box(0.5, 2.2, 0.5, 0x6a4a2a, { radius: 0.04 }); poste.position.set(-3.6, 1.1, -1.6); root.add(poste);
  const lua = box(0.9, 0.9, 0.1, 0xf4f1d6, { material: new THREE.MeshBasicMaterial({ color: 0xf4f1d6 }), castShadow: false }); lua.position.set(-5, 9, -12); root.add(lua);
  luzes(THREE, root, { ceuCor: 0x5a6aa0, chaoCor: 0x2a2a30, hemi: 1.0, solCor: 0x9aaae0, sol: 1.1, pos: [-4, 9, -6], area: 12 });
  const pedro = criar(THREE, kit, "pedro"), serva = criar(THREE, kit, "serva"), guarda = criar(THREE, kit, "soldado");
  root.add(pedro.root, serva.root, guarda.root);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    chamas.forEach((c, i) => {
      const s = 0.8 + 0.5 * Math.abs(Math.sin(t * 7 + c.userData.a));
      c.position.set(Math.cos(c.userData.a) * c.userData.r, 0.3 + s * 0.2, Math.sin(c.userData.a) * c.userData.r);
      c.scale.set(0.22, 0.4 * s, 0.22);
    });
    fogo.intensity = 13 + Math.sin(t * 11) * 1.5;
    // três negações
    const neg = [[0.22, 0.36], [0.42, 0.55], [0.6, 0.72]].reduce((a, [i, f]) => Math.max(a, smooth(i, i + 0.03, u) * (1 - smooth(f - 0.03, f, u))), 0);
    const galoCanta = smooth(0.78, 0.82, u) * (1 - smooth(0.9, 0.95, u));
    const chora = smooth(0.84, 0.92, u);
    pedro.root.position.set(-1.3, 0, 0.5); pedro.root.rotation.y = 1.2 - 0.7 * smooth(0.8, 0.86, u);
    pedro.pose(t, {
      bracos: chora > 0.1
        ? { lx: -2.2, lz: -0.3, le: 1.6, rx: -2.2, rz: 0.3, re: 1.6 }
        : { lx: -1.0 - 0.9 * neg, lz: 0.2 + 0.4 * neg, le: 0.3, rx: -1.0 - 0.9 * neg, rz: -0.2 - 0.4 * neg, re: 0.3 },
      cabeca: { yaw: neg * Math.sin(t * 9) * 0.4 - 0.5 * smooth(0.8, 0.86, u), pitch: -0.25 * smooth(0.78, 0.84, u) * (1 - chora) + 0.35 * chora },
      expr: { smile: 0, susto: 0.6 * neg, triste: 0.4 + 0.6 * chora, lagrima: chora, aberta: 0.3 * neg },
    });
    serva.root.position.set(1.7, 0, 1.9); serva.root.rotation.y = -2.0;
    const aponta = smooth(0.12, 0.2, u) * (1 - smooth(0.76, 0.8, u));
    serva.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 1.3 * aponta, rz: -0.1, re: 0 }, expr: { smile: 0.1, bravo: 0.4 * aponta, aberta: 0.3 * aponta * Math.max(0, Math.sin(t * 8)) } });
    guarda.root.position.set(1.4, 0, -1.6); guarda.root.rotation.y = -1.0;
    guarda.pose(t, { bracos: { lx: -0.6, lz: -0.3, le: 1.2, rx: -0.6, rz: 0.3, re: 1.2 }, cabeca: { yaw: 0.2 }, expr: { smile: 0, bravo: 0.3 } });
    cabG.rotation.x = -0.7 * galoCanta; bico2.position.y = 0.11 - 0.06 * galoCanta;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.0, 3.6, 10], [-0.6, 3.3, 8.8], [0, 1.8, 0], [0, 1.8, 0], 46) },
      // Pedro de frente, à luz da fogueira, negando
      { de: 0.4, fn: plano(THREE, [1.6, 2.6, 5.4], [1.4, 2.6, 4.8], [-1.3, 2.6, 0.5], [-1.3, 2.7, 0.5], 42) },
      // o galo canta; Pedro cobre o rosto
      { de: 0.76, fn: plano(THREE, [1.4, 2.8, 6.2], [1.1, 2.9, 5.7], [-2.3, 2.5, -0.4], [-2.2, 2.6, -0.2], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.35 };
}
