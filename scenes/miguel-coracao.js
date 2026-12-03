// Ep6: "E esse aperto que você está sentindo… fui Eu que coloquei aí. É o mesmo sentimento que Eu tenho pela Emma."
// Na ilha: uma bola de luz desce do céu, dá uma volta no Miguel e entra no peito dele;
// o coração (voxel) passa a brilhar dentro do moletom.
import * as Ilha from "./ilha-flutuante.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe, textoGlow } from "./_luz.js";

export const perfil = { id: "miguel-coracao", nome: "A luz entra no coração do Miguel", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
const ENTRA = 0.5;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.08), vol: 0.22 }, { som: "brilho", t: fr(c, ENTRA), vol: 0.35 }]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "atento" }, { t: fr(c, 0.22), expr: "admirado", transicao: 0.5 }, { t: fr(c, ENTRA + 0.03), expr: "surpresa", transicao: 0.25 }, { t: fr(c, ENTRA + 0.16), expr: "comovido", transicao: 0.7 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, ease, Batch } = kit;
  const base = Ilha.construir(THREE, kit, { semLivros: true });
  const root = base.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const PEITO = v3(0, 1.3, 0.02);
  // coração voxel no peito
  const cor = new Batch({ radius: 0.01, emissive: 0xff4a5a, emissiveIntensity: 1.2 });
  for (let x = -4; x <= 4; x++) for (let y = -4; y <= 3; y++) { const X = x / 3.6, Y = y / 3.6 + 0.2; if (Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y < 0) cor.add(x * 0.045, y * 0.045, 0, 0.045, 0.045, 0.03, 0xff6a78); }
  const coracao = new THREE.Group(); coracao.add(cor.build());
  const brilhoC = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,240,220,1)", "rgba(255,120,140,0.6)"), transparent: true, depthWrite: false, toneMapped: false }));
  coracao.add(brilhoC);
  const luzC = new THREE.PointLight(0xff9aa8, 0, 1.6, 1.6); luzC.position.set(0, -0.2, 0.3); coracao.add(luzC);
  coracao.position.copy(PEITO); root.add(coracao);
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.8, luz: 3, alcance: 4 });
  root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 10 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const desce = ease.inOut(smooth(0.0, 0.22, u));
    const ceu = v3(-3.0, 7.0, 2.5), volta0 = v3(-1.4, 2.6, 0.6);
    if (u < 0.22) return ceu.clone().lerp(volta0, desce);
    const k = smooth(0.22, ENTRA, u);                    // dá uma volta e vai fechando no peito
    const a = 2.6 + k * 6.6, raio = 1.5 * (1 - ease.in(k)) + 0.0;
    const centro = PEITO.clone().add(v3(0, 1.0 * (1 - k), 0));
    return centro.add(v3(Math.cos(a) * raio, 0, Math.sin(a) * raio * 0.9 + 0.3 * k));
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    base.atualizar(t, {});
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const dentro = smooth(ENTRA - 0.02, ENTRA + 0.04, u);
    orbe.mover(caminho, t, { visivel: smooth(0, 0.05, u) * (1 - dentro) });
    const acende = smooth(ENTRA, ENTRA + 0.12, u);
    const pulso = 1 + Math.sin(t * 5) * 0.12;
    coracao.visible = acende > 0.01;
    coracao.scale.setScalar((0.6 + 0.4 * acende) * pulso);
    brilhoC.scale.setScalar(0.55 * acende * pulso); brilhoC.material.opacity = 0.8 * acende;
    luzC.intensity = 1.0 * acende;
    const op = orbe.root.position;
    // pedido do usuário: ele NÃO acompanha a luz por trás da cabeça (nada de giro 360°).
    // Enquanto a luz está no campo de visão, olha para ela; quando ela passa por trás, ele segura o olhar
    // do lado em que ela sumiu e só vira (pela frente) para o outro lado pouco antes de ela reaparecer.
    const LIM = 1.25;
    const angEm = (tt) => { const p = caminho(tt); return Math.atan2(p.x, p.z + 0.42); };
    const ang = Math.atan2(op.x, op.z + 0.42);
    let yawOrbe;
    if (Math.abs(ang) <= LIM) yawOrbe = ang * 0.7;
    else {
      let tb = t, tf = t, yb = Math.sign(ang) * LIM * 0.7, yf = 0, achouF = false;
      for (let k = 1; k <= 300; k++) { const a = angEm(t - k * 0.04); if (Math.abs(a) <= LIM) { tb = t - k * 0.04; yb = a * 0.7; break; } }
      for (let k = 1; k <= 300; k++) { const a = angEm(t + k * 0.04); if (Math.abs(a) <= LIM) { tf = t + k * 0.04; yf = a * 0.7; achouF = true; break; } }
      const fr2 = achouF ? (t - tb) / Math.max(0.01, tf - tb) : 0;
      yawOrbe = yb + (yf - yb) * ease.inOut(smooth(0.45, 1.0, fr2));
    }
    const olharOrbe = { yaw: yawOrbe, pitch: Math.max(-0.5, Math.min(0.5, (op.y - 2.4) * 0.25)) };
    const olhar = dentro > 0.5 ? (u < ENTRA + 0.2 ? { yaw: 0, pitch: -0.45 } : { yaw: -0.35, pitch: 0.4 }) : olharOrbe;
    return { miguel: { pos: v3(0, 0.62, -0.42), rot: [0, 0, 0], olhar } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // aberto: a luz descendo do céu até o Miguel
      { de: 0, fn: plano(THREE, [-4.2, 3.0, 7.6], [-3.6, 2.8, 6.8], [-0.6, 2.8, 0], [-0.3, 2.2, -0.2], 46) },
      // perto: a luz entra no peito e o coração acende
      { de: 0.4, fn: plano(THREE, [-1.8, 2.9, 4.8], [-1.5, 2.8, 4.2], [0, 1.75, -0.3], [0, 1.75, -0.3], 42) },
    ], inicio, fim);
  }
  return { ...base, root, atualizar, planos, ancoras: { ...base.ancoras, centro: () => v3(0, 1.5, 0) } };
}
