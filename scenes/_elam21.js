// ELAM 21 "Why is my life so hard?" (31/dez/2026): cenas encenadas.
//   vida   : a escrivaninha do Elam à noite — a PROVA com um "F" vermelho, a porta entreaberta com a SOMBRA dos pais
//            discutindo no corredor, e a CAIXA de papelão do trabalho (avental, crachá). Câmera contínua: prova → porta → caixa.
//            [acao: pais @palavra] [acao: caixa @palavra]
//   emaus  : "estrada" — dois amigos de Jesus andando tristes ao entardecer; Jesus chega por trás e anda ao lado deles
//            ([acao: junta @palavra]); "longe" — os três de cima, a estrada inteira ao pôr do sol;
//            "pao" — a mesa em Emaús: Jesus parte o pão ([acao: parte]), os olhos deles se abrem ([acao: olhos]) e Ele some na luz
//   tunel  : "entra" — o carro entra no túnel e tudo fica escuro; a saída clara lá na frente;
//            "dentro" — dentro do túnel, as luzes passando, a saída crescendo;
//            "luz" — o carro chega na saída, tudo fica BRANCO ([acao: luz @palavra]) e aparece JESUS na luz, sorrindo
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/elenco.js";
import { matTex, ceuSol, luzCinema, arvoreLisa, passaros, vagalumes, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";
import { carro } from "./_elam-carro.js";

// brilho suave (sprite com degradê radial): nunca vira uma "bolha" sólida
function brilhoSprite(THREE, cor = "255,240,200") {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${cor},1)`); gr.addColorStop(0.35, `rgba(${cor},0.45)`); gr.addColorStop(1, `rgba(${cor},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(cv);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); return sp;
}
const S = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };

function texto(THREE, w, h, desenha) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"); desenha(g, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// =====================================================================================================================
// VIDA: prova, pais discutindo (sombra), caixa do trabalho
// =====================================================================================================================
export function vida(THREE, kit) {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), matTex(THREE, "madeira", [8, 8], { corTex: "#7a5a40" })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; root.add(piso);
  const matP = matTex(THREE, "reboco", [4, 3], { corTex: "#6f80aa" });
  const parede = (w, h, x, y, z, ry, mat = matP) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); return m; };
  { const PXd = 1.4, L = PXd - 1.07 + 10, Rr = 10 - (PXd + 1.07);   // fundo com o VÃO da porta (o corredor aparece por ele)
    parede(L, 7, -10 + L / 2, 3.5, -3, 0); parede(Rr, 7, 10 - Rr / 2, 3.5, -3, 0); parede(2.14, 2.6, PXd, 5.7, -3, 0); }
  root.add(em(rb(20, 0.22, 0.06, 0xe8e2d4, 0.02), 0, 0.11, -2.96));
  // ---- ESCRIVANINHA com a prova ----
  const mad = 0x9a6a42;
  root.add(em(rb(3.4, 0.14, 1.6, mad, 0.04), -3.2, 1.55, -1.9));
  for (const [x, z] of [[-4.75, -2.55], [-1.65, -2.55], [-4.75, -1.25], [-1.65, -1.25]]) root.add(em(rb(0.12, 1.5, 0.12, mad, 0.03), x, 0.75, z));
  const prova = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshStandardMaterial({ roughness: 0.9, map: texto(THREE, 400, 520, (g, w, h) => {
    g.fillStyle = "#fbf8ee"; g.fillRect(0, 0, w, h); g.fillStyle = "#2a3a6a"; g.font = "bold 34px Arial"; g.fillText("MATH TEST", 30, 56);
    g.font = "22px Arial"; g.fillText("Name: Elam", 30, 92);
    for (let i = 0; i < 8; i++) { g.fillStyle = "#3a3a4a"; g.fillRect(30, 140 + i * 44, 200 + (i * 37) % 120, 6); g.strokeStyle = "#d8302a"; g.lineWidth = 6; g.beginPath(); g.moveTo(300, 132 + i * 44); g.lineTo(330, 152 + i * 44); g.moveTo(330, 132 + i * 44); g.lineTo(300, 152 + i * 44); if (i % 3 !== 1) g.stroke(); }
    g.save(); g.translate(300, 70); g.rotate(-0.15); g.strokeStyle = "#d8302a"; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 58, 0, Math.PI * 2); g.stroke(); g.fillStyle = "#d8302a"; g.font = "bold 86px Arial"; g.textAlign = "center"; g.fillText("F", 0, 30); g.restore();
  }) }));
  prova.rotation.x = -Math.PI / 2; prova.rotation.z = 0.12; prova.position.set(-3.1, 1.63, -1.75); root.add(prova);
  root.add(em(cil(0.03, 0.03, 0.9, 0xf2c94a), -2.3, 1.65, -1.6, 0, 0, Math.PI / 2 - 0.3));       // lápis
  root.add(em(rb(0.7, 0.5, 0.9, 0x3a6ab0, 0.1), -4.3, 1.87, -2.3));                                 // mochila
  const abaj = em(cil(0.2, 0.3, 0.34, 0xfff0c8, { emissive: 0xffc870, emissiveIntensity: 1.0 }), -1.95, 2.05, -2.4); root.add(abaj);
  root.add(em(cil(0.04, 0.04, 0.4, 0xe8e2d4), -1.95, 1.8, -2.4));
  // ---- PORTA entreaberta com o corredor e as sombras dos pais ----
  const PX = 1.4;
  root.add(em(rb(0.16, 4.5, 0.2, 0xe8e2d4, 0.03), PX - 1.15, 2.25, -2.92)); root.add(em(rb(0.16, 4.5, 0.2, 0xe8e2d4, 0.03), PX + 1.15, 2.25, -2.92)); root.add(em(rb(2.46, 0.16, 0.2, 0xe8e2d4, 0.03), PX, 4.5, -2.92));
  const corr = new THREE.Mesh(new THREE.PlaneGeometry(2.14, 4.4), new THREE.MeshBasicMaterial({ color: 0xd89a5a, toneMapped: false })); corr.position.set(PX, 2.2, -3.6); root.add(corr);   // parede do corredor iluminada
  const sombraMat = new THREE.MeshBasicMaterial({ color: 0x3a2418, transparent: true, opacity: 0.8, toneMapped: false });
  const sombra = (x, alt) => { const g = new THREE.Group(); const corpo = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.7 * alt), sombraMat); corpo.position.y = 0.85 * alt; g.add(corpo);
    const cab = new THREE.Mesh(new THREE.CircleGeometry(0.26, 20), sombraMat); cab.position.y = 1.95 * alt; g.add(cab);
    const braco = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.9), sombraMat); braco.geometry.translate(0, -0.45, 0); braco.position.set(x > PX ? -0.3 : 0.3, 1.55 * alt, 0); g.add(braco);
    g.position.set(x, 0.1, -3.58); root.add(g); return { g, braco, cab }; };
  const pai = sombra(PX - 0.5, 1.12), mae = sombra(PX + 0.55, 1.0);
  const folha = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.3), new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.8, side: THREE.DoubleSide }));
  folha.geometry.translate(0.7, 0, 0); folha.position.set(PX - 1.05, 2.15, -2.9); folha.rotation.y = -1.15; root.add(folha);
  const faixa = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 4.5), new THREE.MeshBasicMaterial({ color: 0xffc880, transparent: true, opacity: 0.18, depthWrite: false }));
  faixa.rotation.x = -Math.PI / 2; faixa.position.set(PX + 0.2, 0.013, -0.6); root.add(faixa);
  // ---- CAIXA de papelão com as coisas do trabalho ----
  const CX = 4.6;
  const papelao = 0xc89a5e;
  root.add(em(rb(1.5, 0.08, 1.1, papelao, 0.02), CX, 0.05, -1.3));
  for (const [x, z, w, d] of [[-0.72, 0, 0.06, 1.1], [0.72, 0, 0.06, 1.1], [0, -0.52, 1.5, 0.06], [0, 0.52, 1.5, 0.06]]) root.add(em(rb(w, 0.95, d, papelao, 0.02), CX + x, 0.5, -1.3 + z));
  root.add(em(rb(1.5, 0.05, 0.45, 0xb88a50, 0.02), CX, 1.12, -1.84, -1.0, 0, 0));                 // aba aberta
  root.add(em(rb(0.9, 0.12, 0.7, 0x2a6a4a, 0.05), CX - 0.1, 0.98, -1.25, 0, 0.2, 0));                 // avental verde dobrado
  const cracha = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), new THREE.MeshBasicMaterial({ map: texto(THREE, 200, 136, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#2a6a4a"; g.fillRect(0, 0, w, 34); g.fillStyle = "#ffffff"; g.font = "bold 22px Arial"; g.fillText("STAFF", 64, 25); g.fillStyle = "#2a2a2a"; g.font = "bold 30px Arial"; g.fillText("ELAM", 58, 90); }) }));
  cracha.position.set(CX + 0.25, 1.08, -0.95); cracha.rotation.x = -1.1; root.add(cracha);
  root.add(em(cil(0.13, 0.11, 0.28, 0xf2f2f2), CX - 0.45, 1.12, -1.0));                              // caneca
  // (v2, pedido do usuário) o emprego perdido com mais detalhe: a carta de demissão no chão, a plaquinha com o nome, a foto da equipe
  const carta = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.25), new THREE.MeshStandardMaterial({ roughness: 0.9, map: texto(THREE, 400, 526, (g, w, h) => {
    g.fillStyle = "#fbf8ee"; g.fillRect(0, 0, w, h); g.fillStyle = "#2a6a4a"; g.fillRect(0, 0, w, 60); g.fillStyle = "#ffffff"; g.font = "bold 30px Arial"; g.fillText("SUPERMARKET", 30, 42);
    g.fillStyle = "#1a1a1a"; g.font = "bold 40px Arial"; g.fillText("We're sorry.", 30, 130);
    g.font = "28px Arial"; g.fillText("Your last day", 30, 190); g.fillText("is today.", 30, 228);
    g.fillStyle = "#7a7a7a"; for (let i = 0; i < 5; i++) g.fillRect(30, 290 + i * 34, 300 - (i * 41) % 110, 8);
    g.fillStyle = "#1a1a1a"; g.font = "italic 26px Arial"; g.fillText("— The Manager", 30, 480);
  }) }));
  carta.rotation.x = -Math.PI / 2; carta.rotation.z = 0.35; carta.position.set(CX + 0.75, 0.06, -0.05); root.add(carta);
  const placa = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.2), new THREE.MeshBasicMaterial({ map: texto(THREE, 248, 80, (g, w, h) => { g.fillStyle = "#c8a040"; g.fillRect(0, 0, w, h); g.fillStyle = "#1a1a1a"; g.font = "bold 40px Arial"; g.fillText("ELAM", 74, 54); }) }));
  placa.position.set(CX - 0.15, 1.2, -1.72); placa.rotation.x = -0.35; root.add(placa);
  const foto = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.38), new THREE.MeshBasicMaterial({ map: texto(THREE, 200, 152, (g, w, h) => { g.fillStyle = "#6a4a30"; g.fillRect(0, 0, w, h); g.fillStyle = "#bfe0f0"; g.fillRect(10, 10, w - 20, h - 20);
    for (let i = 0; i < 4; i++) { g.fillStyle = ["#e8b890", "#c88a60", "#f0c8a0", "#a86a48"][i]; g.beginPath(); g.arc(44 + i * 38, 70, 14, 0, Math.PI * 2); g.fill(); g.fillStyle = "#2a6a4a"; g.fillRect(30 + i * 38, 86, 28, 44); } }) }));
  foto.position.set(CX + 0.45, 1.14, -1.45); foto.rotation.set(-0.5, -0.25, 0); root.add(foto);
  root.add(em(cil(0.16, 0.12, 0.24, 0xb86a40), CX - 0.5, 1.1, -1.55)); root.add(em(bola(0.24, 0.2, 0.24, 0x4a8a4a), CX - 0.5, 1.33, -1.55));   // a plantinha da mesa dele
  // ---- luz ----
  root.add(new THREE.HemisphereLight(0x7a8ad8, 0x3a2a2a, 0.7));
  const ab = new THREE.PointLight(0xffb868, 8, 8, 1.4); ab.position.set(-2.2, 2.6, -1.8); ab.castShadow = true; root.add(ab);
  const cl = new THREE.PointLight(0xffc880, 4, 7, 1.5); cl.position.set(PX, 2.6, -2.2); root.add(cl);
  const cx = new THREE.PointLight(0xffd8b0, 3.5, 6, 1.5); cx.position.set(CX - 0.8, 3.0, 0.8); root.add(cx);
  const lua = new THREE.DirectionalLight(0x8aa8ff, 0.8); lua.position.set(-6, 6, 6); root.add(lua);
  const poeira = vagalumes(THREE, kit, root, { n: 18, centro: [0, 2.2, -1.2], raio: [5, 1.2, 1.2], cor: 0xffe2b0, tam: 0.016, semente: 21 });

  let C0 = { inicio: 0, fim: 6 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    // os pais discutindo: braços que sobem e descem, corpo que avança, cabeça que balança
    const a = Math.sin(t * 5.2), b = Math.sin(t * 4.1 + 1.3);
    pai.braco.rotation.z = -0.4 - 0.9 * Math.max(0, a); pai.g.position.x = PX - 0.5 + 0.06 * Math.sin(t * 2.2); pai.cab.position.x = 0.04 * Math.sin(t * 6);
    mae.braco.rotation.z = 0.4 + 0.9 * Math.max(0, b); mae.g.position.x = PX + 0.55 - 0.06 * Math.sin(t * 2.6 + 1); mae.cab.position.x = 0.04 * Math.sin(t * 5 + 2);
    folha.rotation.y = -1.15 + 0.03 * Math.sin(t * 1.3);
    poeira.atualizar(t, { forca: 0.8 });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    const t1 = M.pais ?? inicio + D * 0.36, t2 = M.caixa ?? inicio + D * 0.68, t3 = t2 + (fim - t2) * 0.5;
    return [
      { inicio, fim: t1, fn: (tt, u) => ({ pos: V(-3.1 + 0.3 * u, 4.1 - 0.4 * u, 1.2 - 0.4 * u), alvo: V(-3.1, 1.6, -1.75), fov: 40 }) },            // a prova com o F
      { inicio: t1, fim: t2, fn: (tt, u) => { const k = S(u * 2.2); return { pos: V(-2.6 + 4.0 * k, 3.0, 3.6 - 0.5 * u), alvo: V(-2.9 + 4.3 * k, 1.8 + 0.5 * k, -2.4 - 0.8 * k), fov: 44 }; } },   // vai até a porta: as sombras discutindo
      { inicio: t2, fim: t3, fn: (tt, u) => ({ pos: V(CX - 0.6 + 0.4 * u, 3.1 - 0.3 * u, 1.9 - 0.4 * u), alvo: V(CX - 0.05, 0.95, -1.35), fov: 40 }) },   // a caixa com as coisas dele (plaquinha ELAM, avental, foto da equipe)
      { inicio: t3, fim, fn: (tt, u) => ({ pos: V(CX + 0.75, 2.7 - 0.3 * u, 1.5 - 0.3 * u), alvo: V(CX + 0.65, 0.06, -0.2), fov: 38 }) },   // a carta no chão: "We're sorry. Your last day is today." 
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x141a36, densidade: 0.006 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// EMAÚS
// =====================================================================================================================
export function emaus(THREE, kit, modo = "estrada") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const pao = modo === "pao";
  // (31/dez, pedido do usuário) Jesus com ROUPA COMUM de viajante (o mesmo rosto/cabelo/barba de sempre) e os dois amigos
  // bem parecidos — mesmo rosto e mesma roupa — diferentes só na cor do cabelo
  const jesus = criar(THREE, kit, "jesusElam", { roupa: { tunica: true, tronco: 0x9a8668, colete: 0x6e5a44, cinto: 0x5a4430, sandalia: 0x6a4a2a } }); root.add(jesus.root);
  // (31/dez, pedido do usuário) na mesa, quando os olhos deles se abrem, um brilho sai de Jesus e a roupa comum vira a roupa
  // tradicional dEle (o mesmo boneco com o figurino de sempre: os dois ficam no mesmo lugar e trocam no pico do brilho)
  const jesusT = pao ? criar(THREE, kit, "jesusElam") : null; if (jesusT) { jesusT.root.visible = false; root.add(jesusT.root); }
  const AMIGO = { semente: 371, cabelo: { estilo: "curto", cor: [0x2a1d16, 0x342418] }, barba: [0x2a1d16, 0x342418], roupa: { tunica: true, tronco: 0xc8b08a, faixa: 0x8a6a48, cinto: 0x6a4a2a, sandalia: 0x7a5030 } };
  const cleo = criar(THREE, kit, "discipuloA", AMIGO); root.add(cleo.root);
  const amigo = criar(THREE, kit, "discipuloA", { ...AMIGO, cabelo: { estilo: "curto", cor: [0xa8682a, 0xb8783a] }, barba: [0xa8682a, 0xb8783a] }); root.add(amigo.root);
  let mundo = null, aves = null, flash = null, brilho = null, faisca = null, paoE = null, paoD = null, chama = null;
  if (!pao) {
    ceuSol(THREE, root, { baixo: [1.0, 0.72, 0.48], alto: [0.42, 0.5, 0.82], sol: [0.0, 0.12, 1.0], corSol: [1.0, 0.78, 0.5] });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), matTex(THREE, "grama", [60, 60], { corTex: "#a8a060" })); chao.rotation.x = -Math.PI / 2; root.add(chao);
    mundo = new THREE.Group(); root.add(mundo);
    const estrada = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 400), matTex(THREE, "areia", [2, 120], { corTex: "#d8b890" })); estrada.rotation.x = -Math.PI / 2; estrada.position.set(0, 0.02, 0); mundo.add(estrada);
    const r = kit.rng(2124);
    for (let i = 0; i < 34; i++) for (const sx of [-1, 1]) { if (r() < 0.35) continue; arvoreLisa(THREE, kit, mundo, sx * (6 + r() * 9), -i * 8 + 160 - r() * 4, 0.7 + r() * 0.5, [0x7a8a4a, 0x8a9a52, 0x6a7a42]); }
    for (let i = 0; i < 56; i++) mundo.add(em(rb(0.8 + r(), 0.5 + r() * 0.5, 0.6, 0xc8b49a, 0.2), (r() < 0.5 ? -1 : 1) * (3.4 + r() * 1.2), 0.25, -i * 5 + 160));   // pedras/muretas
    for (let i = 0; i < 5; i++) root.add(em(bola(30 + r() * 20, 8 + r() * 6, 20, 0x8a8a5a), -60 + i * 30, -2, 120 + r() * 30));   // colinas lá longe (atrás de quem anda: a câmera olha pra trás)
    for (let i = 0; i < 5; i++) root.add(em(bola(30 + r() * 20, 8 + r() * 6, 20, 0x7a7a52), -60 + i * 30, -2, -130 - r() * 30));
    aves = passaros(THREE, kit, root, { n: 4, y: 12, z: 30 });
    luzCinema(THREE, root, { sol: 2.6, pos: [3, 7, 14], hemi: 1.0, contra: 1.3, corSol: 0xffc890 });
    const fill = new THREE.PointLight(0xffd0a0, 2.0, 14, 1.3); fill.position.set(0, 4, 7); root.add(fill);
  } else {
    // a casa em Emaús à noite: paredes de pedra, mesa baixa, lamparina, janela com o fim do pôr do sol
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), matTex(THREE, "pedra", [6, 6], { corTex: "#a89a84" })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; root.add(piso);
    const matP = matTex(THREE, "reboco", [4, 3], { corTex: "#c8b090" });
    const par = (w, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 7), matP); m.position.set(x, 3.5, z); m.rotation.y = ry; root.add(m); };
    par(20, 0, -3.5, 0); par(14, -6, 3, Math.PI / 2); par(14, 6, 3, -Math.PI / 2);
    const jan = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.1), new THREE.MeshBasicMaterial({ color: 0xe8884a, toneMapped: false })); jan.position.set(-3.2, 4.2, -3.48); root.add(jan);
    root.add(em(rb(1.5, 0.12, 0.2, 0x8a6a48, 0.03), -3.2, 3.6, -3.42));
    root.add(em(rb(3.6, 0.16, 1.5, 0x8a5a34, 0.05), 0, 1.45, 0));                                             // mesa
    for (const [x, z] of [[-1.6, -0.6], [1.6, -0.6], [-1.6, 0.6], [1.6, 0.6]]) root.add(em(rb(0.14, 1.4, 0.14, 0x7a4a2a, 0.03), x, 0.7, z));
    for (const [x, z, w, d] of [[0, -1.35, 3.4, 0.6], [-2.35, 0.3, 0.6, 1.6], [2.35, 0.3, 0.6, 1.6]]) root.add(em(rb(w, 0.7, d, 0x6a4a2a, 0.05), x, 0.35, z));   // bancos
    root.add(em(cil(0.42, 0.36, 0.12, 0xb87a4a), 0.9, 1.6, 0.25)); root.add(em(cil(0.12, 0.16, 0.3, 0xa86a3a), -0.95, 1.7, 0.2));   // prato e jarra
    root.add(em(bola(0.2, 0.08, 0.14, 0x8a5a2a), -1.2, 1.58, -0.2));                                         // lamparina de barro
    chama = em(bola(0.06, 0.12, 0.06, 0xffd27a, { emissive: 0xffb040, emissiveIntensity: 2.5 }), -1.08, 1.72, -0.2); root.add(chama);
    // o pão: um filão oval achatado, dourado, com três cortes em cima; parte-se em duas METADES (cada uma é meio filão)
    const meioPao = (s) => { const g = new THREE.Group();
      const corpo = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, s > 0 ? 0 : Math.PI, Math.PI), new THREE.MeshStandardMaterial({ color: 0xc8843e, roughness: 0.75 }));
      corpo.scale.set(0.42, 0.17, 0.24); corpo.rotation.y = Math.PI / 2; g.add(corpo);
      const miolo = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshStandardMaterial({ color: 0xf2dcb0, roughness: 0.9, side: THREE.DoubleSide }));
      miolo.scale.set(0.24, 0.17, 1); miolo.rotation.y = Math.PI / 2; g.add(miolo);
      for (const k of [0.12, 0.26]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.2), new THREE.MeshStandardMaterial({ color: 0x8a5424 })); c.position.set(s * k, 0.155, 0); c.rotation.y = 0.5; g.add(c); }
      return g; };
    paoE = meioPao(-1); paoD = meioPao(1); root.add(paoE, paoD);
    var halo = brilhoSprite(THREE); root.add(halo);
    root.add(new THREE.HemisphereLight(0xffd8b0, 0x3a2a20, 0.55));
    const lamp = new THREE.PointLight(0xffb060, 9, 9, 1.4); lamp.position.set(-1.0, 2.2, 0.2); lamp.castShadow = true; root.add(lamp);
    const frente = new THREE.PointLight(0xffd0a0, 3.5, 12, 1.5); frente.position.set(0.5, 3.6, 5); root.add(frente);
    brilho = new THREE.PointLight(0xfff2c8, 0, 6, 1.4); brilho.position.set(0, 3.0, -1.0); root.add(brilho);
    faisca = vagalumes(THREE, kit, root, { n: 30, centro: [0, 2.7, -1.3], raio: [0.8, 1.0, 0.6], cor: 0xfff0b0, tam: 0.05, semente: 47 }); faisca.mat.opacity = 0;
  }
  let C0 = { inicio: 0, fim: 10 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, D = Math.max(2, C0.fim - C0.inicio);
    if (!pao) {
      // (v2) eles ANDAM de verdade pela estrada (o chão e as árvores ficam parados); Jesus vem andando calmo, nunca correndo
      aves.atualizar(t);
      const VEL = 1.0, zg = VEL * tt + (modo === "rostos" ? 20 : modo === "longe" ? 40 : 0);
      const tj = modo === "estrada" ? (M.junta ?? C0.inicio + D * 0.36) : -1e9;
      const chega = S((t - tj) / 3.6);
      const fase = zg * 0.9;
      cleo.root.position.set(-1.9, 0, zg); amigo.root.position.set(0.3, 0, zg + 0.15);
      jesus.root.position.set(2.5, 0, zg - 3.6 * (1 - chega)); jesus.root.visible = t > tj - 0.2;
      for (const p of [cleo, amigo, jesus]) p.root.rotation.y = 0;
      const conversa = Math.sin(t * 1.4);
      cleo.pose(t, { andar: 1, fase, lean: 0.12, cabeca: { yaw: 0.35 + 0.15 * conversa, pitch: -0.22 }, bracos: { lx: -0.2 - 0.3 * Math.max(0, -conversa), lz: 0.15, le: 0.5, rx: -0.1, rz: -0.12, re: 0.2 }, expr: { smile: 0, triste: 0.7 } });
      amigo.pose(t, { andar: 1, fase: fase + 0.5, lean: 0.12, cabeca: { yaw: -0.3 - 0.1 * conversa + 0.3 * chega, pitch: -0.25 }, bracos: { lx: -0.3 + 0.3 * Math.max(0, conversa), lz: 0.15, le: 0.5, rx: -0.2, rz: -0.15, re: 0.3 }, expr: { smile: 0, triste: 0.6 } });
      jesus.pose(t, { andar: 1, fase: (zg - 3.6 * (1 - chega)) * 0.9 + 1, lean: 0.05, cabeca: { yaw: -0.45 * (0.4 + 0.6 * chega), pitch: 0.05 }, bracos: { lx: -0.15, lz: 0.12, le: 0.3, rx: -0.15, rz: -0.12, re: 0.3 }, expr: { smile: 0.6 } });
    } else {
      // A MESA EM EMAÚS (v2, com calma): Jesus ergue o pão e agradece → parte → ENTREGA uma metade a cada amigo → eles pegam e
      // aparecem as MARCAS DOS PREGOS nas mãos dEle → os olhos deles se abrem → um brilho sai dEle e a roupa vira a tradicional →
      // Ele sorri pra eles e some na luz; os dois ficam com o pão na mão olhando o lugar vazio
      const a0 = C0.inicio;
      const tp = M.parte ?? a0 + D * 0.12, te = M.entrega ?? a0 + D * 0.22, tm = M.marcas ?? a0 + D * 0.33, to = M.olhos ?? a0 + D * 0.44, tr = M.troca ?? a0 + D * 0.55, ts = M.some ?? a0 + D * 0.82;
      cleo.root.position.set(-2.35, 0.7, 0.3); cleo.root.rotation.y = Math.PI / 2;
      amigo.root.position.set(2.35, 0.7, 0.3); amigo.root.rotation.y = -Math.PI / 2;
      const ergue = S((t - a0 - 0.2) / 1.0) * (1 - S((t - tp) / 0.6)), parte = S((t - tp) / 0.8), da = S((t - te) / 1.2), pega = S((t - te - 0.9) / 0.6);
      const mostra = S((t - tm) / 0.8), abre = S((t - to) / 0.6);
      const fl = Math.max(0, 1 - Math.abs(t - tr - 1.0) / 1.0), troca = t > tr + 1.0;
      const sumir = S((t - ts) / 1.2), fl2 = Math.max(0, 1 - Math.abs(t - ts - 0.8) / 0.8);
      const J = troca ? jesusT : jesus, Jo = troca ? jesus : jesusT;
      J.root.visible = sumir < 0.55; Jo.root.visible = false;
      J.root.position.set(0, 0.7, -1.35); J.root.rotation.y = 0;
      const frente = { lx: -1.3 - 0.35 * ergue, lz: 0.32 - 0.12 * ergue + 0.1 * parte, le: 0.45, rx: -1.3 - 0.35 * ergue, rz: -0.32 + 0.12 * ergue - 0.1 * parte, re: 0.45 };
      const entrega = { lx: -1.25, lz: 0.95, le: 0.15, rx: -1.25, rz: -0.95, re: 0.15 };
      const palmas = { lx: -1.45, lz: 0.5, le: 0.95, rx: -1.45, rz: -0.5, re: 0.95 };   // mãos erguidas, palmas pra frente: as marcas à mostra
      const mix = (A, B, k) => Object.fromEntries(Object.keys(A).map((q) => [q, A[q] + (B[q] - A[q]) * k]));
      const BR = mostra > 0 ? mix(entrega, palmas, mostra) : mix(frente, entrega, da);
      J.pose(t, { sentado: true, bracos: BR, cabeca: { yaw: 0.35 * Math.sin(Math.PI * da) * (t < te + 0.6 ? -1 : 1), pitch: 0.18 - 0.28 * ergue }, expr: { smile: 0.6 + 0.3 * abre, fechados: ergue } });
      for (const B of [jesus, jesusT]) if (!B.root.userData.marcas) { B.root.userData.marcas = true; B.bracos.forEach((br) => { const mao = br.segura?.parent || br.cotovelo; for (const zz of [0.142, -0.142]) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), new THREE.MeshStandardMaterial({ color: 0x9a2418, roughness: 0.7 })); m.scale.set(1, 1, 0.35); m.position.set(0, (br.segura ? br.segura.position.y + 0.04 : -0.5), zz); mao.add(m); } }); }
      const maos = (b) => b.bracos.map((x) => (x.segura || x.cotovelo).getWorldPosition(new THREE.Vector3()));
      J.root.updateMatrixWorld(true); cleo.root.updateMatrixWorld(true); amigo.root.updateMatrixWorld(true);
      const [jE, jD] = maos(J), mC = maos(cleo), mA = maos(amigo);
      const meio = jE.clone().add(jD).multiplyScalar(0.5);
      const alvoC = mC[0].clone().add(mC[1]).multiplyScalar(0.5), alvoA = mA[0].clone().add(mA[1]).multiplyScalar(0.5);
      const pE = meio.clone().lerp(jE, 0.55 * parte), pD = meio.clone().lerp(jD, 0.55 * parte);
      const qE = da > 0 ? jE.clone() : pE, qD = da > 0 ? jD.clone() : pD;
      paoE.position.copy(qE.lerp(alvoC, pega)); paoD.position.copy(qD.lerp(alvoA, pega));
      paoE.rotation.set(0, 0.6 * pega, 0.25 * parte); paoD.rotation.set(0, -0.6 * pega, -0.25 * parte);
      paoE.scale.setScalar(1.0); paoD.scale.setScalar(1.0);
      const recebe = S((t - te - 0.2) / 0.8);
      for (const [p, s2] of [[cleo, 1], [amigo, -1]]) p.pose(t, { sentado: true, lean: 0.1 * recebe - 0.14 * abre, bracos: { lx: -0.6 - 0.75 * recebe, lz: 0.25, le: 0.55 - 0.25 * recebe, rx: -0.6 - 0.75 * recebe, rz: -0.25, re: 0.55 - 0.25 * recebe }, cabeca: { yaw: s2 * (0.55 - 0.15 * sumir), pitch: 0.12 + 0.08 * abre }, expr: { smile: 0.1 + 0.75 * abre, aberta: 0.7 * abre * (1 - 0.5 * sumir), susto: 0.5 * abre * (1 - sumir), brilho: abre } });
      halo.position.set(0, 2.7, -1.1); const hk = Math.max(fl, fl2); halo.scale.setScalar(3.0 + 2.5 * hk); halo.material.opacity = 0.85 * hk; halo.visible = hk > 0.01;
      brilho.intensity = 1.5 * abre + 10 * hk + 1.0 * parte; faisca.mat.opacity = Math.min(1, abre * 1.2 + fl2); faisca.atualizar(t, { forca: 0.6 + abre });
      chama.scale.y = 1 + 0.2 * Math.sin(t * 13);
    }
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    const zg = (tt) => 1.0 * (tt - inicio) + (modo === "rostos" ? 20 : modo === "longe" ? 40 : 0);
    if (modo === "estrada") { const tj = M.junta ?? inicio + D * 0.36; return [
      { inicio, fim: tj + 0.8, fn: (tt, u) => { const z = zg(tt); return { pos: V(-1.0 + 0.8 * u, 3.8, z + 13.0 - 1.2 * u), alvo: V(-0.6, 2.4, z), fov: 44 }; } },   // os dois, tristes, andando
      { inicio: tj + 0.8, fim, fn: (tt, u) => { const z = zg(tt); return { pos: V(4.4 - 0.6 * u, 3.6, z + 12.0 - 1.0 * u), alvo: V(0.4, 2.5, z - 0.6), fov: 44 }; } },   // Jesus chega e anda ao lado deles
    ]; }
    if (modo === "rostos") return [{ inicio, fim, fn: (tt, u) => { const z = zg(tt); return { pos: V(0.4 - 0.6 * u, 3.4, z + 9.5 - 0.6 * u), alvo: V(0.3, 2.7, z), fov: 40 }; } }];
    if (modo === "longe") return [{ inicio, fim, fn: (tt, u) => { const z = zg(tt); return { pos: V(7 - 4 * u, 13 + 2 * u, z + 18 + 3 * u), alvo: V(0.3, 1.8, z - 2), fov: 46 }; } }];
    const a0 = inicio, tp = M.parte ?? a0 + D * 0.12, te = M.entrega ?? a0 + D * 0.22, tm = M.marcas ?? a0 + D * 0.33, to = M.olhos ?? a0 + D * 0.44, tr = M.troca ?? a0 + D * 0.55, ts = M.some ?? a0 + D * 0.82;
    return [
      { inicio, fim: te, fn: (tt, u) => ({ pos: V(0.5 - 0.5 * u, 3.6, 8.6 - 0.9 * u), alvo: V(0, 2.4, -0.7), fov: 44 }) },                 // Jesus agradece e parte o pão
      { inicio: te, fim: tm, fn: (tt, u) => ({ pos: V(-4.8 + 0.8 * u, 4.0, 6.8 - 0.6 * u), alvo: V(0.2, 2.2, -0.2), fov: 46 }) },           // entrega o pão aos dois
      { inicio: tm, fim: to, fn: (tt, u) => ({ pos: V(0.2, 3.3, 6.4 - 0.6 * u), alvo: V(0, 2.7, -1.0), fov: 40 }) },   // de cima: as mãos dEle com as MARCAS DOS PREGOS
      { inicio: to, fim: tr, fn: (tt, u) => ({ pos: V(-5.4 + 0.5 * u, 3.0, 3.6), alvo: V(1.6, 2.6, 0.1), fov: 42 }) },                       // os olhos deles se abrem
      { inicio: tr, fim: ts, fn: (tt, u) => ({ pos: V(0, 3.2, 7.4 - 0.9 * u), alvo: V(0, 2.7, -1.2), fov: 44 }) },                           // o brilho: a roupa se transforma (devagar)
      { inicio: ts, fim, fn: (tt, u) => ({ pos: V(0, 4.2, 9.6 + 0.6 * u), alvo: V(0, 2.2, -0.6), fov: 46 }) },                              // Ele some na luz; os dois com o pão na mão
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: pao ? ESTILO_NOITE : ESTILO_DIA, nevoa: pao ? { cor: 0x2a1e18, densidade: 0.006 } : { cor: 0xe8b890, densidade: 0.006 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// TÚNEL
// =====================================================================================================================
export function tunel(THREE, kit, modo = "entra") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  const Z0 = 20, Z1 = 150, R = 7.5;                       // túnel de z=Z0 até Z1 (o carro anda em +z)
  // céu noturno e montanha
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.MeshBasicMaterial({ color: 0x2a3a6e, side: THREE.BackSide, fog: false })); root.add(ceu);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x1a2418, roughness: 1 })); chao.rotation.x = -Math.PI / 2; root.add(chao);
  const asfalto = new THREE.Mesh(new THREE.PlaneGeometry(10, 400), matTex(THREE, "pedra", [3, 120], { corTex: "#3a3a40" })); asfalto.rotation.x = -Math.PI / 2; asfalto.position.set(0, 0.02, 60); root.add(asfalto);
  for (let i = 0; i < 70; i++) root.add(em(rb(0.18, 0.02, 1.6, 0xf2e8a0, 0.01, { emissive: 0x8a8040, emissiveIntensity: 0.6 }), 0, 0.04, -60 + i * 4));   // faixa do meio
  /* (sem a bola da montanha: ela tampava a boca do túnel; a fachada já faz a montanha) */
  // boca do túnel (arco de concreto) e o tubo por dentro
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(R, R, Z1 - Z0, 40, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8a8a94, emissive: 0x1a1a22, roughness: 0.95, side: THREE.DoubleSide }));
  tubo.rotation.set(Math.PI / 2, 0, 0); tubo.position.set(0, 0, (Z0 + Z1) / 2); root.add(tubo);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R + 0.6, 0.9, 12, 40, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8a8a90, roughness: 0.9 })); arco.position.set(0, 0, Z0); root.add(arco);
  const arco2 = arco.clone(); arco2.position.z = Z1; root.add(arco2);
  // fachada da montanha em volta da boca (bloqueia o "monte" por dentro)
  const fach = new THREE.Mesh(new THREE.RingGeometry(R + 0.4, 90, 40, 1, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x4a6a44, roughness: 1, side: THREE.DoubleSide })); fach.position.set(0, 0, Z0 - 0.05); root.add(fach);
  const fach2 = fach.clone(); fach2.position.z = Z1 + 0.05; root.add(fach2);
  // luzes do teto (bloquinhos emissivos) e 3 luzes que acompanham o carro por dentro
  for (let z = Z0 + 2; z < Z1 - 2; z += 6) root.add(em(rb(1.6, 0.12, 0.5, 0xfff0c8, 0.03, { emissive: 0xffd890, emissiveIntensity: 2.2 }), 0, R - 0.25, z));
  const luzT = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffd890, 0, 14, 1.6); root.add(l); return l; });
  // a SAÍDA: um disco de luz branca (some atrás o mundo de luz onde Jesus aparece)
  const saida = new THREE.Mesh(new THREE.CircleGeometry(R, 40, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false })); saida.position.set(0, 0, Z1 - 0.3); saida.rotation.y = Math.PI; root.add(saida);
  const halo = new THREE.PointLight(0xfff4e0, 0, 60, 1.2); halo.position.set(0, 4, Z1 - 4); root.add(halo);
  // o mundo de luz depois da saída: esfera branca + Jesus
  const luzMundo = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.BackSide, toneMapped: false, fog: false })); luzMundo.position.set(0, 4, Z1 + 26); root.add(luzMundo);
  const chaoLuz = new THREE.Mesh(new THREE.CircleGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false })); chaoLuz.rotation.x = -Math.PI / 2; chaoLuz.position.set(0, 0.08, Z1 + 26); root.add(chaoLuz);
  const jesus = criar(THREE, kit, "jesusElam"); jesus.root.position.set(0, 0, Z1 + 22); jesus.root.rotation.y = Math.PI; root.add(jesus.root);
  // (v2, pedido do usuário) a luz em Jesus: aura dourada suave atrás dEle (visível no branco), raios dourados e contraluz
  const aura = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d");
    const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, "rgba(255,200,90,0.95)"); gr.addColorStop(0.45, "rgba(255,214,120,0.5)"); gr.addColorStop(1, "rgba(255,240,200,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, toneMapped: false, fog: false })); return sp; })();
  aura.scale.setScalar(8.5); aura.position.set(0, 3.0, Z1 + 23.2); aura.visible = false;   // (v2) sem dourado: o fundo fica o MESMO branco brilhante do túnel
  const raiosJ = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 7), new THREE.MeshBasicMaterial({ color: 0xffd890, transparent: true, opacity: 0.22, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide })); m.geometry.translate(0, 3.5, 0); m.position.set(0, 3.2, Z1 + 23.4); m.rotation.z = (i / 12) * Math.PI * 2; m.visible = false; root.add(m); raiosJ.push(m); }
  const contraJ = new THREE.DirectionalLight(0xffe8b0, 2.2); contraJ.position.set(0, 6, Z1 + 30); contraJ.target.position.set(0, 2.5, Z1 + 22); root.add(contraJ, contraJ.target);
  const jMats = []; jesus.root.traverse((o) => { if (o.isMesh && o.material && o.material.emissive) { o.material = o.material.clone(); o.material.emissive = new THREE.Color(0xffffff); o.material.emissiveIntensity = 0.18; jMats.push(o.material); } });
  const jGlow = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d");
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.3, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,0.85)"); gr.addColorStop(0.75, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, fog: false })); })();
  jGlow.position.set(0, 3.1, Z1 + 21.0); jGlow.renderOrder = 5; root.add(jGlow);
  const veu = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false, fog: false, depthWrite: false })); veu.position.set(0, 3, Z1 + 18.6); veu.rotation.y = Math.PI; veu.renderOrder = 6; root.add(veu);   // véu de luz branca na frente dEle: o FADE sem transparência nos blocos   // anel de luz branca por cima das BORDAS dEle: Jesus emitindo a luz (o rosto fica limpo)   // a luz saindo dEle (por cima das bordas)
  const jLuz = new THREE.PointLight(0xfff0d8, 2.2, 14, 1.3); jLuz.position.set(0, 3.5, Z1 + 17); root.add(jLuz);
  const jHemi = new THREE.HemisphereLight(0xffffff, 0xffe8c8, 0); root.add(jHemi);
  const faisca = vagalumes(THREE, kit, root, { n: 40, centro: [0, 3, Z1 + 21], raio: [3, 2.2, 1.5], cor: 0xfff0b0, tam: 0.05, semente: 88 });
  // flash branco que cobre a tela no instante da luz (preso à câmera via planos: fica sempre na frente dela)
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false, depthTest: false, fog: false })); flash.renderOrder = 999; root.add(flash);
  // o carro
  const C = carro(THREE, kit, { interior: false, cor: 0x3a6ab0 }); const carroG = new THREE.Group(); carroG.add(C.root); carroG.scale.setScalar(0.55); carroG.visible = false; root.add(carroG);   /* POV: a câmera é o carro */
  const farolCam = new THREE.PointLight(0xfff0c8, 0, 30, 1.4); root.add(farolCam);
  // (v2) "Eu atravesso cada túnel com você": uma luz quente (a presença de Deus) vai do lado do carro, dentro do túnel
  const orbe = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false })); root.add(orbe);
  const orbeHalo = brilhoSprite(THREE, "255,214,120"); orbeHalo.material.opacity = 1; root.add(orbeHalo);
  const orbeHalo2 = brilhoSprite(THREE, "255,236,200"); orbeHalo2.material.opacity = 0.45; orbeHalo2.material.fog = false; orbeHalo.material.fog = false; root.add(orbeHalo2);   // (v2) halo grande em volta: a luz bem aparente
  const orbeLuz = new THREE.PointLight(0xffd890, 0, 9, 1.4); root.add(orbeLuz);
  root.add(new THREE.HemisphereLight(0x7a8ac8, 0x2a2a30, 1.0));
  for (const sx of [-1, 1]) { root.add(em(rb(0.25, 6, 0.25, 0x5a5a62, 0.05), sx * 6.5, 3, Z0 - 6)); const lp = new THREE.PointLight(0xffd890, 12, 14, 1.4); lp.position.set(sx * 5.8, 6, Z0 - 6); root.add(lp); root.add(em(rb(1.2, 0.2, 0.5, 0xfff0c8, 0.03, { emissive: 0xffd890, emissiveIntensity: 2 }), sx * 6.0, 6, Z0 - 6)); }
  const luar = new THREE.DirectionalLight(0x9ab0ff, 1.2); luar.position.set(-30, 40, -10); root.add(luar);

  let C0 = { inicio: 0, fim: 8 }, M = {}, camPos = V(0, 3, 0), camAlvo = V(0, 2, 10);
  // posição do carro no tempo (cada modo começa num trecho diferente)
  const zCarro = (t) => {
    const tt = t - C0.inicio, D = Math.max(2, C0.fim - C0.inicio);
    if (modo === "entra") return Z0 - 34 + tt * ((Z0 + 30 - (Z0 - 34)) / D);
    if (modo === "dentro") return Z0 + 50 + tt * (40 / D);
    const tl = M.luz ?? C0.inicio + D * 0.62; return Math.min(Z1 + 6, Z1 - 34 + (t - C0.inicio) * (36 / Math.max(1, tl - C0.inicio)));
  };
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const z = zCarro(t); carroG.position.set(-1.6, 0.02 + Math.sin(t * 9) * 0.01, z);
    C.rodas.forEach((w) => (w.rotation.x = t * 8));
    C.farois.forEach((f) => (f.intensity = 500));
    const dentro = z > Z0 - 2 && z < Z1;
    luzT.forEach((l, i) => { const lz = Math.floor((z - 6 + i * 6 - Z0) / 6) * 6 + Z0 + 4; l.position.set(0, R - 0.8, lz); l.intensity = dentro ? 9 : 0; });
    const perto = S((z - (Z1 - 60)) / 50); halo.intensity = (modo === "luz" && t > (M.luz ?? 1e9)) ? 0 : 40 * perto;
    farolCam.position.set(0, 2.0, z + 6); farolCam.intensity = dentro ? 2 : 6;
    const vo = modo === "dentro" ? S((t - (M.junto ?? C0.inicio + (C0.fim - C0.inicio) * 0.4)) / 1.2) : 0;
    orbe.visible = orbeHalo.visible = orbeHalo2.visible = vo > 0.01; orbe.position.set(-1.75 + 0.1 * Math.sin(t * 1.7), 3.0 + 0.12 * Math.sin(t * 2.3), z + 6.5 - 3 * (1 - vo)); orbeHalo.position.copy(orbe.position); orbeHalo2.position.copy(orbe.position); orbe.scale.setScalar(Math.max(0.01, vo)); orbeHalo.scale.setScalar(Math.max(0.01, vo) * 0.75 * (1 + 0.08 * Math.sin(t * 3))); orbeHalo2.scale.setScalar(Math.max(0.01, vo) * 1.5 * (1 + 0.06 * Math.sin(t * 2)));   // (v3, usuário) halo pequeno: a bolinha com só um pouco de brilho em volta orbeLuz.position.copy(orbe.position); orbeLuz.intensity = 4 * vo;
    // o flash e Jesus
    const tl = M.luz ?? C0.inicio + (C0.fim - C0.inicio) * 0.62;
    let fl = 0; if (modo === "luz") fl = t < tl - 0.05 ? S((t - tl + 0.6) / 0.5) : 0;   // (v2) o clarão cobre a estrada; no corte Jesus já aparece perto e nítido (sem clarão por cima = nada piscando)
    { const jv = modo !== "luz" || t >= tl - 0.05; jesus.root.visible = jv;
      // (v2, pedido do usuário) Jesus aparece com FADE e EMITE a mesma luz branca do fim do túnel
      const fa = modo === "luz" ? S((t - tl + 0.05) / 1.1) : 1;   // fade: Ele surge de dentro da luz branca
      jMats.forEach((mt) => { mt.emissiveIntensity = 0.08 + 0.03 * Math.sin(t * 2); });   // a roupa e o rosto brilhando de leve (luz saindo dEle)
      jGlow.visible = false; veu.visible = modo === "luz" && jv && fa < 0.999; veu.material.opacity = 1 - fa; }
    flash.material.opacity = fl; flash.visible = fl > 0.01;
    flash.position.copy(camPos).add(camAlvo.clone().sub(camPos).normalize().multiplyScalar(1.2)); flash.lookAt(camPos);
    jesus.pose(t, { bracos: { lx: -0.5 - 0.35 * S((t - tl - 1.0) / 1.0), lz: 0.35 + 0.25 * S((t - tl - 1.0) / 1.0), le: 0.4, rx: -0.5 - 0.35 * S((t - tl - 1.0) / 1.0), rz: -0.35 - 0.25 * S((t - tl - 1.0) / 1.0), re: 0.4 }, cabeca: { yaw: 0, pitch: 0.05 + 0.03 * Math.sin(t * 1.2) }, expr: { smile: 0.9 } });
    jHemi.intensity = modo === "luz" && t > tl ? 0.55 : 0;
    raiosJ.forEach((m, i) => { m.rotation.z = (i / 12) * Math.PI * 2 + t * 0.08; m.material.opacity = 0.3 + 0.08 * Math.sin(t * 1.5 + i); });
    aura.scale.setScalar(8.5 + 0.35 * Math.sin(t * 1.2));
    faisca.atualizar(t, { forca: 0.7 });
    return { miguel: { visivel: false } };
  }
  const reg = (fn) => (tt, u) => { const o = fn(tt, u); camPos = o.pos.clone(); camAlvo = o.alvo.clone(); return o; };
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    const segue = () => reg((tt) => { const z = zCarro(tt), b = 0.03 * Math.sin(tt * 9); return { pos: V(-1.6, 2.3 + b, z), alvo: V(-1.2, 2.2 + b, z + 20), fov: 52 }; });
    if (modo === "entra") return [
      { inicio, fim, fn: segue() },   // POV do carro: chega na boca do túnel e entra no escuro                                                                                         // dentro: escuro, a saída lá longe
    ];
    if (modo === "dentro") return [{ inicio, fim, fn: segue() }];
    const tl = M.luz ?? inicio + D * 0.62;
    return [
      { inicio, fim: tl - 0.05, fn: segue() },                                                                                                // chegando na saída de luz
      { inicio: tl - 0.05, fim, fn: reg((tt, u) => ({ pos: V(0.1 * u, 2.95, Z1 + 15.2 - 0.6 * u), alvo: V(0, 2.75, Z1 + 22), fov: 40 })) },   // (v2) o ROSTO de Jesus desde o 1º instante: do peito pra cima, perto mas sem colar                                          // JESUS na luz
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: modo === "luz" ? { ...ESTILO_NOITE, quente: 0, grade: { contraste: 1.05, saturacao: 1.05, vinheta: 0 }, bloom: { forca: 0.28, raio: 0.3, limiar: 0.97 } } : ESTILO_NOITE, nevoa: modo === "luz" ? { cor: 0xffffff, densidade: 0.002 } : { cor: 0x0c1020, densidade: 0.01 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// O CEGO DE NASCENÇA (João 9) — cenas NOVAS do Elam 21: uma rua de cidade com casas de pedra e toldos ao sol da tarde
//   "rua"     : o cego sentado num banquinho junto ao muro, com a tigela; Jesus e três discípulos vêm andando, param, e um
//               discípulo aponta pra ele perguntando ([acao: pergunta]); Jesus responde de mão aberta ([acao: ninguem])
//   "cura"    : Jesus se inclina e passa as mãos nos olhos dele (o barro); os discípulos olham de perto
//   "piscina" : o tanque de Siloé: ele lava o rosto, levanta a cabeça e ENXERGA; depois Jesus chega e ele põe a mão no peito
// =====================================================================================================================
export function cego(THREE, kit, modo = "rua") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const r = kit.rng(2141);
  ceuSol(THREE, root, { baixo: [1.0, 0.86, 0.66], alto: [0.5, 0.68, 0.92], sol: [-0.5, 0.35, 0.8], corSol: [1.0, 0.9, 0.7] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "pedra", [50, 50], { corTex: "#c8b494" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const piscina = modo === "piscina";
  if (!piscina) {
    // casas de pedra clara com portas de madeira, janelinhas e toldos listrados; muro baixo atrás do cego
    const cores = [0xe8d8b8, 0xdcc8a4, 0xf0e2c4, 0xd8c09a];
    for (let i = 0; i < 7; i++) { const x = -16 + i * 5.4, h = 5 + r() * 2.5;
      root.add(em(rb(5.2, h, 4, cores[i % 4], 0.08), x, h / 2, -6.2));
      root.add(em(rb(1.1, 2.0, 0.1, 0x7a5232, 0.04), x - 0.8, 1.0, -4.15));
      root.add(em(rb(0.8, 0.8, 0.1, 0x3a2a22, 0.03), x + 1.2, 3.2, -4.15));
      if (i % 2 === 0) { const toldo = em(rb(2.6, 0.08, 1.6, i % 4 ? 0xc8503a : 0x3a7ab0, 0.03), x + 0.6, 2.7, -3.5, 0.35, 0, 0); root.add(toldo); } }
    root.add(em(rb(9, 1.0, 0.7, 0xcab490, 0.1), 3.2, 0.5, -3.4));                                  // muro onde ele encosta
    for (let i = 0; i < 5; i++) root.add(em(bola(0.35, 0.3, 0.35, [0xb86a3a, 0xc8884a, 0x8a6a4a][i % 3]), -6 + i * 1.1, 0.3, -3.6));   // jarros
    root.add(em(rb(1.2, 0.7, 0.8, 0x8a6a48, 0.05), -9.2, 0.35, -3.2));                               // banca de frutas
    for (let i = 0; i < 8; i++) root.add(em(bola(0.13, 0.13, 0.13, [0xe8a030, 0xc83a2a, 0x7ab040][i % 3]), -9.6 + (i % 4) * 0.25, 0.78, -3.3 + Math.floor(i / 4) * 0.25));
  } else {
    // o tanque de Siloé à ESQUERDA (x < 0): borda de pedra, água, colunas com arcos no fundo
    root.add(em(rb(0.6, 0.5, 9, 0xd8c8a8, 0.05), -0.3, 0.25, -1));                                 // borda
    root.add(em(rb(9, 0.5, 0.6, 0xd8c8a8, 0.05), -4.8, 0.25, 3.3)); root.add(em(rb(9, 0.5, 0.6, 0xd8c8a8, 0.05), -4.8, 0.25, -5.3));
    const agua = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 8.0, 30, 30), new THREE.MeshStandardMaterial({ color: 0x5aa8c8, roughness: 0.15, metalness: 0.2 }));
    agua.rotation.x = -Math.PI / 2; agua.position.set(-4.8, 0.35, -1); root.add(agua); root.userData.agua = agua;
    for (const z of [-7, -3, 1]) root.add(em(cil(0.4, 0.45, 5, 0xe8dcc0), -9.6, 2.5, z));
    root.add(em(rb(1, 0.6, 10, 0xe0d2b4, 0.05), -9.6, 5.2, -3));
    for (let i = 0; i < 4; i++) root.add(em(rb(4, 4 + i % 2, 3, 0xe8d8b8, 0.08), 4 + i * 4.4, 2.2, -8));
    root.add(em(rb(1.3, 0.5, 1.0, 0xcab490, 0.08), 0.9, 0.25, -0.4));                               // a pedra onde ele senta
  }
  luzCinema(THREE, root, { sol: 2.6, pos: [-7, 10, 9], hemi: 1.05, contra: 1.1, corSol: 0xffe0b8 });
  const fill = new THREE.PointLight(0xffe0c0, 2.2, 12, 1.3); fill.position.set(0, 4, 7); root.add(fill);
  const aves = passaros(THREE, kit, root, { n: 4, y: 12, z: -24 });

  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const homem = criar(THREE, kit, "cegoElam", { semente: 381, cabelo: { estilo: "cacheado", cor: [0x2a1d16, 0x342418] }, barba: [0x2a1d16, 0x342418], roupa: { tunica: true, tronco: 0x8e7a5c, colete: 0x5a4a36, cinto: 0x4a3a28, sandalia: 0x5a4028 } }); root.add(homem.root);
  const discs = piscina ? [] : ["discipuloA", "discipuloB", "discipuloC"].map((n) => { const p = criar(THREE, kit, n); root.add(p.root); return p; });
  const passantes = piscina ? [] : [3.4, 4.6, 3.4, 4.6].map((z, i) => { const f = ["discipuloA", "discipuloB", "discipuloC", "pastorElam"][i]; const p = criar(THREE, kit, f, { semente: 401 + i, roupa: { tunica: true, tronco: [0xb86a4a, 0x4a7ab0, 0xc8a050, 0x6a8a4a][i], cinto: 0x5a3a20, sandalia: 0x6a4a2a } }); root.add(p.root); p.root.visible = false; return Object.assign(p, { userData: { z } }); });
  const tigela = piscina ? null : em(cil(0.44, 0.28, 0.16, 0x9a6a3a), 3.4, 0.08, -0.9); if (tigela) root.add(tigela);
  const banco = piscina ? null : em(rb(1.0, 0.6, 0.8, 0x8a6a48, 0.06), 2.6, 0.3, -2.4); if (banco) root.add(banco);
  const brilho = new THREE.PointLight(0xfff2c8, 0, 6, 1.4); root.add(brilho);
  const faisca = vagalumes(THREE, kit, root, { n: 26, centro: [1.6, 3.0, -0.6], raio: [1.0, 0.8, 0.8], cor: 0xfff0b0, tam: 0.05, semente: 63 }); faisca.mat.opacity = 0;
  const respingos = [];
  if (piscina) for (let i = 0; i < 14; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), new THREE.MeshBasicMaterial({ color: 0xc8eaff, transparent: true, opacity: 0, toneMapped: false })); g.userData = { a: r() * 6.28, v: 0.8 + r() * 0.8 }; root.add(g); respingos.push(g); }

  let C0 = { inicio: 0, fim: 10 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, D = Math.max(2, C0.fim - C0.inicio);
    aves.atualizar(t);
    if (modo === "rua" || modo === "pede" || modo === "pergunta") {
      // (v2) três momentos: "rua" = Jesus e os discípulos andando pela rua cheia; "pede" = o cego pedindo esmola com a tigela,
      // gente passando sem olhar; "pergunta" = eles param, um discípulo aponta e pergunta, e Jesus responde ([acao: ninguem])
      const tn = M.ninguem ?? C0.inicio + D * 0.75, tq = C0.inicio + 0.5;
      const andando = modo === "rua" ? 1 : modo === "pede" ? 1 - S((tt - Math.max(1.2, D - 1.6)) / 0.8) : 0;
      const x0 = modo === "rua" ? -9.5 + 1.1 * tt : modo === "pede" ? -5.2 + 1.1 * Math.min(tt, Math.max(1.2, D - 1.2)) : -0.56;
      jesus.root.position.set(x0, 0, 0.5); jesus.root.rotation.y = Math.PI / 2 - (modo === "pergunta" ? 1.3 * S((t - tn + 0.3) / 0.7) : 0);
      const pos = [[-2.4, 0.3], [-4.1, 1.9], [-5.6, 0.2]];
      discs.forEach((p, i) => { p.root.position.set(x0 + pos[i][0], 0, pos[i][1]); p.root.rotation.y = Math.PI / 2; });
      const aponta = modo === "pergunta" ? S((t - tq) / 0.5) * (1 - S((t - tn) / 0.6)) : 0;
      const responde = modo === "pergunta" ? S((t - tn) / 0.5) : 0;
      jesus.pose(t, { andar: andando, fase: x0 * 0.9, bracos: responde > 0 ? { lx: 0.05, lz: 0.1, le: 0, rx: -0.9 * responde, rz: -0.55 * responde, re: 0.3 } : {}, cabeca: { yaw: modo === "pergunta" ? -0.15 - 0.1 * Math.sin(Math.PI * responde) : 0.05 * Math.sin(t), pitch: 0.05 }, expr: { smile: 0.55 } });
      discs.forEach((p, i) => p.pose(t, { andar: andando, fase: x0 * 0.9 + i * 0.3, bracos: i === 0 ? { lx: 0.05, lz: 0.1, le: 0, rx: -1.45 * aponta, rz: -0.15, re: 0 } : {}, cabeca: { yaw: i === 0 ? 0.1 + 0.1 * aponta : 0.2 + 0.1 * Math.sin(t + i), pitch: 0 }, expr: { smile: 0.2 } }));
      homem.root.position.set(2.6, 0.62, -2.4); homem.root.rotation.y = 0;
      const pede = modo === "pede" ? 0.5 + 0.5 * Math.sin(t * 2.2) : 0;
      homem.pose(t, { sentado: true, lean: 0.06 + 0.06 * pede, bracos: modo === "pede" ? { lx: -1.1 - 0.1 * pede, lz: -0.38, le: 0.5, rx: -1.1 - 0.1 * pede, rz: 0.38, re: 0.5 } : { lx: -0.5, lz: 0.2, le: 0.6, rx: -0.5, rz: -0.2, re: 0.6 }, cabeca: { yaw: (modo === "pergunta" ? -0.4 : 0.15 * Math.sin(t * 0.9)), pitch: -0.18 }, expr: { smile: 0.05, fechados: 1 } });
      if (tigela) { if (modo === "pede") { homem.root.updateMatrixWorld(true); const hs = homem.bracos.map((b) => (b.segura || b.cotovelo).getWorldPosition(new THREE.Vector3())); tigela.position.copy(hs[0].add(hs[1]).multiplyScalar(0.5)).add(V(0, 0.04, 0)); /* as duas mãos encostando na borda */ } else tigela.position.set(3.4, 0.08, -0.9); }
      passantes.forEach((q, i) => { const dir = i % 2 ? -1 : 1, x = dir * (-13 + ((t * 1.0 + i * 7) % 26)); q.root.position.set(x, 0, q.userData.z); q.root.rotation.y = dir * Math.PI / 2; q.root.visible = modo !== "pergunta"; q.pose(t, { andar: 1, fase: t * 0.9 + i, cabeca: { yaw: 0, pitch: 0 }, expr: { smile: 0.3 } }); });
    } else if (modo === "cura") {
      const tc = M.cura ?? C0.inicio + D * 0.45;
      const toca = S((t - C0.inicio - 0.5) / 0.6) * (1 - S((t - tc - 0.4) / 0.5));
      jesus.root.position.set(0.2, 0, -0.6); jesus.root.rotation.y = 2.25;
      jesus.pose(t, { lean: 0.18 * toca + 0.05, bracos: { lx: -1.15 * toca, lz: 0.15, le: 0.35 * toca, rx: -1.15 * toca, rz: -0.15, re: 0.35 * toca }, cabeca: { yaw: 0, pitch: 0.18 * toca }, expr: { smile: 0.7 } });
      homem.root.position.set(2.6, 0.62, -2.4); homem.root.rotation.y = 0;
      homem.pose(t, { sentado: true, lean: 0.02, bracos: { lx: -0.3, lz: 0.15, le: 0.5, rx: -0.3, rz: -0.15, re: 0.5 }, cabeca: { yaw: -0.55, pitch: 0.05 }, expr: { smile: 0.15 + 0.4 * S((t - tc) / 0.6), fechados: 1 } });
      const pos = [[-2.6, -1.8], [-4.6, -0.4], [-3.4, 1.3]];
      discs.forEach((p, i) => { p.root.position.set(pos[i][0], 0, pos[i][1]); p.root.rotation.y = 1.3; p.pose(t, { lean: 0.08, cabeca: { yaw: 0.1, pitch: 0.05 }, expr: { smile: 0.3 + 0.2 * Math.sin(t + i) } }); });
      brilho.position.set(1.9, 3.0, -1.4); brilho.intensity = 4 * toca; faisca.centro = null; faisca.mat.opacity = Math.min(1, toca); faisca.atualizar(t, { forca: 0.5 + toca });
    } else {
      const tv = C0.inicio + Math.min(1.8, D * 0.35), tj = M.ve ?? C0.inicio + D * 0.66;
      const lava = 1 - S((t - tv + 0.3) / 0.3), abre = S((t - tv) / 0.5), chega = S((t - tj) / 1.4);
      homem.root.position.set(0.9, 0.5, -0.4);
      homem.root.rotation.y = -Math.PI / 2 + (Math.PI / 2) * S((t - tv - 0.3) / 0.7);   // virado pra água → pra frente
      const mv = S((t - tj) / 0.7);   // (v2, pedido do usuário) "he got Me": ele olha as próprias MÃOS, emocionado por estar vendo
      const mergulha = lava * (0.5 + 0.5 * Math.sin(t * 7));
      const vira = 0.5 + 0.5 * Math.sin(t * 1.7);   // vira as mãos devagar, olhando uma e outra
      homem.pose(t, { sentado: true, lean: 0.4 * lava + 0.08 * mv, bracos: lava > 0.05 ? { lx: -1.5 - 0.5 * mergulha, lz: 0.2, le: 1.1 * mergulha, rx: -1.5 - 0.5 * mergulha, rz: -0.2, re: 1.1 * mergulha }
        : mv > 0.02 ? { lx: -2.4 * abre * (1 - mv) - 1.15 * mv - 0.12 * vira * mv, lz: 0.4 * (1 - mv) + 0.32 * mv, le: 0.2 * (1 - mv) + 1.35 * mv, rx: -2.4 * abre * (1 - mv) - 1.15 * mv - 0.12 * (1 - vira) * mv, rz: -0.4 * (1 - mv) - 0.32 * mv, re: 0.2 * (1 - mv) + 1.35 * mv }
        : { lx: -2.4 * abre, lz: 0.4, le: 0.2, rx: -2.4 * abre, rz: -0.4, re: 0.2 },
        cabeca: { yaw: 0.12 * (vira - 0.5) * mv, pitch: lava > 0.05 ? 0.35 : -0.25 * abre * (1 - mv) + 0.32 * mv }, expr: { smile: 0.2 + 0.8 * abre, fechados: 1 - abre, aberta: 0.4 * abre * (1 - mv) + 0.25 * mv, lagrima: 0.7 * mv } });
      respingos.forEach((g, i) => { const u = ((t * g.userData.v + i * 0.13) % 1);
        if (lava > 0.05) { g.position.set(-0.6 - 0.5 * u, 0.5 + 1.1 * u - 1.5 * u * u, -0.4 + Math.sin(g.userData.a) * 0.5 * u); g.material.opacity = 0.8 * lava * (1 - u); g.scale.setScalar(1); }
        else { const uu = ((t * 0.55 * g.userData.v + i * 0.29) % 1); g.position.set(0.9 + 0.5 * Math.sin(g.userData.a), 2.55 - 0.15 * Math.cos(g.userData.a) - 1.6 * uu * uu, -0.05 + 0.18 * Math.cos(g.userData.a * 2)); g.material.opacity = 0.95 * (1 - uu) * abre; g.scale.setScalar(1.1); } });   // a água ainda pingando do rosto e do cabelo
      brilho.position.set(1.4, 3.4, 1.2); brilho.intensity = 5 * abre * (1 - 0.5 * chega); faisca.mat.opacity = abre * (1 - 0.6 * chega); faisca.atualizar(t, { forca: 0.7 });
      jesus.root.visible = false;
      jesus.root.position.set(5.6 - 1.8 * chega, 0, 0.9); jesus.root.rotation.y = -Math.PI / 2 - 0.25;
      jesus.pose(t, { andar: chega > 0.02 && chega < 0.98 ? 1 : 0, fase: (t - tj) * 1.1, cabeca: { yaw: 0, pitch: 0.08 }, expr: { smile: 0.85 } });
      const ag = root.userData.agua; if (ag) { const p = ag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.04 * Math.sin(x * 1.3 + t * 2) + 0.03 * Math.cos(y * 1.7 - t * 1.6)); } p.needsUpdate = true; }
    }
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    if (modo === "rua") return [{ inicio, fim, fn: (tt, u) => { const x = -9.5 + 1.1 * (tt - inicio); return { pos: V(x + 2.5, 4.2, 13.5 - 1.0 * u), alvo: V(x - 1.5, 2.4, 0), fov: 46 }; } }];    // eles andando pela rua cheia
    if (modo === "pede") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(3.6 - 0.4 * u, 3.1, 2.9 - 0.3 * u), alvo: V(2.6, 1.9, -2.2), fov: 60 }) }];   // (v3) câmera à frente das pessoas que passam (ninguém cruza na frente)          // o cego pedindo, gente passando
    if (modo === "pergunta") { const tn = M.ninguem ?? inicio + D * 0.75; return [
      { inicio, fim: tn - 0.15, fn: (tt, u) => ({ pos: V(0.6 + 0.4 * u, 3.8, 11.5 - 0.8 * u), alvo: V(-1.0, 2.5, -0.4), fov: 46 }) },  // o discípulo aponta e pergunta
      { inicio: tn - 0.15, fim, fn: (tt, u) => ({ pos: V(-1.8 + 0.4 * u, 3.6, 8.8 - 0.6 * u), alvo: V(0.4, 2.7, 0.2), fov: 42 }) },    // Jesus: "ninguém"
    ]; }
    if (modo === "cura") return [
      { inicio, fim: inicio + D * 0.55, fn: (tt, u) => ({ pos: V(0.6 + 0.6 * u, 3.6, 9.2 - 0.8 * u), alvo: V(1.2, 2.5, -1.4), fov: 46 }) },         // Jesus toca os olhos dele
      { inicio: inicio + D * 0.55, fim, fn: (tt, u) => ({ pos: V(5.8 - 0.6 * u, 3.3, 5.6 - 0.4 * u), alvo: V(2.2, 2.7, -2.0), fov: 42 }) },          // o rosto do homem
    ];
    const tv = inicio + Math.min(1.8, D * 0.35), tj = M.ve ?? inicio + D * 0.66;
    return [
      { inicio, fim: tv + 0.2, fn: (tt, u) => ({ pos: V(-3.4 + 0.4 * u, 3.4, 7.6 - 0.5 * u), alvo: V(0.6, 1.9, -0.4), fov: 44 }) },                 // lavando o rosto no tanque
      { inicio: tv + 0.2, fim: tj, fn: (tt, u) => ({ pos: V(1.0, 3.3, 8.6 - 0.8 * u), alvo: V(0.9, 2.3, -0.4), fov: 42 }) },                 // ENXERGA
      { inicio: tj, fim, fn: (tt, u) => ({ pos: V(1.3 + 0.12 * u, 3.35, 5.3 - 0.4 * u), alvo: V(0.9, 2.8, -0.3), fov: 40 }) },                   // (v2) CLOSE: ele olhando as mãos, a água pingando, emocionado: "ganhou a Mim"
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf2e2c4, densidade: 0.006 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// O BARCO NA TEMPESTADE (Marcos 4) — cena NOVA do Elam 21: um barco de pesca de tábuas (aberto, sem atravessar ninguém),
// mar de ondas que se mexem de verdade, chuva e nuvens pesadas.
//   "tempestade": Jesus dorme sentado na popa, encostado num travesseiro; os discípulos agarrados nas bordas e um tirando
//                 água com o balde; [acao: calma] Jesus já está de pé com a mão estendida: o mar acalma, a chuva para e a lua aparece
//   "junto"     : a tempestade de novo, de longe e de perto: o barco balança e Jesus está SENTADO entre eles, com a mão no
//                 ombro de um discípulo, calmo
// =====================================================================================================================
export function barco(THREE, kit, modo = "tempestade") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const r = kit.rng(2151);
  const ceuM = new THREE.MeshBasicMaterial({ color: 0x2a3244, side: THREE.BackSide, fog: false }); const ceu = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), ceuM); root.add(ceu);
  // nuvens escuras (bolas achatadas) que se afastam na calma
  const nuvens = new THREE.Group(); root.add(nuvens);
  for (let i = 0; i < 16; i++) nuvens.add(em(bola(10 + r() * 8, 3 + r() * 2, 7 + r() * 5, 0x3a4252, { roughness: 1 }), -60 + r() * 120, 24 + r() * 8, -70 + r() * 60));
  const lua = em(bola(3.2, 3.2, 1, 0xf4f0dc, { emissive: 0xfff6dc, emissiveIntensity: 1.2 }), -24, 30, -90); root.add(lua);
  const estrelas = []; for (let i = 0; i < 60; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, fog: false })); s.position.set(-120 + r() * 240, 30 + r() * 60, -150 + r() * 40); root.add(s); estrelas.push(s); }
  // o mar
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(220, 220, 140, 140), new THREE.MeshStandardMaterial({ color: 0x1e4a6a, roughness: 0.35, metalness: 0.15, flatShading: false }));
  mar.rotation.x = -Math.PI / 2; root.add(mar);
  const espuma = []; for (let i = 0; i < 30; i++) { const e = em(bola(0.5 + r() * 0.6, 0.08, 0.3, 0xe8f0f8), -20 + r() * 40, 0, -25 + r() * 40); root.add(e); espuma.push(e); }
  // o barco: assoalho, costados de tábua (abertos por dentro), proa em cunha, bancos, mastro com vela enrolada, remos
  const B = new THREE.Group(); root.add(B);
  const mad = 0x8a5a34, madE = 0x6a4428;
  B.add(em(rb(3.4, 0.18, 8.4, madE, 0.05), 0, 0.3, 0));                                            // assoalho
  for (const s of [-1, 1]) { B.add(em(rb(0.2, 1.1, 8.2, mad, 0.06), s * 1.8, 0.85, 0)); B.add(em(rb(0.3, 0.12, 8.4, 0x9a6a40, 0.03), s * 1.82, 1.42, 0)); }   // costados + amurada
  B.add(em(rb(3.8, 1.1, 0.2, mad, 0.06), 0, 0.85, 4.1));                                           // popa
  for (const s of [-1, 1]) B.add(em(rb(0.2, 1.1, 2.7, mad, 0.06), s * 0.95, 0.85, -5.05, 0, s * 0.62, 0));   // proa em cunha
  B.add(em(rb(0.25, 1.3, 0.25, mad, 0.04), 0, 1.0, -6.1));
  for (const z of [-2.6, 0.4]) B.add(em(rb(3.4, 0.14, 0.7, 0x9a6a40, 0.03), 0, 0.95, z));          // bancos
  B.add(em(rb(3.4, 0.14, 1.2, 0x9a6a40, 0.03), 0, 0.95, 3.2));                                    // banco da popa
  B.add(em(cil(0.12, 0.14, 7.5, 0x7a4e2a), 0, 4.1, -1.2));                                         // mastro
  const travesseiro = em(bola(0.5, 0.26, 0.4, 0xb8a080), 1.35, 1.25, 3.4); B.add(travesseiro);
  const balde = em(cil(0.22, 0.18, 0.35, 0x7a5a3a), 0, 0, 0); B.add(balde);
  // pessoas: Jesus e quatro discípulos sentados nos bancos (afastados: ninguém encosta em ninguém)
  const jesus = criar(THREE, kit, "jesusElam"); B.add(jesus.root);
  const orbB = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); B.add(orbB);
  const orbBHalo = brilhoSprite(THREE, "255,244,214"); B.add(orbBHalo); const orbBLuz = new THREE.PointLight(0xfff0d0, 0, 9, 1.3); B.add(orbBLuz);
  orbB.visible = orbBHalo.visible = false;
  const nomes = [["discipuloA", -0.85, -2.6], ["discipuloB", 0.85, -2.6], ["discipuloC", -0.85, 0.4], ["pastorElam", 0.85, 0.4]];
  const discs = nomes.map(([n, x, z]) => { const p = criar(THREE, kit, n); p.root.position.set(x, 1.02, z - 0.1); p.root.rotation.y = Math.PI; B.add(p.root); return p; });
  // chuva
  const chuva = []; const cMat = new THREE.MeshBasicMaterial({ color: 0xaabbd8, transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 320; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.9), cMat); m.userData = { x: -14 + r() * 28, z: -16 + r() * 30, f: r(), v: 14 + r() * 4 }; root.add(m); chuva.push(m); }
  const hemi = new THREE.HemisphereLight(0x9aaac8, 0x2a3440, 1.4); root.add(hemi);
  const fillB = new THREE.PointLight(0xffd8b0, 7, 14, 1.3); fillB.position.set(0.5, 5.0, -4.5); B.add(fillB);
  for (const sx of [-1, 1]) { const f = new THREE.PointLight(0xffe0c0, 6, 12, 1.3); f.position.set(sx * 5.5, 5.0, 2.8); B.add(f); }
  const dir = new THREE.DirectionalLight(0xb8c8e8, 1.4); dir.position.set(-10, 20, 12); root.add(dir);
  const lampiao = new THREE.PointLight(0xffb060, 6, 9, 1.4); lampiao.position.set(0, 2.6, 2.2); B.add(lampiao);
  B.add(em(cil(0.14, 0.16, 0.3, 0xffd890, { emissive: 0xffb040, emissiveIntensity: 1.6 }), -1.5, 1.6, 2.4));
  const luzLua = new THREE.DirectionalLight(0xc8d8ff, 0); luzLua.position.set(-24, 30, -40); root.add(luzLua);

  let C0 = { inicio: 0, fim: 10 }, M = {};
  const calmaDe = (t) => modo === "tempestade" ? S((t - (M.calma ?? C0.inicio + (C0.fim - C0.inicio) * 0.7) - 0.3) / 2.2) : 0;
  const onda = (x, z, t, a) => a * (0.55 * Math.sin(x * 0.18 + t * 1.6) + 0.35 * Math.sin(z * 0.23 - t * 1.25 + 1.3) + 0.18 * Math.sin((x + z) * 0.5 + t * 2.4));
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const calma = calmaDe(t), A = 1.25 * (1 - calma) + 0.06;
    // mar (perto do barco as ondas ficam menores: a água nunca entra no barco)
    const p = mar.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x / 2.4, y / 6.0), k = Math.min(1, Math.max(0.12, (d - 0.9) / 1.6)); p.setZ(i, onda(x, -y, t, A * k)); }
    p.needsUpdate = true; mar.geometry.computeVertexNormals();
    espuma.forEach((e, i) => { e.position.y = onda(e.position.x, e.position.z, t, A) + 0.12; e.visible = A > 0.3; e.scale.x = 0.5 + 0.6 * (1 - calma); });
    // o barco sobe e desce e balança
    B.position.y = 0.05 + onda(0, 0, t, A * 0.5);
    B.rotation.z = (0.14 * (1 - calma) + 0.01) * Math.sin(t * 1.5); B.rotation.x = (0.08 * (1 - calma) + 0.005) * Math.sin(t * 1.15 + 0.8);
    // céu e luz: tempestade → noite limpa com lua
    ceuM.color.setRGB(0.165 - 0.1 * calma, 0.196 - 0.08 * calma, 0.267 + 0.08 * calma);
    nuvens.position.x = 40 * calma; nuvens.children.forEach((n) => (n.visible = calma < 0.98));
    lua.position.y = 30; lua.visible = calma > 0.02; lua.scale.setScalar(Math.max(0.01, calma) * 1 + 0.0);
    estrelas.forEach((s) => (s.material.opacity = calma));
    luzLua.intensity = 1.2 * calma; hemi.intensity = 1.4 + 0.2 * calma;
    chuva.forEach((m) => { const u = (m.userData.f + t * m.userData.v / 16) % 1; m.position.set(m.userData.x + 0.8 * u, 14 - u * 16, m.userData.z); m.material.opacity = 0.4 * (1 - calma); m.visible = calma < 0.97; });
    // Jesus: dormindo na popa → de pé com a mão estendida (tempestade) | sentado entre eles, mão no ombro (junto)
    if (modo === "tempestade") {
      // (v2) DESESPERO de verdade: agarrados nas bordas, olhando as ondas, um tirando água; em [acao: acorda] os dois do meio se
      // viram pra Jesus e estendem os braços gritando "Mestre!"; em [acao: abre] Ele abre os olhos, calmo; em [acao: calma] se
      // levanta e estende a mão — o mar acalma e os rostos passam do medo ao espanto
      const tc = M.calma ?? C0.inicio + (C0.fim - C0.inicio) * 0.7, ta = M.acorda ?? C0.inicio + (tc - C0.inicio) * 0.55, tb = M.abre ?? C0.inicio + (tc - C0.inicio) * 0.8;
      const lev = S((t - tc + 0.9) / 0.9), mao = S((t - tc + 0.1) / 0.5), acorda = S((t - ta) / 0.8), olha = S((t - tb) / 0.5);
      jesus.root.position.set(0.55, 1.02, 3.35); jesus.root.rotation.y = Math.PI;
      jesus.pose(t, { sentado: 1 - lev, lean: (1 - lev) * -0.05, bracos: lev < 0.5 ? { lx: -0.35, lz: 0.15, le: 0.7, rx: -0.35, rz: -0.15, re: 0.7 } : { lx: 0.05, lz: 0.1, le: 0, rx: -1.6 * mao - 0.1, rz: -0.25, re: 0.1 }, cabeca: { yaw: (1 - lev) * (0.35 - 0.3 * olha), pitch: (1 - lev) * (0.3 - 0.25 * olha) - 0.08 * lev }, expr: { smile: 0.2 + 0.4 * olha, fechados: 1 - olha } });
      discs.forEach((d, i) => { const medo = 1 - calma, pan = Math.sin(t * 5.5 + i * 1.9), bal = i === 1 ? Math.sin(t * 4) : 0;
        const vira = i >= 2 ? acorda : 0;
        d.root.rotation.y = Math.PI - Math.PI * vira;
        const grita = i >= 2 ? vira * (1 - calma) : 0;
        const br = grita > 0.05 ? { lx: -1.5 - 0.25 * Math.sin(t * 6 + i), lz: 0.25, le: 0.25, rx: -1.5 - 0.25 * Math.sin(t * 6 + i + 1), rz: -0.25, re: 0.25 }
          : i === 1 ? { lx: -1.0 - 0.5 * bal * medo, lz: 0.2, le: 0.9, rx: -1.0 - 0.5 * bal * medo, rz: -0.2, re: 0.9 }
          : { lx: -0.5 * medo - 0.1, lz: 0.95 * medo + 0.1, le: 0.35, rx: -0.5 * medo - 0.1, rz: -0.95 * medo - 0.1, re: 0.35 };
        d.pose(t, { sentado: true, lean: (0.18 + 0.06 * pan) * medo, bracos: br, cabeca: { yaw: grita > 0.05 ? 0.1 * pan : (0.55 * Math.sin(t * 2.0 + i * 1.3)) * medo, pitch: (0.2 + 0.1 * pan) * medo - 0.1 * calma }, expr: { smile: 0.15 * calma, triste: 0.5 * medo, susto: 1.0 * medo + 0.5 * calma * (1 - S((t - tc - 3) / 2)), aberta: 0.55 * medo + 0.5 * calma } }); });
      balde.position.set(0.85, 1.3 + 0.3 * Math.max(0, Math.sin(t * 4)) * (1 - calma), -2.95); balde.visible = true;
    } else {
      // (v2) a tempestade de novo: o barco balança, e Jesus está SENTADO no meio deles, com a mão no ombro de um discípulo, calmo
      // (v2, pedido do usuário) Deus no barco = um PONTO DE LUZ no meio deles (não o Jesus de branco)
      jesus.root.visible = false; orbB.visible = orbBHalo.visible = true; orbBLuz.intensity = 9;
      orbB.position.set(0.0, 3.75 + 0.12 * Math.sin(t * 1.6), 0.25);   // (v3) um pouco acima do barco, destacada orbBHalo.position.copy(orbB.position); orbBLuz.position.copy(orbB.position);
      orbBHalo.material.opacity = 1; orbBHalo.scale.setScalar(2.6 * (1 + 0.07 * Math.sin(t * 3)));
      jesus.root.position.set(0.0, 1.02, 0.3); jesus.root.rotation.y = Math.PI;
      discs[2].root.position.set(-1.2, 1.02, 0.2); discs[3].root.position.set(1.2, 1.02, 0.2); discs[0].root.position.set(-1.35, 1.02, -2.7); discs[1].root.position.set(1.35, 1.02, -2.7);
      jesus.pose(t, { sentado: true, bracos: { lx: -0.55, lz: 1.05, le: 0.15, rx: -0.2, rz: -0.2, re: 0.5 }, cabeca: { yaw: -0.3 + 0.1 * Math.sin(t * 0.6), pitch: 0.05 }, expr: { smile: 0.75 } });
      discs.forEach((d, i) => { const pan = Math.sin(t * 4 + i); d.pose(t, { sentado: true, lean: 0.12, bracos: { lx: -0.5, lz: 0.85, le: 0.3, rx: -0.5, rz: -0.85, re: 0.3 }, cabeca: { yaw: i === 2 ? 0.6 : i === 3 ? -0.6 : 0.35 * pan, pitch: i >= 2 ? -0.15 : 0.15 }, expr: { smile: i >= 2 ? 0.4 : 0, susto: i >= 2 ? 0.25 : 0.7, aberta: i >= 2 ? 0 : 0.4, lagrima: 0 } }); });   // os dois do lado olham pra luz
      balde.position.set(1.3, 0.48, -1.2);
    }
    return { miguel: { visivel: false } };
  }
  const W = (b) => b.localToWorld(new THREE.Vector3(0, 0, 0));
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    const segue = (p0, p1, a) => (tt, u) => { const y = B.position.y; return { pos: V(p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u + y * 0.6, p0[2] + (p1[2] - p0[2]) * u), alvo: V(a[0], a[1] + y * 0.8, a[2]), fov: 46 }; };
    if (modo === "tempestade") { const tc = M.calma ?? inicio + D * 0.7, ta = M.acorda ?? inicio + (tc - inicio) * 0.55, t1 = M.dorme ?? inicio + (ta - inicio) * 0.5; return [
      { inicio, fim: inicio + (t1 - inicio) * 0.5, fn: segue([13, 7, -15], [10, 6, -12], [0, 1.8, 0.5]) },
      { inicio: inicio + (t1 - inicio) * 0.5, fim: t1, fn: (tt, u) => { const o = segue([-7.5, 5.2, -7.0], [-6.8, 4.9, -6.2], [0, 2.3, -1.2])(tt, u); o.fov = 42; return o; } },   // (v2) de perto: eles tirando água, desesperados                                                  // o barco nas ondas, os discípulos desesperados
      { inicio: t1, fim: ta - 0.35, fn: (tt, u) => { const o = segue([-2.2, 7.4, -2.8], [-1.9, 7.1, -2.2], [0.55, 2.5, 3.35])(tt, u); o.fov = 36; return o; } },   // Jesus dormindo na popa
      { inicio: ta - 0.35, fim: (ta + tc - 0.9) / 2, fn: segue([9.0, 4.2, 1.9], [8.2, 4.1, 1.9], [0.3, 2.6, 1.9]) },
      { inicio: (ta + tc - 0.9) / 2, fim: tc - 0.9, fn: (tt, u) => { const o = segue([3.4, 5.0, -1.6], [3.0, 4.8, -1.1], [0.55, 2.8, 3.35])(tt, u); o.fov = 38; return o; } },   // (v2) outro ângulo: o rosto de Jesus abrindo os olhos                             // eles se viram e gritam "Mestre!"; Ele abre os olhos
      { inicio: tc - 0.9, fim: tc + 1.4, fn: segue([4.4, 11.5, -8.5], [4.0, 11.2, -8.0], [0.4, 3.2, 3.0]) },                      // Ele se levanta e estende a mão
      { inicio: tc + 1.4, fim, fn: segue([12, 9, -16], [16, 12, -21], [0, 1.6, 0.5]) },                                           // o mar vira espelho, a lua aparece
    ]; }
    return [
      { inicio, fim: inicio + D * 0.5, fn: segue([-14, 8, -13], [-11, 7, -11], [0, 1.8, 0.5]) },                                  // a tempestade de novo, de longe
      { inicio: inicio + D * 0.5, fim, fn: (tt, u) => { const o = segue([6.8, 5.0, -5.6], [6.2, 4.8, -5.0], [-0.3, 3.0, 0.3])(tt, u); o.fov = 40; return o; } },   // Jesus no meio deles, a mão no ombro de um
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x2a3446, densidade: 0.012 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// O TÚMULO — "aberto": o amanhecer, a pedra rolada pro lado, luz saindo lá de dentro e os lençóis dobrados (Ele ressuscitou);
// "fechado": o jardim ao entardecer com a pedra fechando o túmulo (reserva)
// =====================================================================================================================
export function tumulo(THREE, kit, modo = "fechado") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const aberto = modo === "aberto";
  ceuSol(THREE, root, aberto ? { baixo: [1.0, 0.84, 0.62], alto: [0.55, 0.7, 0.95], sol: [0.3, 0.12, -0.9], corSol: [1.0, 0.9, 0.7] } : { baixo: [0.95, 0.6, 0.45], alto: [0.32, 0.36, 0.62], sol: [-0.6, 0.06, -0.8], corSol: [1.0, 0.65, 0.4] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "grama", [50, 50], { corTex: aberto ? "#8aa860" : "#6a7a4a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const caminho = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 20), matTex(THREE, "areia", [1, 8], { corTex: "#c8b08a" })); caminho.rotation.x = -Math.PI / 2; caminho.position.set(0.4, 0.01, 4); root.add(caminho);
  // (v2, pedido do usuário) TÚMULO DE VERDADE: paredão de rocha com a ENTRADA em arco (com profundidade), a câmara lá dentro
  // com o banco de pedra, os lençóis dobrados e o lenço da cabeça à parte (Jo 20:5-7), e a luz quente saindo de dentro
  const rocha = 0xa89a84, matRocha = matTex(THREE, "pedra", [3, 2], { corTex: "#b0a28a" });
  root.add(em(bola(7.5, 5.2, 3.6, rocha, { roughness: 1 }), 0, 1.6, -8.2));
  root.add(em(bola(3.6, 3.0, 2.6, 0x9a8c76, { roughness: 1 }), -5.6, 1.0, -3.6)); root.add(em(bola(3.2, 2.6, 2.4, 0x9a8c76, { roughness: 1 }), 5.4, 0.9, -3.8));
  const PW = 1.05, PH = 2.5;   // meia-largura e altura da porta
  const fachadaSh = new THREE.Shape(); fachadaSh.moveTo(-4.4, 0); fachadaSh.lineTo(4.4, 0); fachadaSh.lineTo(4.0, 3.6); fachadaSh.quadraticCurveTo(2.5, 4.9, 0, 5.0); fachadaSh.quadraticCurveTo(-2.5, 4.9, -4.0, 3.6); fachadaSh.lineTo(-4.4, 0);
  const furo = new THREE.Path(); furo.moveTo(-PW, 0); furo.lineTo(PW, 0); furo.lineTo(PW, PH - PW); furo.absarc(0, PH - PW, PW, 0, Math.PI, false); furo.lineTo(-PW, 0); fachadaSh.holes.push(furo);
  const fachada = new THREE.Mesh(new THREE.ExtrudeGeometry(fachadaSh, { depth: 0.9, bevelEnabled: true, bevelSize: 0.18, bevelThickness: 0.18, bevelSegments: 3, curveSegments: 24 }), matRocha);
  fachada.position.set(0, 0, -2.6); fachada.castShadow = fachada.receiveShadow = true; root.add(fachada);
  for (const [x, y, sx, sy] of [[-2.4, 4.6, 2.6, 1.0], [1.9, 4.7, 2.8, 1.1], [0, 5.2, 2.0, 0.8]]) root.add(em(bola(sx, sy, 1.6, 0x9e907a, { roughness: 1 }), x, y, -2.6));
  // a câmara lá dentro (paredes vistas por dentro), com a luz quente
  const matDentro = matTex(THREE, "pedra", [2, 1], { corTex: "#8a7458" }); matDentro.side = THREE.BackSide;
  const camara = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.2, 2.2), matDentro); camara.position.set(0, 1.6, -3.75); camara.receiveShadow = true; root.add(camara);
  const pisoC = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.1), matTex(THREE, "pedra", [2, 1], { corTex: "#7a6650" })); pisoC.rotation.x = -Math.PI / 2; pisoC.position.set(0, 0.05, -3.75); root.add(pisoC);   // chão de pedra lá dentro (sem grama aparecendo)
  const banco = em(rb(1.5, 0.75, 1.9, 0xb09a7a, 0.06), 1.35, 0.38, -3.8); root.add(banco);           // o banco de pedra onde o corpo foi posto
  const linho = 0xf6f2e6;
  root.add(em(rb(0.5, 0.14, 1.3, linho, 0.05), 1.35, 0.83, -3.95));                                  // os lençóis de linho dobrados
  root.add(em(rb(0.42, 0.1, 0.5, linho, 0.04), 1.4, 0.82, -3.1, 0, 0.3, 0));                           // o lenço da cabeça, dobrado à parte
  const luzDentro = new THREE.PointLight(0xffe2a8, aberto ? 6 : 0, 6, 1.3); luzDentro.position.set(0.3, 2.2, -3.6); root.add(luzDentro);
  root.add(em(rb(3.0, 0.3, 0.9, 0x8a7c66, 0.08), 0, 0.15, -1.2));                                     // soleira
  const pedra = em(cil(1.5, 1.5, 0.5, 0xb8aa92, { roughness: 1 }), 0, 1.5, -1.3, Math.PI / 2, 0, 0); root.add(pedra);
  if (aberto) { pedra.position.set(2.85, 1.5, -1.2); pedra.rotation.set(Math.PI / 2, 0, 0.3); }
  for (const [x, z, s2] of [[-7, 1, 1.0], [7.5, 0.5, 1.1], [-9, -2, 0.9], [9, 3, 0.8]]) arvoreLisa(THREE, kit, root, x, z, s2, [0x7a8a5a, 0x8a9a62, 0x6a7a4a]);
  const r = kit.rng(2161); for (let i = 0; i < 30; i++) root.add(em(bola(0.08, 0.08, 0.08, [0xf2e6a0, 0xffffff, 0xe8a0b8][i % 3]), -6 + r() * 12, 0.08, 0 + r() * 6));
  const raios = []; if (aberto) for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 6), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.08, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.geometry.translate(0, 3, 0); m.position.set(0, 1.3, -2.4); m.rotation.set(Math.PI / 2 - 0.2, 0, -0.9 + i * 0.36); root.add(m); raios.push(m); }
  const luz = new THREE.PointLight(0xfff0c8, aberto ? 4 : 0, 9, 1.4); luz.position.set(0, 1.5, -0.6); root.add(luz);
  luzCinema(THREE, root, aberto ? { sol: 2.4, pos: [6, 8, 10], hemi: 1.05, contra: 1.2, corSol: 0xffe2b8 } : { sol: 1.8, pos: [-8, 5, 8], hemi: 0.8, contra: 1.0, corSol: 0xffa870 });
  const aves = passaros(THREE, kit, root, { n: 4, y: 12, z: -26 });
  const poeira = vagalumes(THREE, kit, root, { n: aberto ? 30 : 10, centro: [0, 1.6, -2.2], raio: [1.6, 1.2, 1.0], cor: 0xfff0c0, tam: 0.03, semente: 71 });
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) { if (inicio !== undefined) C0 = { ...C0, inicio }; aves.atualizar(t); poeira.atualizar(t, { forca: 0.6 }); raios.forEach((m, i) => (m.material.opacity = 0.06 + 0.03 * Math.sin(t * 1.2 + i))); return { miguel: { visivel: false } }; }
  function planos(m, fim, inicio) { C0 = { inicio, fim };
    return aberto ? [{ inicio, fim, fn: (tt, u) => ({ pos: V(-1.6 + 1.0 * u, 2.5, 9.0 - 2.2 * u), alvo: V(0.5, 1.5, -3.0), fov: 44 }) }]   // de frente pra ENTRADA: dá pra ver lá dentro o banco e os lençóis
                  : [{ inicio, fim, fn: (tt, u) => ({ pos: V(-3.0 + 2.2 * u, 3.0, 10.5 - 1.6 * u), alvo: V(0, 1.6, -1.6), fov: 46 }) }]; }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: aberto ? 0xf2e6cc : 0xc89a80, densidade: 0.008 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// PAULO NA TEMPESTADE (Atos 27) — "navio": o navio grande na tempestade à noite, marinheiros desesperados jogando a carga no
// mar; "anjo": Paulo de pé, calmo, e ao lado dele o anjo de Deus com uma luz suave ("Não temas", At 27:23-24)
// =====================================================================================================================
export function paulo(THREE, kit, modo = "navio") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const r = kit.rng(2171);
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.MeshBasicMaterial({ color: 0x2a3244, side: THREE.BackSide, fog: false })); root.add(ceu);
  for (let i = 0; i < 14; i++) root.add(em(bola(10 + r() * 8, 3 + r() * 2, 7 + r() * 5, 0x3a4252, { roughness: 1 }), -60 + r() * 120, 22 + r() * 8, -70 + r() * 60));
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(220, 220, 120, 120), new THREE.MeshStandardMaterial({ color: 0x1e4258, roughness: 0.35, metalness: 0.15 })); mar.rotation.x = -Math.PI / 2; root.add(mar);
  const N = new THREE.Group(); root.add(N);
  const mad = 0x7a4e2e, madC = 0x9a6a40;
  N.add(em(rb(5.2, 0.2, 14, 0x6a4428, 0.05), 0, 1.0, 0));
  for (const sx of [-1, 1]) { N.add(em(rb(0.25, 1.9, 14, mad, 0.06), sx * 2.7, 1.0, 0)); N.add(em(rb(0.35, 0.14, 14.2, madC, 0.03), sx * 2.72, 2.0, 0)); }
  N.add(em(rb(5.6, 1.9, 0.25, mad, 0.06), 0, 1.0, 7.0));
  for (const sx of [-1, 1]) N.add(em(rb(0.25, 1.9, 4.4, mad, 0.06), sx * 1.4, 1.0, -8.6, 0, sx * 0.62, 0));
  N.add(em(cil(0.18, 0.22, 11, 0x6a4428), 0, 6.5, -1.5));
  const vela = new THREE.Mesh(new THREE.PlaneGeometry(5, 4.2, 12, 8), new THREE.MeshStandardMaterial({ color: 0xe0d2b0, roughness: 0.9, side: THREE.DoubleSide })); vela.position.set(0, 7.8, -1.35); N.add(vela);
  N.add(em(cil(0.1, 0.1, 5.6, 0x6a4428), 0, 9.9, -1.35, 0, 0, Math.PI / 2));
  const caixas = []; for (const [x, z] of [[-1.6, -4.2], [1.5, -3.6], [-1.7, 3.8], [1.6, 4.4]]) { const c = em(rb(0.9, 0.8, 0.9, 0x8a6a40, 0.05), x, 1.5, z); N.add(c); caixas.push(c); }
  const voando = em(rb(0.8, 0.7, 0.8, 0x8a6a40, 0.05), 0, 0, 0); root.add(voando);
  const paul = criar(THREE, kit, "discipuloC", { semente: 391, cabelo: { estilo: "curto", cor: [0x4a3424, 0x5a4030] }, barba: [0x4a3424, 0x5a4030], roupa: { tunica: true, tronco: 0x8a4a3a, colete: 0x5a3a2a, cinto: 0x3a2a1a, sandalia: 0x5a3a20 } });
  paul.root.position.set(0.6, 1.1, -5.6); paul.root.rotation.y = 1.1; N.add(paul.root);
  const anjo = criar(THREE, kit, "discipuloB", { semente: 392, cabelo: { estilo: "curto", cor: [0xe8d8b0, 0xf0e2c0] }, barba: null, roupa: { tunica: true, tronco: 0xf8f4ea, faixa: 0xe8c860, cinto: 0xe8c860, sandalia: 0xe8d8b0 } });
  anjo.root.position.set(-1.0, 1.1, -7.2); anjo.root.rotation.y = 1.0; anjo.root.visible = false; N.add(anjo.root);   // (v3, usuário) no lugar do anjo: só a BOLA DE LUZ que representa Deus
  const orbP = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); orbP.position.set(-1.0, 3.0, -7.0); orbP.visible = modo === "anjo"; N.add(orbP);
  const halo = brilhoSprite(THREE); halo.scale.setScalar(5.5); halo.position.set(-1.0, 3.0, -7.0); N.add(halo);
  const luzAnjo = new THREE.PointLight(0xfff0c8, 0, 10, 1.3); luzAnjo.position.set(0.5, 3.6, -6.5); N.add(luzAnjo);
  const marujos = [[-1.3, -1.0, 0.3], [1.4, 0.4, -0.5], [-1.2, 2.2, 2.6], [1.3, 5.2, 3.0]].map(([x, z, ry], i) => { const p = criar(THREE, kit, ["discipuloA", "pastorElam", "discipuloB", "discipuloA"][i], { semente: 393 + i }); p.root.position.set(x, 1.1, z); p.root.rotation.y = ry; N.add(p.root); return p; });
  const chuva = []; const cMat = new THREE.MeshBasicMaterial({ color: 0xaabbd8, transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 320; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.9), cMat); m.userData = { x: -16 + r() * 32, z: -18 + r() * 34, f: r(), v: 14 + r() * 4 }; root.add(m); chuva.push(m); }
  root.add(new THREE.HemisphereLight(0x9aaac8, 0x2a3440, 1.3));
  const dir = new THREE.DirectionalLight(0xb8c8e8, 1.3); dir.position.set(-10, 20, 12); root.add(dir);
  const lamp = new THREE.PointLight(0xffb060, 7, 12, 1.4); lamp.position.set(0, 3.2, 1.0); N.add(lamp);
  N.add(em(cil(0.16, 0.18, 0.34, 0xffd890, { emissive: 0xffb040, emissiveIntensity: 1.6 }), -2.3, 2.3, 1.0));
  const fillF = new THREE.PointLight(0xffe0c0, 10, 18, 1.3); fillF.position.set(2.5, 5.5, -10); N.add(fillF); const fillL = new THREE.PointLight(0xffe0c0, 8, 14, 1.3); fillL.position.set(6, 4.5, 1); N.add(fillL);
  const onda = (x, z, t) => 1.3 * (0.55 * Math.sin(x * 0.16 + t * 1.5) + 0.35 * Math.sin(z * 0.21 - t * 1.2 + 1.3) + 0.18 * Math.sin((x + z) * 0.45 + t * 2.3));
  let C0 = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const p = mar.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x / 3.4, y / 9.5), k = Math.min(1, Math.max(0.12, (d - 0.9) / 1.6)); p.setZ(i, onda(x, -y, t) * k); }
    p.needsUpdate = true; mar.geometry.computeVertexNormals();
    N.position.y = 0.1 + 0.5 * onda(0, 0, t) * 0.5; N.rotation.z = 0.12 * Math.sin(t * 1.4); N.rotation.x = 0.06 * Math.sin(t * 1.1 + 0.7);
    const vp = vela.geometry.attributes.position; for (let i = 0; i < vp.count; i++) { const x = vp.getX(i), y = vp.getY(i); vp.setZ(i, 0.35 * Math.sin(x * 1.5 + t * 6) * (0.5 + 0.5 * (y + 2.1) / 4.2)); } vp.needsUpdate = true;
    chuva.forEach((m) => { const u = (m.userData.f + t * m.userData.v / 16) % 1; m.position.set(m.userData.x + 0.8 * u, 15 - u * 17, m.userData.z); });
    const ciclo = ((t - C0.inicio) % 3.0) / 3.0;
    marujos.forEach((m, i) => { const pan = Math.sin(t * 5 + i * 1.7);
      const joga = i === 1 ? Math.sin(Math.PI * Math.min(1, ciclo / 0.5)) : 0;
      m.pose(t, { lean: 0.15 + 0.05 * pan, bracos: i === 1 ? { lx: -2.2 * joga - 0.3, lz: 0.3, le: 0.3, rx: -2.2 * joga - 0.3, rz: -0.3, re: 0.3 } : { lx: -1.2 - 0.3 * pan, lz: 0.5, le: 0.6, rx: -1.0 + 0.3 * pan, rz: -0.5, re: 0.6 }, cabeca: { yaw: 0.6 * Math.sin(t * 2.2 + i), pitch: 0.2 }, expr: { smile: 0, triste: 0.5, susto: 1, aberta: 0.6 } }); });
    const uj = ciclo < 0.5 ? -1 : (ciclo - 0.5) / 0.5;
    voando.visible = uj >= 0; if (uj >= 0) { const w = marujos[1].root.localToWorld(V(0, 0, 0)); voando.position.set(w.x + 3.2 * uj, w.y + 2.4 + 2.0 * uj - 5.0 * uj * uj, w.z); voando.rotation.set(uj * 3, uj * 2, 0); }
    caixas[1].visible = ciclo < 0.35;
    const anj = modo === "anjo" ? 1 : 0;
    paul.pose(t, { lean: 0.02, bracos: anj ? { lx: -0.3, lz: 0.2, le: 0.5, rx: -0.3, rz: -0.2, re: 0.5 } : { lx: -1.6, lz: -0.1, le: 1.5, rx: -1.6, rz: 0.1, re: 1.5 }, cabeca: { yaw: anj ? -0.5 : 0, pitch: anj ? 0.15 : 0.35 }, expr: { smile: anj ? 0.6 : 0.2, fechados: anj ? 0 : 1 } });
    anjo.pose(t, { bracos: { lx: -0.6, lz: 0.3, le: 0.3, rx: -0.9, rz: -0.35, re: 0.2 }, cabeca: { yaw: 0.2, pitch: 0.05 }, expr: { smile: 0.8 } });
    halo.material.opacity = 0.75 * anj + 0.08 * anj * Math.sin(t * 2); halo.scale.setScalar(3.2 * (1 + 0.06 * Math.sin(t * 2.5))); { const k = S((t - C0.inicio - 0.9) / 1.4), ch = V(1.9, 5.3 + 0.12 * Math.sin(t * 1.6), -0.9), de = V(-7, 12, -15); orbP.position.copy(de.lerp(ch, k)); orbP.visible = anj > 0 && k > 0.001; halo.visible = orbP.visible; } halo.position.copy(orbP.position);   // (v4) a luz vem do céu e pousa no MEIO do navio luzAnjo.intensity = 6 * anj;
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim };
    const segue = (p0, p1, a) => (tt, u) => { const y = N.position.y; return { pos: V(p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u + y * 0.5, p0[2] + (p1[2] - p0[2]) * u), alvo: V(a[0], a[1] + y * 0.7, a[2]), fov: 46 }; };
    if (modo === "anjo") return [{ inicio, fim, fn: (tt, u) => { const o = segue([10.5, 7.6, 6.2], [9.2, 6.9, 5.0], [0, 2.6, -1.0])(tt, u); o.fov = 48; return o; } }];   // (v4) de cima/de lado: os homens no navio e a luz chegando no meio   // de lado: Paulo calmo e o anjo
    return [{ inicio, fim, fn: segue([11.5, 6.5, 6.5], [9.5, 6.0, 5.0], [0, 2.6, 0.5]) }];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x2a3446, densidade: 0.011 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}
