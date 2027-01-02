// ELAM 24 "Will Jesus recognize me?" (02/jan/2027): cenas encenadas, todas NOVAS (nada reaproveitado de outros vídeos).
//   biblia   : a Bíblia aberta na grama da ilha, à noite, com a luz da lanterna. Páginas de Mateus 7 (KJV) e o versículo
//              em destaque (marca-texto de luz): "mt7" (a folha vira e chega em Mateus 7), "v23", "v22", "v13" (volta a folha e destaca o 13)
//   portao   : o muro de pedra com a PORTA ESTREITA cheia de luz, ao entardecer. "batem" (a multidão de fora chamando "Senhor, Senhor"),
//              "lista" (cada um erguendo o que fez: pergaminho, taça, moedas, livros, coroa), "presos" (de braços cheios, não passam),
//              "jesus" (a luz cresce e Jesus aparece na porta), "fora" (os de fora sentados, cansados, as coisas no chão),
//              "entram" (gente de mãos vazias entrando na luz, Jesus recebendo)
//   pasto    : o pastor e as ovelhas. "aprisco" (as ovelhas entram no curral de pedra uma por uma), "mao" (a mão dEle na cabeça de cada uma),
//              "conta" (cem ovelhas no monte), "busca" (de noite, com a lanterna, nas pedras), "acha" (encontra e põe nos ombros),
//              "casa" (volta pra casa feliz ao amanhecer), "chega" (chega, a ovelha volta pro rebanho)
//   evangelho: "vida" (Jesus na vila, ajudando), "cruz" (o monte com a cruz, céu escuro), "vivo" (o jardim ao amanhecer, Jesus vivo)
//   volta    : a Terra vista do céu com bilhões de luzinhas e a luz enorme descendo (a volta de Jesus)
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/elenco.js";
import { matTex, ceuSol, luzCinema, arvoreLisa, passaros, vagalumes, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";

const S = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
function brilhoSprite(THREE, cor = "255,240,200") {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${cor},1)`); gr.addColorStop(0.35, `rgba(${cor},0.45)`); gr.addColorStop(1, `rgba(${cor},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(cv);
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
}
function canvasTex(THREE, w, h, desenha) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d"); desenha(g, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// =====================================================================================================================
// BÍBLIA (Mateus 7, KJV)
// =====================================================================================================================
const MT7 = {
  1: "Judge not, that ye be not judged.",
  2: "For with what judgment ye judge, ye shall be judged: and with what measure ye mete, it shall be measured to you again.",
  3: "And why beholdest thou the mote that is in thy brother's eye, but considerest not the beam that is in thine own eye?",
  4: "Or how wilt thou say to thy brother, Let me pull out the mote out of thine eye; and, behold, a beam is in thine own eye?",
  5: "Thou hypocrite, first cast out the beam out of thine own eye; and then shalt thou see clearly to cast out the mote out of thy brother's eye.",
  6: "Give not that which is holy unto the dogs, neither cast ye your pearls before swine, lest they trample them under their feet, and turn again and rend you.",
  7: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:",
  8: "For every one that asketh receiveth; and he that seeketh findeth; and to him that knocketh it shall be opened.",
  9: "Or what man is there of you, whom if his son ask bread, will he give him a stone?",
  10: "Or if he ask a fish, will he give him a serpent?",
  11: "If ye then, being evil, know how to give good gifts unto your children, how much more shall your Father which is in heaven give good things to them that ask him?",
  12: "Therefore all things whatsoever ye would that men should do to you, do ye even so to them: for this is the law and the prophets.",
  13: "Enter ye in at the strait gate: for wide is the gate, and broad is the way, that leadeth to destruction, and many there be which go in thereat:",
  14: "Because strait is the gate, and narrow is the way, which leadeth unto life, and few there be that find it.",
  15: "Beware of false prophets, which come to you in sheep's clothing, but inwardly they are ravening wolves.",
  16: "Ye shall know them by their fruits. Do men gather grapes of thorns, or figs of thistles?",
  17: "Even so every good tree bringeth forth good fruit; but a corrupt tree bringeth forth evil fruit.",
  18: "A good tree cannot bring forth evil fruit, neither can a corrupt tree bring forth good fruit.",
  19: "Every tree that bringeth not forth good fruit is hewn down, and cast into the fire.",
  20: "Wherefore by their fruits ye shall know them.",
  21: "Not every one that saith unto me, Lord, Lord, shall enter into the kingdom of heaven; but he that doeth the will of my Father which is in heaven.",
  22: "Many will say to me in that day, Lord, Lord, have we not prophesied in thy name? and in thy name have cast out devils? and in thy name done many wonderful works?",
  23: "And then will I profess unto them, I never knew you: depart from me, ye that work iniquity.",
};
const PW = 1.55, PH = 2.12, CW = 1024, CH = 1400;
// desenha uma página e devolve os retângulos (em px do canvas) de cada versículo
function paginaMt(THREE, versos, cabecalho) {
  const rects = {};
  const tex = canvasTex(THREE, CW, CH, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#f3ead2"); gr.addColorStop(0.5, "#f8f1dc"); gr.addColorStop(1, "#efe4c8");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    let y = 90;
    if (cabecalho) { g.fillStyle = "#3a2a1a"; g.textAlign = "center"; g.font = "bold 66px Georgia, serif"; g.fillText("ST. MATTHEW", w / 2, y + 20); y += 70;
      g.font = "italic 40px Georgia, serif"; g.fillText("CHAPTER 7", w / 2, y + 20); y += 40; g.fillRect(w / 2 - 180, y + 10, 360, 3); y += 60; }
    g.textAlign = "left";
    const M = 78, L = w - 2 * M, LH = 44; g.font = "32px Georgia, serif";
    for (const n of versos) {
      const palavras = MT7[n].split(" "); let linha = "", linhas = [];
      const num = String(n) + " ";
      g.font = "bold 30px Georgia, serif"; const wn = g.measureText(num).width; g.font = "32px Georgia, serif";
      for (const p of palavras) { const t = linha ? linha + " " + p : p; const lim = linhas.length ? L : L - wn; if (g.measureText(t).width > lim) { linhas.push(linha); linha = p; } else linha = t; }
      linhas.push(linha);
      const y0 = y;
      linhas.forEach((ln, i) => { const x = M + (i ? 0 : wn);
        if (!i) { g.fillStyle = "#a8281e"; g.font = "bold 30px Georgia, serif"; g.fillText(String(n), M, y + 34); g.font = "32px Georgia, serif"; }
        g.fillStyle = "#2a2218"; g.fillText(ln, x, y + 34); y += LH; });
      rects[n] = [M - 14, y0 + 2, L + 28, y - y0 + 6]; y += 12;
    }
  });
  return { tex, rects };
}
export function biblia(THREE, kit, modo = "mt7") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  // o chão da ilha à noite: grama macia com florzinhas e pedrinhas
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "grama", [10, 10], { corTex: "#3f6a3a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const r = kit.rng(2401);
  for (let i = 0; i < 40; i++) { const x = -7 + r() * 14, z = -6 + r() * 12; if (Math.abs(x) < 2.4 && Math.abs(z) < 1.7) continue;
    root.add(em(bola(0.07, 0.05, 0.07, [0xf2e6ff, 0xffd8ef, 0xfff2b0][i % 3], { emissive: 0x000000 }), x, 0.05, z)); }
  for (let i = 0; i < 10; i++) { const x = -6 + r() * 12, z = -5 + r() * 10; if (Math.abs(x) < 2.6 && Math.abs(z) < 1.9) continue; root.add(em(bola(0.25 + r() * 0.2, 0.12, 0.2, 0x8a8a9a), x, 0.06, z)); }
  // a Bíblia: capa de couro vinho, bordas douradas, fitinha dourada
  const B = new THREE.Group(); B.position.set(0, 0.02, 0); B.rotation.y = 0.06; root.add(B);
  B.add(em(rb(3.32, 0.09, 2.3, 0x5a1e22, 0.04), 0, 0.04, 0));
  B.add(em(rb(1.56, 0.11, 2.14, 0xe8d8a8, 0.02), -0.79, 0.12, 0)); B.add(em(rb(1.56, 0.11, 2.14, 0xe8d8a8, 0.02), 0.79, 0.12, 0));
  const esq = paginaMt(THREE, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], true);
  const dir = paginaMt(THREE, [15, 16, 17, 18, 19, 20, 21, 22, 23], false);
  const folha = (tex, sx) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); m.rotation.x = -Math.PI / 2; m.position.set(sx * 0.79, 0.18, 0); m.receiveShadow = true; B.add(m); return m; };
  folha(esq.tex, -1); folha(dir.tex, 1);
  // marca-texto de luz (amarelo) sobre o versículo certo
  const alvoV = { v23: 23, v22: 22, v13: 13, mt7: null }[modo];
  const paginaDe = (n) => (n <= 14 ? { p: esq, sx: -1 } : { p: dir, sx: 1 });
  const rectMundo = (n) => { const { p, sx } = paginaDe(n); const [x, y, w, h] = p.rects[n];
    const cx = sx * 0.79 - PW / 2 + (x + w / 2) / CW * PW, cz = -PH / 2 + (y + h / 2) / CH * PH; return { cx, cz, w: w / CW * PW, h: h / CH * PH }; };
  let marca = null, R = null;
  if (alvoV) { R = rectMundo(alvoV);
    marca = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.MultiplyBlending }));
    marca.material.blending = THREE.NormalBlending; marca.material.depthTest = false; marca.renderOrder = 5; marca.rotation.x = -Math.PI / 2; marca.position.set(R.cx, 0.19, R.cz); B.add(marca); }
  const glow = brilhoSprite(THREE, "255,230,120"); glow.scale.set(1.6, 0.6, 1); B.add(glow);
  if (R) glow.position.set(R.cx, 0.3, R.cz);
  // a folha que vira (mt7: da direita pra esquerda; v13: volta da esquerda pra direita)
  const vira = modo === "mt7" || modo === "v13";
  const piv = new THREE.Group(); piv.position.set(0, 0.2, 0); B.add(piv);
  const fv = new THREE.Group(); piv.add(fv);
  const lado = modo === "v13" ? -1 : 1; fv.position.x = lado * 0.78;
  const texLisa = canvasTex(THREE, 256, 350, (g, w, h) => { g.fillStyle = "#f5ecd6"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(60,45,30,0.55)"; for (let i = 0; i < 24; i++) g.fillRect(22, 26 + i * 13, 190 + (i * 53) % 24, 4); });
  const fA = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: texLisa, roughness: 0.9, side: THREE.DoubleSide })); fA.rotation.x = -Math.PI / 2; fv.add(fA);
  fv.visible = vira;
  // luz: lanterna quente à direita + luar frio
  root.add(new THREE.HemisphereLight(0x6a78c0, 0x1a1a2a, 0.5));
  const lamp = new THREE.PointLight(0xffc27a, 14, 12, 1.5); lamp.position.set(2.6, 2.6, 1.4); lamp.castShadow = true; root.add(lamp);
  const lua = new THREE.DirectionalLight(0x9aaaff, 0.55); lua.position.set(-5, 7, -3); root.add(lua);
  root.add(em(cil(0.22, 0.26, 0.5, 0x3a2a1a), 2.9, 0.25, 1.6)); const chama = em(bola(0.13, 0.2, 0.13, 0xffd27a, { emissive: 0xffb040, emissiveIntensity: 2.6 }), 2.9, 0.65, 1.6); root.add(chama);
  const vg = vagalumes(THREE, kit, root, { n: 18, centro: [0, 1.2, 0], raio: [3.5, 0.8, 2.5], cor: 0xfff0a0, tam: 0.04, semente: 241 });
  let C0 = { inicio: 0, fim: 5 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const a0 = C0.inicio, D = Math.max(2, C0.fim - a0);
    const tv = (modo === "v13" ? M.vira : null) ?? a0 + 0.15, td = (modo === "v13" ? M.destaque : null) ?? (modo === "v13" ? a0 + D * 0.55 : a0 + Math.min(0.6, D * 0.2));
    if (vira) { const k = S((t - tv) / 1.2); piv.rotation.z = lado * Math.PI * k; fv.position.y = 0.1 * Math.sin(Math.PI * k); fv.visible = k < 0.999; }
    if (marca) { const k = S((t - td) / 0.6); marca.scale.set(Math.max(0.001, R.w * k), R.h, 1); marca.position.x = R.cx - R.w / 2 * (1 - k); marca.material.opacity = 0.3 * Math.min(1, k * 3);
      glow.material.opacity = 0.35 * k * (0.85 + 0.15 * Math.sin(t * 3)); }
    chama.scale.y = 1 + 0.2 * Math.sin(t * 11); lamp.intensity = 14 + Math.sin(t * 7.3) * Math.sin(t * 2.1);
    vg.atualizar(t, {});
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) };
    const foco = R ? V(Math.max(-0.75, Math.min(0.75, R.cx)), 0.2, R.cz) : V(-0.6, 0.2, -0.55);
    if (modo === "mt7") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(-0.2 + 0.3 * u, 5.6 - 1.4 * u, 2.6 - 0.7 * u), alvo: V(-0.45 * S(u * 1.4), 0.15, -0.3 * S(u * 1.4)), fov: 42 }) }];
    if (modo === "v13") { const td = (M.destaque > inicio && M.destaque < fim ? M.destaque : null) ?? inicio + (fim - inicio) * 0.55; return [
      { inicio, fim: td, fn: (tt, u) => ({ pos: V(0.1, 5.2 - 0.4 * u, 2.4), alvo: V(-0.2 - 0.3 * u, 0.15, -0.1), fov: 42 }) },
      { inicio: td, fim, fn: (tt, u) => ({ pos: V(foco.x + 0.1, 3.4 - 0.4 * u, foco.z + 1.9 - 0.3 * u), alvo: foco, fov: 40 }) } ]; }
    return [{ inicio, fim, fn: (tt, u) => ({ pos: V(foco.x + 0.25 - 0.2 * u, 3.9 - 0.6 * u, foco.z + 2.2 - 0.3 * u), alvo: foco, fov: 40 }) }];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: { ...ESTILO_NOITE, grade: { contraste: 1.05, saturacao: 1.05, vinheta: 0.32 } }, nevoa: { cor: 0x121428, densidade: 0.02 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// PORTA ESTREITA
// =====================================================================================================================
function carga(THREE, kit, tipo) {
  const { rb, em, bola, cil } = pecas(THREE, kit); const g = new THREE.Group();
  const ouro = { metalness: 0.6, roughness: 0.35, emissive: 0x3a2a00, emissiveIntensity: 0.2 };
  if (tipo === "rolo") { g.add(em(cil(0.22, 0.22, 2.0, 0xe8dcb8), 0, 0, 0, 0, 0, Math.PI / 2)); for (const s of [-1, 1]) g.add(em(cil(0.08, 0.08, 0.5, 0x7a4a2a), s * 1.15, 0, 0, 0, 0, Math.PI / 2)); }
  if (tipo === "taca") { g.add(em(cil(0.42, 0.22, 0.6, 0xe8b830, ouro), 0, 0.35, 0)); g.add(em(cil(0.06, 0.06, 0.4, 0xe8b830, ouro), 0, -0.1, 0)); g.add(em(cil(0.3, 0.3, 0.1, 0xe8b830, ouro), 0, -0.32, 0)); g.scale.setScalar(1.3); }
  if (tipo === "moedas") { g.add(em(bola(0.75, 0.6, 0.6, 0x9a7048), 0, 0, 0)); g.add(em(cil(0.2, 0.32, 0.25, 0x8a6038), 0, 0.62, 0)); for (let i = 0; i < 6; i++) g.add(em(cil(0.12, 0.12, 0.04, 0xf2c84a, ouro), -0.3 + i * 0.12, 0.45 + (i % 2) * 0.08, 0.35, 1.2, 0, 0)); }
  if (tipo === "livros") { [0x8a2a2a, 0x2a4a8a, 0x2a6a3a, 0x7a5a2a, 0x5a2a6a].forEach((c, i) => g.add(em(rb(1.5 - i * 0.05, 0.26, 1.0, c, 0.04), (i % 2) * 0.06, i * 0.27, 0, 0, i * 0.08, 0))); g.position.y = -0.4; }
  if (tipo === "coroa") { g.add(em(cil(0.62, 0.6, 0.45, 0xf2c030, { ...ouro, side: THREE.DoubleSide }), 0, 0, 0)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(em(bola(0.12, 0.2, 0.12, 0xf2c030, ouro), Math.cos(a) * 0.6, 0.35, Math.sin(a) * 0.6)); g.add(em(bola(0.06, 0.06, 0.06, [0xd82a2a, 0x2a6ad8][i % 2], { emissive: 0x220000 }), Math.cos(a) * 0.62, 0.05, Math.sin(a) * 0.62)); } g.scale.setScalar(1.2); }
  if (tipo === "bau") { g.add(em(rb(1.6, 0.9, 0.9, 0x8a5a30, 0.08), 0, 0, 0)); g.add(em(rb(1.65, 0.12, 0.95, 0xc8a040, 0.03), 0, 0.2, 0)); g.add(em(rb(0.2, 0.25, 0.1, 0xe8c050, 0.03), 0, 0.15, 0.48)); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  const h = new THREE.Group(); g.scale.multiplyScalar(0.62); h.add(g); return h;
}
export function portao(THREE, kit, modo = "batem") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const noite = modo === "fora";
  ceuSol(THREE, root, noite ? { baixo: [0.62, 0.42, 0.5], alto: [0.16, 0.16, 0.38], sol: [0.0, 0.05, -1.0], corSol: [1.0, 0.7, 0.5] }
                           : { baixo: [1.0, 0.66, 0.46], alto: [0.38, 0.36, 0.7], sol: [0.0, 0.1, -1.0], corSol: [1.0, 0.8, 0.55] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "areia", [40, 40], { corTex: "#b89a78" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const caminho = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 40), matTex(THREE, "pedra", [2, 30], { corTex: "#c8b89a" })); caminho.rotation.x = -Math.PI / 2; caminho.position.set(0, 0.015, 20); root.add(caminho);
  // o muro de pedra alto, com a porta estreita em arco no meio
  const matM = matTex(THREE, "pedra", [6, 3], { corTex: "#a89a86" });
  const GW = 1.3, GH = 3.7, WH = 8, ESP = 1.0;
  const bloco = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, ESP), matM); m.position.set(x, y, 0); m.castShadow = true; m.receiveShadow = true; root.add(m); };
  bloco(40, WH, -(20 + GW / 2), WH / 2); bloco(40, WH, 20 + GW / 2, WH / 2); bloco(GW, WH - GH, 0, GH + (WH - GH) / 2);
  root.add(em(rb(81, 0.5, ESP + 0.3, 0x988a76, 0.05), 0, WH + 0.2, 0));                              // a beirada de cima
  { const arco = new THREE.Mesh(new THREE.TorusGeometry(GW / 2 + 0.16, 0.16, 10, 24, Math.PI), kit.mat(0xc8b89a)); arco.position.set(0, GH - 0.1, ESP / 2 + 0.05); root.add(arco);
    for (const s of [-1, 1]) root.add(em(rb(0.32, GH - 0.1, 0.32, 0xc8b89a, 0.05), s * (GW / 2 + 0.16), (GH - 0.1) / 2, ESP / 2 + 0.05)); }
  // dentro da porta: luz branca-dourada (paredes do vão claras + fundo brilhante)
  const luzMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc, toneMapped: false });
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(GW + 0.2, GH), luzMat); fundo.position.set(0, GH / 2, -ESP / 2 - 0.02); root.add(fundo);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(ESP, GH), new THREE.MeshBasicMaterial({ color: 0xffe8b8, toneMapped: false })); p.position.set(s * GW / 2, GH / 2, 0); p.rotation.y = -s * Math.PI / 2; root.add(p); }
  const halo = brilhoSprite(THREE, "255,236,190"); halo.position.set(0, GH * 0.55, 0.8); root.add(halo);
  const luzP = new THREE.PointLight(0xffe2a8, 6, 14, 1.4); luzP.position.set(0, 2.2, 1.2); root.add(luzP);
  // raios de luz saindo da porta no chão
  const raio = new THREE.Mesh(new THREE.PlaneGeometry(GW * 1.2, 7), new THREE.MeshBasicMaterial({ map: canvasTex(THREE, 64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,240,200,0.55)"); gr.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, toneMapped: false }));
  raio.rotation.x = -Math.PI / 2; raio.position.set(0, 0.03, ESP / 2 + 3.5); root.add(raio);
  // detalhes: mato ralo, pedras, tochas apagadas no muro, pássaros
  const r = kit.rng(2402);
  for (let i = 0; i < 30; i++) { const x = -18 + r() * 36, z = 1.2 + r() * 16; if (Math.abs(x) < 2.0) continue; root.add(em(bola(0.3 + r() * 0.4, 0.2 + r() * 0.2, 0.3, [0x8a9a5a, 0x7a8a4a, 0x9a8a6a][i % 3]), x, 0.1, z)); }
  for (let i = 0; i < 14; i++) root.add(em(bola(0.35 + r() * 0.3, 0.22, 0.3, 0x9a9080), -14 + r() * 28, 0.1, 0.9 + r() * 0.6));
  const aves = passaros(THREE, kit, root, { n: 4, y: 14, z: -6, de: -30, ate: 30, dur: 16 });
  luzCinema(THREE, root, noite ? { sol: 1.0, pos: [6, 8, 12], hemi: 0.55, contra: 1.2, corSol: 0xffb890 } : { sol: 2.2, pos: [6, 8, 12], hemi: 0.85, contra: 1.4, corSol: 0xffc890 });
  // a multidão de fora (roupas antigas, cores variadas)
  const ROUPAS = [[0xb8805a, 0x6a4a2a], [0x6a7aa8, 0x3a4a6a], [0xa86a6a, 0x5a3030], [0x8aa06a, 0x4a5a30], [0xc8b070, 0x7a5a30], [0x9a7ab0, 0x5a3a6a]];
  const CABS = [[0x2a1d16, 0x342418], [0x4a3020, 0x5a3a24], [0x1a1410, 0x221a14], [0x8a5a30, 0x9a6a3a], [0x3a2a20, 0x2a1a10], [0xb0b0b0, 0x989898]];
  const TIPOS = ["rolo", "taca", "moedas", "livros", "coroa", "bau"];
  const gente = ROUPAS.map((rp, i) => { const p = criar(THREE, kit, ["discipuloA", "discipuloB", "discipuloC"][i % 3], { semente: 2410 + i, cabelo: { estilo: i === 5 ? "veu" : "curto", cor: CABS[i] }, barba: i % 2 ? CABS[i] : undefined, roupa: { tunica: true, tronco: rp[0], faixa: rp[1], cinto: 0x5a3a20, sandalia: 0x6a4a2a } });
    root.add(p.root); const c = carga(THREE, kit, TIPOS[i]); root.add(c); return { p, c, tipo: TIPOS[i] }; });
  const vazios = modo === "entram";
  const jesus = (modo === "jesus" || modo === "entram") ? criar(THREE, kit, "jesusElam") : null; if (jesus) root.add(jesus.root);
  // lugares da multidão (diante do muro)
  const POS = [[-2.6, 6.2], [-1.0, 7.4], [1.2, 6.6], [2.8, 7.8], [-3.6, 8.6], [0.4, 9.0]];
  let C0 = { inicio: 0, fim: 6 }, M = {};
  const maoAlvo = (p) => { p.root.updateMatrixWorld(true); const ms = p.bracos.map((b) => (b.segura || b.cotovelo).getWorldPosition(new THREE.Vector3())); return ms[0].add(ms[1]).multiplyScalar(0.5); };
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const a0 = C0.inicio, D = Math.max(2, C0.fim - a0), tt = t - a0;
    aves.atualizar(t);
    let forca = 1; // brilho da porta
    gente.forEach(({ p, c, tipo }, i) => {
      const [x0, z0] = POS[i]; let x = x0, z = z0, ry = 0, braco = { lx: -1.2, lz: 0.55, le: 0.35, rx: -1.2, rz: -0.55, re: 0.35 }, cab = { yaw: 0, pitch: 0.12 }, andar = 0, fase = 0, lean = 0, sentado = false, expr = { smile: 0 };
      const osc = Math.sin(t * 2.2 + i * 1.7);
      if (modo === "batem") { // chamando "Senhor, Senhor", erguendo as coisas pra porta
        const sobe = 0.5 + 0.5 * Math.sin(t * 2.6 + i);
        braco = { lx: -1.6 - 0.7 * sobe, lz: 0.45, le: 0.25, rx: -1.6 - 0.7 * sobe, rz: -0.45, re: 0.25 }; cab = { yaw: -x0 * 0.05, pitch: -0.25 }; expr = { smile: 0, susto: 0.2 }; lean = -0.05;
      } else if (modo === "lista") { // cada um mostra o que fez, orgulhoso
        const sobe = S((tt - i * 0.35) / 0.6);
        braco = { lx: -1.3 - 1.0 * sobe, lz: 0.42, le: 0.3, rx: -1.3 - 1.0 * sobe, rz: -0.42, re: 0.3 }; cab = { yaw: 0.2 * osc, pitch: -0.2 }; expr = { smile: 0.45 }; lean = -0.08;
      } else if (modo === "presos") { // o da frente tenta passar com a carga larga: bate no batente e volta; os outros esperam empurrando
        if (i === 1) { const ciclo = (tt % 3.4) / 3.4; const vai = ciclo < 0.55 ? S(ciclo / 0.55) : 1 - S((ciclo - 0.55) / 0.45) * 0.55;
          x = 0; z = 3.4 - 2.05 * vai; andar = ciclo < 0.55 ? 1 : 0; fase = t * 5; const bate = Math.max(0, 1 - Math.abs(ciclo - 0.56) / 0.05); lean = -0.2 * bate; expr = { smile: 0, susto: 0.6 * bate + 0.2 }; }
        else { x = Math.sign(x0 || 1) * (3.6 + Math.abs(x0)); z = z0 - 1.0; expr = { smile: 0, triste: 0.3 }; cab = { yaw: -x * 0.08, pitch: 0 }; }
      } else if (modo === "jesus") { // param e olham a luz
        x = x0 >= 0 ? x0 + 1.6 : x0 - 1.6; z = z0 + 0.5; const k = S((tt - D * 0.35) / 1.2); braco = { lx: -1.2 + 0.4 * k, lz: 0.5, le: 0.35, rx: -1.2 + 0.4 * k, rz: -0.5, re: 0.35 }; cab = { yaw: -x * 0.06, pitch: -0.1 }; expr = { smile: 0, susto: 0.5 * k };
      } else if (modo === "fora") { // sentados junto ao muro, cansados, as coisas no chão ao lado
        x = [-5.2, -3.4, 3.0, 4.8, -6.8, 6.4][i]; z = 1.55; sentado = true; braco = { lx: -0.5, lz: 0.2, le: 0.6, rx: -0.5, rz: -0.2, re: 0.6 }; cab = { yaw: 0.15 * Math.sin(t * 0.5 + i), pitch: 0.35 }; expr = { smile: 0, triste: 0.7 };
      } else if (modo === "entram") { // mãos vazias, em fila, entram na luz
        const per = 9.0, k = ((tt * 0.9 + i * (per / 6)) % per) / per; x = 0.05 * Math.sin(i); z = 9 - 11.5 * k; andar = 1; fase = t * 4.6 + i;
        braco = { lx: -0.2, lz: 0.12, le: 0.2, rx: -0.2, rz: -0.12, re: 0.2 }; cab = { yaw: 0, pitch: -0.05 }; expr = { smile: 0.6 };
        p.root.visible = z > -1.6; }
      p.root.position.set(x, sentado ? 0.55 : 0, z); p.root.rotation.y = modo === "fora" ? 0 : ry + Math.PI;
      if (modo === "fora") p.root.rotation.y = 0;
      p.pose(t, { andar, fase, lean, sentado, bracos: braco, cabeca: cab, expr });
      // a carga: nas mãos (ou no chão)
      c.visible = !vazios;
      if (modo === "fora") { c.position.set(x + (i % 2 ? 1.1 : -1.1), 0.5, z + 0.9); c.rotation.set(0, i, tipo === "rolo" ? 0 : 0.2); }
      else { const mm = maoAlvo(p); c.position.copy(mm).add(V(0, tipo === "livros" ? 0.25 : 0.2, 0)); c.rotation.set(0, 0, 0);
        if (tipo === "rolo") c.rotation.y = 0; }
    });
    if (jesus) {
      if (modo === "jesus") { const k = S((tt - D * 0.35) / 1.4); forca = 1 + 2.5 * k; jesus.root.visible = k > 0.02; jesus.root.position.set(0, 0, -0.15); jesus.root.rotation.y = 0;
        jesus.pose(t, { bracos: { lx: -0.5 - 0.6 * k, lz: 0.5 + 0.7 * k, le: 0.2, rx: -0.5 - 0.6 * k, rz: -0.5 - 0.7 * k, re: 0.2 }, cabeca: { yaw: 0, pitch: 0.05 }, expr: { smile: 0.7 } }); }
      else { forca = 2.2; jesus.root.visible = true; jesus.root.position.set(-1.5, 0, 1.6); jesus.root.rotation.y = 0.5;
        jesus.pose(t, { bracos: { lx: -0.9, lz: 0.2, le: 0.3, rx: -1.1, rz: -0.9 + 0.15 * Math.sin(t * 1.5), re: 0.3 }, cabeca: { yaw: 0.3, pitch: 0.05 }, expr: { smile: 0.75 } }); }
    }
    halo.scale.setScalar(4.5 + 1.5 * forca + 0.2 * Math.sin(t * 2)); halo.material.opacity = Math.min(1, 0.35 + 0.18 * forca);
    luzP.intensity = 4 + 3 * forca;
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    if (modo === "batem") return [
      { inicio, fim: inicio + D * 0.5, fn: (tt, u) => ({ pos: V(1.5 - 1.0 * u, 5.6, 22 - 2 * u), alvo: V(0, 3.0, 3.0), fov: 42 }) },           // de trás: a multidão diante do muro e da porta de luz
      { inicio: inicio + D * 0.5, fim, fn: (tt, u) => ({ pos: V(8.0 - 1.5 * u, 3.8, 1.8), alvo: V(-0.6, 3.0, 7.4), fov: 46 }) } ];         // de lado: os rostos chamando
    if (modo === "lista") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(5.0 - 9.0 * u, 3.6, 1.6), alvo: V(2.6 - 5.6 * u, 3.2, 7.4), fov: 48 }) }];   // passando pelos rostos, cada um mostra o que fez
    if (modo === "presos") return [
      { inicio, fim: inicio + D * 0.55, fn: (tt, u) => ({ pos: V(1.2 - 0.6 * u, 4.4, 10.0 - 0.6 * u), alvo: V(0, 2.3, 1.2), fov: 42 }) },
      { inicio: inicio + D * 0.55, fim, fn: (tt, u) => ({ pos: V(-7.0 + 0.8 * u, 6.0, 15.0 - 0.8 * u), alvo: V(0, 2.2, 2.0), fov: 40 }) } ];
    if (modo === "jesus") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(0.3, 6.6 - 1.2 * u, 17 - 3.5 * u), alvo: V(0, 2.6, 0), fov: 40 }) }];
    if (modo === "fora") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(-6.5 + 5.0 * u, 3.6, 10.0), alvo: V(-2.5 + 4.0 * u, 1.6, 1.6), fov: 44 }) }];
    return [{ inicio, fim, fn: (tt, u) => ({ pos: V(7.0 - 1.0 * u, 4.4, 11.0 - 1.0 * u), alvo: V(0, 2.4, 2.0), fov: 44 }) }];   // entram
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: noite ? { cor: 0x5a4060, densidade: 0.012 } : { cor: 0xe8b890, densidade: 0.008 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// PASTOR E OVELHAS
// =====================================================================================================================
function ovelha(THREE, kit, semente = 1) {
  const { em, bola, cil } = pecas(THREE, kit); const g = new THREE.Group(); const r = kit.rng(semente);
  const la = 0xf4efe4, la2 = 0xe8e0d0;
  const corpo = new THREE.Group(); g.add(corpo);
  corpo.add(em(bola(0.62, 0.46, 0.44, la), 0, 0.82, 0));
  for (let i = 0; i < 9; i++) corpo.add(em(bola(0.24, 0.22, 0.22, i % 2 ? la : la2), -0.45 + (i % 5) * 0.22, 0.98 + (i > 4 ? 0.12 : 0) + r() * 0.04, (i % 2 ? 0.2 : -0.2) + r() * 0.06));
  const cab = new THREE.Group(); cab.position.set(0.62, 1.0, 0); g.add(cab);
  cab.add(em(bola(0.22, 0.2, 0.18, 0x3a3432), 0.08, 0, 0)); cab.add(em(bola(0.16, 0.12, 0.2, la), -0.02, 0.15, 0));
  for (const s of [-1, 1]) { cab.add(em(bola(0.1, 0.04, 0.05, 0x3a3432), 0.0, 0.04, s * 0.2, 0, 0, 0)); cab.add(em(bola(0.03, 0.03, 0.03, 0xffffff), 0.22, 0.05, s * 0.09)); cab.add(em(bola(0.018, 0.018, 0.018, 0x111111), 0.245, 0.05, s * 0.09)); }
  const pernas = [[0.35, 0.2], [0.35, -0.2], [-0.35, 0.2], [-0.35, -0.2]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 0.5, z); g.add(p); p.add(em(cil(0.06, 0.05, 0.5, 0x3a3432), 0, -0.25, 0)); return p; });
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  function anima(t, { andar = 0, come = 0, fase = 0 } = {}) {
    pernas.forEach((p, i) => { p.rotation.z = andar * 0.55 * Math.sin(t * 8 + fase + (i % 2) * Math.PI + (i < 2 ? 0 : Math.PI)); });
    corpo.position.y = andar * 0.04 * Math.abs(Math.sin(t * 8 + fase));
    cab.rotation.z = -0.5 * come + 0.08 * Math.sin(t * 1.3 + fase); cab.position.y = 1.0 - 0.3 * come;
  }
  return { g, anima };
}
export function pasto(THREE, kit, modo = "conta") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const noite = modo === "busca" || modo === "acha"; const tarde = modo === "aprisco" || modo === "mao";
  const amanhecer = modo === "casa" || modo === "chega";
  if (noite) ceuSol(THREE, root, { baixo: [0.22, 0.24, 0.42], alto: [0.05, 0.06, 0.16], sol: [0.3, 0.5, -0.8], corSol: [0.8, 0.85, 1.0] });
  else if (tarde) ceuSol(THREE, root, { baixo: [1.0, 0.62, 0.42], alto: [0.34, 0.34, 0.66], sol: [0.5, 0.08, -0.85], corSol: [1.0, 0.75, 0.45] });
  else if (amanhecer) ceuSol(THREE, root, { baixo: [1.0, 0.72, 0.52], alto: [0.5, 0.62, 0.9], sol: [0.2, 0.08, -1.0], corSol: [1.0, 0.82, 0.55] });
  else ceuSol(THREE, root, { baixo: [0.92, 0.86, 0.72], alto: [0.42, 0.62, 0.92], sol: [-0.4, 0.35, -0.85], corSol: [1.0, 0.95, 0.8] });
  // estrelas
  if (noite) { const n = 500, pos = new Float32Array(n * 3); const r = kit.rng(77); for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, e = 0.15 + r() * 1.2, R = 160; pos.set([Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R, Math.sin(a) * Math.cos(e) * R], i * 3); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); root.add(new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.9, fog: false }))); }
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(300, 300, 60, 60), matTex(THREE, "grama", [60, 60], { corTex: noite ? "#4a6a44" : "#8aae5a" }));
  { const p = chao.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), d = Math.hypot(x, y); p.setZ(i, d > 14 ? Math.sin(x * 0.05) * Math.cos(y * 0.06) * 3 * Math.min(1, (d - 14) / 20) : 0); } chao.geometry.computeVertexNormals(); }
  chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const r = kit.rng(2403);
  for (let i = 0; i < 18; i++) { const a = Math.PI * (1.1 + 0.8 * r()), d = 16 + r() * 30; arvoreLisa(THREE, kit, root, Math.cos(a) * d, Math.sin(a) * d - 6, 0.8 + r() * 0.5, noite ? [0x2e4a30, 0x36523a, 0x2a4228] : [0x5a8a3a, 0x6a9a42, 0x4f7a34]); }
  for (let i = 0; i < 40; i++) root.add(em(bola(0.4 + r() * 0.8, 0.3 + r() * 0.5, 0.4 + r() * 0.6, noite ? 0x6a6a78 : 0xa8a090), -20 + r() * 40, 0.1, -16 + r() * 22));
  // o pastor: Jesus como pastor (manto, cajado)
  const pastor = criar(THREE, kit, "jesusElam", { roupa: { tunica: true, tronco: 0xe8e0d0, faixa: 0x8a6a48, cinto: 0x6a4a2a, sandalia: 0x6a4a2a } }); root.add(pastor.root);
  const cajado = new THREE.Group(); cajado.add(em(cil(0.05, 0.05, 3.6, 0x7a5030), 0, 0, 0)); const gancho = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 16, Math.PI * 1.2), kit.mat(0x7a5030)); gancho.position.set(0.22, 1.8, 0); gancho.rotation.z = 0.2; cajado.add(gancho); root.add(cajado);
  let lanterna = null, lamp = null;
  if (modo === "busca" || modo === "acha") { lanterna = new THREE.Group(); lanterna.add(em(cil(0.14, 0.16, 0.3, 0x5a4a3a), 0, 0, 0)); lanterna.add(em(bola(0.1, 0.13, 0.1, 0xffd27a, { emissive: 0xffb040, emissiveIntensity: 3 }), 0, 0.02, 0)); root.add(lanterna);
    lamp = new THREE.PointLight(0xffc070, 7, 10, 1.4); lamp.castShadow = true; root.add(lamp); }
  // o rebanho
  const nRebanho = modo === "conta" || modo === "chega" || modo === "voz" ? 34 : modo === "aprisco" || modo === "mao" ? 8 : 0;
  const rebanho = []; for (let i = 0; i < nRebanho; i++) { const o = ovelha(THREE, kit, 500 + i); root.add(o.g); rebanho.push(o); }
  const perdida = ovelha(THREE, kit, 999); root.add(perdida.g);
  // curral de pedra (aprisco/mao)
  if (modo === "aprisco" || modo === "mao") { for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < 0.2) continue; root.add(em(rb(1.2, 1.3, 0.8, 0x8a8478, 0.2), Math.cos(a) * 6, 0.65, -4 + Math.sin(a) * 6, 0, -a, 0)); } }
  // casa do pastor (chega/casa): casinha de pedra com janela acesa e cerca
  if (amanhecer) { const c = new THREE.Group(); c.position.set(-6, 0, -12); root.add(c); c.add(em(rb(5, 3.2, 4, 0xd8c8a8, 0.15), 0, 1.6, 0)); c.add(em(rb(5.6, 0.5, 4.6, 0x9a6a4a, 0.1), 0, 3.4, 0));
    c.add(em(rb(1.1, 1.0, 0.1, 0xffd890, 0.05, { emissive: 0xffb860, emissiveIntensity: 0.8 }), 1.2, 1.9, 2.02)); c.add(em(rb(1.0, 2.0, 0.12, 0x7a4a2a, 0.05), -1.0, 1.0, 2.02));
    for (let k = 0; k < 14; k++) root.add(em(rb(0.12, 1.1, 0.12, 0x9a6a42, 0.03), -2 + k * 1.1, 0.55, -8)); root.add(em(rb(15, 0.1, 0.08, 0x9a6a42, 0.02), 5.2, 0.9, -8)); }
  const aves = !noite ? passaros(THREE, kit, root, { n: 5, y: 12, z: -20 }) : null;
  const vg = noite ? vagalumes(THREE, kit, root, { n: 26, centro: [0, 1.5, -2], raio: [8, 1.2, 6], cor: 0xfff2a0, tam: 0.05, semente: 244 }) : null;
  if (noite) { root.add(new THREE.HemisphereLight(0x7a8ac8, 0x2a2a38, 1.0)); const lua = new THREE.DirectionalLight(0xb8c4ff, 1.7); lua.position.set(-8, 12, 6); lua.castShadow = true; root.add(lua); const fillN = new THREE.PointLight(0xc8d0ff, 4, 20, 1.2); fillN.position.set(3, 5, 8); root.add(fillN); }
  else luzCinema(THREE, root, tarde ? { sol: 2.2, pos: [8, 6, -10], hemi: 0.9, contra: 1.2, corSol: 0xffb070 } : amanhecer ? { sol: 2.4, pos: [4, 6, -14], hemi: 0.9, contra: 1.2, corSol: 0xffc080 } : { sol: 2.4, pos: [-6, 10, 8], hemi: 1.0, contra: 1.0, corSol: 0xfff0d0 });
  if (tarde) { const f = new THREE.PointLight(0xffd0a0, 3, 16, 1.4); f.position.set(3, 4, 8); root.add(f); }
  if (amanhecer) { const f = new THREE.PointLight(0xffd8a8, 3, 16, 1.4); f.position.set(2, 4, 8); root.add(f); }
  // posições do rebanho (espalhado no monte)
  const RB = rebanho.map((_, i) => { const a = i * 2.39, d = 2.5 + Math.sqrt(i) * 1.5; return [Math.cos(a) * d + 1, Math.sin(a) * d * 0.6 - 4, a]; });
  let C0 = { inicio: 0, fim: 6 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const a0 = C0.inicio, D = Math.max(2, C0.fim - a0), tt = t - a0;
    aves?.atualizar(t); vg?.atualizar(t, {});
    let P = { x: 0, z: 0, ry: 0, andar: 0, fase: 0, lean: 0, bracos: { lx: -0.2, lz: 0.15, le: 0.3, rx: -0.35, rz: -0.2, re: 0.5 }, cab: { yaw: 0, pitch: 0.1 }, expr: { smile: 0.5 } };
    let carregando = false;
    rebanho.forEach((o, i) => { const [x, z, a] = RB[i]; o.g.position.set(x, 0, z); o.g.rotation.y = a; o.anima(t, { come: 0.5 + 0.5 * Math.sin(t * 0.7 + i), fase: i }); });
    perdida.g.visible = false;
    if (modo === "conta") { // o pastor passa pelo rebanho contando; uma ovelha se afasta pro mato lá no fundo
      P = { ...P, x: -3 + 1.2 * tt / D * 3, z: 1.5, ry: Math.PI / 2, andar: 1, fase: t * 4, cab: { yaw: -0.5, pitch: 0.25 }, bracos: { lx: -0.9, lz: 0.2, le: 0.4, rx: -0.3, rz: -0.2, re: 0.5 } };
      perdida.g.visible = true; perdida.g.position.set(7 + 0.9 * tt, 0, -9 - 0.5 * tt); perdida.g.rotation.y = 0.5; perdida.anima(t, { andar: 1 });
    } else if (modo === "aprisco" || modo === "mao") { // as ovelhas entram no curral, uma por uma; Ele na porta, a mão em cada cabeça
      P = { ...P, x: 1.1, z: 2.3, ry: -0.7, bracos: { lx: -0.9, lz: 0.5, le: 0.5, rx: -0.2, rz: -0.2, re: 0.4 }, cab: { yaw: 0.35, pitch: 0.4 }, expr: { smile: 0.7 } };
      rebanho.forEach((o, i) => { const k = ((tt * 0.55 + i * 1.225) % 9.8) / 9.8; const z = 8 - 12 * k; const dentro = z < 1.6;
        o.g.position.set(dentro ? Math.sin(i * 2.1) * 3.5 * S((1.6 - z) / 3) : 0, 0, z); o.g.rotation.y = Math.PI / 2; o.anima(t, { andar: 1, fase: i }); });
      P.bracos.lx = -0.9 - 0.15 * Math.sin(t * 2.4);
    } else if (modo === "busca") { // de noite, com a lanterna, entre as pedras, procurando
      P = { ...P, x: -4 + 3.0 * tt / D * 2, z: 0.5 + Math.sin(tt * 0.6) * 0.8, ry: Math.PI / 2 + 0.3 * Math.sin(tt * 0.8), andar: 1, fase: t * 3.6, lean: 0.08, cab: { yaw: 0.6 * Math.sin(tt * 1.1), pitch: 0.25 }, bracos: { lx: -1.35, lz: 0.2, le: 0.2, rx: -0.3, rz: -0.2, re: 0.5 }, expr: { smile: 0.1 } };
      perdida.g.visible = true; perdida.g.position.set(5.5, 0, -1.2); perdida.g.rotation.y = -2.4; perdida.anima(t, { come: 0.2 });
    } else if (modo === "acha") { // encontra: se abaixa, pega, põe nos ombros
      const pega = S((tt - D * 0.25) / 1.2), sobe = S((tt - D * 0.45) / 1.2);
      P = { ...P, x: 0, z: 0, ry: -0.4, lean: 0.55 * pega * (1 - sobe), cab: { yaw: 0.2, pitch: 0.45 - 0.5 * sobe }, bracos: sobe > 0.01 ? { lx: -2.55 * sobe - 1.3 * (1 - sobe), lz: 0.55, le: 0.9, rx: -2.55 * sobe - 1.3 * (1 - sobe), rz: -0.55, re: 0.9 } : { lx: -1.3 * pega, lz: 0.35, le: 0.35, rx: -1.3 * pega, rz: -0.35, re: 0.35 }, expr: { smile: 0.55 + 0.35 * sobe } };
      carregando = sobe > 0.01; perdida.g.visible = true; perdida.anima(t, {});
      if (!carregando) { perdida.g.position.set(0.45, 0, 0.9); perdida.g.rotation.y = -1.9; }
    } else if (modo === "voz") { // o pastor chama; no meio de todas, UMA levanta a cabeça, reconhece a voz e vem correndo
      const chama = S((tt - 0.4) / 0.6), vem = S((tt - D * 0.35) / (D * 0.5));
      P = { ...P, x: -4.5, z: 2.0, ry: Math.PI / 2 - 0.2, bracos: { lx: -0.3 - 1.6 * chama * (1 - 0.6 * vem), lz: 0.3, le: 0.2, rx: -0.3, rz: -0.2, re: 0.4 }, cab: { yaw: 0, pitch: 0.05 }, expr: { smile: 0.8 } };
      perdida.g.visible = true; const x0 = 3.5, z0 = -3.2, x1 = -3.0, z1 = 1.6;
      perdida.g.position.set(x0 + (x1 - x0) * vem, 0, z0 + (z1 - z0) * vem); perdida.g.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); perdida.anima(t, { andar: vem > 0.01 && vem < 0.99 ? 1.4 : 0, come: tt < D * 0.3 ? 0.8 : 0 });
    } else if (modo === "casa" || modo === "chega") { // volta pra casa feliz, com ela nos ombros
      const anda = modo === "casa" ? 1 : 1 - S((tt - D * 0.5) / 1.2);
      const z = modo === "casa" ? 10 - 1.0 * tt : 2.5 - 0.6 * Math.min(tt, D * 0.5);
      P = { ...P, x: 1.5, z, ry: Math.PI, andar: anda, fase: t * 3.6, cab: { yaw: 0.15 * Math.sin(t), pitch: 0.0 }, bracos: { lx: -2.55, lz: 0.55, le: 0.9, rx: -2.55, rz: -0.55, re: 0.9 }, expr: { smile: 0.9 } };
      carregando = true; perdida.g.visible = true; perdida.anima(t, {});
      if (modo === "chega") { const solta = S((tt - D * 0.55) / 1.2); if (solta > 0.5) { carregando = false; perdida.g.position.set(1.5 - 1.2 * solta, 0, P.z - 1.6 - 1.5 * (solta - 0.5)); perdida.g.rotation.y = Math.PI / 2 + 0.6; perdida.anima(t, { andar: S((tt - D * 0.6) / 0.5) }); }
        P.bracos = solta > 0.3 ? { lx: -1.0 + 0.6 * solta, lz: 0.6, le: 0.4, rx: -1.0 + 0.6 * solta, rz: -0.6, re: 0.4 } : P.bracos; }
    }
    pastor.root.position.set(P.x, 0, P.z); pastor.root.rotation.y = P.ry;
    pastor.pose(t, { andar: P.andar, fase: P.fase, lean: P.lean, bracos: P.bracos, cabeca: P.cab, expr: P.expr });
    pastor.root.updateMatrixWorld(true);
    const maoE = (pastor.bracos[0].segura || pastor.bracos[0].cotovelo).getWorldPosition(new THREE.Vector3());
    const maoD = (pastor.bracos[1].segura || pastor.bracos[1].cotovelo).getWorldPosition(new THREE.Vector3());
    // cajado na mão direita (some quando carrega a ovelha com as duas mãos)
    cajado.visible = !carregando && !(modo === "acha"); cajado.position.copy(maoD).add(V(0, 0.2, 0)); cajado.rotation.set(0, P.ry, 0.08);
    if (lanterna) { lanterna.position.copy(maoE).add(V(0, -0.25, 0)); lamp.position.copy(lanterna.position).add(V(0, 0.3, 0)); lamp.intensity = 7 + Math.sin(t * 9) * 0.6; lanterna.visible = !carregando; if (carregando) { lamp.position.set(P.x + 2.0, 4.8, P.z + 2.5); lamp.intensity = 4; } }
    if (carregando) { const cab = pastor.ancoras?.cabeca ? pastor.ancoras.cabeca() : pastor.root.position.clone().add(V(0, 3.2, 0));
      perdida.g.position.copy(cab).add(V(0, -2.05, 0).add(V(Math.sin(P.ry) * -0.2, 0, Math.cos(P.ry) * -0.2))); perdida.g.rotation.set(0, P.ry + Math.PI / 2, 0); perdida.g.scale.setScalar(1.35); }
    else perdida.g.scale.setScalar(1);
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const D = fim - inicio;
    if (modo === "conta") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(-1 + 3 * u, 7.5 - 1.5 * u, 15 - 2 * u), alvo: V(1 + 1.5 * u, 1.2, -4), fov: 46 }) }];
    if (modo === "aprisco") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(5.5 - 1.5 * u, 4.2, 10.5 - 1.5 * u), alvo: V(0, 1.5, 1.5), fov: 44 }) }];
    if (modo === "mao") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(1.5 - 0.6 * u, 3.0, 9.2 - 0.8 * u), alvo: V(0.4, 1.9, 2.0), fov: 40 }) }];
    if (modo === "busca") return [{ inicio, fim, fn: (tt, u) => { const x = -4 + 3.0 * (tt - inicio) / D * 2; return { pos: V(x + 5.5, 3.8, 7.5), alvo: V(x + 0.5, 2.2, 0.5), fov: 44 }; } }];
    if (modo === "acha") return [
      { inicio, fim: inicio + D * 0.45, fn: (tt, u) => ({ pos: V(4.6, 3.6, 7.8 - 0.5 * u), alvo: V(0.2, 1.5, 0.4), fov: 42 }) },
      { inicio: inicio + D * 0.45, fim, fn: (tt, u) => ({ pos: V(-2.0 - 0.6 * u, 3.6, 8.0 - 0.8 * u), alvo: V(0, 2.8, 0), fov: 42 }) } ];
    if (modo === "casa") return [{ inicio, fim, fn: (tt, u) => { const z = 10 - 1.0 * (tt - inicio); return { pos: V(3.2, 3.3, z - 6.0), alvo: V(1.5, 2.9, z), fov: 42 }; } }];
    if (modo === "voz") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(-2.4 - 0.5 * u, 4.0, 12.5 - 1.5 * u), alvo: V(-2.6, 1.9, 0.0), fov: 48 }) }];
    return [{ inicio, fim, fn: (tt, u) => ({ pos: V(6.0 - 1.5 * u, 6.2, -10.5 + 1.0 * u), alvo: V(0.8, 2.0, 0.5), fov: 46 }) }];   // chega (de frente pra ele)
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: noite ? ESTILO_NOITE : ESTILO_DIA, nevoa: noite ? { cor: 0x141a30, densidade: 0.016 } : amanhecer ? { cor: 0xf0c8a0, densidade: 0.008 } : { cor: 0xd8e4f0, densidade: 0.006 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// EVANGELHO: vida, cruz, vivo
// =====================================================================================================================
export function evangelho(THREE, kit, modo = "vida") {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  let C0 = { inicio: 0, fim: 5 }, M = {}, extras = {};
  if (modo === "vida") {
    ceuSol(THREE, root, { baixo: [0.98, 0.88, 0.72], alto: [0.45, 0.66, 0.94], sol: [-0.5, 0.4, -0.75] });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "areia", [40, 40], { corTex: "#d8c09a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
    const rua = new THREE.Mesh(new THREE.PlaneGeometry(4, 60), matTex(THREE, "pedra", [3, 40], { corTex: "#c8b896" })); rua.rotation.x = -Math.PI / 2; rua.position.y = 0.02; root.add(rua);
    const cores = [0xe8d8b8, 0xdcc8a0, 0xf0e0c4, 0xd8c0a0];
    for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, z = -i * 5 + 10; const c = new THREE.Group(); c.position.set(s * 6.2, 0, z); root.add(c);
      c.add(em(rb(4, 3 + (i % 3) * 0.6, 4, cores[i % 4], 0.15), 0, 1.6, 0)); c.add(em(rb(1.0, 1.8, 0.1, 0x7a5030, 0.05), -s * 0, 0.9, -s * -2.02 * 0 + 2.02 * (s < 0 ? 1 : 1)));
      c.rotation.y = s < 0 ? Math.PI / 2 : -Math.PI / 2; }
    for (const [x, z] of [[-3, -6], [3.4, 2], [-3.2, 8]]) arvoreLisa(THREE, kit, root, x * 2.6, z - 4, 0.8, [0x6a9a42, 0x5a8a3a, 0x7aaa4a]);
    luzCinema(THREE, root, { sol: 2.5, pos: [-6, 9, 8], hemi: 1.0, contra: 1.0 });
    // um menino caiu; Jesus se abaixa e o levanta; a mãe chega
    const menino = criar(THREE, kit, "ava", { semente: 2440, tiara: undefined, cabelo: { estilo: "curto", cor: [0x2a1a10, 0x3a2414] }, roupa: { tunica: true, tronco: 0xc8a070, cinto: 0x6a4a2a, sandalia: 0x6a4a2a } }); root.add(menino.root);
    const mae = criar(THREE, kit, "discipuloB", { semente: 2441, cabelo: { estilo: "veu", cor: [0x5a3a2a] }, veu: 0xa86a5a, roupa: { tunica: true, tronco: 0xa86a5a, faixa: 0x6a3a2a, cinto: 0x5a3a20, sandalia: 0x6a4a2a } }); root.add(mae.root);
    const aves = passaros(THREE, kit, root, { n: 4, y: 11, z: -12 });
    extras = { menino, mae, aves };
  } else if (modo === "cruz") {
    ceuSol(THREE, root, { baixo: [0.45, 0.3, 0.34], alto: [0.08, 0.07, 0.12], sol: [0.0, 0.05, -1.0], corSol: [0.9, 0.5, 0.4] });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200, 40, 40), matTex(THREE, "areia", [40, 40], { corTex: "#6a5a4a" }));
    { const p = chao.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.max(0, 4.5 - Math.hypot(x, y + 2) * 0.35)); } chao.geometry.computeVertexNormals(); }
    chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
    const mad = 0x5a3a24; const Y0 = 4.3;
    const cruz = (x, z, esc = 1) => { const g = new THREE.Group(); g.position.set(x, Y0 - Math.abs(x) * 0.35, z); g.scale.setScalar(esc); root.add(g); g.add(em(rb(0.42, 6.6, 0.42, mad, 0.05), 0, 3.3, 0)); g.add(em(rb(3.6, 0.38, 0.4, mad, 0.05), 0, 5.2, 0)); return g; };
    const c0 = cruz(0, -2, 1); cruz(-4.8, -3.2, 0.82); cruz(4.8, -3.2, 0.82);
    // Jesus na cruz: braços abertos, cabeça baixa
    jesus.root.position.set(0, Y0 + 2.2, -1.72);
    // nuvens escuras e luz fraca de cima
    const nuv = []; const r = kit.rng(2450); for (let i = 0; i < 0; i++) { const n = em(bola(6 + r() * 5, 1.6 + r(), 3 + r() * 2, 0x2a2228, { emissive: 0x2a1214, emissiveIntensity: 0.3 }), -40 + r() * 80, 20 + r() * 8, -30 - r() * 20); root.add(n); nuv.push(n); }
    root.add(new THREE.HemisphereLight(0x8a6a80, 0x1a1418, 0.55));
    const d = new THREE.DirectionalLight(0xffc8a0, 1.1); d.position.set(3, 10, 12); d.castShadow = true; root.add(d);
    const raio = new THREE.SpotLight(0xfff0d8, 30, 40, 0.28, 0.7, 1.2); raio.position.set(0, 26, 4); raio.target.position.set(0, Y0 + 3, -2); root.add(raio, raio.target);
    extras = { nuv };
  } else { // vivo: o jardim ao amanhecer, Jesus de pé, vivo, a luz nascendo atrás
    ceuSol(THREE, root, { baixo: [1.0, 0.74, 0.5], alto: [0.52, 0.66, 0.92], sol: [0.0, 0.06, -1.0], corSol: [1.0, 0.86, 0.6] });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "grama", [40, 40], { corTex: "#7aa050" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
    const r = kit.rng(2460);
    for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1; arvoreLisa(THREE, kit, root, s * (4 + r() * 10), -4 - r() * 20, 0.7 + r() * 0.4, [0x5a8a3a, 0x6a9a42, 0x4f7a34]); }
    for (let i = 0; i < 80; i++) { const x = -10 + r() * 20, z = -8 + r() * 14; if (Math.abs(x) < 1.2 && z > -1 && z < 3) continue; root.add(em(bola(0.08, 0.06, 0.08, [0xffffff, 0xffe27a, 0xffb8d8, 0xd8b8ff][i % 4]), x, 0.08, z)); }
    const sol = brilhoSprite(THREE, "255,226,160"); sol.position.set(0, 3.2, -30); sol.scale.setScalar(26); sol.material.opacity = 0.95; root.add(sol);
    luzCinema(THREE, root, { sol: 2.2, pos: [0, 4, -16], hemi: 0.9, contra: 1.6, corSol: 0xffc880 });
    const f = new THREE.PointLight(0xffe0b8, 3.5, 14, 1.4); f.position.set(0, 4, 6); root.add(f);
    const aves = { atualizar() {} };
    const faisca = vagalumes(THREE, kit, root, { n: 30, centro: [0, 2.8, 0], raio: [1.6, 1.8, 1.0], cor: 0xfff0b0, tam: 0.05, semente: 246 });
    extras = { aves, faisca };
  }
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const a0 = C0.inicio, D = Math.max(2, C0.fim - a0), tt = t - a0;
    if (modo === "vida") { const { menino, mae, aves } = extras; aves.atualizar(t);
      const abaixa = S((tt - 0.3) / 1.0), levanta = S((tt - D * 0.45) / 1.0);
      jesus.root.position.set(0.6, 0, 1.2); jesus.root.rotation.y = -0.9;
      jesus.pose(t, { lean: 0.45 * abaixa * (1 - levanta * 0.8), bracos: { lx: -1.3 * abaixa, lz: 0.3, le: 0.3, rx: -1.3 * abaixa, rz: -0.3, re: 0.3 }, cabeca: { yaw: 0.2, pitch: 0.4 - 0.35 * levanta }, expr: { smile: 0.75 } });
      menino.root.position.set(-1.7, 0, 2.5); menino.root.rotation.y = 1.9;
      menino.pose(t, { sentado: levanta < 0.5, lean: -0.1, bracos: { lx: -1.2, lz: 0.2, le: 0.3, rx: -1.2, rz: -0.2, re: 0.3 }, cabeca: { yaw: 0, pitch: -0.3 }, expr: { smile: 0.2 + 0.7 * levanta, triste: 0.6 * (1 - levanta) } });
      if (levanta < 0.5) menino.root.position.y = 0.45;
      const chega = S((tt - D * 0.35) / 2.0); mae.root.position.set(-3.5 + 1.6 * chega, 0, 6 - 3.0 * chega); mae.root.rotation.y = Math.PI - 0.5;
      mae.pose(t, { andar: chega < 0.98 ? 1 : 0, fase: t * 4, bracos: { lx: -0.6 * chega, lz: 0.3, le: 0.3, rx: -0.6 * chega, rz: -0.3, re: 0.3 }, cabeca: { yaw: 0.3, pitch: 0.1 }, expr: { smile: 0.6 * chega } });
    } else if (modo === "cruz") {
      jesus.pose(t, { bracos: { lx: 0, lz: 1.5, le: 0, rx: 0, rz: -1.5, re: 0 }, cabeca: { yaw: 0.1, pitch: 0.5 }, expr: { smile: 0, fechados: 1 } });
      extras.nuv.forEach((n, i) => { n.position.x += Math.sin(t * 0.1 + i) * 0.005; });
    } else {
      const { aves, faisca } = extras; aves.atualizar(t); faisca.atualizar(t, { forca: 0.8 });
      const k = S((tt - 0.2) / 1.6);
      jesus.root.position.set(0, 0, 1.0 - 0.3 * k); jesus.root.rotation.y = 0;
      jesus.pose(t, { bracos: { lx: -0.4 - 0.5 * k, lz: 0.4 + 0.5 * k, le: 0.2, rx: -0.4 - 0.5 * k, rz: -0.4 - 0.5 * k, re: 0.2 }, cabeca: { yaw: 0, pitch: 0.0 }, expr: { smile: 0.8 } });
    }
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) };
    if (modo === "vida") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(4.6 - 1.0 * u, 3.6, 11.0 - 1.2 * u), alvo: V(-0.5, 1.9, 1.8), fov: 44 }) }];
    if (modo === "cruz") return [{ inicio, fim, fn: (tt, u) => ({ pos: V(-2.2 + 1.6 * u, 3.6, 16.5 - 2.5 * u), alvo: V(0, 7.6, -2), fov: 46 }) }];
    return [{ inicio, fim, fn: (tt, u) => ({ pos: V(0.6 - 0.4 * u, 3.0 + 0.2 * u, 11.5 - 2.0 * u), alvo: V(0, 2.6, 0.6), fov: 42 }) }];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: modo === "cruz" ? ESTILO_NOITE : ESTILO_DIA, nevoa: modo === "cruz" ? { cor: 0x2a2028, densidade: 0.01 } : modo === "vivo" ? { cor: 0xf0c8a0, densidade: 0.008 } : { cor: 0xe8dcc8, densidade: 0.006 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}

// =====================================================================================================================
// A VOLTA: a Terra com bilhões de luzinhas e a luz enorme descendo
// =====================================================================================================================
export function volta(THREE, kit) {
  const root = new THREE.Group(); const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { em, bola } = pecas(THREE, kit);
  // estrelas
  { const n = 2500, pos = new Float32Array(n * 3); const r = kit.rng(88); for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * Math.PI * 2, R = 300; const s = Math.sqrt(1 - u * u); pos.set([s * Math.cos(a) * R, u * R, s * Math.sin(a) * R], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); root.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.0, fog: false }))); }
  // a Terra: oceano + continentes lisos
  const T = new THREE.Group(); T.position.set(0, -14, -6); root.add(T);
  const RT = 12;
  T.add(new THREE.Mesh(new THREE.SphereGeometry(RT, 64, 48), new THREE.MeshStandardMaterial({ color: 0x1f4fa0, roughness: 0.6 })));
  const r = kit.rng(2470);
  const ponto = () => { const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u); return V(s * Math.cos(a), u, s * Math.sin(a)); };
  for (let i = 0; i < 44; i++) { const p = ponto(); const c = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: [0x4f8a3a, 0x6a9a42, 0x8a9a5a][i % 3], roughness: 0.8 }));
    c.scale.set(0.9 + r() * 1.4, 0.18, 0.7 + r() * 1.2); c.position.copy(p.clone().multiplyScalar(RT - 0.05)); c.lookAt(p.clone().multiplyScalar(RT * 2)); c.rotateX(Math.PI / 2); T.add(c); }
  // atmosfera
  const atm = new THREE.Mesh(new THREE.SphereGeometry(RT * 1.04, 48, 32), new THREE.MeshBasicMaterial({ color: 0x7ab0ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false })); T.add(atm);
  // bilhões de luzinhas (pessoas) no lado da noite
  const n = 2600, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const p = ponto(); if (p.y < -0.2) { i--; continue; } p.multiplyScalar(RT + 0.08); pos.set([p.x, p.y, p.z], i * 3); }
  const gl = new THREE.BufferGeometry(); gl.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const luzes = new THREE.Points(gl, new THREE.PointsMaterial({ color: 0xffe6a0, size: 0.09, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false })); T.add(luzes);
  // A LUZ descendo do alto (a volta de Jesus): brilho enorme + raios
  const halo = brilhoSprite(THREE, "255,244,214"); halo.position.set(0, 16, -10); root.add(halo);
  const halo2 = brilhoSprite(THREE, "255,255,255"); halo2.position.set(0, 16, -10); root.add(halo2);
  const raios = []; for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 40), new THREE.MeshBasicMaterial({ map: canvasTex(THREE, 32, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,246,220,0.6)"); gr.addColorStop(1, "rgba(255,246,220,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    m.position.set(0, -4, -10); m.rotation.z = (i - 4.5) * 0.16; m.geometry.translate(0, -20, 0); m.position.y = 16; root.add(m); raios.push(m); }
  root.add(new THREE.HemisphereLight(0xaac0ff, 0x101020, 0.5));
  const sol = new THREE.DirectionalLight(0xfff0d0, 2.0); sol.position.set(0, 20, 4); root.add(sol);
  let C0 = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio, k = S(tt / 3.0);
    T.rotation.y = t * 0.03;
    halo.scale.setScalar(14 + 20 * k); halo.material.opacity = 0.35 + 0.6 * k; halo2.scale.setScalar(4 + 6 * k); halo2.material.opacity = 0.5 + 0.5 * k;
    raios.forEach((m, i) => { m.material.opacity = (0.12 + 0.3 * k) * (0.7 + 0.3 * Math.sin(t * 1.5 + i)); m.scale.y = 0.6 + 0.6 * k; });
    luzes.material.opacity = 0.6 + 0.4 * k + 0.1 * Math.sin(t * 3);
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; const mid = inicio + (fim - inicio) * 0.5; return [
    { inicio, fim: mid, fn: (tt, u) => ({ pos: V(0, 2.0 + 2.0 * u, 18 - 3 * u), alvo: V(0, 3.0 + 3.0 * u, -8), fov: 50 }) },
    { inicio: mid, fim, fn: (tt, u) => ({ pos: V(-2 + 1.5 * u, 3.5 - 0.5 * u, 14 - 2 * u), alvo: V(0, -1.5, -6), fov: 48 }) } ]; }
  atualizar(0);
  return { root, atualizar, planos, estilo: { ...ESTILO_NOITE, bloom: { forca: 0.5, raio: 0.6, limiar: 0.85 } }, nevoa: { cor: 0x05060f, densidade: 0.0 }, lugares: { principal: { pos: [0, -60, 0], rotY: 0 } } };
}
