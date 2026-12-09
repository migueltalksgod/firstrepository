// Ep7b (novo): as três cruzes num morro de pedra sob um céu de tempestade (roxo-escuro, nuvens baixas).
// 1ª vez ("Hanging next to him was another thief… and Jesus, right in the middle"): a câmera sobe do chão
//   de pedras até revelar as três cruzes, e termina em Jesus no meio.
// 2ª vez ("So he looked at Jesus and said, 'Remember me'… And Jesus forgave him"): o ladrão vira o rosto
//   para Jesus; Jesus vira para ele e sorri; um feixe de sol rompe as nuvens e ilumina os dois.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { FIGURINOS } from "../engine/lib/elenco.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "t7-cruzes", nome: "As três cruzes na tempestade", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
let NS = 0;
export function sons(m, c) { return NS++ === 1 ? [{ som: "brilho", t: fr(c, 0.55), vol: 0.3 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(7202);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const sky = ceu(THREE, { topo: 0x1c1830, horizonte: 0x5a4a6a }, { topo: 0x4a5a9a, horizonte: 0xffc890 });
  root.add(sky);
  root.add(chao(kit, { de: -24, ate: 24, deZ: -24, ateZ: 16, f: (x, z, rr) => jitter(0x6a6258, rr, 0.08) }));
  // morro de pedra
  const col = new Batch({ radius: 0.06 });
  for (let x = -9; x <= 9; x++) for (let z = -8; z <= 6; z++) {
    const h = Math.max(0, Math.round(2.6 - Math.hypot(x * 0.8, z + 1) * 0.42 + (r() - 0.5) * 0.6));
    for (let y = 0; y < h; y++) col.add(x, y + 0.5, z, 1, 1, 1, jitter(y === h - 1 ? 0x8a7a64 : 0x6a5e50, r, 0.07));
  }
  // pedras soltas e um manto caído (primeiro quadro da subida)
  for (let i = 0; i < 26; i++) col.add(-4 + r() * 8, 2.15, 1.5 + r() * 3, 0.3 + r() * 0.3, 0.25, 0.3 + r() * 0.3, jitter(0x5a5248, r, 0.1));
  col.add(0.6, 2.06, 3.4, 1.2, 0.1, 0.8, 0x8a2a2a);
  root.add(col.build());
  // nuvens baixas escuras
  const nuv = new Batch({ radius: 0.3 });
  for (let i = 0; i < 70; i++) { const x = -40 + r() * 80, z = -30 - r() * 20, y = 14 + r() * 8, s = 2 + r() * 3; nuv.add(x, y, z, s * 1.6, s * 0.7, s, jitter(0x3a3450, r, 0.1)); }
  root.add(nuv.build());
  const topoY = 2.6;
  const madeira = 0x5a3a22;
  const cruz = (x, z, ry) => {
    const g = new Batch({ radius: 0.04 });
    for (let y = 0; y < 10; y++) g.add(0, y * 0.5 + 0.25, -0.1, 0.5, 0.5, 0.45, jitter(madeira, r, 0.08));
    for (let k = -4; k <= 4; k++) g.add(k * 0.5, 3.2, -0.1, 0.5, 0.45, 0.45, jitter(madeira, r, 0.08));
    g.add(0, 0.6, 0.3, 0.8, 0.15, 0.4, jitter(madeira, r, 0.06));
    const m = g.build(); m.position.set(x, topoY - 0.6, z); m.rotation.y = ry; root.add(m);
  };
  // em diagonal (diferente da cena antiga): ladrão bom à frente-esquerda, Jesus no meio, o outro atrás-direita
  const P = { bom: [-3.4, 0.6, 0.35], jesus: [0, -1.0, 0], mau: [3.4, -2.6, -0.35] };
  for (const k of ["bom", "jesus", "mau"]) cruz(P[k][0], P[k][1] - 0.3, P[k][2]);
  const jesus = criar(THREE, kit, "jesus", { roupa: { ...FIGURINOS.jesus.roupa, faixa: null } });
  const bom = criar(THREE, kit, "ladraoDir"), mau = criar(THREE, kit, "ladraoEsq");
  for (const [b, k] of [[jesus, "jesus"], [bom, "bom"], [mau, "mau"]]) { b.root.position.set(P[k][0], topoY + 0.15, P[k][1]); b.root.rotation.y = P[k][2]; root.add(b.root); }
  for (const b of [bom, mau]) for (const br of b.bracos) { const c = box(0.34, 0.12, 0.34, 0xc8a070, { radius: 0.03 }); c.position.y = 0.05; br.segura.add(c); }
  const L = luzes(THREE, root, { ceuCor: 0x8a80b0, chaoCor: 0x3a3440, hemi: 0.95, solCor: 0xb8b0e0, sol: 1.0, pos: [-6, 8, 12], area: 12 });
  const frente = new THREE.PointLight(0xd8d0ff, 4, 16, 1.2); frente.position.set(-2, 6, 7); root.add(frente);
  // feixe de sol (rompe as nuvens na 2ª vez)
  const feixe = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 4.2, 22, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  feixe.position.set(-1.6, 13.5, 0.0); feixe.rotation.z = 0.18; root.add(feixe);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  halo.scale.setScalar(6); halo.position.set(-1.6, 6.0, -0.2); root.add(halo);
  const solJ = new THREE.PointLight(0xffd890, 0, 12, 1.2); solJ.position.set(-1.6, 8, 2); root.add(solJ);
  let C = { inicio: 0, fim: 5, n: 0 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const braco = { lx: -0.05, lz: 1.5, le: 0, rx: -0.05, rz: -1.5, re: 0 };
    const seg = C.n === 1;
    const olha = seg ? smooth(0.0, 0.1, u) : 0;
    const vira = seg ? smooth(0.45, 0.56, u) : 0;
    const sol = seg ? smooth(0.5, 0.75, u) : 0;
    jesus.pose(t, { bracos: braco, cabeca: { yaw: -0.75 * vira, pitch: 0.35 - 0.2 * vira }, expr: { smile: 0.1 + 0.55 * vira, fechados: 0.55 * (1 - vira), triste: 0.25 * (1 - vira) } });
    bom.pose(t, { bracos: braco, cabeca: { yaw: 0.85 * olha, pitch: 0.3 - 0.25 * olha }, expr: { triste: 0.7 * (1 - vira), smile: 0.45 * vira, fechados: seg ? 0.2 * (1 - olha) : 0.6 } });
    mau.pose(t, { bracos: braco, cabeca: { yaw: -0.2, pitch: 0.45 }, expr: { triste: 0.4, bravo: 0.3, fechados: 0.6 } });
    sky.userData.mistura(0.45 * sol);
    feixe.material.opacity = 0.07 * sol; halo.material.opacity = 0.25 * sol; solJ.intensity = 6 * sol;
    L.sol.intensity = 1.0 + 1.2 * sol;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim, n: SEGS.length }; SEGS.push(C);
    if (C.n === 0)
      return planosProporcionais([
        // subida: das pedras e do manto caído até as três cruzes contra a tempestade
        { de: 0, fn: plano(THREE, [1.4, 2.8, 8.0], [2.0, 6.0, 18.0], [0.4, 2.4, 2.4], [-0.2, 5.0, -1.0], 48) },
        // Jesus, no meio
        { de: 0.62, fn: plano(THREE, [3.6, 5.8, 10.6], [3.2, 5.8, 9.8], [0, 5.0, -1.0], [0, 5.1, -1.0], 46) },
      ], inicio, fim);
    return planosProporcionais([
      // o ladrão vira o rosto para Jesus ("Remember me")
      { de: 0, fn: plano(THREE, [-7.6, 5.6, 8.6], [-7.0, 5.6, 7.8], [-1.8, 5.2, 0.0], [-1.6, 5.2, 0.0], 44) },
      // Jesus olha para ele e sorri
      { de: 0.45, fn: plano(THREE, [-4.4, 6.0, 9.2], [-4.0, 6.0, 8.6], [-0.4, 5.2, -1.0], [-0.4, 5.2, -1.0], 46) },
      // o feixe de sol abre as nuvens sobre os dois
      { de: 0.74, fn: plano(THREE, [1.5, 4.5, 13.0], [2.2, 5.5, 16.5], [-1.4, 5.8, -0.6], [-1.4, 6.6, -0.6], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
