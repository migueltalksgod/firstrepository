// Elenco: figurinos prontos para o boneco genérico (engine/lib/boneco.js),
// seguindo as imagens de referência do usuário (assets/referencias/).
import { boneco } from "./boneco.js";

const CAST_ESCURO = [0x4a2a16, 0x5a331b, 0x3e2311];
const CAST = [0x6b3a1e, 0x7a4526, 0x5e3016, 0x84502b];
const PRETO = [0x1e1612, 0x2a1d16, 0x241a14];

export const FIGURINOS = {
  // Jesus: cabelo castanho volumoso, barba, túnica branca, faixa vermelha, cinto marrom, sandálias
  jesus: {
    adulto: true, pele: "media", semente: 11,
    cabelo: { estilo: "volumoso", cor: [0x5a3018, 0x6b3a1e, 0x4a2612, 0x63361b] },
    barba: [0x4a2612, 0x5a3018, 0x3e200f],
    roupa: { tunica: true, tronco: 0xf2ece2, faixa: 0xc8202a, cinto: 0x6b3e1e, sandalia: 0x7a4a26 },
    expr: { smile: 0.45 },
  },
  // Lázaro: pano bege na cabeça, barba escura, túnica bege com manto marrom
  lazaro: {
    adulto: true, pele: "media", semente: 12,
    cabelo: { estilo: "veu", cor: [0xe8d6b4] }, veu: 0xe8d6b4,
    barba: [0x2a1a10, 0x33200f, 0x24160c],
    roupa: { tunica: true, tronco: 0xd9c29a, colete: 0x8a5a34, cinto: 0x5a3a20, sandalia: 0x7a4a26 },
  },
  // Elias: profeta mais velho, barba grisalha, manto marrom
  elias: {
    adulto: true, pele: "media", semente: 13,
    cabelo: { estilo: "veu", cor: [0xa89578] }, veu: 0xa89578,
    barba: [0xdcdcdc, 0xc4c4c4, 0xeeeeee],
    sobrancelha: 0xb8b8b8,
    roupa: { tunica: true, tronco: 0x8a6a48, colete: 0x553d28, cinto: 0x3e2a18, sandalia: 0x6b4022 },
  },
  // A criança que Elias trouxe de volta à vida
  menina: {
    pele: "media", semente: 14,
    cabelo: { estilo: "longo", cor: PRETO },
    roupa: { tunica: true, tronco: 0xd8c39a, cinto: 0x8a5a34, sandalia: 0x7a4a26 },
  },
  // Adão (o primeiro homem), túnica simples
  adao: { adulto: true, pele: "media", semente: 15, cabelo: { estilo: "cacheado", cor: CAST_ESCURO }, barba: [0x3e2311, 0x4a2a16], roupa: { tunica: true, tronco: 0xcdb48a, cinto: 0x7a5a34, sandalia: 0x7a4a26 } },
  // mulheres (Marta, Maria, a mãe da menina): véu colorido e túnica
  marta: { adulto: true, pele: "media", semente: 16, cabelo: { estilo: "veu" }, veu: 0x7a9ac8, roupa: { tunica: true, tronco: 0xe6d6b8, colete: 0x5a7ab0, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  maria: { adulto: true, pele: "media", semente: 17, cabelo: { estilo: "veu" }, veu: 0xc87a6a, roupa: { tunica: true, tronco: 0xeadcc0, colete: 0xa85a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  mae: { adulto: true, pele: "media", semente: 18, cabelo: { estilo: "veu" }, veu: 0x8a6aa8, roupa: { tunica: true, tronco: 0xe0d0b0, colete: 0x6a5a8a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  // John (referência): boné azul virado para trás, moletom azul, bermuda escura, mochila preta
  john: {
    pele: "clara", semente: 21,
    cabelo: { estilo: "curto", cor: CAST },
    bone: { cor: 0x5b7fb0, virado: true },
    roupa: { tronco: 0x5b7fb0, capuz: true, calca: 0x3a3a40, shorts: true, meia: 0xffffff, sapato: 0x5b7fb0 },
    mochila: 0x2e2e33,
  },
  // Lily (referência): cabelo castanho longo ondulado, laço rosa, moletom rosa, short jeans, mochila roxa
  lily: {
    pele: "clara", semente: 22,
    cabelo: { estilo: "longo", cor: CAST },
    laco: 0xf08ab8,
    roupa: { tronco: 0xf3a8c8, capuz: true, calca: 0x7b97c4, shorts: true, meia: 0xffffff, sapato: 0xf08ab8 },
    mochila: 0x9a6fb0,
  },
  // Vitor: cabelo preto cacheado, moletom verde, bermuda escura
  vitor: {
    pele: "morena", semente: 23,
    cabelo: { estilo: "cacheado", cor: PRETO },
    roupa: { tronco: 0x3f9a5a, capuz: true, calca: 0x333338, shorts: true, meia: 0xffffff, sapato: 0x3f9a5a },
    mochila: 0x2e2e33,
  },
  // figurantes da escola (imagem de referência)
  aluno1: { pele: "clara", semente: 31, oculos: 0x222222, cabelo: { estilo: "cacheado", cor: [0xb5561e, 0xc4632a, 0xa44a18] }, roupa: { tronco: 0xe9dcc6, capuz: true, calca: 0x8a5a34, sapato: 0xd8d0c8 }, mochila: 0x2e2e33 },
  aluno2: { pele: "clara", semente: 32, cabelo: { estilo: "rabo", cor: CAST_ESCURO }, roupa: { tronco: 0xb89ae0, capuz: true, calca: 0x7b97c4, sapato: 0xb89ae0 }, mochila: 0x2e2e33 },
  aluno3: { pele: "clara", semente: 33, cabelo: { estilo: "curto", cor: [0xd9a45a, 0xc8934a, 0xe4b46a] }, roupa: { tronco: 0xf2ece2, manga: 0x3f8a5a, calca: 0xb8a07a, shorts: true, meia: 0xffffff, sapato: 0x3f8a5a }, mochila: 0x2e2e33 },
  aluno4: { pele: "escura", semente: 34, tiara: 0xf2c230, cabelo: { estilo: "volumoso", cor: PRETO }, roupa: { tronco: 0x5d7fb5, manga: 0xf2c230, calca: 0x5d7fb5, sapato: 0xf2c230 } },
  aluno5: { pele: "clara", semente: 35, bone: { cor: 0xc8302a, virado: true }, cabelo: { estilo: "curto", cor: CAST_ESCURO }, roupa: { tronco: 0xc8302a, calca: 0x2c3a5c, sapato: 0xc8302a }, mochila: 0x2e3a5c },
  aluno6: { pele: "clara", semente: 36, cabelo: { estilo: "longo", cor: PRETO }, roupa: { tronco: 0xf2c94a, calca: 0x4a5f9a, shorts: true, meia: 0xffffff, sapato: 0xf2c94a }, mochila: 0x2e3a5c },
  aluno7: { pele: "morena", semente: 37, cabelo: { estilo: "cacheado", cor: PRETO }, roupa: { tronco: 0x3aa0a8, capuz: true, calca: 0x333338, shorts: true, meia: 0xffffff, sapato: 0x3aa0a8 }, mochila: 0x2e2e33 },
  aluno8: { pele: "clara", semente: 38, oculos: 0x8a5a34, cabelo: { estilo: "rabo", cor: [0xb5561e, 0xc4632a] }, roupa: { tronco: 0xf6e6dc, estampa: { cor: 0xf08ab8, w: 0.26, h: 0.22 }, calca: 0xf0a8b8, sapato: 0xf0a8b8 }, mochila: 0xc09ab0 },
  aluno9: { pele: "clara", semente: 39, cabelo: { estilo: "cacheado", cor: PRETO }, roupa: { tronco: 0x2c3a6c, estampa: { cor: 0x9ab4e0, w: 0.86, h: 0.1, y: 0.45 }, calca: 0xc8b48a, shorts: true, meia: 0xffffff, sapato: 0x2c3a6c }, mochila: 0x2e2e33 },
};

export function criar(THREE, kit, nome, extra = {}) {
  const f = FIGURINOS[nome];
  if (!f) throw new Error("Figurino desconhecido: " + nome);
  return boneco(THREE, kit, { ...f, ...extra });
}
