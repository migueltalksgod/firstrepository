// Ep7b: "So He looked at that cross… and hugged it with all His strength… because He knew your forgiveness was in it, son."
// Colina ao entardecer: uma cruz de madeira de pé. Jesus olha para ela, se aproxima e a abraça com força,
// encostando o rosto na madeira, sorrindo, com os olhos brilhando. Termina num close bem de perto do rosto dEle.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "jesus-abraca-cruz", nome: "Jesus abraça a cruz", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.7, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(4242);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x5a5aa0, horizonte: 0xffb070 }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: -20, ateZ: 14, f: (x, z, rr) => (Math.hypot(x, z) < 5 ? jitter(0xa8946a, rr, 0.06) : jitter(0x8a9a5a, rr, 0.08)) }));
  // a cruz (madeira), de pé
  const cz = new Batch({ radius: 0.04 });
  for (let y = 0; y < 11; y++) cz.add(0, y * 0.5 + 0.25, 0, 0.5, 0.5, 0.45, jitter(0x7a5232, r, 0.06));
  for (let k = -4; k <= 4; k++) cz.add(k * 0.5, 4.1, 0, 0.5, 0.45, 0.45, jitter(0x7a5232, r, 0.06));
  root.add(cz.build());
  const jesus = criar(THREE, kit, "jesus");
  root.add(jesus.root);
  // olhos brilhando: aumenta o brilho branco dos olhos e acrescenta um 2º pontinho
  const brilhos = [];
  jesus.cabeca.traverse((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.055) < 0.002 && Math.abs(o.scale.z - 0.02) < 0.002) brilhos.push(o); });
  for (const bm of [...brilhos]) {
    bm.material = bm.material.clone(); bm.material.emissive = new THREE.Color(0xffffff); bm.material.emissiveIntensity = 1.2;
    const b2 = bm.clone(); b2.scale.set(0.03, 0.03, 0.02); b2.position.x -= 0.06; b2.position.y -= 0.05; bm.parent.add(b2); brilhos.push(b2);
  }
  // umidade nos olhos (lágrima de alegria discreta = só um brilho azulado embaixo)
  const L = luzes(THREE, root, { ceuCor: 0xffe0c8, chaoCor: 0x6a5a4a, hemi: 1.15, solCor: 0xffc890, sol: 2.0, pos: [-5, 6, 10], area: 10 });
  const rosto = new THREE.PointLight(0xffe0b0, 3, 4, 1.5); root.add(rosto);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const chega = smooth(0.12, 0.34, u);
    const abraca = smooth(0.32, 0.48, u);
    const aperta = abraca; // sem oscilação (o usuário achou a imagem tremida)
    // Jesus de frente para a cruz (olhando para -z), chega perto e abraça a madeira
    jesus.root.position.set(0.22, 0, -1.7 + 1.25 * chega);
    jesus.root.rotation.y = 0;
    jesus.pose(t, {
      andar: chega > 0.02 && chega < 0.98 ? 0.6 : 0, fase: t * 1.4,
      bracos: { lx: -0.2 - 0.95 * abraca, lz: 0.12 - 0.5 * aperta, le: 1.0 * abraca, rx: -0.2 - 0.75 * abraca, rz: -0.12 + 0.5 * aperta, re: 0.6 * abraca },
      cabeca: { yaw: 0.6 * abraca, pitch: 0.12 - 0.25 * (1 - abraca) - 0.1 * (1 - chega) },
      expr: { smile: 0.45 + 0.55 * abraca, aberta: 0, fechados: 0.0, triste: 0.1 * (1 - abraca) }, // sorriso fechado, sem dentes
    });
    for (const bm of brilhos) bm.material.emissiveIntensity = 1.0 + 1.4 * abraca;
    rosto.position.set(1.6, 3.2, 1.6);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // aberto, de baixo: Jesus diante da cruz, contra o céu do entardecer
      { de: 0, fn: plano(THREE, [3.4, 1.6, 7.2], [3.0, 1.8, 6.4], [0, 3.0, -0.3], [0, 3.1, -0.3], 46) },
      // ele abraça a cruz
      { de: 0.32, fn: plano(THREE, [3.0, 3.0, 3.6], [2.6, 3.0, 3.1], [0.3, 2.9, -0.4], [0.35, 3.0, -0.4], 42) },
      // close bem de perto do rosto: sorrindo, olhos brilhando
      { de: 0.6, fn: plano(THREE, [3.8, 4.3, 3.8], [3.5, 4.25, 3.5], [0.4, 3.5, -0.42], [0.42, 3.5, -0.42], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
