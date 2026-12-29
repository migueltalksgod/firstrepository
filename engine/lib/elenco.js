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
  // médico (jaleco branco, estetoscópio), enfermeira, menina paciente (gorrinho), pais
  // Jesus de médico (thumb do vídeo "selfish": o Médico que cura)
  jesusMedico: { adulto: true, pele: "media", semente: 11, cabelo: { estilo: "volumoso", cor: [0x5a3018, 0x6b3a1e, 0x4a2612, 0x63361b] }, barba: [0x4a2612, 0x5a3018, 0x3e200f], roupa: { tronco: 0x8ac8d8, calca: 0x3a5a8a, sapato: 0xffffff, jaleco: 0xf6f6f6 }, expr: { smile: 0.5 } },
  medico: { adulto: true, pele: "clara", semente: 51, cabelo: { estilo: "curto", cor: [0x5a3a22, 0x4a2c17] }, roupa: { tronco: 0x8ac8d8, calca: 0x3a5a8a, sapato: 0xffffff, jaleco: 0xf6f6f6 }, expr: { smile: 0.5 } },
  enfermeira: { adulto: true, pele: "morena", semente: 52, cabelo: { estilo: "rabo", cor: PRETO }, roupa: { tronco: 0x6ac0b0, calca: 0x6ac0b0, sapato: 0xffffff } },
  paciente: { pele: "clara", semente: 53, gorro: 0xf08ab8, cabelo: { estilo: "careca" }, roupa: { tronco: 0xbfe0f0, calca: 0xbfe0f0, sapato: 0xffffff } },
  pai: { adulto: true, pele: "clara", semente: 54, cabelo: { estilo: "curto", cor: CAST_ESCURO }, barba: [0x3e2311], roupa: { tronco: 0x6a8a4a, calca: 0x3a3a48, sapato: 0x5a3a22 } },
  senhora: { adulto: true, pele: "clara", semente: 57, oculos: 0x6a4a3a, cabelo: { estilo: "curto", cor: [0xd8d4d0, 0xc8c4c0, 0xe4e0dc] }, sobrancelha: 0xb8b0a8, roupa: { tronco: 0x6a8ac8, estampa: { cor: 0xf2e6c8, w: 0.5, h: 0.12 }, calca: 0x5a4a6a, sapato: 0x3a2a22 }, expr: { smile: 0.35 } },
  mae2: { adulto: true, pele: "clara", semente: 55, cabelo: { estilo: "longo", cor: [0xc8934a, 0xb5823a] }, roupa: { tronco: 0xe07a8a, calca: 0x4a5f9a, sapato: 0xffffff } },
  // o "assassino disfarçado de médico": jaleco cinza-escuro, óculos escuros, sorriso torto (cena leve)
  impostor: { adulto: true, pele: "clara", semente: 56, oculos: 0x111111, cabelo: { estilo: "curto", cor: [0x1a1a1a, 0x222222] }, roupa: { tronco: 0x3a3a44, calca: 0x22222a, sapato: 0x111111, jaleco: 0x5a5a66 }, expr: { smile: 0.6 } },
  // gente comum (louvor, multidão, pacientes)
  povo1: { adulto: true, pele: "media", semente: 61, cabelo: { estilo: "curto", cor: PRETO }, roupa: { tronco: 0xd8a04a, calca: 0x3a4a6a, sapato: 0x5a3a22 } },
  povo2: { adulto: true, pele: "clara", semente: 62, cabelo: { estilo: "longo", cor: CAST }, roupa: { tronco: 0x8a6ab8, calca: 0x3a3a48, sapato: 0xffffff } },
  povo3: { adulto: true, pele: "escura", semente: 63, cabelo: { estilo: "cacheado", cor: PRETO }, roupa: { tronco: 0x4a9a8a, calca: 0x2a3a5a, sapato: 0x222222 } },
  povo4: { adulto: true, pele: "clara", semente: 64, cabelo: { estilo: "rabo", cor: [0xd9a45a, 0xc8934a] }, roupa: { tronco: 0xe0605a, calca: 0x4a5f9a, sapato: 0xffffff } },
  // povo bíblico (mar aberto, pães e peixes)
  hebreu1: { adulto: true, pele: "media", semente: 71, cabelo: { estilo: "veu" }, veu: 0xc8b088, barba: [0x3e2311], roupa: { tunica: true, tronco: 0xb8946a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  hebreu2: { adulto: true, pele: "media", semente: 72, cabelo: { estilo: "veu" }, veu: 0x9a6a5a, roupa: { tunica: true, tronco: 0xd8c4a0, colete: 0x8a5a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  hebreu3: { adulto: true, pele: "media", semente: 73, cabelo: { estilo: "cacheado", cor: PRETO }, barba: [0x241a14], roupa: { tunica: true, tronco: 0x8a9ab0, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  menino: { pele: "media", semente: 74, cabelo: { estilo: "cacheado", cor: PRETO }, roupa: { tunica: true, tronco: 0xe0d0a8, cinto: 0x8a5a34, sandalia: 0x7a4a26 } },
  moises: { adulto: true, pele: "media", semente: 75, cabelo: { estilo: "volumoso", cor: [0xd8d8d8, 0xc4c4c4, 0xeeeeee] }, barba: [0xdcdcdc, 0xc4c4c4], sobrancelha: 0xb8b8b8, roupa: { tunica: true, tronco: 0x8a4a3a, colete: 0xc8a878, cinto: 0x3e2a18, sandalia: 0x6b4022 } },
  // ladrões (referência): tanguinha de pano, cordas — cena leve
  ladraoEsq: { adulto: true, pele: "media", semente: 81, cabelo: { estilo: "cacheado", cor: PRETO }, barba: [0x241a14, 0x2a1d16], roupa: { tronco: 0xd99a6c, troncoEscuro: 0xd99a6c, manga: 0xd99a6c, mangaCurta: true, calca: 0xe8dcc4, shorts: true } },
  ladraoDir: { adulto: true, pele: "media", semente: 82, cabelo: { estilo: "cacheado", cor: [0x4a2a16, 0x3e2311] }, roupa: { tronco: 0xd99a6c, troncoEscuro: 0xd99a6c, manga: 0xd99a6c, mangaCurta: true, calca: 0xe8dcc4, shorts: true } },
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
  // ---- eps. 5 a 8 ----
  // João (ep5): o colega que diz que Deus não existe — camiseta vermelha, bermuda jeans
  joao: { pele: "morena", semente: 24, cabelo: { estilo: "curto", cor: PRETO }, roupa: { tronco: 0xd8453a, mangaCurta: true, calca: 0x4a6aa0, shorts: true, meia: 0xffffff, sapato: 0xffffff }, mochila: 0x2e5a3a },
  // Emma (ep6): colega gentil que não acredita — rabo de cavalo loiro, moletom lilás
  emma: { pele: "clara", semente: 25, cabelo: { estilo: "rabo", cor: [0xe0b860, 0xd4a84e, 0xecc674] }, laco: 0x6ac0e0, roupa: { tronco: 0xb8a0e8, capuz: true, calca: 0x4a5f9a, meia: 0xffffff, sapato: 0xffffff }, mochila: 0x6ac0e0 },
  // James (ep7): o menino que provoca — boné vermelho, moletom verde-escuro
  james: { pele: "clara", semente: 26, cabelo: { estilo: "curto", cor: [0xc8742a, 0xb8642a] }, bone: { cor: 0xc8302a, virado: false }, roupa: { tronco: 0x2f6a44, capuz: true, calca: 0x2a2a33, meia: 0xffffff, sapato: 0x222222 }, mochila: 0x2e2e33 },
  // jovem rico (ep6): túnica roxa com faixa dourada
  jovemRico: { adulto: true, pele: "media", semente: 27, cabelo: { estilo: "curto", cor: CAST_ESCURO }, roupa: { tunica: true, tronco: 0x6a3a9a, faixa: 0xe8b84a, cinto: 0xe8b84a, sandalia: 0x7a4a26 } },
  // ladrão do mercado (ep7)
  ladrao: { adulto: true, pele: "media", semente: 28, cabelo: { estilo: "veu" }, veu: 0x3a3a3a, barba: [0x241a14], roupa: { tunica: true, tronco: 0x5a4a3a, colete: 0x2a2220, cinto: 0x1a1410, sandalia: 0x4a3020 } },
  // filho pródigo (ep8): jovem; roupa rica ao sair, depois suja/rasgada
  filho: { adulto: true, pele: "media", semente: 29, cabelo: { estilo: "cacheado", cor: CAST_ESCURO }, roupa: { tunica: true, tronco: 0x2a6ab8, faixa: 0xe8b84a, cinto: 0x6b3e1e, sandalia: 0x7a4a26 } },
  filhoSujo: { adulto: true, pele: "media", semente: 29, cabelo: { estilo: "cacheado", cor: CAST_ESCURO }, barba: [0x3e2311], roupa: { tunica: true, tronco: 0x8a7a5a, colete: 0x5a4a32, cinto: 0x3e2a18, sandalia: 0x4a3020 } },
  // soldado romano (ep7): túnica vermelha, "capacete" cinza (boné), cinto escuro
  soldado: { adulto: true, pele: "media", semente: 33, cabelo: { estilo: "curto", cor: [0x2a1d16] }, bone: { cor: 0x9aa0a8, virado: false }, roupa: { tunica: true, tronco: 0xa82a2a, colete: 0x8a8a90, cinto: 0x3a2a1a, sandalia: 0x5a3a20 } },
  // mercador rico e senhora pobre (ep7)
  mercador: { adulto: true, pele: "clara", semente: 34, cabelo: { estilo: "veu" }, veu: 0x2a5aa8, barba: [0x5a3a22], roupa: { tunica: true, tronco: 0x2a8a7a, faixa: 0xe8b84a, cinto: 0xe8b84a, sandalia: 0x7a4a26 } },
  velha: { adulto: true, pele: "media", semente: 35, cabelo: { estilo: "veu" }, veu: 0x8a8070, sobrancelha: 0xc8c8c8, roupa: { tunica: true, tronco: 0x8a7a6a, cinto: 0x5a3a20, sandalia: 0x5a3a20 } },
  // o pai (ep8): mais velho, barba grisalha, manto vinho
  paiVelho: { adulto: true, pele: "media", semente: 30, cabelo: { estilo: "volumoso", cor: [0xcfcfcf, 0xbdbdbd, 0xe0e0e0] }, barba: [0xdcdcdc, 0xc4c4c4], sobrancelha: 0xb8b8b8, roupa: { tunica: true, tronco: 0xe8dcc4, colete: 0x8a2a3a, cinto: 0x5a3a20, sandalia: 0x7a4a26 }, expr: { smile: 0.5 } },
  // ---- ep13 ----
  // Davi: menino pastor, cabelo ruivo-acobreado cacheado, túnica bege curta, faixa de couro
  davi: { pele: "clara", semente: 41, cabelo: { estilo: "cacheado", cor: [0xb5561e, 0xc4632a, 0xa44a18] }, roupa: { tunica: true, tronco: 0xe6d6b0, cinto: 0x8a5a34, sandalia: 0x7a4a26 }, expr: { smile: 0.6 } },
  // irmãos de Davi (Eliabe alto e forte, com escala maior), túnicas coloridas
  eliabe: { adulto: true, escala: 1.18, pele: "media", semente: 42, cabelo: { estilo: "curto", cor: CAST_ESCURO }, barba: [0x3e2311, 0x4a2a16], roupa: { tunica: true, tronco: 0x9a2a2a, faixa: 0xe8b84a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  irmao2: { adulto: true, escala: 1.08, pele: "media", semente: 43, cabelo: { estilo: "cacheado", cor: PRETO }, barba: [0x241a14], roupa: { tunica: true, tronco: 0x3a6aa8, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  irmao3: { adulto: true, escala: 1.04, pele: "media", semente: 44, cabelo: { estilo: "curto", cor: CAST }, roupa: { tunica: true, tronco: 0x4a8a5a, colete: 0x2a5a3a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  // Pedro: barba cheia grisalha-castanha, túnica azul-acinzentada e manto marrom
  // Ep15 (José do Egito): José jovem com a túnica colorida (listras adicionadas na cena), José governador, Lucas e o técnico
  jose: { adulto: true, escala: 0.92, pele: "media", semente: 151, cabelo: { estilo: "cacheado", cor: CAST_ESCURO }, roupa: { tunica: true, tronco: 0xe8b830, manga: 0x2a6ab8, cinto: 0xc8302a, sandalia: 0x7a4a26 }, expr: { smile: 0.5 } },
  joseEgito: { adulto: true, pele: "media", semente: 152, cabelo: { estilo: "curto", cor: PRETO }, roupa: { tunica: true, tronco: 0xf6f2e6, faixa: 0xe8b84a, cinto: 0xe8b84a, sandalia: 0xc89a3a } },
  irmao4: { adulto: true, escala: 1.06, pele: "media", semente: 153, cabelo: { estilo: "curto", cor: PRETO }, barba: [0x241a14], roupa: { tunica: true, tronco: 0x8a6a3a, colete: 0x5a3a20, cinto: 0x3e2a18, sandalia: 0x7a4a26 } },
  irmao5: { adulto: true, escala: 1.1, pele: "media", semente: 154, cabelo: { estilo: "cacheado", cor: CAST_ESCURO }, barba: [0x3e2311], roupa: { tunica: true, tronco: 0x6a7a8a, cinto: 0x3e2a18, sandalia: 0x7a4a26 } },
  lucas: { pele: "clara", semente: 155, cabelo: { estilo: "curto", cor: [0xd9a45a, 0xc8934a, 0xe4b46a] }, roupa: { tronco: 0xd8302a, mangaCurta: true, estampa: { cor: 0xffffff, w: 0.3, h: 0.3 }, calca: 0x2a2a33, shorts: true, meia: 0xffffff, sapato: 0xffffff } },
  // ep20: o avô do Miguel (pescaria) e figurantes do céu
  // Miguel EM PÉ (boneco genérico com o visual dele) para cenas em que ele anda (ep cozinha): moletom amarelo, calça azul, tênis brancos, cacheado volumoso
  miguelPe: { teen: true, pele: 0xf2b88c, semente: 7, cabelo: { estilo: "cacheado", cor: [0x6e3b1f, 0x7c4526, 0x5e2f16, 0x8a512c] }, sobrancelha: 0x6a3519, roupa: { tronco: 0xf6b52b, capuz: true, calca: 0x2c3f9c, sapato: 0xece4ec } },
  avo: { adulto: true, pele: "clara", semente: 201, cabelo: { estilo: "curto", cor: [0xd8d8d8, 0xc8c8c8, 0xe8e8e8] }, barba: [0xd8d8d8, 0xe8e8e8], bone: { cor: 0x3a6a3a, virado: false }, roupa: { tronco: 0x8a5a3a, calca: 0x4a5a6a, sapato: 0x5a3a22 } },
  ceuBranco1: { adulto: true, pele: "media", semente: 202, cabelo: { estilo: "curto", cor: [0x3e2311] }, roupa: { tunica: true, tronco: 0xf6f4ee, cinto: 0xe8c860, sandalia: 0xd8c8a0 } },
  ceuBranco2: { adulto: true, pele: "clara", semente: 203, cabelo: { estilo: "longo", cor: [0xd9a45a, 0xc8934a] }, roupa: { tunica: true, tronco: 0xf6f4ee, cinto: 0xe8c860, sandalia: 0xd8c8a0 } },
  // ep19: Tomé (discípulo) e Ben (colega da escola)
  tome: { adulto: true, pele: "media", semente: 191, cabelo: { estilo: "curto", cor: [0x2a1d16, 0x3a2a1e] }, barba: [0x2a1d16, 0x3a2a1e], roupa: { tunica: true, tronco: 0x8a9a6a, colete: 0x5a4a3a, cinto: 0x3e2a18, sandalia: 0x6b4022 } },
  ben: { pele: "clara", semente: 192, cabelo: { estilo: "curto", cor: [0xc8603a, 0xb8502a] }, roupa: { tronco: 0x4a6ad8, mangaCurta: true, calca: 0x3a3a48, sapato: 0xffffff } },
  // ep18: Agar e Ismael (menino e adulto, arqueiro no deserto)
  agar: { adulto: true, pele: "morena", semente: 181, cabelo: { estilo: "veu" }, veu: 0x5a7ab0, roupa: { tunica: true, tronco: 0xd8c09a, colete: 0x8a5a3a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  ismael: { pele: "morena", semente: 182, cabelo: { estilo: "cacheado", cor: PRETO }, roupa: { tunica: true, tronco: 0xc89a6a, cinto: 0x6a4024, sandalia: 0x7a4a26 } },
  ismaelAdulto: { adulto: true, pele: "morena", semente: 183, cabelo: { estilo: "cacheado", cor: PRETO }, barba: [0x1a1a1a, 0x2a2018], roupa: { tunica: true, tronco: 0xb8864a, colete: 0x6a4024, cinto: 0x3a2a18, sandalia: 0x6b4022 } },
  // ep17: Noah, o colega que ora antes de comer
  noah: { pele: "morena", semente: 171, oculos: 0x222222, cabelo: { estilo: "curto", cor: PRETO }, roupa: { tronco: 0x3f8a5a, capuz: true, calca: 0x3a4a6a, sapato: 0xffffff } },
  colega1: { pele: "morena", semente: 156, cabelo: { estilo: "cacheado", cor: PRETO }, roupa: { tronco: 0xd8302a, mangaCurta: true, calca: 0x2a2a33, shorts: true, meia: 0xffffff, sapato: 0x222222 } },
  colega2: { pele: "clara", semente: 157, cabelo: { estilo: "curto", cor: CAST }, roupa: { tronco: 0xd8302a, mangaCurta: true, calca: 0x2a2a33, shorts: true, meia: 0xffffff, sapato: 0xffffff } },
  tecnico: { adulto: true, pele: "clara", semente: 158, bone: { cor: 0x2a3a6a, virado: false }, cabelo: { estilo: "curto", cor: CAST_ESCURO }, roupa: { tronco: 0x2a3a6a, calca: 0x3a3a48, sapato: 0xffffff } },
  pedro: { adulto: true, pele: "media", semente: 45, cabelo: { estilo: "curto", cor: [0x6a5040, 0x7a5e4a, 0x5a4434] }, barba: [0x6a5040, 0x7a5e4a, 0x8a8078], roupa: { tunica: true, tronco: 0x7a8aa0, colete: 0x6a4a2e, cinto: 0x3e2a18, sandalia: 0x6b4022 } },
  // a serva que reconhece Pedro no pátio
  serva: { adulto: true, pele: "media", semente: 46, cabelo: { estilo: "veu" }, veu: 0xb89a6a, roupa: { tunica: true, tronco: 0xd8c4a0, colete: 0x8a6a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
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

// ---------------- (19/dez) UNIVERSO DO ELAM: personagens NOVOS, arredondados (nunca os do Miguel) ----------------
Object.assign(FIGURINOS, {
  // Ava: amiga do Elam na escola — cabelo preto longo com tiara turquesa, moletom pêssego, calça jeans clara
  ava: { arred: 1.5, escala: 1.12, pele: "morena", semente: 301, tiara: 0x3fc0b0, cabelo: { estilo: "longo", cor: [0x5a3420, 0x6a3e26, 0x4e2c1a] }, roupa: { tronco: 0xf4a582, capuz: true, calca: 0x7fa6d6, meia: 0xffffff, sapato: 0xf6f2ec }, mochila: 0x3fc0b0, expr: { smile: 0.55 } },
  // Jesus (visual do universo do Elam): túnica creme, manto azul-acinzentado, cabelo castanho, barba
  jesusElam: { arred: 1.5, adulto: true, pele: "media", semente: 302, cabelo: { estilo: "volumoso", cor: [0x5e3a22, 0x6e4428, 0x52321c] }, barba: [0x52321c, 0x5e3a22], roupa: { tunica: true, tronco: 0xf3ead8, faixa: 0x4f7fa8, cinto: 0x8a6a48, sandalia: 0x8a5a34 }, expr: { smile: 0.45 } },
  // jovem rico: túnica roxa com faixa dourada e colete vinho, cabelo preto bem arrumado
  jovemRico: { arred: 1.5, adulto: true, pele: "clara", semente: 303, cabelo: { estilo: "curto", cor: [0x1e1612, 0x2a1d16] }, roupa: { tunica: true, tronco: 0x6a3fa0, colete: 0x8a2a4a, faixa: 0xe8c04a, cinto: 0xe8c04a, sandalia: 0xc89a4a } },
  // família que confia em Deus: vó lendo a Bíblia, pai, mãe e filho
  voElam: { arred: 1.5, adulto: true, pele: "clara", semente: 304, oculos: 0x8a6a4a, cabelo: { estilo: "curto", cor: [0xe8e4e0, 0xd8d4d0] }, sobrancelha: 0xc8c0b8, roupa: { tronco: 0x9a7ac8, calca: 0x5a5a7a, sapato: 0x6a4a3a }, expr: { smile: 0.5 } },
  paiElam: { arred: 1.5, adulto: true, pele: "escura", semente: 305, cabelo: { estilo: "curto", cor: [0x1e1612] }, barba: [0x1e1612], roupa: { tronco: 0x4a8a7a, calca: 0x3a3a52, sapato: 0x4a3a2a } },
  maeElam: { arred: 1.5, adulto: true, pele: "escura", semente: 306, cabelo: { estilo: "volumoso", cor: [0x1e1612, 0x2a1d16] }, roupa: { tronco: 0xe8a04a, calca: 0x5a4a7a, sapato: 0xffffff } },
  // (20/dez) Elam 07 "A mão no escuro": a MÃE do Elam (pele clara como ele, cabelo longo castanho-mel, pijama azul-claro)
  mamaeElam: { arred: 1.5, adulto: true, pele: "clara", semente: 308, cabelo: { estilo: "longo", cor: [0x8a5a30, 0x9a6a3a, 0x7a4e28] }, roupa: { tronco: 0x9fb8d8, calca: 0x8a9ac0, sapato: 0xf2efe8 }, expr: { smile: 0.3 } },
  // discípulos no barco (pescadores): túnicas de cores terrosas, barbas
  discipuloA: { arred: 1.5, adulto: true, pele: "media", semente: 309, cabelo: { estilo: "curto", cor: [0x3a2618, 0x4a3020] }, barba: [0x3a2618], roupa: { tunica: true, tronco: 0xc8a878, faixa: 0x8a5a3a, cinto: 0x6a4a2a, sandalia: 0x7a5030 } },
  discipuloB: { arred: 1.5, adulto: true, pele: "media", semente: 310, cabelo: { estilo: "curto", cor: [0x5a3a22, 0x6a4428] }, barba: [0x5a3a22], roupa: { tunica: true, tronco: 0x9a6a5a, faixa: 0x5a6a8a, cinto: 0x4a3a2a, sandalia: 0x6a4a2a } },
  discipuloC: { arred: 1.5, adulto: true, pele: "clara", semente: 311, cabelo: { estilo: "curto", cor: [0x8a5a2a, 0x9a6a3a] }, barba: [0x8a5a2a], roupa: { tunica: true, tronco: 0x7a8a6a, faixa: 0xc8b088, cinto: 0x5a4a32, sandalia: 0x7a5030 } },
  // (20/dez) Elam 08 "O farol": o PAI do Elam (pele clara e cabelo mel como o filho, barba curta, jaqueta azul), o Kai (colega do
  // ônibus) e, na história, Abraão (idoso, barba grisalha longa, manto) e o filho Isaque (menino de túnica)
  papaiElam: { arred: 1.5, adulto: true, pele: "clara", semente: 312, cabelo: { estilo: "curto", cor: [0x9a6a3a, 0xa8784a, 0x8a5e32] }, barba: [0x8a5e32, 0x9a6a3a], roupa: { tronco: 0x2f4f7f, calca: 0x4a5a7a, sapato: 0x3a2a22 }, expr: { smile: 0.35 } },
  // (23/dez) Elam 12: a moça da CANTINA (cabelo preso, touca, uniforme azul-claro com avental branco)
  cantinaElam: { arred: 1.5, adulto: true, pele: "media", semente: 315, cabelo: { estilo: "rabo", cor: [0x3a2618, 0x4a3020] }, roupa: { tronco: 0x8ab8d8, calca: 0x4a5a7a, sapato: 0xf2efe8 }, expr: { smile: 0.25 } },
  // (23/dez) Elam 11: a LILY, colega do Elam que sorri demais nas fotos (cabelo castanho longo, moletom verde-água)
  lilyElam: { arred: 1.5, escala: 0.98, pele: "clara", semente: 314, cabelo: { estilo: "longo", cor: [0x5a3a24, 0x6a4430, 0x4e321e] }, roupa: { tronco: 0x7fcab4, capuz: true, calca: 0x4a5a8a, sapato: 0xffffff }, expr: { smile: 0.2 } },
  kai: { arred: 1.5, escala: 0.95, pele: "media", semente: 313, cabelo: { estilo: "cacheado", cor: [0x2a1d16, 0x3a2618] }, roupa: { tronco: 0x3aa87a, capuz: true, calca: 0x3a4a6a, sapato: 0xffffff }, expr: { smile: 0.3 } },
  abraao: { arred: 1.5, adulto: true, pele: "media", semente: 314, cabelo: { estilo: "volumoso", cor: [0xd8d4cc, 0xc8c4bc, 0xe4e0d8] }, barba: [0xdcd8d0, 0xc8c4bc], sobrancelha: 0xc0b8b0, roupa: { tunica: true, tronco: 0xd8c8a4, colete: 0x7a5a3a, cinto: 0x4a3420, sandalia: 0x6a4a2a } },
  isaque: { arred: 1.5, escala: 0.85, pele: "media", semente: 315, cabelo: { estilo: "cacheado", cor: [0x3a2618, 0x4a3020] }, roupa: { tunica: true, tronco: 0xe8dcc0, cinto: 0x8a5a34, sandalia: 0x7a4a26 }, expr: { smile: 0.3 } },
  // (24/dez) Elam 13: o VOVÔ do Elam (cabelo branco, óculos, cardigã verde-oliva, calça cinza) e, na história, Moisés e Elias
  // (no monte da transfiguração), um pastor com ovelhas
  vovoElam: { arred: 1.5, adulto: true, pele: "clara", semente: 316, oculos: 0x5a4a3a, cabelo: { estilo: "curto", cor: [0xeeeeea, 0xdcdcd8] }, barba: [0xeeeeea, 0xdcdcd8], sobrancelha: 0xd8d4d0, roupa: { tronco: 0x6a7a4a, calca: 0x6a6a72, sapato: 0x5a3a22 }, expr: { smile: 0.6 } },
  moisesElam: { arred: 1.5, adulto: true, pele: "media", semente: 317, cabelo: { estilo: "volumoso", cor: [0xe0dcd4, 0xccc8c0] }, barba: [0xe4e0d8, 0xd0ccc4], sobrancelha: 0xc8c0b8, roupa: { tunica: true, tronco: 0xa86a4a, colete: 0xd8c098, cinto: 0x4a3420, sandalia: 0x6a4a2a } },
  eliasElam: { arred: 1.5, adulto: true, pele: "media", semente: 318, cabelo: { estilo: "cacheado", cor: [0x3a2618, 0x4a3020] }, barba: [0x3a2618, 0x4a3020], roupa: { tunica: true, tronco: 0x6a5a3a, colete: 0x3a3028, cinto: 0x2a2018, sandalia: 0x5a3a22 } },
  cegoElam: { arred: 1.5, adulto: true, pele: "media", semente: 341, cabelo: { estilo: "curto", cor: [0x6a5a4a, 0x7a6a58] }, barba: [0x6a5a4a, 0x7a6a58], roupa: { tunica: true, tronco: 0xa89a82, faixa: 0x6a5a48, cinto: 0x5a4a32, sandalia: 0x6a4a2a }, expr: { smile: 0.1, fechados: 1 } },   // ELAM 14: o cego da estrada
  maeTheo: { arred: 1.5, adulto: true, pele: "morena", semente: 332, cabelo: { estilo: "rabo", cor: [0x1e1410, 0x2a1d16] }, roupa: { tronco: 0xe8a0b8, calca: 0x4a5a7a, sapato: 0xf2f0ea }, expr: { smile: 0.8 } },   // ELAM 15: a mãe do Theo
  theoBebe: { arred: 1.6, escala: 0.46, pele: "morena", semente: 333, cabelo: { estilo: "curto", cor: [0x1e1410, 0x2a1d16] }, roupa: { tronco: 0xfff2f8, calca: 0xfff2f8, sapato: 0xfff2f8 }, expr: { smile: 0.8 } },   // ELAM 15: o Theo BEBÊ (rosto do Theo menor, cabelo curtinho)
  theoElam: { arred: 1.5, escala: 1.0, pele: "morena", semente: 331, cabelo: { estilo: "cacheado", cor: [0x1e1410, 0x2a1d16] }, roupa: { tronco: 0xd8453a, capuz: true, calca: 0x2f3a52, sapato: 0xf2f0ea }, mochila: 0x2f6ad8, expr: { smile: 0.5 } },   // ELAM 15: o amigo que não acredita
  pastorElam: { arred: 1.5, adulto: true, pele: "media", semente: 319, cabelo: { estilo: "cacheado", cor: [0x3a2618, 0x4a3020] }, barba: [0x4a3020], roupa: { tunica: true, tronco: 0xd8c8a4, colete: 0x8a6a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  // (25/dez) Elam 18 "Why can't I feel God?": a moça que chora no louvor, o pastor, fiéis, o fariseu e o publicano, o centurião, o servo e o Elam bebê
  mocaIgreja: { arred: 1.5, adulto: true, pele: "media", semente: 351, cabelo: { estilo: "longo", cor: [0x3a2416, 0x4a2e1c] }, roupa: { tronco: 0xc87a8a, calca: 0x4a4a6a, sapato: 0x6a4a3a }, expr: { smile: 0.4 } },
  pastorIgreja: { arred: 1.5, adulto: true, pele: "escura", semente: 352, oculos: 0x3a2a20, cabelo: { estilo: "curto", cor: [0x2a2a2a, 0x3a3a3a] }, barba: [0x3a3a3a, 0x4a4a4a], roupa: { tronco: 0x2f3f5f, calca: 0x2a2a3a, sapato: 0x2a1a12 } },
  fielA: { arred: 1.5, adulto: true, pele: "clara", semente: 353, cabelo: { estilo: "curto", cor: [0x8a5a30, 0x9a6a3a] }, roupa: { tronco: 0x5a8ac8, calca: 0x3a3a4a, sapato: 0x4a3a2a } },
  fielB: { arred: 1.5, adulto: true, pele: "morena", semente: 354, cabelo: { estilo: "rabo", cor: [0x1e1410, 0x2a1d16] }, roupa: { tronco: 0xe8b84a, calca: 0x4a5a7a, sapato: 0xf2f0ea } },
  fielC: { arred: 1.5, adulto: true, pele: "escura", semente: 355, cabelo: { estilo: "cacheado", cor: [0x1e1410] }, roupa: { tronco: 0x7ab88a, calca: 0x3a3a48, sapato: 0x2a2a2a } },
  fielD: { arred: 1.5, adulto: true, pele: "clara", semente: 356, oculos: 0x5a4a3a, cabelo: { estilo: "curto", cor: [0xdcd8d0, 0xc8c4bc] }, sobrancelha: 0xc0b8b0, roupa: { tronco: 0xa87ac8, calca: 0x4a4a5a, sapato: 0x5a4a3a } },
  fielE: { arred: 1.5, adulto: true, pele: "media", semente: 357, cabelo: { estilo: "longo", cor: [0xc8934a, 0xb5823a] }, roupa: { tronco: 0xf2ece2, calca: 0x6a7aa0, sapato: 0xffffff } },
  fielF: { arred: 1.5, adulto: true, pele: "media", semente: 358, cabelo: { estilo: "curto", cor: [0x1e1612] }, barba: [0x1e1612], roupa: { tronco: 0xc8604a, calca: 0x3a4a5a, sapato: 0x3a2a1a } },
  cantoraIgreja: { arred: 1.5, adulto: true, pele: "morena", semente: 359, cabelo: { estilo: "volumoso", cor: [0x2a1d16, 0x3a2618] }, roupa: { tronco: 0xf2ece2, calca: 0x2a2a3a, sapato: 0x2a2a2a }, expr: { smile: 0.5 } },
  fariseuElam: { arred: 1.5, adulto: true, pele: "media", semente: 360, cabelo: { estilo: "veu" }, veu: 0xf2ead0, barba: [0x2a1d16, 0x3a2618], roupa: { tunica: true, tronco: 0x2f4f9f, colete: 0xf2ead0, faixa: 0xe8c04a, cinto: 0xe8c04a, sandalia: 0x7a4a26 }, expr: { smile: 0.5 } },
  publicanoElam: { arred: 1.5, adulto: true, pele: "media", semente: 361, cabelo: { estilo: "curto", cor: [0x3a2618, 0x4a3020] }, barba: [0x3a2618], roupa: { tunica: true, tronco: 0x8a7a5a, colete: 0x5a4a3a, cinto: 0x3e2a18, sandalia: 0x5a3a20 } },
  judeuTemplo: { arred: 1.5, adulto: true, pele: "media", semente: 362, cabelo: { estilo: "veu" }, veu: 0xb89a6a, barba: [0xdcd8d0, 0xc8c4bc], roupa: { tunica: true, tronco: 0xd8c4a0, colete: 0x8a6a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } },
  centuriaoElam: { arred: 1.5, adulto: true, pele: "clara", semente: 363, cabelo: { estilo: "careca" }, barba: [0x3a2618, 0x4a3020], roupa: { tunica: true, tronco: 0xb02a2a, cinto: 0x5a3a20, sandalia: 0x6a4022 } },
  servoElam: { arred: 1.5, adulto: true, escala: 0.92, pele: "morena", semente: 364, cabelo: { estilo: "cacheado", cor: [0x1e1410] }, roupa: { tunica: true, tronco: 0xe8dcc0, cinto: 0x8a5a34, sandalia: 0x7a4a26 }, expr: { smile: 0.9 } },
  bebeElam: { arred: 1.7, escala: 0.46, pele: "clara", semente: 365, cabelo: { estilo: "careca" }, roupa: { tronco: 0xf2b88c, calca: 0xf2b88c, sapato: 0xf2b88c }, expr: { smile: 0.3, fechados: 1 } },
  // (29/dez) Elam 20 "I'm scared of Revelation": o SALVA-VIDAS da praia, o menino nadando longe, Noé e a família, o pai esperando em casa
  salvaVidas: { arred: 1.5, adulto: true, pele: "morena", semente: 401, cabelo: { estilo: "curto", cor: [0x2a1d16, 0x3a2618] }, roupa: { tronco: 0xe0302a, mangaCurta: true, calca: 0xf2c230, shorts: true, sapato: 0xc89a6a }, expr: { smile: 0.3 } },
  nadadorElam: { arred: 1.5, escala: 0.95, pele: "clara", semente: 402, cabelo: { estilo: "curto", cor: [0x8a5a30, 0x9a6a3a] }, roupa: { tronco: 0xf2b88c, calca: 0x2f8ad8, shorts: true, sapato: 0xf2b88c }, expr: { smile: 0.2 } },
  banhista1: { arred: 1.5, adulto: true, pele: "clara", semente: 403, cabelo: { estilo: "rabo", cor: [0xc8934a, 0xb5823a] }, roupa: { tronco: 0x3fc0b0, mangaCurta: true, calca: 0x3fc0b0, shorts: true, sapato: 0xf2b88c } },
  banhista2: { arred: 1.5, adulto: true, pele: "escura", semente: 404, cabelo: { estilo: "cacheado", cor: [0x1e1410] }, roupa: { tronco: 0x5a4a8a, mangaCurta: true, calca: 0xe8a04a, shorts: true, sapato: 0x6a4a3a } },
  noeElam: { arred: 1.5, adulto: true, pele: "media", semente: 405, cabelo: { estilo: "volumoso", cor: [0xd8d4cc, 0xc8c4bc] }, barba: [0xe0dcd4, 0xccc8c0], sobrancelha: 0xc0b8b0, roupa: { tunica: true, tronco: 0xc8a878, colete: 0x6a4a2a, cinto: 0x3e2a18, sandalia: 0x6a4a2a }, expr: { smile: 0.45 } },
  esposaNoe: { arred: 1.5, adulto: true, pele: "media", semente: 406, cabelo: { estilo: "veu" }, veu: 0x8a6a9a, roupa: { tunica: true, tronco: 0xe0d0b0, colete: 0x7a5a8a, cinto: 0x5a3a20, sandalia: 0x7a4a26 }, expr: { smile: 0.5 } },
  filhoNoe: { arred: 1.5, adulto: true, pele: "media", semente: 407, cabelo: { estilo: "cacheado", cor: [0x2a1d16] }, barba: [0x2a1d16], roupa: { tunica: true, tronco: 0x8a9a6a, cinto: 0x4a3420, sandalia: 0x6a4a2a } },
  vizinhoRi: { arred: 1.5, adulto: true, pele: "media", semente: 408, cabelo: { estilo: "veu" }, veu: 0xb05a3a, barba: [0x3a2618], roupa: { tunica: true, tronco: 0xc87a4a, cinto: 0x5a3a20, sandalia: 0x7a4a26 }, expr: { smile: 0.8 } },
  vizinhaRi: { arred: 1.5, adulto: true, pele: "media", semente: 409, cabelo: { estilo: "veu" }, veu: 0x4a8a7a, roupa: { tunica: true, tronco: 0xe8d8b0, colete: 0x3a7a6a, cinto: 0x5a3a20, sandalia: 0x7a4a26 }, expr: { smile: 0.8 } },
  paiCasa: { arred: 1.5, adulto: true, pele: "clara", semente: 410, cabelo: { estilo: "curto", cor: [0xb8b4ac, 0xa8a49c] }, barba: [0xc8c4bc, 0xb8b4ac], roupa: { tronco: 0x8a5a3a, calca: 0x4a4a5a, sapato: 0x4a3020 }, expr: { smile: 0.55 } },
  filhoElam: { arred: 1.5, escala: 0.9, pele: "escura", semente: 307, cabelo: { estilo: "cacheado", cor: [0x1e1612, 0x2a1d16] }, roupa: { tronco: 0xd85a5a, calca: 0x3a4a7a, sapato: 0xffffff } },
});

export function criar(THREE, kit, nome, extra = {}) {
  const f = FIGURINOS[nome];
  if (!f) throw new Error("Figurino desconhecido: " + nome);
  return boneco(THREE, kit, { ...f, ...extra });
}
