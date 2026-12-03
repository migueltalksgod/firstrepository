// Ep13: "E o que você vê quando olha para si mesmo, Miguel?" / "Meus defeitos, minha aparência, meu jeito…"
// O Miguel sentado no tapete do quarto, de frente para um espelho de pé (reflexo de verdade).
// Ele se olha, mexe no cabelo, abaixa a cabeça, triste. Variante "sorriso" (espelho-sorriso.js):
// no fim do vídeo ele volta ao espelho e sorri para o próprio reflexo, com brilhinhos dourados.
import { montarQuarto, planosProporcionais, plano } from "./_quarto.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "espelho", nome: "Miguel diante do espelho", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [
    { t: c.inicio, expr: "pensativo" },
    { t: c.inicio + D * 0.3, expr: "preocupacao", transicao: 0.5 },
    { t: c.inicio + D * 0.6, expr: "tristeza", transicao: 0.6 },
  ];
}

export function fabricar(sorriso) {
  return function construir(THREE, kit) {
    const { smooth, clamp01 } = kit;
    const Q = montarQuarto(THREE, kit, { espelho: true, tarde: !sorriso, pufe: [0, -1.8] });
    const root = Q.root;
    const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
    // brilhinhos dourados em volta do espelho (só na variante sorriso)
    const brilhos = [];
    if (sorriso) {
      const tex = textoGlow(THREE, "rgba(255,250,220,1)", "rgba(255,200,90,0.5)");
      for (let i = 0; i < 14; i++) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
        root.add(s); brilhos.push(s);
      }
    }
    const MZ = -1.8; // sentado no pufe; o espelho fica em z = -3,96 (mundo)
    let C = { inicio: 0, fim: 5 };
    function atualizar(t, { inicio }) {
      if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
      const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
      brilhos.forEach((s, i) => {
        const a = (i / brilhos.length) * Math.PI * 2 + t * 0.6;
        const k = smooth(0.15 + i * 0.02, 0.4 + i * 0.02, u);
        s.position.set(Math.cos(a) * 1.4, 1.62 + Math.sin(a) * 1.5, -3.75);
        s.scale.setScalar(0.4 * k * (1 + 0.25 * Math.sin(t * 5 + i)));
        s.material.opacity = 0.9 * k;
      });
      // sem sorriso: mão no cabelo (0.25–0.5), depois braços caem e a cabeça abaixa
      const mao = sorriso ? 0 : smooth(0.22, 0.32, u) * (1 - smooth(0.48, 0.58, u));
      const baixa = sorriso ? 0 : smooth(0.6, 0.8, u);
      const ergue = sorriso ? smooth(0.1, 0.4, u) : 0;
      const RETO = { lx: -0.12, lz: 0.16, le: 0, rx: -0.12, rz: -0.16, re: 0 };
      const bracos = { ...RETO, rx: RETO.rx + (-2.4 - RETO.rx) * mao, rz: -0.16 - 0.15 * mao, re: 1.7 * mao };
      if (sorriso) Object.assign(bracos, { lx: -0.35 * ergue, lz: 0.16 + 0.25 * ergue, rx: -0.35 * ergue, rz: -0.16 - 0.25 * ergue });
      return {
        miguel: {
          pos: v3(0, 0.62, MZ), rot: [0, Math.PI, 0],
          pose: { bracos, lean: 0.04 + 0.05 * baixa - 0.04 * ergue },
          olhar: { yaw: 0.04 * Math.sin(t * 0.8), pitch: 0.06 + 0.2 * baixa },
        },
      };
    }
    function planos(marcos, fim, inicio) {
      C = { inicio, fim };
      return planosProporcionais([
        // por cima do ombro: o reflexo do rosto no espelho
        { de: 0, fn: plano(THREE, [3.6, 2.5, 4.6], [3.2, 2.45, 3.9], [-0.45, 1.75, -3.96], [-0.45, 1.75, -3.96], 44) },
        // de lado, entre ele e o espelho: o rosto de verdade
        { de: 0.5, fn: plano(THREE, [-3.7, 2.45, -5.0], [-3.4, 2.4, -4.7], [0, 1.65, MZ], [0, 1.75, MZ], 48) },
      ], inicio, fim);
    }
    return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, MZ) }, lugares: { principal: { pos: [0, 0.62, MZ], rotY: Math.PI } }, exposicao: 1.05 };
  };
}
export const construir = fabricar(false);
