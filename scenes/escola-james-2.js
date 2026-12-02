// Ep7: "Ele já está se arrependendo, porque vê a Minha luz em você."
// Fim de tarde no pátio. O James está sozinho no banco, cabisbaixo. O Miguel (com um brilho
// dourado suave em volta) chega, senta ao lado e oferece metade do lanche. O James sorri.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "escola-james-2", nome: "Escola: Miguel e James", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.55), vol: 0.25 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "sorriso" }, { t: fr(c, 0.6), expr: "alegria", transicao: 0.5 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const P = montarPatio(THREE, kit, { tarde: true });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const james = criar(THREE, kit, "james");
  james.root.position.set(0.8, 0.62, -1.05);
  root.add(james.root);
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,225,140,0.6)"); gr.addColorStop(1, "rgba(255,200,100,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  const brilhoM = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  const brilhoJ = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  brilhoM.scale.set(2.6, 2.6, 1); brilhoJ.scale.set(2.4, 2.4, 1);
  root.add(brilhoM, brilhoJ);
  const sand = box(0.26, 0.14, 0.3, 0xe8b46a, { radius: 0.04 });
  root.add(sand);
  let C = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const oferece = smooth(0.3, 0.5, u);
    const aceita = smooth(0.5, 0.65, u);
    james.pose(t, {
      sentado: true,
      bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * aceita, rz: -0.1 + 0.3 * aceita, re: 0 },
      cabeca: { pitch: 0.4 * (1 - aceita), yaw: -0.6 * smooth(0.25, 0.4, u) },
      expr: { smile: -0.2 + 1.0 * aceita, triste: 0.6 * (1 - aceita) },
    });
    const mao = v3(-0.1 + 0.55 * aceita, 1.35, -0.55);
    sand.position.copy(mao);
    sand.visible = oferece > 0.05;
    brilhoM.position.set(-0.6, 1.9, -1.0);
    brilhoM.material.opacity = 0.8;
    brilhoJ.position.set(0.8, 1.9, -0.95);
    brilhoJ.material.opacity = 0.75 * smooth(0.6, 0.9, u);
    const olhar = { yaw: 0.6, pitch: 0.05 };
    const bracos = { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * oferece * (1 - aceita * 0.5), rz: -0.1 + 0.35 * oferece, re: 0 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.2, 0], pose: { bracos, lean: 0.04 }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-4.2, 3.0, 7.0], [-3.4, 2.7, 6.0], [0.1, 1.5, -1.0], [0.1, 1.6, -1.0], 42) },
      { de: 0.5, fn: plano(THREE, [0.2, 2.2, 4.4], [0.1, 2.15, 3.8], [0.1, 1.85, -1.0], [0.1, 1.9, -1.0], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
