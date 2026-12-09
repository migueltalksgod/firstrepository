// Ep7b: "Jesus knew He'd have to go to that cross for you before you were even born, son. He saw every time
// you'd bad-mouth Him and run from Him… every lie you'd tell… even taking Jake's pencil pouch."
// Um lugar escuro e estrelado: Jesus sentado diante de um telão que brilha. No telão passam desenhos
// (pixel art) da vida do Miguel. 1ª vez que a cena entra: o bebê no berço com a cruz acima; o Miguel
// fugindo e falando mal. 2ª vez: a mentira; o estojo do Jake. Jesus assiste com carinho, sem raiva.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "jesus-telao", nome: "Jesus vê tudo num telão", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

// ---------- desenhos do telão (pixel art em canvas 320x180, unidade = 5 px) ----------
function px(g, x, y, w, h, cor) { g.fillStyle = cor; g.fillRect(x * 5, y * 5, w * 5, h * 5); }
function miguelPx(g, x, y, { corre = false, braco = 0, boca = false, dedos = false } = {}) {
  // cabelo cacheado
  px(g, x - 1, y - 1, 8, 3, "#5a3018"); px(g, x - 2, y, 2, 3, "#5a3018"); px(g, x + 6, y, 2, 3, "#5a3018");
  // rosto
  px(g, x, y + 2, 6, 5, "#f1c69a"); px(g, x + 1, y + 3, 1, 1, "#111"); px(g, x + 4, y + 3, 1, 1, "#111");
  if (boca) px(g, x + 2, y + 5, 2, 1, "#c0392b");
  // moletom amarelo e braços
  px(g, x - 1, y + 7, 8, 6, "#f2b81e");
  px(g, x - 3, y + 7 + braco, 2, 5, "#f2b81e"); px(g, x + 7, y + 7 - braco, 2, 5, "#f2b81e");
  if (dedos) px(g, x - 3, y + 12, 2, 2, "#f1c69a");
  // calça azul e tênis
  if (corre) { px(g, x - 2, y + 13, 3, 4, "#24346e"); px(g, x + 5, y + 13, 3, 4, "#24346e"); px(g, x - 3, y + 17, 3, 1, "#fff"); px(g, x + 6, y + 17, 3, 1, "#fff"); }
  else { px(g, x, y + 13, 2, 4, "#24346e"); px(g, x + 4, y + 13, 2, 4, "#24346e"); px(g, x - 1, y + 17, 3, 1, "#fff"); px(g, x + 4, y + 17, 3, 1, "#fff"); }
}
function cruzPx(g, x, y, cor = "#8a5a2e") { px(g, x, y, 2, 12, cor); px(g, x - 3, y + 3, 8, 2, cor); }
function balao(g, x, y, txt, cor = "#ffffff") {
  g.fillStyle = cor; g.fillRect(x, y, txt.length * 13 + 16, 30); g.fillRect(x + 12, y + 30, 8, 8);
  g.fillStyle = "#1a1a2a"; g.font = "bold 22px Arial"; g.textBaseline = "middle"; g.fillText(txt, x + 8, y + 16);
}
const CENAS = {
  bebe(g) { // berço com o bebê e a cruz brilhando acima
    px(g, 0, 0, 64, 36, "#20284a"); for (let i = 0; i < 18; i++) px(g, (i * 37) % 64, (i * 13) % 14, 1, 1, "#e8e8ff");
    cruzPx(g, 31, 2, "#f2d37a"); px(g, 29, 3, 6, 1, "rgba(255,230,150,0.5)");
    px(g, 20, 22, 24, 2, "#c89a5a"); for (let k = 0; k < 7; k++) px(g, 20 + k * 4, 24, 1, 7, "#c89a5a"); px(g, 20, 31, 25, 2, "#c89a5a");
    px(g, 26, 25, 12, 5, "#9ac8f0"); px(g, 27, 21, 5, 4, "#f1c69a"); px(g, 27, 20, 5, 2, "#5a3018");
  },
  foge(g) { // o Miguel correndo para longe da cruz, falando mal
    px(g, 0, 0, 64, 36, "#6a8ad0"); px(g, 0, 30, 64, 6, "#5aa04a");
    cruzPx(g, 8, 17); for (let k = 0; k < 4; k++) px(g, 30 - k * 4, 20 + k, 3, 1, "#ffffff");
    miguelPx(g, 38, 12, { corre: true, braco: 2, boca: true });
    balao(g, 220, 12, "Leave me alone!");
  },
  mentira(g) { // o Miguel dizendo "It wasn't me!" com os dedos cruzados nas costas, a mãe olhando
    px(g, 0, 0, 64, 36, "#e8d8b8"); px(g, 0, 32, 64, 4, "#a8784a");
    miguelPx(g, 18, 13, { boca: true, dedos: true });
    px(g, 42, 4, 8, 4, "#3a2214"); px(g, 43, 7, 6, 6, "#e8b48a"); px(g, 41, 13, 10, 10, "#c84a6a"); px(g, 42, 23, 8, 9, "#3a4a7a");
    balao(g, 60, 8, "It wasn't me!");
  },
  estojo(g) { // o Miguel segurando o estojo amarelo do Jake, que está de costas
    px(g, 0, 0, 64, 36, "#9ad0f0"); px(g, 0, 30, 64, 6, "#cfcac2");
    miguelPx(g, 14, 12, { braco: -2 }); px(g, 22, 15, 6, 3, "#f2c230");
    px(g, 44, 9, 7, 3, "#d9a45a"); px(g, 44, 12, 7, 5, "#e4b46a"); px(g, 43, 17, 9, 8, "#3f8a5a"); px(g, 44, 25, 7, 6, "#b8a07a");
    balao(g, 200, 140, "...shh");
  },
};

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(707);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // fundo escuro com estrelas
  const cena = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), new THREE.MeshBasicMaterial({ color: 0x0c0f24, side: THREE.BackSide }));
  root.add(cena);
  const est = new Batch({ radius: 0 });
  for (let i = 0; i < 220; i++) { const a = r() * 6.283, b = r() * 1.2 - 0.2, d = 40 + r() * 10, s = 0.08 + r() * 0.12;
    est.add(Math.cos(a) * Math.cos(b) * d, Math.sin(b) * d + 4, Math.sin(a) * Math.cos(b) * d, s, s, s, 0xffffff); }
  const estM = est.build(); estM.traverse((o) => { if (o.material) { o.material.emissive = new THREE.Color(0xffffff); o.material.emissiveIntensity = 1.5; } }); root.add(estM);
  // chão de pedra clara, em degraus
  const ch = new Batch({ radius: 0.04 });
  for (let x = -6; x <= 6; x++) for (let z = -5; z <= 6; z++) if (Math.hypot(x, z) < 6.5) ch.add(x, -0.25, z, 1, 0.5, 1, jitter(0x8a8aa8, r, 0.08));
  root.add(ch.build());
  // banco de pedra
  const banco = box(1.6, 0.9, 0.8, 0x9a96b0, { radius: 0.08 }); banco.position.set(-1.6, 0.45, 1.2); root.add(banco);
  // telão: moldura dourada + tela luminosa (canvas)
  const cv = document.createElement("canvas"); cv.width = 320; cv.height = 180;
  const g = cv.getContext("2d");
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter;
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.6), new THREE.MeshBasicMaterial({ map: tex }));
  tela.position.set(0, 3.4, -3.0); root.add(tela);
  const mold = new Batch({ radius: 0.05 });
  mold.add(0, 5.35, -3.1, 6.9, 0.3, 0.3, 0xd4a640); mold.add(0, 1.45, -3.1, 6.9, 0.3, 0.3, 0xd4a640);
  mold.add(-3.35, 3.4, -3.1, 0.3, 4.2, 0.3, 0xd4a640); mold.add(3.35, 3.4, -3.1, 0.3, 4.2, 0.3, 0xd4a640);
  root.add(mold.build());
  const luzTela = new THREE.PointLight(0xcfe0ff, 6, 12, 1.4); luzTela.position.set(0, 3.2, -1.6); root.add(luzTela);
  root.add(new THREE.HemisphereLight(0x8a90c8, 0x2a2a3a, 0.7));
  const rim = new THREE.DirectionalLight(0xffe0b0, 0.9); rim.position.set(4, 6, 6); root.add(rim, rim.target);
  // Jesus sentado no banco, de frente para o telão (de costas para +z)
  const jesus = criar(THREE, kit, "jesus");
  jesus.root.position.set(-1.6, 0.9, 1.2); jesus.root.rotation.y = Math.PI; root.add(jesus.root);

  let atual = null;
  function desenhar(id) { if (id === atual) return; atual = id; g.clearRect(0, 0, 320, 180); CENAS[id](g); tex.needsUpdate = true; }
  const SEGS = [];
  let C = { inicio: 0, fim: 6, n: 0 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const [a, b] = C.n === 0 ? ["bebe", "foge"] : ["mentira", "estojo"];
    desenhar(u < (C.n === 0 ? 0.5 : 0.42) ? a : b);
    // Jesus assiste: a cabeça acompanha o telão; um sorriso terno, um pouco triste
    jesus.pose(t, { sentado: true, bracos: { lx: -0.5, lz: 0.15, le: 0.9, rx: -0.5, rz: -0.15, re: 0.9 },
      cabeca: { pitch: -0.18, yaw: -0.25 + 0.08 * Math.sin(t * 0.7) }, expr: { smile: 0.35, triste: 0.25, fechados: 0 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim, n: SEGS.length }; SEGS.push(C);
    return planosProporcionais([
      // por trás do ombro de Jesus: o telão grande
      { de: 0, fn: plano(THREE, [2.6, 3.7, 7.4], [2.3, 3.6, 6.7], [-0.9, 2.8, -1.8], [-0.9, 2.9, -1.8], 52) },
      // o rosto de Jesus iluminado pela tela, assistindo
      { de: 0.55, fn: plano(THREE, [-3.0, 2.7, -1.6], [-2.8, 2.65, -1.3], [-1.6, 2.55, 1.2], [-1.6, 2.6, 1.2], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
