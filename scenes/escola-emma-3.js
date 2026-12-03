// Ep6 (final): "Então deixe que ela Me veja… e Me conheça através de você."
// No banco da escola, o Miguel com o coração brilhando conversa com a Emma; uma luzinha sai do
// coração dele e vai até ela; a Emma sorri e um brilho suave acende no peito dela também.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";
import { criarOrbe, textoGlow } from "./_luz.js";

export const perfil = { id: "escola-emma-3", nome: "Escola: a Emma vê Deus através do Miguel", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.3), vol: 0.25 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "sorriso" }, { t: fr(c, 0.55), expr: "comovido", transicao: 0.5 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const P = montarPatio(THREE, kit, { tarde: true });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const emma = criar(THREE, kit, "emma");
  emma.root.position.set(0.5, 0.62, -1.05);
  root.add(emma.root);
  const tex = textoGlow(THREE, "rgba(255,240,220,1)", "rgba(255,140,160,0.55)");
  const brilhoM = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  const brilhoE = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  root.add(brilhoM, brilhoE);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.45, luz: 1.5, alcance: 3 });
  root.add(orbe.root, orbe.trilha);
  const pM = v3(-0.6, 1.6, -0.82), pE = v3(0.5, 1.6, -0.72);
  let C = { inicio: 0, fim: 5 };
  const caminho = (t) => { const k = ease.inOut(smooth(0.25, 0.55, clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio)))); return pM.clone().lerp(pE, k).add(v3(0, Math.sin(k * 3.14) * 0.45, 0.15)); };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const voa = smooth(0.22, 0.28, u) * (1 - smooth(0.53, 0.58, u));
    orbe.mover(caminho, t, { visivel: voa });
    const acendeE = smooth(0.55, 0.7, u), pulso = 1 + Math.sin(t * 5) * 0.1;
    brilhoM.position.copy(pM); brilhoM.scale.setScalar(0.7 * pulso); brilhoM.material.opacity = 0.85;
    brilhoE.position.copy(pE); brilhoE.scale.setScalar(0.7 * pulso * acendeE); brilhoE.material.opacity = 0.85 * acendeE;
    emma.pose(t, {
      sentado: true,
      bracos: { lx: -0.2 - 0.5 * acendeE, lz: 0.15, le: 0, rx: -0.2 - 0.5 * acendeE, rz: -0.15, re: 0 },
      cabeca: { yaw: -0.6 + 0.3 * smooth(0.58, 0.62, u) * (1 - smooth(0.68, 0.75, u)), pitch: 0.25 * smooth(0.55, 0.6, u) * (1 - smooth(0.66, 0.72, u)) },
      expr: { smile: 0.5 + 0.5 * acendeE, aberta: 0.3 * acendeE },
    });
    const olhar = { yaw: 0.6, pitch: -0.05 };
    return { miguel: { pos: v3(-0.6, 0.62, -1.15), rot: [0, 0.15, 0], pose: { bracos: { lx: -0.2, lz: 0.12, le: 0, rx: -0.2, rz: -0.12, re: 0 }, lean: 0.04 }, olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-0.4, 2.3, 5.2], [-0.2, 2.2, 4.4], [0, 1.65, -1.0], [0, 1.65, -1.0], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
