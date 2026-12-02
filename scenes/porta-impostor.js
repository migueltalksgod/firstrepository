// "Quando você decidiu viver longe de Mim, o assassino aceitou o seu convite":
// alguém abre a porta de casa; o impostor entra sorrindo e a casa fica fria e escura.
import { ceu, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "porta-impostor", nome: "O impostor entra pela porta", tipo: "acao" };
export function sons(m, c) { return [{ som: "queda", t: c.inicio + (c.fim - c.inicio) * 0.25, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(717);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x2a2a48, horizonte: 0x5a4a6a }));
  const q = new Batch({ radius: 0.04 });
  for (let x = -6; x <= 6; x++) for (let z = -4; z <= 6; z++) q.add(x, -0.25, z, 1, 0.5, 1, jitter(0xa8784a, r, 0.05));
  for (let x = -6; x <= 6; x++) for (let y = 0; y < 6; y++) {
    if (Math.abs(x) <= 0 && y < 3) continue; // vão da porta
    q.add(x, y + 0.5, -4.5, 1, 1, 1, jitter(0xe8d8b8, r, 0.03));
  }
  for (let z = -4; z <= 6; z++) for (let y = 0; y < 6; y++) q.add(-6.5, y + 0.5, z, 1, 1, 1, jitter(0xe0d0b0, r, 0.03));
  // sofá, quadro, abajur
  q.add(-4.2, 0.4, -2.0, 2.6, 0.8, 1.2, 0x5a7ab0);
  q.add(-4.2, 1.0, -2.55, 2.6, 0.9, 0.3, 0x4a6aa0);
  q.add(-2.6, 3.2, -4.0, 1.4, 1.0, 0.1, 0xd8a04a);
  q.add(3.6, 0.8, -3.4, 0.2, 1.6, 0.2, 0x3a3a3a);
  q.add(3.6, 1.8, -3.4, 0.7, 0.5, 0.7, 0xfff0c8);
  root.add(q.build());
  // porta (gira na dobradiça)
  const porta = new THREE.Group();
  const folha = box(1.0, 2.9, 0.15, 0x7a4a2a, { radius: 0.04 });
  folha.position.set(0.5, 1.45, 0);
  const mac = box(0.12, 0.12, 0.12, 0xd8b04a, { radius: 0.02 });
  mac.position.set(0.85, 1.4, 0.12);
  porta.add(folha, mac);
  porta.position.set(-0.5, 0, -4.45);
  root.add(porta);
  const casa = new THREE.PointLight(0xffd8a0, 6, 12, 1.5);
  casa.position.set(1, 3.5, 0);
  root.add(casa);
  const frio = new THREE.PointLight(0x8a5ac8, 0, 10, 1.5);
  frio.position.set(0, 2.5, -3.5);
  root.add(frio);

  const homem = criar(THREE, kit, "pai");
  const mau = criar(THREE, kit, "impostor");
  root.add(homem.root, mau.root);
  const L = luzes(THREE, root, { ceuCor: 0xfff0e0, chaoCor: 0x8a6a4a, hemi: 1.0, solCor: 0xffe8c8, sol: 1.4, pos: [3, 8, 8], area: 9 });

  let C = { inicio: 0, fim: 9 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const abre = ease.inOut(smooth(0.1, 0.25, u));
    porta.rotation.y = abre * 1.7;
    const entra = ease.inOut(smooth(0.25, 0.55, u));
    const escurece = smooth(0.45, 0.8, u);
    casa.intensity = 6 * (1 - escurece * 0.85);
    frio.intensity = 5 * escurece;
    L.hemi.intensity = 1.0 - 0.5 * escurece;
    L.sol.intensity = 1.4 - 0.9 * escurece;
    homem.root.position.set(1.2, 0, -2.6 + abre * 0.4);
    homem.root.rotation.y = Math.PI + 0.5 - entra * 0.9;
    homem.pose(t, {
      bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -1.2 * abre * (1 - entra), rz: -0.1, re: 0 },
      expr: { smile: 0.6 * (1 - escurece), triste: escurece * 0.6, susto: smooth(0.6, 0.7, u) * 0.5 },
    });
    mau.root.position.set(0, 0, -6.0 + entra * 3.6);
    mau.root.rotation.y = 0;
    mau.pose(t, {
      andar: entra > 0.01 && entra < 0.99 ? 0.7 : 0, fase: t * 0.9,
      bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.1 - 0.6 * entra, rz: -0.3 * entra, re: 0 },
      expr: { smile: 0.9, fechados: 0.35, bravo: 0.2 },
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.6, 3.6, 6.4], [-2.2, 3.4, 5.6], [0.2, 1.9, -3.6], [0.2, 2.0, -3.6], 42) },
      { de: 0.4, fn: plano(THREE, [-1.2, 3.2, 1.4], [-1.0, 3.2, 1.0], [0, 2.9, -2.4], [0, 3.0, -2.6], 40) },
      { de: 0.7, fn: plano(THREE, [4.8, 3.6, 4.6], [4.2, 3.4, 4.0], [0.6, 2.4, -2.4], [0.6, 2.5, -2.4], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
