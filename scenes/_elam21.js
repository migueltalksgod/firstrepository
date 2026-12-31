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
  root.add(em(rb(0.7, 0.04, 0.5, 0xf6f2e6, 0.01), CX + 0.5, 0.06, -0.25, 0, 0.5, 0));                 // um papel caído no chão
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
    const t1 = M.pais ?? inicio + D * 0.36, t2 = M.caixa ?? inicio + D * 0.68;
    return [
      { inicio, fim: t1, fn: (tt, u) => ({ pos: V(-3.1 + 0.3 * u, 4.1 - 0.4 * u, 1.2 - 0.4 * u), alvo: V(-3.1, 1.6, -1.75), fov: 40 }) },            // a prova com o F
      { inicio: t1, fim: t2, fn: (tt, u) => { const k = S(u * 2.2); return { pos: V(-2.6 + 4.0 * k, 3.0, 3.6 - 0.5 * u), alvo: V(-2.9 + 4.3 * k, 1.8 + 0.5 * k, -2.4 - 0.8 * k), fov: 44 }; } },   // vai até a porta: as sombras discutindo
      { inicio: t2, fim, fn: (tt, u) => { const k = S(u * 2.2); return { pos: V(1.6 + 2.8 * k, 3.2 + 0.3 * k, 3.4 - 0.9 * u), alvo: V(1.4 + 3.2 * k, 2.2 - 1.3 * k, -3.0 + 1.7 * k), fov: 42 }; } },  // e a caixa do trabalho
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
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const cleo = criar(THREE, kit, "discipuloA"); root.add(cleo.root);
  const amigo = criar(THREE, kit, "discipuloB"); root.add(amigo.root);
  let mundo = null, aves = null, flash = null, brilho = null, faisca = null, paoE = null, paoD = null, chama = null;
  if (!pao) {
    ceuSol(THREE, root, { baixo: [1.0, 0.72, 0.48], alto: [0.42, 0.5, 0.82], sol: [0.0, 0.12, 1.0], corSol: [1.0, 0.78, 0.5] });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), matTex(THREE, "grama", [60, 60], { corTex: "#a8a060" })); chao.rotation.x = -Math.PI / 2; root.add(chao);
    mundo = new THREE.Group(); root.add(mundo);
    const estrada = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 400), matTex(THREE, "areia", [2, 120], { corTex: "#d8b890" })); estrada.rotation.x = -Math.PI / 2; estrada.position.set(0, 0.02, 0); mundo.add(estrada);
    const r = kit.rng(2124);
    for (let i = 0; i < 26; i++) for (const sx of [-1, 1]) { if (r() < 0.35) continue; arvoreLisa(THREE, kit, mundo, sx * (6 + r() * 9), -i * 8 + 30 - r() * 4, 0.7 + r() * 0.5, [0x7a8a4a, 0x8a9a52, 0x6a7a42]); }
    for (let i = 0; i < 40; i++) mundo.add(em(rb(0.8 + r(), 0.5 + r() * 0.5, 0.6, 0xc8b49a, 0.2), (r() < 0.5 ? -1 : 1) * (3.2 + r() * 1.2), 0.25, -i * 5 + 40));   // pedras/muretas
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
    paoE = em(bola(0.3, 0.16, 0.24, 0xc8884a), 0, 0, 0); paoD = em(bola(0.3, 0.16, 0.24, 0xc8884a), 0, 0, 0); root.add(paoE, paoD);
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
      const vel = 1.15; if (mundo) mundo.position.z = -((t * vel) % 40);   // a estrada passa por baixo deles
      aves.atualizar(t);
      const tj = modo === "longe" ? -1e9 : M.junta ?? C0.inicio + D * 0.36;
      const chega = S((t - tj) / 2.4);
      const fase = t * 2.0;
      cleo.root.position.set(-1.9, 0, 0); amigo.root.position.set(0.3, 0, 0.15);
      const jx = 2.5, jz = -7 + 7 * chega; jesus.root.position.set(jx, 0, jz);
      jesus.root.visible = modo === "longe" || t > tj - 0.2;
      for (const p of [cleo, amigo, jesus]) p.root.rotation.y = 0;
      const conversa = Math.sin(t * 1.4);
      cleo.pose(t, { andar: 1, fase, lean: 0.12, cabeca: { yaw: 0.35 + 0.15 * conversa, pitch: -0.22 }, expr: { smile: 0, triste: 0.7 } });
      amigo.pose(t, { andar: 1, fase: fase + 0.5, lean: 0.12, cabeca: { yaw: -0.3 - 0.1 * conversa + 0.35 * chega, pitch: -0.25 }, bracos: { lx: -0.3 + 0.3 * Math.max(0, conversa), lz: 0.15, le: 0.5, rx: -0.2, rz: -0.15, re: 0.3 }, expr: { smile: 0, triste: 0.6 } });
      jesus.pose(t, { andar: 1, fase: fase * (1 + 0.6 * (1 - chega)) + 1, lean: 0.05, cabeca: { yaw: -0.45 * (0.4 + 0.6 * chega), pitch: 0.05 }, expr: { smile: 0.6 } });
    } else {
      // sentados: Jesus na cabeceira (atrás da mesa), os dois dos lados
      jesus.root.position.set(0, 0.7, -1.35); jesus.root.rotation.y = 0;
      cleo.root.position.set(-2.35, 0.7, 0.3); cleo.root.rotation.y = Math.PI / 2;
      amigo.root.position.set(2.35, 0.7, 0.3); amigo.root.rotation.y = -Math.PI / 2;
      const tp = M.parte ?? C0.inicio + D * 0.25, to = M.olhos ?? C0.inicio + D * 0.5;
      const ergue = S((t - C0.inicio - 0.2) / 0.8), parte = S((t - tp) / 0.5), abre = S((t - to) / 0.4), some = S((t - to - 1.0) / 1.4);
      const mY = 1.95 + 0.5 * ergue - 0.15 * parte;
      paoE.position.set(-0.08 - 0.28 * parte, mY, -0.55); paoD.position.set(0.08 + 0.28 * parte, mY, -0.55);
      paoE.rotation.z = 0.3 * parte; paoD.rotation.z = -0.3 * parte; paoE.scale.set(0.3 * (1 - 0.4 * parte), 0.16, 0.24); paoD.scale.set(0.3 * (1 - 0.4 * parte), 0.16, 0.24);
      paoE.visible = paoD.visible = some < 0.98;
      const ab = 0.6 * ergue;
      jesus.pose(t, { sentado: true, bracos: { lx: -1.25 - ab * 0.2, lz: 0.35 - 0.25 * parte, le: 0.5, rx: -1.25 - ab * 0.2, rz: -0.35 + 0.25 * parte, re: 0.5 }, cabeca: { yaw: 0, pitch: 0.2 - 0.25 * ergue * (1 - abre) }, expr: { smile: 0.6 + 0.3 * abre, fechados: ergue * (1 - parte) } });
      jesus.root.visible = some < 0.45;   /* Ele some num clarão de luz (Lc 24:31) */
      for (const [p, s] of [[cleo, 1], [amigo, -1]]) p.pose(t, { sentado: true, lean: 0.08 - 0.12 * abre, bracos: abre > 0.5 ? { lx: -1.0 - 0.4 * abre, lz: 0.3, le: 0.5, rx: -1.0 - 0.4 * abre, rz: -0.3, re: 0.5 } : { lx: -0.6, lz: 0.2, le: 0.6, rx: -0.6, rz: -0.2, re: 0.6 }, cabeca: { yaw: s * 0.5, pitch: 0.12 }, expr: { smile: 0.1 + 0.7 * abre, aberta: 0.6 * abre * (1 - some * 0.5), brilho: abre } });
      brilho.intensity = 6 * abre + 14 * Math.max(0, 1 - Math.abs(some - 0.45) / 0.25) + 1.2 * parte; faisca.mat.opacity = Math.min(1, abre * 1.2); faisca.atualizar(t, { forca: 0.6 + abre });
      chama.scale.y = 1 + 0.2 * Math.sin(t * 13);
    }
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    if (modo === "estrada") { const tj = M.junta ?? inicio + D * 0.36; return [
      { inicio, fim: tj + 0.6, fn: (tt, u) => ({ pos: V(-1.2 + 0.8 * u, 3.6, 11.5 - 1.5 * u), alvo: V(-0.8, 2.4, 0), fov: 44 }) },                      // os dois, tristes, andando (a câmera recua na frente deles)
      { inicio: tj + 0.6, fim: tj + 0.6 + (fim - tj - 0.6) * 0.5, fn: (tt, u) => ({ pos: V(7.5 - 1.0 * u, 3.4, 8.0 - 0.5 * u), alvo: V(1.2, 2.5, -1.5 + 1.0 * u), fov: 44 }) },   // Jesus chegando ao lado
      { inicio: tj + 0.6 + (fim - tj - 0.6) * 0.5, fim, fn: (tt, u) => ({ pos: V(0.3, 5.0 + 1.5 * u, 12.5 + 2.0 * u), alvo: V(0.3, 2.2, 0), fov: 44 }) },  // os três juntos, a estrada inteira
    ]; }
    if (modo === "longe") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(6 - 4 * u, 14 + 3 * u, 20 + 4 * u), alvo: V(0.3, 1.8, -2), fov: 46 }) }];
    const tp = M.parte ?? inicio + D * 0.25, to = M.olhos ?? inicio + D * 0.5;
    return [
      { inicio, fim: to - 0.15, fn: (tt, u) => ({ pos: V(0.6 - 0.6 * u, 3.8, 9.5 - 0.8 * u), alvo: V(0, 2.3, -0.6), fov: 46 }) },                       // Jesus parte o pão
      { inicio: to - 0.15, fim: to + 1.6, fn: (tt, u) => ({ pos: V(-5.6 + 0.4 * u, 3.0, 4.0), alvo: V(1.8, 2.5, 0.2), fov: 44 }) },                        // os olhos deles se abrem
      { inicio: to + 1.6, fim, fn: (tt, u) => ({ pos: V(0, 3.8, 9.8 - 0.8 * u), alvo: V(0, 2.4, -0.8), fov: 46 }) },                                       // Ele some na luz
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
  const luzMundo = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: 0xf2e6cc, side: THREE.BackSide, toneMapped: false, fog: false })); luzMundo.position.set(0, 4, Z1 + 26); root.add(luzMundo);
  const chaoLuz = new THREE.Mesh(new THREE.CircleGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0xeadcc0, toneMapped: false, fog: false })); chaoLuz.rotation.x = -Math.PI / 2; chaoLuz.position.set(0, 0.08, Z1 + 26); root.add(chaoLuz);
  const jesus = criar(THREE, kit, "jesusElam"); jesus.root.position.set(0, 0, Z1 + 22); jesus.root.rotation.y = Math.PI; root.add(jesus.root);
  const jLuz = new THREE.PointLight(0xfff0d8, 2.2, 14, 1.3); jLuz.position.set(0, 3.5, Z1 + 17); root.add(jLuz);
  const jHemi = new THREE.HemisphereLight(0xffffff, 0xffe8c8, 0); root.add(jHemi);
  const faisca = vagalumes(THREE, kit, root, { n: 40, centro: [0, 3, Z1 + 21], raio: [3, 2.2, 1.5], cor: 0xfff0b0, tam: 0.05, semente: 88 });
  // flash branco que cobre a tela no instante da luz (preso à câmera via planos: fica sempre na frente dela)
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false, depthTest: false, fog: false })); flash.renderOrder = 999; root.add(flash);
  // o carro
  const C = carro(THREE, kit, { interior: false, cor: 0x3a6ab0 }); const carroG = new THREE.Group(); carroG.add(C.root); carroG.scale.setScalar(0.55); carroG.visible = false; root.add(carroG);   /* POV: a câmera é o carro */
  const farolCam = new THREE.PointLight(0xfff0c8, 0, 30, 1.4); root.add(farolCam);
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
    // o flash e Jesus
    const tl = M.luz ?? C0.inicio + (C0.fim - C0.inicio) * 0.62;
    let fl = 0; if (modo === "luz") fl = S((t - tl + 0.5) / 0.5) * (1 - S((t - tl - 0.4) / 1.2));
    flash.material.opacity = fl; flash.visible = fl > 0.01;
    flash.position.copy(camPos).add(camAlvo.clone().sub(camPos).normalize().multiplyScalar(1.2)); flash.lookAt(camPos);
    jesus.pose(t, { bracos: { lx: -0.5 - 0.35 * S((t - tl - 1.0) / 1.0), lz: 0.35 + 0.25 * S((t - tl - 1.0) / 1.0), le: 0.4, rx: -0.5 - 0.35 * S((t - tl - 1.0) / 1.0), rz: -0.35 - 0.25 * S((t - tl - 1.0) / 1.0), re: 0.4 }, cabeca: { yaw: 0, pitch: 0.05 + 0.03 * Math.sin(t * 1.2) }, expr: { smile: 0.9 } });
    jHemi.intensity = modo === "luz" && t > tl ? 0.55 : 0;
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
      { inicio, fim: tl + 0.3, fn: segue() },                                                                                                  // chegando na saída de luz
      { inicio: tl + 0.3, fim, fn: reg((tt, u) => ({ pos: V(0, 3.0, Z1 + 13.5 - 1.2 * u), alvo: V(0, 2.7, Z1 + 22), fov: 40 })) },                                          // JESUS na luz
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x0c1020, densidade: 0.01 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}
