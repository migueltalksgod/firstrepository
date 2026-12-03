// Ep13: "Comece mudando o jeito como você se trata. Quando errar, aprenda em vez de se castigar.
// Respeite seus limites e tenha paciência com o seu crescimento."
// Na mesinha do quarto o Miguel desenha; sai um rabisco errado (vermelho), ele fica chateado,
// respira fundo, sorri, apaga com calma e desenha de novo — sai uma estrela dourada.
// Ao lado, um vasinho com um broto que cresce devagar (o crescimento).
import { montarQuarto, planosProporcionais, plano } from "./_quarto.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "tratar-bem", nome: "Errar, respirar, tentar de novo", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.86, vol: 0.25 }]; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio, a = (k) => c.inicio + D * k;
  return [
    { t: c.inicio, expr: "determinacao" },
    { t: a(0.3), expr: "emburrado", transicao: 0.3 },
    { t: a(0.47), expr: "aliviado", transicao: 0.5 },
    { t: a(0.62), expr: "atento", transicao: 0.4 },
    { t: a(0.85), expr: "alegria", transicao: 0.4 },
  ];
}
export function montarVaso(THREE, kit, root, pos) {
  const { box } = kit;
  const g = new THREE.Group(); g.position.copy(pos); root.add(g);
  const vaso = box(0.32, 0.3, 0.32, 0xc8643a, { radius: 0.05 }); vaso.position.y = 0.15; g.add(vaso);
  const terra = box(0.28, 0.04, 0.28, 0x5a3a22); terra.position.y = 0.3; g.add(terra);
  const caule = box(0.045, 1, 0.045, 0x4a9a3c); g.add(caule);
  const folhas = [-1, 1].map((s) => { const f = box(0.16, 0.03, 0.09, 0x5fbe48, { radius: 0.02 }); g.add(f); return { f, s }; });
  const botao = box(0.11, 0.11, 0.11, 0x5fbe48, { radius: 0.03 }); g.add(botao);
  const petalas = [0, 1, 2, 3, 4].map((i) => { const p = box(0.11, 0.11, 0.04, 0xf06a9a, { radius: 0.03 }); g.add(p); return { p, a: (i / 5) * Math.PI * 2 }; });
  const miolo = box(0.09, 0.09, 0.05, 0xf2c230, { radius: 0.02 }); g.add(miolo);
  // box(): a escala da malha É o tamanho do bloco -> multiplicar pela escala original
  const esc = (m, k) => { m.userData.s0 ??= m.scale.clone(); m.scale.copy(m.userData.s0).multiplyScalar(Math.max(0.001, k)); };
  // cresce: 0..1 (broto -> caule -> folhas); flor: 0..1 (botão abre em pétalas)
  return function crescer(cresce, flor, t) {
    const h = 0.04 + 0.5 * cresce;
    caule.scale.y = h; caule.position.y = 0.32 + h / 2;
    folhas.forEach(({ f, s }, i) => {
      const k = Math.min(1, Math.max(0, cresce * 2 - 0.4 - i * 0.2));
      esc(f, k);
      f.position.set(s * 0.08 * k, 0.32 + h * (0.45 + i * 0.2), 0); f.rotation.z = s * 0.35 + Math.sin(t * 1.3 + i) * 0.04;
    });
    const topo = 0.32 + h;
    botao.position.y = topo + 0.04; esc(botao, Math.min(1, cresce * 1.5 - 0.3) * (1 - flor));
    petalas.forEach(({ p, a }) => {
      p.position.set(Math.cos(a) * 0.1 * flor, topo + 0.08 + Math.sin(a) * 0.1 * flor, 0); p.rotation.z = a;
      esc(p, flor);
    });
    miolo.position.set(0, topo + 0.08, 0.03); esc(miolo, flor);
  };
}
export function construir(THREE, kit) {
  const { Batch, box, smooth, clamp01 } = kit;
  const Q = montarQuarto(THREE, kit, { mesa: true, tarde: false, pufe: [0, 0] });
  const root = Q.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const folha = box(0.8, 0.012, 0.95, 0xfafafa); folha.position.set(-0.05, 1.03, 0.85); root.add(folha);
  // rabisco vermelho (o erro)
  const rabisco = new Batch({ radius: 0.004 });
  for (let i = 0; i < 9; i++) rabisco.add(-0.05 + Math.sin(i * 2.1) * 0.18, 0, 0.85 + Math.cos(i * 1.7) * 0.2, 0.22, 0.01, 0.025, 0xc83030);
  const rabG = rabisco.build(); rabG.position.y = 1.042; root.add(rabG);
  // estrela dourada (o desenho que deu certo)
  const estrela = new Batch({ radius: 0.004 });
  for (const [x, z] of [[0, -3], [0, -2], [-1, -1], [0, -1], [1, -1], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [1, 2], [2, 2], [-2, 3], [2, 3]])
    estrela.add(-0.05 + x * 0.06, 0, 0.85 + z * 0.06, 0.06, 0.012, 0.06, 0xf2c230);
  const estG = estrela.build(); estG.position.y = 1.045; root.add(estG);
  const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,250,220,1)", "rgba(255,200,90,0.5)"), transparent: true, depthWrite: false, toneMapped: false }));
  brilho.position.set(-0.05, 1.2, 0.85); root.add(brilho);
  const lapis = box(0.05, 0.05, 0.42, 0xf2c230, { radius: 0.01 }); root.add(lapis);
  const crescer = montarVaso(THREE, kit, root, v3(0.95, 1.02, 0.75));
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const erro = smooth(0.24, 0.3, u) * (1 - smooth(0.62, 0.8, u));
    rabG.visible = erro > 0.02; rabG.scale.set(1, 1, 1); rabG.children?.forEach?.(() => {});
    rabG.position.y = 1.042 - (1 - erro) * 0.02;
    const est = smooth(0.82, 0.95, u);
    estG.scale.setScalar(Math.max(0.001, est)); estG.position.set(-0.05 * (1 - est), 1.045, 0.85 * (1 - est));
    brilho.scale.setScalar(1.2 * est * (1 + 0.1 * Math.sin(t * 5))); brilho.material.opacity = 0.7 * est * (1 - smooth(0.97, 1, u) * 0.3);
    crescer(0.25 + 0.5 * u, 0, t);
    // mão direita: desenha (0–0.28), para (0.28–0.6), apaga indo e voltando (0.62–0.8), desenha de novo (0.82–0.95)
    const desenhando = (u < 0.28 || (u > 0.82 && u < 0.95)) ? 1 : 0;
    const apagando = u > 0.62 && u < 0.8 ? 1 : 0;
    const respira = smooth(0.42, 0.5, u) * (1 - smooth(0.55, 0.62, u));
    const vai = desenhando * Math.sin(t * 9) * 0.08 + apagando * Math.sin(t * 7) * 0.22;
    const rx = -0.95 + vai * 0.5, rz = -0.12 + vai;
    lapis.position.set(-0.05 + vai * 0.6, 1.08, 0.75); lapis.rotation.set(0.6, -0.3, 0);
    return {
      miguel: {
        pos: v3(0, 0.62, 0), rot: [0, 0, 0],
        pose: { bracos: { lx: -0.7, lz: 0.25, le: 0, rx, rz, re: 0 }, lean: 0.14 - 0.12 * respira },
        olhar: { yaw: 0.03, pitch: 0.4 - 0.35 * respira },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.6, 3.0, 5.6], [-2.2, 2.9, 4.9], [0, 1.7, 0.5], [0, 1.7, 0.5], 46) },
      // o erro e a respiração: rosto
      { de: 0.4, fn: plano(THREE, [-1.4, 2.3, 4.6], [-1.2, 2.3, 4.2], [0, 2.0, 0.2], [0, 2.0, 0.2], 46) },
      // a estrela e a plantinha (de cima)
      { de: 0.78, fn: plano(THREE, [-2.2, 2.7, 4.6], [-1.9, 2.6, 4.2], [0.3, 1.35, 0.8], [0.3, 1.4, 0.8], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: 0 } }, exposicao: 1.0 };
}
