// Ep7b: "At recess, by the math classroom. I saw the whole thing."
// Pátio da escola, na frente da porta com a placa "MATH". O Miguel no banco com a lancheira no colo;
// o James chega, arranca a lancheira, empurra o ombro do Miguel e vai embora rindo com o lanche.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-lanche-james", nome: "Escola: James pega o lanche", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.42), vol: 0.1 }]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "atento" }, { t: fr(c, 0.3), expr: "surpresa", transicao: 0.2 }, { t: fr(c, 0.55), expr: "tristeza", transicao: 0.5 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const james = criar(THREE, kit, "james");
  const a1 = criar(THREE, kit, "aluno3");
  root.add(james.root, a1.root);
  // placa "MATH" ao lado da porta da escola
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 96;
  const g = cv.getContext("2d"); g.fillStyle = "#2f6bc8"; g.fillRect(0, 0, 256, 96); g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.strokeRect(6, 6, 244, 84);
  g.fillStyle = "#ffffff"; g.font = "bold 58px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MATH", 128, 52);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const placa = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.72), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }));
  placa.position.set(0, 2.3, -7.45); root.add(placa);
  // lancheira azul com alça
  const lanche = new THREE.Group();
  const corpo = box(0.5, 0.36, 0.32, 0x3a8ad8, { radius: 0.06 }); lanche.add(corpo);
  const alca = box(0.3, 0.08, 0.08, 0x23527f, { radius: 0.03 }); alca.position.y = 0.24; lanche.add(alca);
  root.add(lanche);
  let C = { inicio: 0, fim: 4 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const vem = smooth(0.0, 0.25, u);
    const pega = smooth(0.28, 0.36, u);
    const empurra = smooth(0.36, 0.42, u) * (1 - smooth(0.46, 0.55, u));
    const vai = smooth(0.58, 0.95, u);
    const ri = smooth(0.45, 0.55, u);
    // James chega pela direita, para na frente do Miguel, pega a lancheira e vai embora andando
    const x = 2.8 - 2.2 * vem + 3.0 * vai, z = 0.6 - 0.3 * vem;
    james.root.position.set(x, 0, z);
    james.root.rotation.y = vai > 0.02 ? 1.4 : (vem < 0.99 ? -1.4 : -2.2);
    james.pose(t, {
      andar: (vem > 0.01 && vem < 0.99) || vai > 0.02 ? 1 : 0, fase: t * 2,
      bracos: { lx: -0.2 - 1.2 * empurra, lz: 0.1, le: 0, rx: -0.3 - 1.0 * pega * (1 - vai * 0.6), rz: -0.1, re: 0 },
      cabeca: { yaw: vai > 0.02 ? -0.9 * ri : 0 },
      lean: Math.max(0, Math.sin(t * 15)) * 0.04 * ri,
      expr: { smile: 0.4 + 0.6 * ri, aberta: 0.45 * ri, bravo: 0.25 * (1 - ri) },
    });
    // colega rindo ao fundo
    a1.root.position.set(3.6, 0, -1.8); a1.root.rotation.y = -2.2;
    a1.pose(t, { bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * ri, rz: -0.1, re: 0 }, lean: Math.max(0, Math.sin(t * 14)) * 0.05 * ri, expr: { smile: 0.5 + 0.5 * ri, aberta: 0.4 * ri } });
    // lancheira: no colo do Miguel -> na mão do James
    if (pega < 0.5) { lanche.position.set(-0.55, 1.05, -0.55); lanche.rotation.set(0, 0.1, 0); }
    else {
      const m = new THREE.Vector3(); james.bracos[1].segura.getWorldPosition(m);
      lanche.position.copy(m).add(v3(0, -0.12, 0)); lanche.rotation.set(0, james.root.rotation.y, 0);
    }
    const olhar = { yaw: 0.55 * (1 - smooth(0.6, 0.75, u)) + 0.3 * vai, pitch: -0.05 + 0.35 * smooth(0.62, 0.78, u) };
    const bracos = { lx: -0.6 * (1 - pega), lz: 0.1, le: 0, rx: -0.6 * (1 - pega), rz: -0.1, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.15 - 0.15 * empurra, -0.14 * empurra], pose: { bracos, lean: 0.03 + 0.1 * smooth(0.6, 0.75, u) }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // aberto: banco, Miguel, a porta da escola e a placa MATH ao fundo
      { de: 0, fn: plano(THREE, [-4.6, 3.3, 7.4], [-3.9, 3.0, 6.6], [-0.6, 2.0, -2.5], [-0.4, 1.8, -1.6], 44) },
      // o James arranca a lancheira
      { de: 0.3, fn: plano(THREE, [-2.4, 2.3, 4.6], [-2.2, 2.2, 4.2], [0.2, 1.6, -0.6], [0.2, 1.65, -0.6], 42) },
      // Miguel sozinho, triste, olhando o James ir embora
      { de: 0.62, fn: plano(THREE, [-2.8, 2.1, 3.0], [-2.5, 2.05, 2.7], [-0.6, 1.8, -1.15], [-0.6, 1.75, -1.15], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
