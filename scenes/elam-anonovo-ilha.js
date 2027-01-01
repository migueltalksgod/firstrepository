// STORY DE ANO NOVO na ILHA do Elam (01/jan/2027, pedido do usuário): a ilha aprovada, sem as partículas/vaga-lumes
// flutuando, e no lugar delas FOGOS DE ARTIFÍCIO no céu atrás dele (mesmo roteiro do story).
// CONTAGEM no céu (como no story dos seguidores): "3", "2", "1" aparecem grandes acima dele em [acao: n3/n2/n1] e ele
// OLHA PRA CIMA; no "HAPPY NEW YEAR" ([acao: fogos]) vira "2027" dourado com os fogos, e ele volta a olhar pra frente.
import { construir as ilha } from "./ilha-elam.js";
import { fogosNoCeu } from "./elam-anonovo.js";
export const perfil = { id: "elam-anonovo-ilha", nome: "Ilha do Elam no Ano Novo (fogos + contagem)" };
const sm = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

function placa(THREE, txt, larg) {
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512; const g = cv.getContext("2d");
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${txt.length > 2 ? 300 : 420}px Arial, sans-serif`;
  g.lineJoin = "round"; g.lineWidth = 28; g.strokeStyle = "rgba(60,30,0,0.85)"; g.strokeText(txt, 512, 270);
  const gr = g.createLinearGradient(0, 80, 0, 460); gr.addColorStop(0, "#fff6c8"); gr.addColorStop(0.5, "#ffd04a"); gr.addColorStop(1, "#f29a20");
  g.fillStyle = gr; g.fillText(txt, 512, 270);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(larg, larg / 2), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
  m.renderOrder = 25; m.visible = false; return m;
}

export function construir(THREE, kit) {
  const base = ilha(THREE, kit);
  const root = base.root;
  root.traverse((o) => { if (o.isInstancedMesh && o.material && o.material.isMeshBasicMaterial) o.visible = false; });   // sem as partículas flutuantes
  const fogos = fogosNoCeu(THREE, kit, root, { centro: [0, 0, -40] });
  const P = { n3: placa(THREE, "3", 0.8), n2: placa(THREE, "2", 0.8), n1: placa(THREE, "1", 0.8), ano: placa(THREE, "2027", 1.0) };
  Object.values(P).forEach((m) => { m.material.depthTest = false; root.add(m); });
  // presas à CÂMERA (parte de cima da tela, abaixo da marca): sempre no quadro, mesmo com o zoom de abertura
  function aposCamera(t, cam) { const pos = new THREE.Vector3(0, 0.72, -3.2); Object.values(P).forEach((m) => { m.position.copy(root.worldToLocal(cam.localToWorld(pos.clone()))); m.quaternion.copy(cam.quaternion); }); }
  let M = {};
  function atualizar(t, ctx = {}) {
    base.atualizar(t, ctx); fogos.atualizar(t, ctx);
    if (ctx?.marcos) M = ctx.marcos;
    const t3 = M.n3 ?? 0.1, t2 = M.n2 ?? 1.1, t1 = M.n1 ?? 2.1, tf = M.fogos ?? 3.2;
    const mostra = (m, a, b, pop = 1) => { const k = sm(a, a + 0.15, t) * (1 - sm(b - 0.12, b, t)); m.visible = k > 0.01; m.material.opacity = k;
      const s = (0.7 + 0.3 * sm(a, a + 0.18, t)) * (1 + 0.04 * Math.sin(t * 6)) * pop; m.scale.setScalar(s); };
    mostra(P.n3, t3, t2); mostra(P.n2, t2, t1); mostra(P.n1, t1, tf); mostra(P.ano, tf, tf + 3.0, 1.0);
  }
  // pra onde ele olha: pra CIMA na contagem (e no 2027), depois sempre pra frente (pra pessoa)
  function olharExtra(t, m = {}) {
    const t3 = m.n3 ?? 0.1, tf = m.fogos ?? 3.2;
    const w = sm(t3 - 0.1, t3 + 0.25, t) * (1 - sm(tf + 1.0, tf + 1.5, t));
    return w > 0 ? { yaw: 0, pitch: -0.75, w } : null;
  }
  const estilo = base.estilo ? { ...base.estilo, dof: undefined } : base.estilo;
  return { ...base, root, atualizar, olharExtra, aposCamera, estilo };
}
export function sons() { return []; }
