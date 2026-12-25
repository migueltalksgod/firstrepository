// Personagem: Miguel
// Visual canônico (brief): moletom amarelo, calça azul-escura, cabelo castanho
// cacheado em voxels, rosto quase quadrado, olhos/sobrancelhas retangulares,
// boca mínima em blocos (sorriso em "W").
//
// Este arquivo exporta:
//   perfil      -> nome, cores e VOZ (lido pelo compilador de episódios em Node)
//   construir() -> monta o boneco em Three.js (usado no navegador)

export const perfil = {
  id: "miguel",
  // 12/dez/2026: o personagem passou a se chamar ELAM (perfil novo do zero; "Miguel" virou meme ruim nos EUA).
  // O id interno continua "miguel" (engine); "Miguel" fica como apelido para os roteiros antigos ainda funcionarem.
  nome: "Elam",
  nomes: { pt: "Elam", en: "Elam" },
  aliases: ["Miguel"],
  corLegenda: "#FFC93C",
  // Etiqueta do nome na legenda (aprovado pelo usuário): fundo azul + texto branco.
  etiqueta: { fundo: "#2F7BEB", texto: "#FFFFFF" },
  // Voz jovem: mistura de duas vozes Kokoro pt-BR + leve subida de tom.
  // Voz do ElevenLabs (escolhida pelo usuário).
  voz: {
    provedor: "elevenlabs",
    voice_id: "VCgLBmBjldJmfphyB8sZ",
    modelo: "eleven_multilingual_v2",
    idioma: "pt",
    estabilidade: 0.6, // base; cada fala pode ajustar com [voz: ...] no roteiro
    similaridade: 0.8,
    estilo: 0.25,
    velocidade: 0.9, // um pouco mais lento que o normal (1.0)
    lang: "pt-br",
  },
  // Reserva offline (Kokoro), usada se trocar provedor por "kokoro":
  vozKokoro: {
    mistura: [["pm_alex", 0.3], ["pf_dora", 0.7]],
    lang: "pt-br",
    velocidade: 1.0,
    tom: 1.28, // >1 mais agudo (e trato vocal menor = soa mais novo). Alvo ~220 Hz, como a referência
    efeitos: "highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=2",
  },
  tipo: "corpo", // tem corpo visível em cena
  lipsync: false, // boca NÃO acompanha a fala; só muda com as expressões
};

const COR = {
  pele: 0xf2b88c,
  peleSombra: 0xe3a273,
  moletom: 0xf6b52b,
  moletomEscuro: 0xe39b1a,
  calca: 0x2c3f9c,
  tenis: 0xece4ec,
  sola: 0xb8aebb,
  cordao: 0xf7f2ea,
  olho: 0x121016,
  brilho: 0xffffff,
  sobrancelha: 0x6a3519,
  boca: 0x8a3524,
  bocaDentro: 0x5a1b14,
  cabelo: [0x6e3b1f, 0x7c4526, 0x5e2f16, 0x8a512c, 0x734022],
  rubor: 0xff8a8a,
};

// Sentado com as pernas ESTICADAS para frente (levemente inclinadas para baixo).
// coxa: inclinação da perna; joelho = -90° deixa a canela alinhada com a coxa.
// piscada do Elam: mais frequente que a do Miguel e às vezes dupla (pisca-pisca)
function piscarElam(t) {
  const per = 2.6, n = Math.floor(t / per);
  const h = (k) => { const x = Math.sin(k * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
  const off = h(n) * 1.2, local = t - n * per - off;
  const um = (l) => (l < 0 || l > 0.1 ? 0 : Math.sin((l / 0.1) * Math.PI));
  return Math.max(um(local), h(n + 0.5) > 0.6 ? um(local - 0.24) : 0);
}
const PERNA_ESTICADA = { coxa: 0.32, joelho: -Math.PI / 2 };
const PERNA_JOELHOS = { coxa: 0.05, joelho: 0 }; // (20/dez) `sentado: joelhos`: coxa reta pra frente, canela descendo, pés no chão

// 12/dez/2026 — VARIANTES do ELAM (perfil novo): um menino um pouco mais ARREDONDADO que o Miguel.
// Em teste: window.ELAM_BONECO = "a" | "b" | "c" (sem variante = o Miguel original).
const VARIANTES = {
  a: { arred: 1.4, escala: 1.18, cabelo: "lado", cores: { moletom: 0x2f4f8f, moletomEscuro: 0x263f74, calca: 0xc9b48a, tenis: 0xf4f0ea, sola: 0x2f4f8f, cordao: 0xf7f2ea,
       cabelo: [0x3a2416, 0x3f2818, 0x352012], sobrancelha: 0x3a2416, pele: 0xf0b58a, peleSombra: 0xdf9d6f } },
  b: { arred: 1.4, escala: 1.18, cabelo: "espetado", cores: { moletom: 0x3f8f5a, moletomEscuro: 0x33764a, calca: 0x4a4a58, tenis: 0xf4f0ea, sola: 0xe0b040,
       cabelo: [0x141216, 0x18161b, 0x100e12], sobrancelha: 0x141216, pele: 0xc68a5e, peleSombra: 0xb0764c } },
  c: { arred: 1.4, escala: 1.18, cabelo: "bagcheio3", cores: { moletom: 0x8a6ad0, moletomEscuro: 0x7356b8, calca: 0x2c3f7c, tenis: 0xf4f0ea, sola: 0xcfc6d8,
       cabelo: [0xc8944a, 0xd0a058, 0xbf8a42], sobrancelha: 0xa8743a, pele: 0xf6c49e, peleSombra: 0xe8ad84 } },
  // (20/dez, TESTE) "d": rosto ABERTO que funciona de frente — cabeça mais larga, testa livre (cabelo só no topo, sem franja),
  // olhos altos e mais separados com brilho grande, sobrancelhas finas e compridas lá em cima, boquinha pequena, tronco mais curto.
  // Mesmas cores do Elam (cabelo mel, moletom lilás). `boneco: d` no roteiro (window.ELAM_BONECO = "d").
  d: { arred: 1.5, escala: 1.18, cabelo: "topo", rosto: "aberto", cores: { moletom: 0x8a6ad0, moletomEscuro: 0x7356b8, calca: 0x2c3f7c, tenis: 0xf4f0ea, sola: 0xcfc6d8,
       cabelo: [0xc8944a, 0xd0a058, 0xbf8a42], sobrancelha: 0x8a5a2a, pele: 0xf6c49e, peleSombra: 0xe8ad84, olho: 0x2a201c } },
};
let C = COR;

export function construir(THREE, kit) {
  // 12/dez/2026: o usuário escolheu a variante C para o ELAM (perfil novo) → padrão. "miguel" = visual original.
  const VAR = VARIANTES[(typeof window !== "undefined" && window.ELAM_BONECO) || "c"] || null;
  C = VAR ? { ...COR, ...VAR.cores } : COR;
  const COR_CAB = { mel: [0xc8944a, 0xd0a058, 0xbf8a42], claro: [0xe0b868, 0xe8c478, 0xd6ad5c], escuro: [0xa8743a, 0xb07c40, 0x9a6a34], ruivo: [0xc0703a, 0xc87a42, 0xb46434], cobre: [0xdc7c2c, 0xe28532, 0xd47428] };
  // (13/dez) cor do moletom do Elam em teste: window.ELAM_MOLETOM (o céu roxo "clássico" pede uma cor que contraste com violeta)
  const COR_MOL = { lilas: [0x8a6ad0, 0x7356b8], verdeagua: [0x3fb8a8, 0x2f9a8c], laranja: [0xf08a3c, 0xd8742a], vermelho: [0xd8553f, 0xbc4532],
    verde: [0x5fae5a, 0x4c9448], celeste: [0x5aa8e8, 0x468ccc], creme: [0xf2ead8, 0xd9cfba], mostarda: [0xd9a62e, 0xbf8f22], roxo: [0x7a3fd8, 0x6532b8] };
  if (VAR && typeof window !== "undefined" && window.ELAM_MOLETOM && COR_MOL[window.ELAM_MOLETOM]) C = { ...C, moletom: COR_MOL[window.ELAM_MOLETOM][0], moletomEscuro: COR_MOL[window.ELAM_MOLETOM][1] };
  if (VAR && typeof window !== "undefined" && window.ELAM_CABELO_COR && COR_CAB[window.ELAM_CABELO_COR]) C = { ...C, cabelo: COR_CAB[window.ELAM_CABELO_COR] };
  // (19/dez) VISUAL V2 do Elam (sugestões aprovadas p/ teste; `visual: v2` no roteiro): boca maior e mais clara, 2º brilho
  // nos olhos sempre, estrelinha no peito, tênis cinza-quente, bochecha rosada leve fixa
  const V2 = !!VAR && typeof window !== "undefined" && window.ELAM_VISUAL === "v2";
  if (V2) C = { ...C, boca: 0xb84a44, bocaDentro: 0x7a2420, tenis: 0xddd3cb, sola: 0xb7aab4 };
  const ARRED = VAR ? VAR.arred : 1;
  const ESTILO = VAR ? ((typeof window !== "undefined" && window.ELAM_CABELO) || VAR.cabelo) : "cacheado";
  // o raio do roundedBox é relativo ao cubo unitário (antes de escalar): até ~0.4 fica bem redondinho
  const box = (sx, sy, sz, c, o = {}) => kit.box(sx, sy, sz, c, { ...o, radius: VAR ? Math.min(0.4, (o.radius ?? 0.04) * ARRED) : o.radius });
  const { Batch, rng, jitter, mat } = kit;
  const root = new THREE.Group();
  root.name = "miguel";

  // ---------------- quadril / pernas (sentado) ----------------
  const quadril = new THREE.Group();
  root.add(quadril);
  const pernas = [];
  for (const lado of [1, -1]) {
    const coxa = new THREE.Group();
    coxa.position.set(0.22 * lado, 0.17, 0.02);
    quadril.add(coxa);
    const c = box(0.38, 0.33, 0.66, C.calca, { radius: 0.06 });
    c.position.set(0, 0, 0.3);
    coxa.add(c);
    const joelho = new THREE.Group();
    joelho.position.set(0, -0.02, 0.6);
    coxa.add(joelho);
    const canela = box(0.36, 0.5, 0.36, C.calca, { radius: 0.06 });
    canela.position.set(0, -0.26, 0);
    joelho.add(canela);
    const tenis = box(0.42, 0.24, 0.56, C.tenis, { radius: 0.07 });
    tenis.position.set(0, -0.6, 0.07);
    joelho.add(tenis);
    const sola = box(0.44, 0.07, 0.58, C.sola, { radius: 0.03 });
    sola.position.set(0, -0.73, 0.07);
    joelho.add(sola);
    pernas.push({ coxa, joelho, lado, c, canela, tenis, sola });
  }

  // ---------------- tronco (moletom) ----------------
  const tronco = new THREE.Group();
  tronco.position.set(0, 0.05, -0.05);
  quadril.add(tronco);
  const corpo = box(0.92, 0.84, 0.52, C.moletom, { radius: 0.08 });
  corpo.position.set(0, 0.42, 0);
  tronco.add(corpo);
  const barra = box(0.94, 0.1, 0.54, C.moletomEscuro, { radius: 0.04 });
  barra.position.set(0, 0.05, 0);
  tronco.add(barra);
  if (V2) { // estrelinha bordada no peito (lado esquerdo dele)
    const est = new THREE.Shape(); for (let k = 0; k < 10; k++) { const ang = Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 0.045 : 0.1; k ? est.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : est.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
    const estM = new THREE.Mesh(new THREE.ExtrudeGeometry(est, { depth: 0.02, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }),
      new THREE.MeshStandardMaterial({ color: 0xffd35a, emissive: 0x6a4a10, emissiveIntensity: 0.35, roughness: 0.6 }));
    estM.position.set(0.26, 0.62, 0.265); tronco.add(estM);
  }
  const bolso = box(0.52, 0.2, 0.04, C.moletomEscuro, { radius: 0.03 });
  bolso.position.set(0, 0.26, 0.26);
  tronco.add(bolso);
  // capuz (atrás do pescoço) e gola em V
  const capuz = box(0.74, 0.26, 0.3, C.moletom, { radius: 0.08 });
  capuz.position.set(0, 0.84, -0.17);
  tronco.add(capuz);
  for (const lado of [1, -1]) {
    const gola = box(0.2, 0.12, 0.2, C.moletom, { radius: 0.05 });
    gola.position.set(0.22 * lado, 0.86, 0.08);
    gola.rotation.z = 0.25 * lado;
    tronco.add(gola);
    const cordao = box(0.05, 0.3, 0.04, C.cordao, { radius: 0.015 });
    cordao.position.set(0.1 * lado, 0.64, 0.27);
    tronco.add(cordao);
  }
  const pescoco = box(0.3, 0.14, 0.26, C.peleSombra, { radius: 0.04 });
  pescoco.position.set(0, 0.88, 0);
  tronco.add(pescoco);

  // ---------------- braços ----------------
  const bracos = [];
  for (const lado of [1, -1]) {
    const ombro = new THREE.Group();
    ombro.position.set(0.56 * lado, 0.74, 0);
    tronco.add(ombro);
    const manga = box(0.3, 0.46, 0.32, C.moletom, { radius: 0.07 });
    manga.position.set(0, -0.17, 0);
    ombro.add(manga);
    const cotovelo = new THREE.Group();
    cotovelo.position.set(0, -0.38, 0);
    ombro.add(cotovelo);
    const ante = box(0.29, 0.3, 0.31, C.moletom, { radius: 0.07 });
    ante.position.set(0, -0.12, 0);
    cotovelo.add(ante);
    const punho = box(0.31, 0.08, 0.33, C.moletomEscuro, { radius: 0.03 });
    punho.position.set(0, -0.27, 0);
    cotovelo.add(punho);
    const mao = box(0.27, 0.24, 0.27, C.pele, { radius: 0.06 });
    mao.position.set(0, -0.42, 0);
    cotovelo.add(mao);
    bracos.push({ ombro, cotovelo, lado, mao });
  }

  // ---------------- cabeça ----------------
  const pescocoPivo = new THREE.Group();
  pescocoPivo.position.set(0, 0.92, 0);
  tronco.add(pescocoPivo);
  const cabeca = new THREE.Group();
  // ordem YXZ: virar (yaw) e olhar para cima (pitch) NÃO inclinam a cabeça para o lado
  cabeca.rotation.order = "YXZ";
  pescocoPivo.add(cabeca);
  const ND = VAR?.rosto === "aberto"; // (20/dez) variante d: rosto aberto
  const HW = ND ? 1.12 : 1.0, HH = ND ? 1.0 : 1.04, HD = 0.96;
  const cranio = box(HW, HH, HD, C.pele, { radius: 0.07 });
  cranio.position.set(0, HH / 2, 0);
  cabeca.add(cranio);
  for (const lado of [1, -1]) {
    const orelha = box(0.07, 0.18, 0.14, C.peleSombra, { radius: 0.02 });
    orelha.position.set((HW / 2 + 0.02) * lado, HH * 0.47, -0.02);
    cabeca.add(orelha);
  }

  // cabelo cacheado em voxels (determinístico)
  const r = rng(20261201);
  const cabelo = new Batch({ radius: ESTILO === "fofo" ? 0.075 : ESTILO === "cacheado" ? 0.035 : 0.06, roughness: 0.9 });
  const v = 0.17;
  const topo = HH;
  const cor = () => C.cabelo[Math.floor(r() * C.cabelo.length)];
  if (!VAR) {
  // topo: várias camadas irregulares
  for (let x = -HW / 2 - 0.04; x <= HW / 2 + 0.05; x += v * 0.82)
    for (let z = -HD / 2 - 0.06; z <= HD / 2 + 0.02; z += v * 0.82) {
      const alt = ESTILO === "curto" ? 1 : ESTILO === "ondulado" ? 1 + Math.floor(r() * 1.6) : 1 + Math.floor(r() * 2.4) + (Math.abs(x) < 0.3 && z < 0.2 ? 1 : 0);
      for (let k = 0; k < alt; k++) {
        const s = v * (ESTILO === "fofo" ? 1.25 + r() * 0.35 : 0.95 + r() * 0.45);
        cabelo.cube(x + (r() - 0.5) * 0.05, topo + 0.02 + k * v * 0.7 + (r() - 0.5) * 0.05, z + (r() - 0.5) * 0.05, s, cor());
      }
    }
  // nuca e laterais
  for (let y = topo; y > HH * 0.25; y -= v * 0.8)
    for (let x = -HW / 2; x <= HW / 2 + 0.01; x += v * 0.8) {
      const s = v * (0.95 + r() * 0.4);
      cabelo.cube(x + (r() - 0.5) * 0.04, y, -HD / 2 - 0.05 - r() * 0.05, s, cor());
    }
  for (const lado of [1, -1])
    for (let y = topo; y > HH * (0.58 + 0.0); y -= v * 0.8)
      for (let z = -HD / 2; z <= HD / 2 - 0.16; z += v * 0.8) {
        const desce = z > 0.1 ? 0.12 : 0; // costeleta mais curta na frente
        if (y < HH * 0.62 + desce) continue;
        const s = v * (0.95 + r() * 0.4);
        cabelo.cube((HW / 2 + 0.05 + r() * 0.05) * lado, y, z + (r() - 0.5) * 0.04, s, cor());
      }
  // franja: tufos caindo sobre a testa
  for (let x = -HW / 2 + 0.02; x <= HW / 2 - 0.02; x += v * 0.72) {
    const borda = Math.abs(x) > 0.3 ? 0.05 : 0;
    const comp = 1 + Math.floor(r() * 2);
    for (let k = 0; k < comp; k++) {
      const s = v * (0.9 + r() * 0.4);
      cabelo.cube(x + (r() - 0.5) * 0.05, HH * 0.94 - k * v * 0.75 - borda - r() * 0.05, HD / 2 + 0.03 + r() * 0.05, s, cor());
    }
  }
  } else {
    // ELAM: cabelo CURTO e simples, em poucos blocos grandes (estrutura da referência, penteados nossos)
    const W2 = HW + 0.08, D2 = HD + 0.08;
    if (ESTILO !== "topo") { // (20/dez) o "topo" (variante d) não usa a calota/laterais comuns (viravam uma tampa)
    cabelo.add(0, topo + 0.07, -0.01, W2, 0.16, D2, cor());                    // calota
    cabelo.add(0, HH * 0.72, -HD / 2 - 0.05, W2, HH * 0.5, 0.12, cor());       // nuca
    for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.04) * lado, HH * 0.84, -0.12, 0.1, HH * 0.3, HD * 0.62, cor()); // laterais
    }
    if (ESTILO === "lado") { // repartido de lado, franja caindo em diagonal
      for (const [x, y, w, h] of [[-0.3, 0.93, 0.42, 0.2], [0.0, 0.95, 0.3, 0.16], [0.22, 0.97, 0.2, 0.12]]) cabelo.add(x, HH * y, HD / 2 + 0.04, w, h, 0.1, cor());
      cabelo.add(-0.1, topo + 0.17, 0.12, 0.6, 0.08, 0.5, cor());
    } else if (ESTILO === "espetado") { // pontinhas pra cima
      for (const [x, z, h, rz] of [[-0.28, 0.1, 0.18, 0.25], [-0.08, 0.2, 0.22, -0.1], [0.12, 0.12, 0.2, 0.15], [0.3, 0.0, 0.16, -0.3], [0.0, -0.18, 0.17, 0.05]]) cabelo.add(x, topo + 0.15 + h / 2, z, 0.17, h, 0.17, cor());
      cabelo.add(0, HH * 0.95, HD / 2 + 0.04, W2 * 0.85, 0.12, 0.1, cor());
    } else if (ESTILO === "franja") { // franja reta, estilo tigelinha
      cabelo.add(0, HH * 0.9, HD / 2 + 0.04, W2, 0.2, 0.12, cor());
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.04) * lado, HH * 0.74, 0.2, 0.1, HH * 0.22, 0.3, cor());
    } else if (ESTILO === "topete") { // topete: volume levantado na frente
      cabelo.add(0.05, topo + 0.2, 0.22, 0.86, 0.26, 0.42, cor());
      cabelo.add(0.12, topo + 0.34, 0.3, 0.6, 0.16, 0.3, cor());
      cabelo.add(0, HH * 0.97, HD / 2 + 0.03, W2 * 0.9, 0.1, 0.08, cor());
    } else if (ESTILO === "baguncado") { // bagunçado: mechas em alturas diferentes e caindo na testa
      for (const [x, z, h] of [[-0.3, 0.2, 0.16], [-0.05, 0.28, 0.24], [0.22, 0.18, 0.18], [0.34, -0.1, 0.14], [-0.2, -0.15, 0.2], [0.08, -0.05, 0.26]])
        cabelo.add(x, topo + 0.12 + h / 2, z, 0.3, h, 0.3, cor());
      for (const [x, y, w, h] of [[-0.33, 0.9, 0.24, 0.24], [-0.08, 0.93, 0.22, 0.18], [0.16, 0.88, 0.2, 0.28], [0.36, 0.94, 0.16, 0.14]])
        cabelo.add(x, HH * y, HD / 2 + 0.04, w, h, 0.1, cor());
    } else if (ESTILO === "ondulado") { // ondulado/fofo: calombos macios no topo e franja em ondas
      for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++)
        cabelo.add(i * 0.32, topo + 0.16 + ((i + k + 2) % 2) * 0.06, k * 0.3, 0.36, 0.22, 0.36, cor());
      for (const [x, y, h] of [[-0.36, 0.9, 0.22], [-0.12, 0.88, 0.26], [0.12, 0.9, 0.22], [0.36, 0.88, 0.26]])
        cabelo.add(x, HH * y, HD / 2 + 0.05, 0.25, h, 0.12, cor());
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.07) * lado, HH * 0.78, 0.05, 0.14, HH * 0.34, 0.5, cor());
    } else if (ESTILO === "cortina") { // repartido no meio, caindo para os lados
      cabelo.add(0, topo + 0.14, 0.05, W2 * 0.95, 0.12, D2 * 0.85, cor());
      for (const lado of [1, -1]) {
        cabelo.add(0.26 * lado, HH * 0.88, HD / 2 + 0.04, 0.42, 0.24, 0.1, cor());
        cabelo.add(0.43 * lado, HH * 0.78, HD / 2 + 0.02, 0.16, 0.26, 0.12, cor());
      }
    } else if (ESTILO === "perfil") { // (19/dez) como na FOTO DE PERFIL do Instagram: cabelo cheio de blocos grandes, volume
      // saindo pelos lados e pelo topo, franja em degraus caindo na testa
      const rr = rng(4242), S = 0.25;
      cabelo.add(0, topo + 0.05, -0.02, W2 + 0.06, 0.2, D2 + 0.06, cor());                                   // casco cheio
      const yB = HH * 0.5, hL = topo + 0.1 - yB;
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.07) * lado, yB + hL / 2, -0.04, 0.16, hL, D2, cor());
      cabelo.add(0, HH * 0.45 + (topo + 0.1 - HH * 0.45) / 2, -HD / 2 - 0.07, W2 + 0.06, topo + 0.1 - HH * 0.45, 0.16, cor());
      // volume: blocos grandes numa "nuvem" elíptica em volta da parte de cima da cabeça
      const cx = 0, cy = HH * 0.74, cz = -0.05, ax = HW / 2 + 0.27, ay = 0.62, az = HD / 2 + 0.22;
      for (let x = -ax; x <= ax + 0.01; x += S * 0.78) for (let y = HH * 0.3; y <= cy + ay + 0.01; y += S * 0.78) for (let z = -az; z <= az + 0.01; z += S * 0.78) {
        const d = Math.hypot((x - cx) / ax, (y - cy) / ay, (z - cz) / az);
        if (d > 1.0 || d < 0.8) continue;
        if (z > HD / 2 - 0.16 && y < topo + 0.02 && Math.abs(x) < HW / 2 + 0.02) continue; // não cobre o rosto
        if (y < HH * 0.42 && z > 0.05) continue;                               // laterais descem até a bochecha
        const s2 = S * (1.0 + rr() * 0.1);
        cabelo.add(x + (rr() - 0.5) * 0.015, y + (rr() - 0.5) * 0.015, z + (rr() - 0.5) * 0.015, s2, s2, s2, cor());
      }
      // franja em degraus (comprimentos alternados, como na foto)
      const fr = [[-0.42, 0.3], [-0.24, 0.4], [-0.06, 0.3], [0.12, 0.42], [0.3, 0.32], [0.46, 0.38]];
      for (const [x, h] of fr) cabelo.add(x, topo - h / 2 + 0.06, HD / 2 + 0.07, 0.19, h, 0.2, cor());
      cabelo.add(0, topo + 0.04, HD / 2 + 0.02, W2 + 0.04, 0.16, 0.18, cor());
    } else if (ESTILO.startsWith("bagcheio")) { // o BAGUNÇADO escolhido (nº 5), agora PREENCHIDO: casco fechado + mechas por cima, sem falhas
      const curto = ESTILO === "bagcheio3", sim = ESTILO === "bagcheio2";
      const B = 0.14, F = 0.12, k = curto ? 0.65 : 1;
      cabelo.add(0, topo + B / 2 - 0.02, -0.01, W2 + 0.02, B, D2 + 0.02, cor());                          // calota cheia
      cabelo.add(0, topo - F / 2 + 0.02, HD / 2 + 0.04, W2 + 0.02, F, 0.12, cor());                       // faixa da testa contínua
      const yBaixo = HH * 0.56, yAlto = topo + B * 0.6, hL = yAlto - yBaixo;
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.05) * lado, yBaixo + hL / 2, -0.02, 0.13, hL, D2 + 0.02, cor());
      cabelo.add(0, HH * 0.5 + (yAlto - HH * 0.5) / 2, -HD / 2 - 0.05, W2 + 0.02, yAlto - HH * 0.5, 0.13, cor());
      // mechas bagunçadas no topo (as mesmas do nº 5), assentadas na calota
      const topoM = sim ? [[-0.3, 0.18, 0.2], [0.3, 0.18, 0.2], [-0.1, 0.26, 0.26], [0.1, 0.26, 0.26], [-0.22, -0.14, 0.2], [0.22, -0.14, 0.2], [0, 0.02, 0.28]]
                        : [[-0.3, 0.2, 0.16], [-0.05, 0.28, 0.24], [0.22, 0.18, 0.18], [0.34, -0.1, 0.14], [-0.2, -0.15, 0.2], [0.08, -0.05, 0.26], [-0.34, -0.05, 0.14], [0.2, -0.28, 0.16]];
      for (const [x, z, h] of topoM) cabelo.add(x, topo + B - 0.04 + (h * k) / 2, z, 0.3, h * k + 0.04, 0.3, cor());
      // franja bagunçada colada na faixa (pontas de comprimentos diferentes, sem buracos entre elas)
      const fr = sim ? [0.18, 0.26, 0.2, 0.2, 0.26, 0.18] : [0.22, 0.16, 0.26, 0.14, 0.24, 0.12];
      const wD = (W2 + 0.02) / fr.length;
      fr.forEach((h, i) => cabelo.add(-(W2 + 0.02) / 2 + wD * (i + 0.5), topo - F + 0.04 - (h * k) / 2, HD / 2 + 0.045, wD + 0.003, h * k + 0.04, 0.11, cor()));
    } else if (ESTILO.startsWith("cheio")) { // CHEIOS e simétricos (sem falhas): base contínua + franja dentada colada + textura no topo
      const VC = {
        cheio1: { base: 0.12, faixa: 0.12, dentes: [0.06, 0.09, 0.07, 0.09, 0.06], tex: 0.0 },               // curto liso
        cheio2: { base: 0.12, faixa: 0.12, dentes: [0.08, 0.12, 0.1, 0.12, 0.08], tex: 0.06 },               // curto texturizado
        cheio3: { base: 0.16, faixa: 0.14, dentes: [0.16, 0.24, 0.2, 0.24, 0.16], tex: 0.09 },               // médio, franja dentada
        cheio4: { base: 0.16, faixa: 0.14, dentes: [0.26, 0.22, 0.18, 0.13, 0.08], tex: 0.09 },              // médio, franja caindo de lado
        cheio5: { base: 0.2, faixa: 0.16, dentes: [0.14, 0.2, 0.17, 0.2, 0.14], tex: 0.14 },                 // mais volume, arredondado
        cheio6: { base: 0.12, faixa: 0.1, dentes: [0.1, 0.14, 0.12, 0.14, 0.1], tex: 0.1, pontas: true },    // curto com pontinhas
        cheio7: { base: 0.14, faixa: 0.18, dentes: [0.05, 0.05, 0.05, 0.05, 0.05], tex: 0.08 },              // franja reta curta + topo texturizado
        cheio8: { base: 0.08, faixa: 0.08, dentes: [0.04, 0.07, 0.05, 0.07, 0.04], tex: 0.03 },              // bem curtinho
        cheio9: { base: 0.16, faixa: 0.14, dentes: [0.12, 0.16, 0.12, 0.16, 0.12, 0.16], tex: 0,              // cachinhos cheios
          extra: (b, c, o) => { for (let i = -2; i <= 2; i++) for (let k = -2; k <= 2; k++) b.add(i * 0.2, o.topo + o.B + 0.04 + ((i + k + 4) % 2) * 0.04, k * 0.19, 0.22, 0.2, 0.22, c()); } },
        cheio10: { base: 0.16, faixa: 0.1, dentes: [0.05, 0.06, 0.05, 0.06, 0.05], tex: 0.05,                // topete cheio
          extra: (b, c, o) => { b.add(0, o.topo + o.B + 0.1, 0.22, o.W2 * 0.85, 0.24, 0.46, c()); b.add(0, o.topo + o.B + 0.22, 0.32, o.W2 * 0.65, 0.14, 0.3, c()); } },
        cheio11: { base: 0.14, faixa: 0.14, dentes: [0.3, 0.26, 0.2, 0.14, 0.08, 0.05], tex: 0.05,           // repartido de lado, cheio
          extra: (b, c, o) => { b.add(-0.2, o.topo + o.B + 0.06, 0.05, o.W2 * 0.6, 0.12, o.D2 * 0.9, c()); } },
        cheio12: { base: 0.2, faixa: 0.2, dentes: [0.08, 0.08, 0.08, 0.08, 0.08], tex: 0.0,                  // tigelinha moderna, arredondada
          extra: (b, c, o) => { b.add(0, o.topo + o.B + 0.03, 0, o.W2 * 0.92, 0.08, o.D2 * 0.92, c()); } },
      }[ESTILO] || {};
      const B = VC.base || 0.14, F = VC.faixa || 0.12;
      cabelo.add(0, topo + B / 2 - 0.02, -0.01, W2 + 0.02, B, D2 + 0.02, cor());                     // calota cheia
      cabelo.add(0, topo - F / 2 + 0.02, HD / 2 + 0.04, W2 + 0.02, F, 0.12, cor());                  // faixa contínua na testa
      const nD = VC.dentes.length, wD = (W2 + 0.02) / nD;
      VC.dentes.forEach((h, i) => cabelo.add(-(W2 + 0.02) / 2 + wD * (i + 0.5), topo - F + 0.04 - h / 2, HD / 2 + 0.045, wD + 0.002, h + 0.04, 0.11, cor()));
      if (VC.tex) for (let i = -2; i <= 2; i++) for (let k = -2; k <= 2; k++) {                       // textura simétrica no topo
        const h = VC.tex * (0.7 + 0.3 * ((Math.abs(i) + Math.abs(k)) % 2)) * (VC.pontas ? 1.4 : 1);
        const w = VC.pontas ? 0.15 : 0.23;
        cabelo.add(i * 0.21, topo + B - 0.02 + h / 2, k * 0.2, w, h, w, cor());
      }
      // casco fechado: laterais e nuca cobrindo do topo até a altura da orelha, SEM aberturas (não aparece a cabeça)
      const yBaixo = HH * 0.56, yAlto = topo + B * 0.6, hL = yAlto - yBaixo;
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.05) * lado, yBaixo + hL / 2, -0.02, 0.13, hL, D2 + 0.02, cor());
      cabelo.add(0, HH * 0.5 + (yAlto - HH * 0.5) / 2, -HD / 2 - 0.05, W2 + 0.02, yAlto - HH * 0.5, 0.13, cor());
      if (VC.extra) VC.extra(cabelo, cor, { W2, D2, B, F, topo });
    } else if (ESTILO.startsWith("bag")) { // variações do BAGUNÇADO (escolhido): topo, franja e direção diferentes
      const VB = {
        bag1: { topo: [[-0.3, 0.2, 0.12], [-0.05, 0.28, 0.16], [0.22, 0.18, 0.13], [0.3, -0.12, 0.1], [-0.2, -0.15, 0.14], [0.06, -0.05, 0.18]],
                franja: [[-0.33, 0.9, 0.24, 0.24], [-0.08, 0.93, 0.22, 0.18], [0.16, 0.88, 0.2, 0.28], [0.36, 0.94, 0.16, 0.14]] }, // mais baixo
        bag2: { topo: [[-0.3, 0.2, 0.24], [-0.05, 0.28, 0.32], [0.22, 0.18, 0.26], [0.34, -0.1, 0.2], [-0.2, -0.15, 0.28], [0.08, -0.05, 0.36]],
                franja: [[-0.33, 0.9, 0.24, 0.24], [-0.08, 0.93, 0.22, 0.18], [0.16, 0.88, 0.2, 0.28], [0.36, 0.94, 0.16, 0.14]] }, // mais volume
        bag3: { topo: [[-0.3, 0.2, 0.16], [-0.05, 0.28, 0.24], [0.22, 0.18, 0.18], [0.34, -0.1, 0.14], [-0.2, -0.15, 0.2], [0.08, -0.05, 0.26]],
                franja: [[-0.3, 0.86, 0.3, 0.34], [-0.02, 0.88, 0.26, 0.28], [0.24, 0.85, 0.26, 0.34]] }, // franja mais comprida
        bag4: { topo: [[-0.3, 0.2, 0.16], [-0.05, 0.28, 0.24], [0.22, 0.18, 0.18], [0.34, -0.1, 0.14], [-0.2, -0.15, 0.2], [0.08, -0.05, 0.26]],
                franja: [[-0.38, 0.88, 0.22, 0.3], [-0.16, 0.9, 0.24, 0.26], [0.06, 0.93, 0.2, 0.18]] }, // franja jogada pra um lado
        bag5: { topo: [[-0.3, 0.2, 0.16], [-0.05, 0.28, 0.24], [0.22, 0.18, 0.18], [0.34, -0.1, 0.14], [-0.2, -0.15, 0.2], [0.08, -0.05, 0.26]],
                franja: [[-0.25, 0.95, 0.2, 0.12], [0.05, 0.96, 0.24, 0.1], [0.3, 0.95, 0.2, 0.12]] }, // franja curtinha (testa à mostra)
        bag6: { topo: [[-0.34, 0.24, 0.2], [-0.12, 0.3, 0.26], [0.1, 0.3, 0.3], [0.3, 0.2, 0.22], [-0.25, 0.0, 0.24], [0.0, 0.05, 0.3], [0.25, 0.0, 0.22], [-0.15, -0.25, 0.18], [0.15, -0.25, 0.2]],
                franja: [[-0.33, 0.9, 0.24, 0.24], [-0.08, 0.93, 0.22, 0.18], [0.16, 0.88, 0.2, 0.28], [0.36, 0.94, 0.16, 0.14]] }, // mais mechas (bem bagunçado)
        bag7: { topo: [[-0.22, 0.1, 0.22], [0.0, 0.2, 0.3], [0.22, 0.1, 0.24], [0.0, -0.12, 0.26]],
                franja: [[-0.28, 0.9, 0.3, 0.24], [0.02, 0.92, 0.26, 0.2], [0.3, 0.9, 0.26, 0.24]] }, // mechas maiores, mais simples
        bag8: { topo: [[-0.3, 0.2, 0.16], [-0.05, 0.28, 0.24], [0.22, 0.18, 0.18], [0.34, -0.1, 0.14], [-0.2, -0.15, 0.2], [0.08, -0.05, 0.26]],
                franja: [[-0.33, 0.9, 0.24, 0.24], [-0.08, 0.93, 0.22, 0.18], [0.16, 0.88, 0.2, 0.28], [0.36, 0.94, 0.16, 0.14]], lados: true }, // com costeletas mais cheias
      }[ESTILO] || {};
      for (const [x, z, h] of VB.topo || []) cabelo.add(x, topo + 0.12 + h / 2, z, 0.3, h, 0.3, cor());
      for (const [x, y, w, h] of VB.franja || []) cabelo.add(x, HH * y, HD / 2 + 0.04, w, h, 0.1, cor());
      if (VB.lados) for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.07) * lado, HH * 0.76, 0.08, 0.14, HH * 0.36, 0.5, cor());
    } else if (ESTILO === "cachinhos") { // cachinhos pequenos por todo o topo
      for (let i = -2; i <= 2; i++) for (let k = -2; k <= 2; k++) cabelo.add(i * 0.2, topo + 0.12 + ((i * 7 + k * 3 + 10) % 3) * 0.035, k * 0.19, 0.2, 0.2, 0.2, cor());
      for (let i = -2; i <= 2; i++) cabelo.add(i * 0.2, HH * 0.92, HD / 2 + 0.04, 0.18, 0.18, 0.12, cor());
    } else if (ESTILO === "franjao") { // franja comprida caindo de lado sobre a testa
      cabelo.add(0, topo + 0.12, 0, W2, 0.1, D2 * 0.9, cor());
      cabelo.add(-0.12, HH * 0.86, HD / 2 + 0.05, 0.8, 0.3, 0.12, cor());
      cabelo.add(0.32, HH * 0.8, HD / 2 + 0.06, 0.22, 0.3, 0.1, cor());
    } else if (ESTILO === "crista") { // crista macia no meio, laterais curtas
      for (const [z, h] of [[0.3, 0.26], [0.1, 0.3], [-0.12, 0.26], [-0.32, 0.2]]) cabelo.add(0, topo + 0.12 + h / 2, z, 0.32, h, 0.22, cor());
    } else if (ESTILO === "arrepiado") { // pontas grandes estilo desenho
      for (const [x, z, h] of [[-0.32, 0.15, 0.3], [-0.1, 0.25, 0.36], [0.14, 0.2, 0.34], [0.34, 0.05, 0.28], [-0.2, -0.2, 0.3], [0.12, -0.18, 0.32]])
        cabelo.add(x, topo + 0.1 + h / 2, z, 0.2, h, 0.2, cor());
      cabelo.add(0, HH * 0.95, HD / 2 + 0.04, W2 * 0.9, 0.12, 0.1, cor());
    } else if (ESTILO === "cachos") { // cachos grandes e volumosos
      for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) cabelo.add(i * 0.36, topo + 0.2 + ((i + k + 2) % 2) * 0.08, k * 0.34, 0.42, 0.36, 0.42, cor());
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.1) * lado, HH * 0.8, -0.05, 0.24, 0.42, 0.62, cor());
      cabelo.add(0, HH * 0.9, HD / 2 + 0.08, W2 * 0.9, 0.22, 0.16, cor());
    } else if (ESTILO === "tigela") { // tigela arredondada com volume (capacete macio)
      cabelo.add(0, topo + 0.12, 0, W2 + 0.1, 0.26, D2 + 0.1, cor());
      cabelo.add(0, HH * 0.88, HD / 2 + 0.07, W2 + 0.1, 0.24, 0.14, cor());
      for (const lado of [1, -1]) cabelo.add((HW / 2 + 0.09) * lado, HH * 0.78, 0, 0.16, HH * 0.36, D2, cor());
    } else if (ESTILO === "penteado") { // penteado pra trás (topo mais comprido, laterais curtas)
      cabelo.add(0, topo + 0.18, 0.05, W2 * 0.82, 0.22, D2 * 0.95, cor());
      cabelo.add(0, topo + 0.24, 0.36, W2 * 0.78, 0.2, 0.2, cor());
    } else if (ESTILO === "lateral") { // onda grande jogada pro lado
      cabelo.add(-0.05, topo + 0.16, 0.05, W2, 0.2, D2 * 0.9, cor());
      cabelo.add(-0.3, topo + 0.2, 0.3, 0.5, 0.24, 0.36, cor());
      cabelo.add(0.3, HH * 0.93, HD / 2 + 0.05, 0.36, 0.2, 0.12, cor());
    } else if (ESTILO === "topo") { // (20/dez, variante d) só no TOPO da cabeça: testa livre, um topete pequeno
      cabelo.add(0, topo + 0.03, -0.08, W2 - 0.12, 0.1, D2 - 0.2, cor());                 // base fina, recuada (não parece tampa)
      for (const [x, z, h, w] of [[-0.24, 0.16, 0.2, 0.36], [0.04, 0.22, 0.28, 0.34], [0.3, 0.08, 0.18, 0.3], [-0.05, -0.18, 0.16, 0.5]])
        cabelo.add(x, topo + 0.05 + h / 2, z, w, h, 0.36, cor());                        // tufos macios, mais altos na frente
    } else if (ESTILO === "raspado") { // bem curtinho, rente
      cabelo.add(0, HH * 0.97, HD / 2 + 0.02, W2 * 0.92, 0.07, 0.05, cor());
    }
  }
  const cabeloMesh = cabelo.build();
  cabeca.add(cabeloMesh);
  // (25/dez) GORRO DE NATAL (window.ELAM_GORRO): faixa branca de pelúcia + cone vermelho caído pra trás + pompom
  if (typeof window !== "undefined" && window.ELAM_GORRO) {
    const gorro = new THREE.Group(); gorro.position.set(0, HH + 0.1, -0.02); cabeca.add(gorro);
    const branco = new THREE.MeshStandardMaterial({ color: 0xf6f3ee, roughness: 1 }), verm = new THREE.MeshStandardMaterial({ color: 0xd8262e, roughness: 0.75 });
    // (25/dez v3) gorrinho de Papai Noel normal: aba branca fofa, corpo vermelho macio que cobre a cabeça e a ponta caída de lado com pompom
    const faixa = box(HW + 0.2, 0.26, HD + 0.2, 0xf6f3ee, { material: branco, radius: 0.13 }); gorro.add(faixa);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.76, 0.55, 32), verm); base.position.y = 0.38; base.scale.set((HW + 0.08) / 1.4, 1, (HD + 0.08) / 1.4); base.castShadow = true; gorro.add(base);
    const dobra = new THREE.Group(); dobra.position.set(0, 0.64, 0); dobra.rotation.z = -0.9; gorro.add(dobra);   // a ponta tomba pro lado
    const ponta = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.44, 0.75, 28), verm); ponta.position.y = 0.32; ponta.castShadow = true; dobra.add(ponta);
    const junta = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 16), verm); junta.scale.set(1, 0.55, 0.95); dobra.add(junta);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), branco); pom.position.y = 0.72; dobra.add(pom);
  }

  // ---------------- rosto ----------------
  const rosto = new THREE.Group();
  rosto.position.set(0, HH * 0.43, HD / 2 + 0.005);
  cabeca.add(rosto);
  const matOlho = new THREE.MeshBasicMaterial({ color: ND ? C.olho : 0x0b0a0e }); // preto chapado, como nas referências
  const olhos = [];
  for (const lado of [1, -1]) {
    const g = new THREE.Group();
    g.position.set(0.2 * lado, 0, 0);
    rosto.add(g);
    const olho = box(0.17, 0.22, 0.03, C.olho, { material: matOlho, radius: 0.012, castShadow: false });
    g.add(olho);
    const brilho = box(0.06, 0.06, 0.02, C.brilho, { radius: 0.01, castShadow: false, emissive: 0x777777 });
    brilho.position.set(0.035, 0.05, 0.02);
    g.add(brilho);
    // olhos brilhando (e.shine): brilho grande + segundo brilho pequeno embaixo
    const brilho2 = box(0.035, 0.035, 0.02, C.brilho, { radius: 0.008, castShadow: false, emissive: 0x999999 });
    brilho2.position.set(-0.04, -0.055, 0.02);
    g.add(brilho2);
    // olhos felizes "^": duas barrinhas
    const arco = new THREE.Group();
    const a1 = box(0.11, 0.04, 0.03, C.olho, { material: matOlho, radius: 0.01, castShadow: false });
    a1.position.set(-0.045, 0, 0);
    a1.rotation.z = 0.55;
    const a2 = a1.clone();
    a2.position.x = 0.045;
    a2.rotation.z = -0.55;
    arco.add(a1, a2);
    g.add(arco);
    const sob = box(0.25, 0.065, 0.045, C.sobrancelha, { radius: 0.015, castShadow: false });
    sob.position.set(0.21 * lado, 0.2, 0.012);
    rosto.add(sob);
    const rub = new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 0.07),
      new THREE.MeshBasicMaterial({ color: C.rubor, transparent: true, opacity: 0, depthWrite: false })
    );
    rub.position.set(0.27 * lado, -0.15, 0.012);
    rosto.add(rub);
    // lágrima: escorre do olho para baixo (aparece com e.tear)
    const lag = box(0.05, 1, 0.02, 0x6fc3ff, { radius: 0.01, castShadow: false, emissive: 0x1d5fa8, emissiveIntensity: 0.6 });
    lag.position.set(0.2 * lado + 0.03 * lado, -0.12, 0.016);
    rosto.add(lag);
    olhos.push({ g, olho, brilho, brilho2, arco, sob, rub, lado, lag });
  }
  // (20/dez) gota de suor de nervoso (e.gota): azul-clara, no canto da testa, escorrendo um pouco
  const gota = new THREE.Group();
  const gotaCorpo = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), new THREE.MeshStandardMaterial({ color: 0x9ad8ff, emissive: 0x3a8ac8, emissiveIntensity: 0.5, roughness: 0.15, transparent: true, opacity: 0.92 }));
  gotaCorpo.scale.set(0.8, 1.05, 0.5);
  const gotaPonta = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.11, 14), gotaCorpo.material);
  gotaPonta.position.y = 0.09; gotaPonta.scale.z = 0.6;
  const gotaBrilho = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  gotaBrilho.position.set(-0.025, 0.02, 0.035);
  gota.add(gotaCorpo, gotaPonta, gotaBrilho);
  gota.position.set(0.42, 0.24, 0.04); gota.visible = false;
  rosto.add(gota);
  const boca = new THREE.Group();
  boca.position.set(0, ND ? -0.27 : -0.25, 0.01);
  if (ND) boca.scale.set(0.75, 0.85, 1); // boquinha pequena
  if (V2) boca.scale.set(1.4, 1.35, 1);
  rosto.add(boca);
  const bocaMeio = box(0.1, 0.035, 0.03, C.boca, { radius: 0.008, castShadow: false });
  const bocaDentro = box(0.08, 0.02, 0.031, C.bocaDentro, { radius: 0.006, castShadow: false });
  const cantoE = box(0.04, 0.035, 0.03, C.boca, { radius: 0.008, castShadow: false });
  const cantoD = cantoE.clone();
  boca.add(bocaMeio, bocaDentro, cantoE, cantoD);
  // (14/dez) boca de PERGUNTA do Elam: um bloquinho SÓLIDO em pé, marrom-escuro, sem contorno nem "dentro"
  const bocaPerg = box(0.062, 0.105, 0.03, 0x5a3020, { radius: 0.008, castShadow: false });
  bocaPerg.scale.setScalar(0.0001);
  boca.add(bocaPerg);

  root.traverse((o) => {
    if (o.isMesh && o !== cabeloMesh) o.castShadow = o.castShadow !== false;
  });

  // ---------------- âncoras para câmeras ----------------
  const tmp = new THREE.Vector3();
  const ancoras = {
    rosto: () => rosto.getWorldPosition(tmp).clone(),
    cabeca: () => cabeca.localToWorld(tmp.set(0, HH / 2, 0)).clone(),
    peito: () => tronco.localToWorld(tmp.set(0, 0.5, 0)).clone(),
    corpo: () => tronco.localToWorld(tmp.set(0, 0.1, 0.2)).clone(),
    mao: (lado) => bracos.find((b) => b.lado === lado).mao.getWorldPosition(tmp).clone(), // (20/dez) mãos (cenas de segurar a mão)
  };

  // ---------------- atualização por quadro ----------------
  // e = expressão interpolada, g = gesto interpolado, fala = 0..1 (amplitude da voz)
  const MAO_BOCA = { rx: -1.52, rz: 0.42, re: 0.55, ry: 0 };
  function atualizar(t, { e, g, fala = 0, piscada = 0, olhar = { yaw: 0, pitch: 0 }, risada = 0, pose = null, pulso = 0 }) {
    if (VAR && window.ELAM_COMO_MIGUEL === false) {
      // ELAM (12/dez/2026): expressões com mais FORÇA (sobrancelhas, sorriso, olhos e boca mais marcados)
      const K = 1.25; // (12/dez) expressões do Miguel, só um pouco mais marcadas
      e = { ...e, bLy: (e.bLy || 0) * K, bRy: (e.bRy || 0) * K, bLr: (e.bLr || 0) * 1.4, bRr: (e.bRr || 0) * 1.4,
            smile: Math.max(-1, Math.min(1, (e.smile || 0) * 1.25)), wide: (e.wide || 0) * 1.3, mx: (e.mx || 0) * 1.3,
            ladoSorriso: (e.ladoSorriso || 0) * 1.2, tilt: (e.tilt || 0) * 1.3 };
    }
    if (VAR && window.ELAM_JEITO) { // DESLIGADO (12/dez): o usuário quer o Elam com as MESMAS ações/movimentos do Miguel
      // ---- jeito próprio do ELAM (12/dez/2026): pisca mais (às vezes duas vezes), fica curioso, "incha" nas reações ----
      piscada = Math.max(piscada, piscarElam(t));
      const ouvindo = fala < 0.05 ? 1 : 0;
      const curioso = ouvindo * (Math.sin(t * 0.45) * 0.5 + 0.5) ** 3; // de tempos em tempos inclina a cabeça, curioso
      e = { ...e,
        wide: (e.wide || 0) + 0.12 + curioso * 0.15,                  // olhos sempre um pouco mais abertos
        bLy: (e.bLy || 0) * 1.4 + curioso * 0.05,                      // sobrancelhas mais móveis; uma sobe quando está curioso
        bRy: (e.bRy || 0) * 1.4,
        tilt: (e.tilt || 0) * 2.2 + curioso * 0.32,                    // inclina a cabeça de lado (o Miguel quase não inclina)
        mouthW: (e.mouthW ?? 1) * 0.85,                                // boquinha menor, de bonequinho
      };
      g = { ...g, lean: (g.lean || 0) + curioso * 0.05 };
      // inchar (squash & stretch) quando muda de expressão/gesto: infla, passa do ponto e volta
      const inf = pulso * 0.075;
      quadril.scale.set(1 + inf * 0.7, 1 + inf, 1 + inf * 0.7);
    }
    if (VAR && !window.ELAM_JEITO) {
      // (12/dez) inchada RÁPIDA quando ele começa a falar / troca de expressão (como fez com o Miguel)
      const inf = 0; // (12/dez) SEM o efeito de inchar (pedido do usuário)
      quadril.scale.set(1 + inf * 0.7, 1 + inf, 1 + inf * 0.7);
    }
    // pose: sobrescreve pernas/braços/tronco (usado por cenas de ação: pedalar, cair, sentar no chão)
    if (pose?.bracos) g = { ...g, ...pose.bracos };
    if (VAR && !pose && window.ELAM_MOV && !(g.soUm > 0.5)) {
      // ELAM (12/dez/2026): gestos com os DOIS braços — quando só um braço se mexe, o outro acompanha de leve,
      // espelhado (45%) e um pouco mais baixo, como uma pessoa faz; mão na cabeça / apontar não espelha
      const dL = Math.abs(g.lx + 0.15) + Math.abs(g.lz - 0.12) + Math.abs(g.le || 0);
      const dR = Math.abs(g.rx + 0.15) + Math.abs(g.rz + 0.12) + Math.abs(g.re || 0);
      const k = 0.45;
      if (dR > 0.3 && dL < 0.15 && g.rx > -1.9) g = { ...g, lx: -0.15 + (g.rx + 0.15) * k, lz: 0.12 + (-g.rz - 0.12) * k, le: (g.re || 0) * k, ly: -(g.ry || 0) * k };
      else if (dL > 0.3 && dR < 0.15 && g.lx > -1.9) g = { ...g, rx: -0.15 + (g.lx + 0.15) * k, rz: -0.12 + (-g.lz + 0.12) * k, re: (g.le || 0) * k, ry: -(g.ly || 0) * k };
    }
    if (pose?.lean !== undefined) g = { ...g, lean: pose.lean };
    const resp = Math.sin((t / 3.6) * Math.PI * 2);
    const rindo = risada * Math.max(0, Math.sin(t * 22));
    tronco.scale.set(1, 1 + resp * 0.012, 1);
    tronco.rotation.x = g.lean + resp * 0.01 + rindo * 0.03;
    tronco.position.y = 0.05 + g.shrug * 0.4 + rindo * 0.015;

    // cabeça: olhar + expressão + leve balanço ao falar
    const EXP = typeof window !== "undefined" && window.ELAM_EXPRESSIVO; // (24/dez) referência: corpo e cabeça quase parados
    const falaBob = EXP ? fala * 0.02 * Math.sin(t * 4.2) : fala * 0.035 * Math.sin(t * 8.3);
    cabeca.rotation.set(
      e.nod + olhar.pitch + falaBob + rindo * 0.04,
      // pedido do usuário: o pescoço NUNCA gira 360° (trava em ±65°)
      Math.max(-1.13, Math.min(1.13, e.turn + olhar.yaw)) + Math.sin(t * 0.7) * 0.02,
      // pedido do usuário: o pescoço quase não dobra para o lado (inclinação reduzida a 30%)
      e.tilt * (VAR && window.ELAM_JEITO ? 0.6 : 0.3) + Math.sin(t * 0.53 + 1) * 0.005
    );
    if (VAR && !olhar.elamMov) {
      // (16/dez) o Elam NUNCA fica parado: mesmo segurando uma reação (ex.: depois de uma surpresa, esperando a próxima fala)
      // o tronco balança de leve e a cabeça respira um pouquinho
      const k = EXP ? 0.8 : 1;   // respira e balança de leve, como gente
      tronco.rotation.z = Math.sin(t * 0.5) * 0.03 * k;
      tronco.rotation.y = Math.sin(t * 0.37 + 0.6) * 0.045 * k;
      cabeca.rotation.x += Math.sin(t * 0.9 + 0.4) * 0.025 * k;
      cabeca.rotation.y += Math.sin(t * 0.43 + 1.1) * 0.04 * k;
    }
    if (olhar.elamMov) {
      cabeca.rotation.z += olhar.tilt || 0;
      // corpo se mexendo sempre, bem suave (balanço leve do tronco)
      tronco.rotation.z = Math.sin(t * 0.5) * 0.025;
      tronco.rotation.y = Math.sin(t * 0.37 + 0.6) * 0.035;
    }

    // braços (cada lado com fase diferente — nunca em uníssono)
    // vergonha: mão direita perto da boca (pedido do usuário; único gesto da conversa com o cotovelo dobrado)
    const mao = olhar.mao || 0;
    if (mao > 0) g = { ...g, rx: g.rx + (MAO_BOCA.rx - g.rx) * mao, rz: g.rz + (MAO_BOCA.rz - g.rz) * mao, re: g.re + (MAO_BOCA.re - g.re) * mao, ry: (g.ry || 0) * (1 - mao) + MAO_BOCA.ry * mao };
    for (const b of bracos) {
      const L = b.lado === 1;
      const fase = L ? 0 : 1.7;
      const idle = Math.sin(t * 1.1 + fase) * 0.025 * (L ? 1 : 1 - mao * 0.7);
      b.ombro.rotation.set((L ? g.lx : g.rx) + idle + rindo * 0.05, (L ? g.ly : g.ry) || 0, L ? g.lz : g.rz);
      b.cotovelo.rotation.set(-(L ? g.le : g.re) - idle * 0.5, 0, 0);
    }
    pernas.forEach((p, i) => {
      const pp = pose?.pernas?.[i];
      const PS = typeof window !== "undefined" && window.ELAM_SENTADO === "joelhos" ? PERNA_JOELHOS : PERNA_ESTICADA;
      p.coxa.rotation.x = pp ? pp.coxa : PS.coxa + Math.sin(t * 0.9 + p.lado) * 0.015;
      p.joelho.rotation.x = pp ? pp.joelho : PS.joelho;
      p.coxa.visible = !(typeof window !== "undefined" && window.ELAM_SEM_PERNAS); // (23/dez) pernas debaixo do cobertor (o cobertor modela as pernas)
      if ((olhar.elamMov || VAR) && !pp) { // (15/dez) o Elam mantém SÓ este movimento próprio: pés alternando
        // pés balançando devagar (cada perna num ritmo), sem parar
        // (v2) os pés sobem e descem bem pouquinho e bem devagar, alternados (um desce, o outro sobe)
        p.coxa.rotation.x += Math.sin(t * (EXP ? 1.6 : 2.3)) * p.lado * (EXP ? 0.022 : 0.03); // (19/dez) o usuário achou os pés se mexendo DEMAIS: mais calmo e menor // (14/dez) um sobe e o outro desce, alternando, MAIS rápido e mais visível
      }
    });

    gota.visible = (e.gota || 0) > 0.05;
    if (gota.visible) { const k = e.gota; gota.scale.setScalar(k); gota.position.y = 0.24 - ((t * 0.25) % 0.12); }
    // olhos
    const abre0 = Math.max(0.05, e.eye * (1 - piscada)) * (1 + e.wide * 0.25);
    for (const o of olhos) {
      const abre = abre0 * ((o.lado === 1 ? e.eyeL : e.eyeR) ?? 1);
      const feliz = e.happy;
      o.g.position.set((ND ? 0.25 : 0.2) * o.lado + (olhar.ex || 0), (olhar.ey || 0) + (e.olhoY || 0), 0); // os olhos acompanham o olhar
      const tam = e.olhoTam || 1; // (14/dez) olhos menores no rosto de pergunta do Elam
      const tx = (e.olhoTamX ?? 1) * tam * (ND ? 1.12 : 1), ty = (e.olhoTamY ?? 1) * tam * (ND ? 1.35 : 1); // olho estreito e alto (pergunta)
      o.olho.scale.set(0.17 * (1 + e.wide * 0.15) * tx, 0.22 * abre * (1 - feliz) * ty + 0.0001, 0.03);
      o.brilho.visible = abre * (1 - feliz) > 0.5;
      // olhos brilhando: o brilho cresce e "cintila" de leve; aparece o segundo brilho
      const cint = 1 + 0.12 * Math.sin(t * 5.2 + o.lado * 1.3);
      const tb = (ND ? 0.075 : 0.06) * Math.min(tx, ty) * (1 + e.shine * 0.75 * cint); // a escala do bloco É o tamanho dele
      o.brilho.scale.set(tb, tb, 0.02);
      o.brilho.position.set((0.035 - e.shine * 0.005 + (e.brX || 0)) * tx, (0.05 + e.shine * 0.005 + (e.brY || 0)) * ty, 0.02); // brX/brY: olhar pensando (Elam)
      o.brilho2.visible = o.brilho.visible && (e.shine > 0.15 || V2);
      const tb2 = 0.035 * Math.max(V2 ? 0.6 : 0.0001, e.shine) * (1 + 0.15 * Math.sin(t * 4.1 + o.lado));
      o.brilho2.scale.set(tb2, tb2, 0.02);
      o.arco.scale.setScalar(Math.max(0.0001, feliz));
      o.arco.position.y = -0.02;
      o.sob.position.y = 0.2 + (o.lado === 1 ? e.bLy : e.bRy) + e.wide * 0.02;
      if (VAR) {
        // ELAM: a franja cobre a testa — a sobrancelha fica um pouco mais baixa e À FRENTE do cabelo,
        // para a sobrancelha erguida (dúvida/surpresa) aparecer sempre
        // (12/dez) sobrancelha COLADA na pele, chapada (não 3D); a altura máxima fica abaixo da franja para nunca sumir
        o.sob.position.y = 0.15 + Math.min(0.085, (o.lado === 1 ? e.bLy : e.bRy)) + e.wide * 0.015;
        o.sob.position.z = 0.004;
        o.sob.scale.z = 0.006;
        if (ESTILO === "perfil") { o.sob.scale.y = 0.095; o.sob.scale.x = 0.28; } // sobrancelhas grossas como na foto de perfil
        if (ND) { o.sob.scale.y = 0.045; o.sob.scale.x = 0.3; o.sob.position.x = 0.25 * o.lado; o.sob.position.y = 0.27 + (o.lado === 1 ? e.bLy : e.bRy) * 0.8 + e.wide * 0.02; } // finas, compridas e altas (testa livre)
      }
      // r>0: ponta interna sobe (preocupado). Lado esquerdo (+x) tem a ponta interna em -x.
      const rr = o.lado === 1 ? e.bLr : e.bRr;
      o.sob.rotation.z = -rr * o.lado;
      o.rub.material.opacity = V2 ? Math.max(0.22, e.blush * 0.6) : e.blush * 0.6;
      if (e.seco > 0.5) { o.olho.scale.y = 0.05; o.olho.scale.x = Math.max(o.olho.scale.x, 0.2); o.brilho.visible = false; o.brilho2.visible = false; o.arco.scale.setScalar(0.0001); } // 😑: olho = traço reto
      const comp = Math.max(0.0001, e.tear * (0.16 + 0.05 * Math.sin(t * 2.3 + o.lado)));
      o.lag.scale.set(0.05, comp, 0.02);
      o.lag.position.y = -0.11 - comp / 2;
      o.lag.visible = e.tear > 0.02;
    }

    // boca: largura, sorriso em W e abertura pela fala
    const abertura = Math.min(1, e.open + (perfil.lipsync ? fala * 0.85 : 0));
    const w = 0.1 * e.mouthW;
    boca.position.x = e.mx || 0; // boca de lado (sorriso de canto / dúvida)
    bocaMeio.scale.set(w, 0.035 + abertura * 0.09, 0.03);
    bocaMeio.position.y = -abertura * 0.04 - Math.max(0, e.smile) * 0.012 + Math.max(0, -e.smile) * 0.012;
    bocaDentro.scale.set(w * 0.75, 0.0001 + abertura * 0.07, 0.031);
    bocaDentro.position.y = bocaMeio.position.y;
    bocaDentro.position.z = 0.002;
    const sobe = e.smile * 0.03;
    const ls = e.ladoSorriso || 0, ond = e.onda || 0;
    for (const [c, s] of [[cantoE, 1], [cantoD, -1]]) {
      // sorriso de canto (um canto sobe, o outro desce) e boca ondulada (vergonha/preocupação)
      c.position.set(s * (w / 2 + 0.018), sobe + bocaMeio.position.y * 0.5 + s * ls * 0.028 - ond * 0.012, 0);
      c.scale.set(0.04, 0.035, 0.03);
    }
    bocaMeio.rotation.z = ls * 0.12 + ond * 0.16 * Math.sin(t * 0.0 + 1);
    bocaDentro.rotation.z = bocaMeio.rotation.z;
    // (14/dez) boca de PERGUNTA do Elam: retângulo EM PÉ sólido (as outras peças da boca somem)
    const bv = e.bocaV || 0;
    const bw = e.bocaVW ?? 0.085, bh = e.bocaVH ?? 0.15;
    bocaPerg.scale.set(bw * bv + 0.0001, bh * bv + 0.0001, 0.03);
    bocaPerg.position.y = e.bocaVY ?? -0.01;
    if (bv > 0) {
      for (const m of [bocaMeio, bocaDentro, cantoE, cantoD]) m.scale.multiplyScalar(bv > 0.3 ? 0.0001 : 1 - bv);
      boca.position.x *= 1 - bv;
    }
    // (14/dez) boca em pé do 1º teste (contorno + "dentro"), a que o usuário achou mais próxima: e.bocaVA
    const va = e.bocaVA || 0;
    if (va > 0) {
      bocaMeio.scale.set(0.055 * va + 0.0001, 0.1 * va + 0.0001, 0.03); bocaMeio.position.y = 0; bocaMeio.rotation.z = 0;
      bocaDentro.scale.set(0.03 * va + 0.0001, 0.07 * va + 0.0001, 0.031); bocaDentro.position.y = 0; bocaDentro.rotation.z = 0;
      for (const c of [cantoE, cantoD]) c.scale.set(0.0001, 0.0001, 0.03);
      boca.position.x *= 1 - va;
    }
    // boca 😯 (Elam): só um quadrado achatado, sem os cantos que formavam uma cruz
    const q = e.bocaQuad || 0;
    if (q > 0) {
      bocaMeio.scale.set(w + (0.1 - w) * q, bocaMeio.scale.y + (0.075 - bocaMeio.scale.y) * q, 0.03);
      bocaMeio.position.y *= 1 - q;
      bocaDentro.scale.set(bocaDentro.scale.x + (0.075 - bocaDentro.scale.x) * q, bocaDentro.scale.y + (0.048 - bocaDentro.scale.y) * q, 0.031);
      bocaDentro.position.y = bocaMeio.position.y;
      for (const c of [cantoE, cantoD]) c.scale.set(0.04 * (1 - q) + 0.0001, 0.035 * (1 - q) + 0.0001, 0.03);
    }
  }

  if (VAR) {
    // HALO nas bordas (pedido do usuário, 12/dez): brilho de contorno (fresnel) em todo o boneco — as bordas
    // arredondadas e as faces de lado acendem com uma luz clara lilás, separando o Elam do fundo
    const halo = new Map();
    root.traverse((o) => {
      if (!o.isMesh || !o.material || !o.material.isMeshStandardMaterial || o.material.transparent) return;
      if (!halo.has(o.material)) {
        const m = o.material.clone();
        m.onBeforeCompile = (sh) => {
          sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>",
            "float rimF = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));\n" +
            "gl_FragColor.rgb += vec3(0.85, 0.78, 1.0) * pow(rimF, 7.0) * 0.28;\n#include <dithering_fragment>");
        };
        m.customProgramCacheKey = () => "halo-elam";
        halo.set(o.material, m);
      }
      o.material = halo.get(o.material);
    });
    if (typeof window !== "undefined") { window.ELAM_CAM = 1.3; if (window.ELAM_CAM_PERTO === undefined) window.ELAM_CAM_PERTO = 0.85; } // (16/dez) closes bem mais perto
    // (14/dez, PREVALECE) o Elam atua EXATAMENTE como o Miguel (corpo, rosto, olhos, boca, sobrancelhas, braços e câmeras).
    // O jeito próprio dele (ELAM_MOV etc.) só volta com window.ELAM_COMO_MIGUEL = false.
    if (typeof window !== "undefined" && window.ELAM_COMO_MIGUEL === false) window.ELAM_MOV = true; // movimentos do Elam (cabeça ao falar / parado ouvindo, pés e corpo) // câmeras da conversa recuam 30% (o Elam é maior)
    // corpo bem maior e proporcional à cabeça; SEM pescoço aparecendo (cabeça apoiada direto no moletom)
    root.scale.setScalar(VAR.escala || 1);
    const TS = [1.14, 1.12, 1.08];
    tronco.scale.set(...TS);
    cabeca.scale.set(1.06 / TS[0], 1.05 / TS[1], 1.05 / TS[2]); // cabeça mantém o tamanho, só o corpo cresce
    pescoco.visible = false;
    pescocoPivo.position.y = 0.86;
    // barriga/tronco mais COMPRIDO (não mais gordo): estica o moletom na vertical e sobe ombros, capuz e cabeça
    const KT = ND ? 1.05 : 1.25;
    for (const ch of tronco.children) ch.position.y *= KT;
    corpo.scale.y *= KT;
    for (const { coxa } of pernas) coxa.scale.set(1.03, 1.06, 1.02);
    // pernas mais curtas (pedido do usuário: estavam esticadas/compridas demais)
    const KC = 0.68, KCa = 0.62;
    for (const p of pernas) {
      p.c.scale.z = 0.66 * KC; p.c.position.z = 0.3 * KC;
      p.joelho.position.z = 0.6 * KC;
      p.canela.scale.y = 0.5 * KCa; p.canela.position.y = -0.26 * KCa;
      const sobe = 0.5 * (1 - KCa);
      p.tenis.position.y = -0.6 + sobe; p.sola.position.y = -0.73 + sobe;
    }
  }
  return { root, atualizar, ancoras, cabeca };
}
