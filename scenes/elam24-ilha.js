// ELAM 24: a ilha do Elam (conversa). Extra: olha pra LENTE só no "What if I'm one of them?" ([acao: olha] .. [acao: olhafim])
// e, no final, uma LUZ quente desce do céu sobre ele quando Deus diz que chama pelo nome ([acao: luz]).
import { construir as ilha } from "./ilha-elam.js";
export const perfil = { id: "elam24-ilha", nome: "Ilha do Elam (Elam 24)" };
const sm = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
function brilho(THREE, cor) { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${cor},1)`); gr.addColorStop(0.4, `rgba(${cor},0.4)`); gr.addColorStop(1, `rgba(${cor},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); }
export function construir(THREE, kit) {
  const base = ilha(THREE, kit); const root = base.root;
  // o feixe de luz (cone suave) e o brilho em cima
  const cvs = document.createElement("canvas"); cvs.width = 64; cvs.height = 256; { const g = cvs.getContext("2d"); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,240,200,0)"); gr.addColorStop(0.3, "rgba(255,240,200,0.35)"); gr.addColorStop(1, "rgba(255,240,200,0.0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); }
  const feixe = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 2.4, 14, 32, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cvs), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  feixe.position.set(0, 8, 0); root.add(feixe);
  const topo = brilho(THREE, "255,240,200"); topo.position.set(0, 14, -1); root.add(topo);
  const luz = new THREE.PointLight(0xffe2b0, 0, 12, 1.3); luz.position.set(0, 6, 1.5); root.add(luz);
  let M = {};
  function atualizar(t, ctx = {}) { const res = base.atualizar(t, ctx); if (ctx?.marcos) M = ctx.marcos;
    const tl = M.luz ?? 1e9, k = sm(tl, tl + 2.0, t);
    feixe.material.opacity = 0.9 * k; topo.material.opacity = k; topo.scale.setScalar(6 + 3 * k + 0.3 * Math.sin(t * 2)); luz.intensity = 5 * k;
    return res; }
  function olhaCamera(t, m = {}) { const a = m.olha, b = m.olhafim; if (a == null || b == null) return 0; return sm(a - 0.25, a, t) * (1 - sm(b, b + 0.35, t)); }
  return { ...base, atualizar, olhaCamera };
}
