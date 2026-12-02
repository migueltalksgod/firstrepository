// Atuação: catálogo de expressões e gestos + interpolação no tempo.
// Uma expressão é um conjunto de números; trocar de expressão = interpolar
// os números (nunca "pular" de um rosto para outro).
import { ease, clamp01, lerp, noise1 } from "./kit.js";

// b = sobrancelha (y: altura, r: inclinação; r>0 = pontas internas sobem = preocupado)
// eye: abertura 0..1, happy: olhos em "^", wide: olhos arregalados
// smile: -1 (triste) .. 1 (sorriso W), open: boca aberta base, blush: rubor
// tear: lágrimas (SÓ tristeza de verdade), shine: olhos brilhando (emoção boa, revelações de Deus)
const BASE = {
  bLy: 0, bRy: 0, bLr: 0, bRr: 0,
  eye: 1, happy: 0, wide: 0,
  smile: 0, open: 0, mouthW: 1,
  blush: 0, tear: 0, shine: 0,
  tilt: 0, nod: 0, turn: 0,
};

export const EXPRESSOES = {
  neutro: {},
  atento: { bLy: 0.02, bRy: 0.02 },
  sorriso: { smile: 0.8, bLy: 0.02, bRy: 0.02 },
  alegria: { smile: 1, happy: 1, bLy: 0.04, bRy: 0.04, open: 0.15 },
  risada: { smile: 1, happy: 1, open: 0.5, bLy: 0.05, bRy: 0.05, tilt: 0.06 },
  surpresa: { bLy: 0.09, bRy: 0.09, wide: 0.6, open: 0.35, mouthW: 0.6, nod: -0.05 },
  espanto: { bLy: 0.12, bRy: 0.12, wide: 1, open: 0.6, mouthW: 0.7, nod: -0.08 },
  tristeza: { bLr: 0.3, bRr: 0.3, bLy: 0.01, bRy: 0.01, smile: -0.6, eye: 0.85, nod: 0.08 },
  preocupacao: { bLr: 0.28, bRr: 0.28, bLy: 0.03, bRy: 0.03, smile: -0.3, mouthW: 0.8 },
  medo: { bLr: 0.35, bRr: 0.35, bLy: 0.08, bRy: 0.08, wide: 0.8, open: 0.25, smile: -0.5, mouthW: 0.8 },
  curioso: { bLy: 0.07, bRy: 0.0, bRr: -0.08, tilt: -0.08, mouthW: 0.8 },
  pensativo: { bLy: -0.01, bRy: 0.05, bLr: -0.1, bRr: 0.12, eye: 0.85, smile: -0.1, mouthW: 0.8, tilt: 0.05 },
  esperto: { bLy: 0.08, bRy: -0.02, bRr: -0.18, smile: 0.65, eye: 0.82, tilt: 0.07 },
  confuso: { bLy: 0.08, bRy: -0.02, bLr: 0.15, bRr: -0.15, smile: -0.2, tilt: -0.1 },
  determinacao: { bLr: -0.25, bRr: -0.25, bLy: -0.02, bRy: -0.02, smile: -0.1 },
  paz: { happy: 1, smile: 0.6, bLy: 0.01, bRy: 0.01 },
  vergonha: { bLr: 0.2, bRr: 0.2, blush: 1, smile: 0.2, eye: 0.85, nod: 0.06 },
  lembrando: { bLr: 0.12, bRr: 0.18, bLy: 0.03, bRy: 0.05, eye: 0.9, smile: -0.15, turn: 0.12, nod: -0.06 },
  choro: { bLr: 0.38, bRr: 0.38, bLy: 0.02, bRy: 0.02, smile: -0.7, eye: 0.6, tear: 1, mouthW: 0.8, open: 0.12 },
  // comovido = revelação BOA: olhos brilhando, sem lágrimas (pedido do usuário)
  comovido: { bLr: 0.2, bRr: 0.2, bLy: 0.03, bRy: 0.03, smile: 0.55, shine: 1, wide: 0.25 },
  brilho: { bLy: 0.04, bRy: 0.04, smile: 0.4, shine: 1, wide: 0.3 },
  bravo: { bLr: -0.35, bRr: -0.35, bLy: -0.03, bRy: -0.03, smile: -0.45, mouthW: 0.85, eye: 0.9 },
  assustado: { bLr: 0.35, bRr: 0.35, bLy: 0.1, bRy: 0.1, wide: 1, open: 0.3, smile: -0.4, mouthW: 0.75, nod: -0.04 },
};
// sinônimos aceitos no roteiro
const ALIAS = {
  feliz: "alegria", rindo: "risada", risos: "risada", triste: "tristeza", preocupado: "preocupacao",
  "preocupação": "preocupacao", curiosidade: "curioso", pensando: "pensativo", pensamento: "pensativo",
  "confusão": "confuso", "determinação": "determinacao", "determinado": "determinacao", espantado: "espanto",
  surpreso: "surpresa", medroso: "medo", lembrar: "lembrando", "lembrança": "lembrando",
  sapeca: "esperto", chorando: "choro", "emoção": "comovido", emocionado: "comovido", malandro: "esperto", envergonhado: "vergonha", calmo: "paz", neutralidade: "neutro",
};
export function nomeExpressao(n) {
  if (!n) return null;
  const k = n.toLowerCase().trim();
  if (EXPRESSOES[k]) return k;
  if (ALIAS[k]) return ALIAS[k];
  return null;
}
export function expressao(nome) {
  return { ...BASE, ...(EXPRESSOES[nome] || {}) };
}

// Gestos: ângulos dos braços (ombro x/z, cotovelo) e do tronco.
// L = braço esquerdo do personagem.
// Braços RETOS (pedido do usuário): cotovelo esticado (le/re = 0) em TODOS os gestos, sem exceção.
const G0 = { lx: 0, lz: 0.08, le: 0, rx: 0, rz: -0.08, re: 0, lean: 0, shrug: 0 };
const RETO = { lx: -0.15, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0 };
export const GESTOS = {
  repouso: { ...RETO },
  queixo: { ...RETO, lean: 0.06 },
  surpresa: { lx: -0.35, lz: 0.4, le: 0, rx: -0.35, rz: -0.4, re: 0, lean: -0.06, shrug: 0.04 },
  esperto: { ...RETO, rx: -0.75, rz: -0.2, lean: 0.04 },
  explicar: { ...RETO, rx: -0.65, rz: -0.3 },
  rir: { lx: -0.3, lz: 0.18, le: 0, rx: -0.3, rz: -0.18, re: 0, lean: 0.08 },
  encolher: { lx: -0.2, lz: 0.3, le: 0, rx: -0.2, rz: -0.3, re: 0, shrug: 0.07 },
  peito: { ...RETO, lean: 0.03 },
  medo: { lx: -0.5, lz: 0.22, le: 0, rx: -0.5, rz: -0.22, re: 0, lean: -0.08, shrug: 0.06 },
};
// expressão -> gesto padrão (o roteiro pode sobrescrever)
export const GESTO_DA_EXPRESSAO = {
  curioso: "explicar", surpresa: "surpresa", espanto: "surpresa", esperto: "esperto",
  pensativo: "queixo", lembrando: "queixo", risada: "rir", medo: "medo", assustado: "medo",
  confuso: "encolher", vergonha: "peito",
};
export function gesto(nome) {
  return { ...G0, ...(GESTOS[nome] || GESTOS.repouso) };
}

// Trilha de estados: [{t, v:{...}}] ordenada; devolve o estado interpolado em t.
export function amostrar(trilha, t, transicao = 0.35) {
  if (!trilha.length) return null;
  if (t <= trilha[0].t) return trilha[0].v;
  let i = 0;
  while (i + 1 < trilha.length && trilha[i + 1].t <= t) i++;
  return estadoNoIndice(trilha, i, t, transicao);
}
function estadoNoIndice(trilha, i, t, transicao) {
  const cur = trilha[i];
  if (i === 0) return cur.v;
  // de onde partimos = estado exato no instante em que esta chave começou
  const de = estadoNoIndice(trilha, i - 1, cur.t, transicao);
  const dur = cur.transicao ?? transicao;
  const k = ease.inOut(clamp01((t - cur.t) / dur));
  const out = {};
  for (const key in cur.v) out[key] = lerp(de[key] ?? cur.v[key], cur.v[key], k);
  return out;
}

// Piscadas determinísticas: devolve 0 (aberto) .. 1 (fechado)
export function piscar(t, seed = 3) {
  const periodo = 3.4;
  const n = Math.floor(t / periodo);
  const off = noise1(n * 1.7, seed) * 2.2;
  const local = t - n * periodo - off;
  if (local < 0 || local > 0.16) return 0;
  return Math.sin((local / 0.16) * Math.PI);
}

// Envelope de fala (lipsync) amostrado a `fps` por fala.
export function amplitude(fala, t) {
  if (!fala || t < fala.inicio || t > fala.fim) return 0;
  const env = fala.envelope;
  const x = (t - fala.inicio) * fala.envFps;
  const i = Math.floor(x), f = x - i;
  const a = env[i] ?? 0, b = env[i + 1] ?? 0;
  return a + (b - a) * f;
}
