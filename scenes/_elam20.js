// ELAM 20 "I'm scared of Revelation" (29/dez/2026): a Bíblia aberta no Apocalipse, a VISÃO (cavalos de fogo, estrelas caindo,
// a cidadezinha tremendo), o mal indo embora da cidade, o SALVA-VIDAS na praia (apito, gente voltando, o menino na toalha),
// a ARCA de Noé (a porta que Deus fecha; a construção e os sete dias), a casa do Pai com a luz acesa e o AMANHECER final.
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/elenco.js";
import { matTex, ceuSol, luzCinema, passaros, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";

const sm = (kit, a, b, t) => kit.smooth(a, b, t);
const S = (u) => u * u * (3 - 2 * u);

// céu em degradê controlável (2 cores que podem mudar com o tempo)
function ceuVivo(THREE, root, baixo, alto) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { a: { value: new THREE.Color(baixo) }, b: { value: new THREE.Color(alto) }, f: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 a; uniform vec3 b; uniform float f; varying vec3 d; void main(){ vec3 c = mix(a, b, smoothstep(-0.05, 0.55, d.y)); c += vec3(1.0,0.95,0.85) * f; gl_FragColor = vec4(c, 1.); }" });
  const s = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 24), m); s.renderOrder = -10; root.add(s);
  return m.uniforms;
}

// textura das páginas (letras em linhas, título e capítulo)
function texPagina(THREE, titulo, cap) {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 680; const g = cv.getContext("2d");
  g.fillStyle = "#f7f0de"; g.fillRect(0, 0, 512, 680);
  const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, "rgba(120,90,50,0.10)"); gr.addColorStop(0.12, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 680);
  g.fillStyle = "#3a2a1a"; g.textAlign = "center";
  if (titulo) { g.font = "bold 46px Georgia, serif"; g.fillText(titulo, 256, 80); g.fillRect(150, 100, 212, 3); }
  if (cap) { g.font = "bold 88px Georgia, serif"; g.fillStyle = "#8a2a2a"; g.fillText(cap, 90, 200); g.fillStyle = "#3a2a1a"; }
  const r = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  let y = titulo ? 150 : 70;
  for (let i = 0; y < 640; i++, y += 22) { const x0 = cap && y < 230 ? 150 : 48, w = 400 - (x0 - 48) - (i % 7 === 6 ? 160 * r(i) : 10 * r(i));
    if (i % 9 === 4) { g.font = "bold 14px Georgia"; g.fillStyle = "#8a2a2a"; g.fillText(String(1 + (i % 17)), x0 - 12, y + 4); g.fillStyle = "#4a3a2a"; }
    for (let x = x0; x < x0 + w;) { const pw = 14 + 30 * r(i * 31 + x); g.fillRect(x, y - 5, Math.min(pw, x0 + w - x), 6); x += pw + 7; } }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------- A BÍBLIA ABERTA no Apocalipse: "noite" (lanterna do celular) e "manha" (sol pela janela) ----------
export function bibliaAberta(THREE, kit, modo = "noite") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const noite = modo === "noite";
  // cama (lençol lilás com dobras suaves) e o travesseiro ao fundo
  const len = new THREE.Mesh(new THREE.PlaneGeometry(14, 14, 40, 40), kit.mat(noite ? 0x8a86c8 : 0xc8c0ea, { roughness: 0.95 }));
  { const p = len.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.06 * Math.sin(x * 1.3 + y * 0.7) + 0.04 * Math.cos(x * 0.5 - y * 1.9)); } len.geometry.computeVertexNormals(); }
  len.rotation.x = -Math.PI / 2; len.receiveShadow = true; root.add(len);
  root.add(em(bola(1.9, 0.55, 1.0, 0xf2eef8), -0.4, 0.4, -3.6));
  // a Bíblia: capa de couro marrom-escuro, miolo e as duas páginas abertas, levemente curvas
  const B = new THREE.Group(); B.position.set(0, 0.06, 0); B.rotation.y = -0.12; root.add(B);
  B.add(em(rb(3.3, 0.08, 2.3, 0x4a2a1c, 0.04), 0, 0.04, 0));
  const mE = new THREE.MeshStandardMaterial({ map: texPagina(THREE, "REVELATION", "6"), roughness: 0.92 });
  const mD = new THREE.MeshStandardMaterial({ map: texPagina(THREE, null, null), roughness: 0.92 });
  const folha = (mat, sx) => { const g = new THREE.PlaneGeometry(1.55, 2.12, 20, 1); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), u = (x + 0.775) / 1.55, k = sx > 0 ? u : 1 - u; p.setZ(i, 0.14 * Math.sin(Math.PI * Math.min(1, k * 1.15)) * (1 - k * 0.5)); }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.rotation.x = -Math.PI / 2; m.position.set(sx * 0.79, 0.19, 0); m.receiveShadow = true; m.castShadow = true; return m; };
  B.add(folha(mE, -1)); B.add(folha(mD, 1));
  B.add(em(rb(1.56, 0.1, 2.1, 0xf2ead4, 0.02), -0.79, 0.11, 0)); B.add(em(rb(1.56, 0.1, 2.1, 0xf2ead4, 0.02), 0.79, 0.11, 0));
  B.add(em(rb(0.04, 0.02, 1.4, 0xa82a2a, 0.01), 0.15, 0.2, 0.9, 0, 0.3, 0));                                   // a fitinha vermelha marcando
  // a folha que vira (de virada lenta, no começo da cena)
  const piv = new THREE.Group(); piv.position.set(0, 0.17, 0); B.add(piv);
  const fv = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 2.12), new THREE.MeshStandardMaterial({ map: texPagina(THREE, null, null), roughness: 0.92, side: THREE.DoubleSide }));
  fv.rotation.x = -Math.PI / 2; fv.position.x = 0.78; piv.add(fv);
  // o celular de lanterna ligada, deitado ao lado
  const cel = new THREE.Group(); cel.position.set(2.5, 0.08, 0.9); cel.rotation.y = 0.6; root.add(cel);
  cel.add(em(rb(0.55, 0.06, 1.05, 0x1e1e26, 0.06), 0, 0, 0)); cel.add(em(bola(0.05, 0.02, 0.05, 0xffffff, { emissive: 0xffffff, emissiveIntensity: noite ? 3 : 0.3 }), 0.14, -0.03, -0.38));
  // luzes
  let lanterna = null;
  if (noite) {
    root.add(new THREE.HemisphereLight(0x5a6aa8, 0x1a1a2e, 0.55));
    lanterna = new THREE.SpotLight(0xfff4e0, 16, 14, 0.6, 0.7, 1.4); lanterna.position.set(1.8, 3.2, 1.6); lanterna.target.position.set(-0.1, 0, 0); lanterna.castShadow = true; root.add(lanterna); root.add(lanterna.target);
    const azul = new THREE.DirectionalLight(0x8aa0ff, 0.5); azul.position.set(-6, 5, -4); root.add(azul);
  } else {
    root.add(new THREE.HemisphereLight(0xfff2dc, 0x8a6a5a, 1.0));
    const sol = new THREE.DirectionalLight(0xffd49a, 2.6); sol.position.set(-5, 6, 3); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); root.add(sol);
    // sombra da janela (caixilhos) passando pela cama
    for (const [x, z, w, d] of [[-2.6, -1.4, 0.18, 9], [-0.6, 3.4, 9, 0.18]]) root.add(em(rb(w, 0.01, d, 0x000000, 0.005, { transparent: true, opacity: 0.18 }), x, 0.09, z));
  }
  // poeirinha na luz
  const pts = []; const r = kit.rng(20);
  for (let i = 0; i < 26; i++) { const p = em(bola(0.02, 0.02, 0.02, 0xfff6dc, { emissive: 0xfff0c8, emissiveIntensity: 1.3 }), 0, 0, 0); p.userData = { x: -2 + r() * 4, y: 0.6 + r() * 2.2, z: -1.6 + r() * 3.2, s: r() * 9 }; root.add(p); pts.push(p); }
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio;
    piv.visible = false;                                                                                         // (30/dez) sem virar página
    pts.forEach((p) => { const u = p.userData; p.position.set(u.x + Math.sin(t * 0.25 + u.s) * 0.3, u.y + Math.sin(t * 0.35 + u.s) * 0.2, u.z + Math.cos(t * 0.2 + u.s) * 0.3); });
    if (lanterna) lanterna.intensity = 16 + 1 * Math.sin(t * 7.3) * Math.sin(t * 2.1);
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  return { root, atualizar, estilo: noite ? ESTILO_NOITE : ESTILO_DIA, nevoa: noite ? { cor: 0x141428, densidade: 0.02 } : { cor: 0xf6e8d0, densidade: 0.01 },
    planos: (m, fim, inicio) => { C0 = { inicio, fim }; return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(0.25, 8.6 - 0.9 * u, 3.4 - 0.5 * u), alvo: v3(0.0, 0.15, 0.0), fov: 40 }) } ]; } };
}

// ---------- a CIDADEZINHA (usada na visão e no "mal indo embora") ----------
function cidade(THREE, kit, root) {
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const chao = new THREE.Mesh(new THREE.CircleGeometry(90, 80), matTex(THREE, "grama", [40, 40])); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const rua = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 80), matTex(THREE, "pedra", [2, 40], { corTex: "#b8aa94" })); rua.rotation.x = -Math.PI / 2; rua.position.y = 0.02; root.add(rua);
  const casas = new THREE.Group(); root.add(casas); const janelas = [];
  const cores = [0xf2dcc0, 0xdce8f2, 0xf2e8b0, 0xe8c8c8, 0xd0e8c8, 0xf0d0a8];
  const telhas = [0xb0503a, 0x6a4a8a, 0x3a6a8a, 0xa8603a];
  const lugares = [[-5, -4], [5, -5], [-5.5, -12], [5.6, -13], [-5, -20], [5.2, -21], [-14, -10], [14, -9], [-13, -22], [13, -24], [-6, -30], [6.5, -31]];
  lugares.forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; casas.add(g);
    const w = 3.6 + (i % 3) * 0.5, h = 2.8 + (i % 2) * 0.8;
    g.add(em(rb(w, h, 3.4, cores[i % cores.length], 0.12), 0, h / 2, 0));
    const tel = new THREE.Mesh(new THREE.ConeGeometry(w * 0.8, 1.9, 4), kit.mat(telhas[i % telhas.length])); tel.position.y = h + 0.9; tel.rotation.y = Math.PI / 4; tel.castShadow = true; g.add(tel);
    g.add(em(rb(0.9, 1.6, 0.1, 0x7a4a2c, 0.05), 0, 0.8, 1.72));
    for (const sx of [-1, 1]) { const j = em(rb(0.7, 0.7, 0.08, 0xffe4a0, 0.05, { emissive: 0xffc870, emissiveIntensity: 0.6 }), sx * w * 0.28, h * 0.62, 1.73); g.add(j); janelas.push(j); }
  });
  // árvores redondas e postes
  for (const [x, z] of [[-9, -6], [9, -16], [-9, -26], [10, -3], [-17, -16], [17, -18]]) {
    root.add(em(cil(0.22, 0.3, 2.2, 0x7a4a2a), x, 1.1, z)); root.add(em(bola(1.5, 1.4, 1.5, 0x4f9a3c), x, 3.0, z)); }
  return { casas, janelas };
}

// cavalo de fogo estilizado (galopando)
function cavaloFogo(THREE, kit, cor = 0xe0501a) {
  const { em, bola, cil } = pecas(THREE, kit);
  const mt = (c, e = 1.2) => ({ emissive: c, emissiveIntensity: e });
  const g = new THREE.Group();
  const corpo = em(bola(1.5, 0.75, 0.62, cor, mt(0xff6a1a, 0.9)), 0, 0, 0); g.add(corpo);
  const pesc = em(bola(0.42, 0.85, 0.38, cor, mt(0xff6a1a, 0.9)), 1.25, 0.65, 0, 0, 0, -0.6); g.add(pesc);
  const cab = em(bola(0.62, 0.34, 0.32, cor, mt(0xff6a1a, 0.9)), 1.95, 1.1, 0, 0, 0, -0.35); g.add(cab);
  const pernas = [[0.95, 0.25], [0.95, -0.25], [-0.95, 0.25], [-0.95, -0.25]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, -0.45, z); g.add(p);
    p.add(em(cil(0.13, 0.1, 1.2, cor, mt(0xff7a2a, 0.8)), 0, -0.6, 0)); return p; });
  const chamas = [];
  for (let i = 0; i < 16; i++) { const f = em(bola(0.22, 0.32, 0.22, 0xffc040, mt(0xffb020, 2.2)), 0, 0, 0); f.userData = { i, crina: i < 9 }; g.add(f); chamas.push(f); }
  function anima(t, fase = 0) {
    const w = t * 9 + fase;
    pernas.forEach((p, i) => { p.rotation.z = 0.75 * Math.sin(w + (i < 2 ? 0 : Math.PI) + (i % 2) * 0.6); });
    g.children[0].position.y = 0.12 * Math.sin(w * 2);
    chamas.forEach((f) => { const { i, crina } = f.userData; const k = (t * 3 + i * 0.37) % 1;
      if (crina) f.position.set(1.55 - i * 0.12 - k * 0.5, 1.15 - i * 0.06 + k * 0.6, Math.sin(i * 2.1) * 0.15);
      else f.position.set(-1.45 - (i - 9) * 0.18 - k * 0.8, 0.25 + Math.sin(i + t * 4) * 0.12 + k * 0.3, Math.sin(i * 1.7) * 0.12);
      const s = 1 - k * 0.8; f.scale.set(0.22 * s, 0.32 * s, 0.22 * s); });
  }
  return { g, anima };
}

// ---------- a VISÃO do Apocalipse: céu vermelho, cavalos de fogo, estrelas caindo, a cidadezinha tremendo ----------
export function visao(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { em, bola, cil } = pecas(THREE, kit);
  const ceu = ceuVivo(THREE, root, 0x5a1a1a, 0x1a0a2a);
  const C = cidade(THREE, kit, root);
  // nuvens pesadas, escuras, com a borda iluminada de vermelho
  const nuvens = []; const r = kit.rng(31);
  for (let i = 0; i < 26; i++) { const n = em(bola(5 + r() * 5, 2 + r() * 1.5, 3 + r() * 3, 0x2a1a2a, { emissive: 0x6a1a1a, emissiveIntensity: 0.25 + r() * 0.2 }), -60 + r() * 120, 24 + r() * 10, -30 - r() * 40); n.userData = { x: n.position.x, s: r() * 9 }; root.add(n); nuvens.push(n); }
  // os cavalos galopando pelo céu
  const cavalos = [0xe0501a, 0xd83a1a, 0xf0702a].map((c) => { const h = cavaloFogo(THREE, kit, c); h.g.scale.setScalar(2.2); root.add(h.g); return h; });
  // estrelas caindo (riscos de luz)
  const est = [];
  for (let i = 0; i < 14; i++) { const s = new THREE.Group(); s.add(em(bola(0.35, 0.35, 0.35, 0xfff6c8, { emissive: 0xfff0a0, emissiveIntensity: 3 }), 0, 0, 0));
    const rabo = em(cil(0.02, 0.28, 6, 0xfff0b0, { emissive: 0xffd870, emissiveIntensity: 2.2, transparent: true, opacity: 0.8 }), 0, 3, 0); s.add(rabo);
    s.rotation.z = -0.55; s.userData = { x: -30 + r() * 60, z: -25 - r() * 25, d: r() * 2.2, v: 14 + r() * 8 }; root.add(s); est.push(s); }
  // relâmpago e luz
  root.add(new THREE.HemisphereLight(0x8a4a6a, 0x2a1a1a, 0.6));
  const brasa = new THREE.DirectionalLight(0xff7a4a, 1.6); brasa.position.set(-6, 14, -20); root.add(brasa);
  const frente = new THREE.DirectionalLight(0xffc8a0, 0.6); frente.position.set(4, 6, 12); root.add(frente);
  const raio = new THREE.PointLight(0xd8e0ff, 0, 120, 1); raio.position.set(10, 30, -30); root.add(raio);
  let C0 = { inicio: 0, fim: 7 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, tE = M.estrelas ?? C0.inicio + 2.2, tM = M.mundo ?? C0.inicio + 4.2;
    nuvens.forEach((n) => { n.position.x = n.userData.x + Math.sin(t * 0.1 + n.userData.s) * 2; });
    cavalos.forEach((h, i) => { const k = ((tt * 0.11 + i * 0.22) % 1.0); h.g.position.set(-46 + 92 * k, 17 + i * 3.5 + Math.sin(t * 2 + i) * 0.6, -34 - i * 6); h.anima(t, i * 1.7); });
    est.forEach((s) => { const u = s.userData, k = Math.max(0, t - tE - u.d) * 0.08 * u.v; const y = 40 - k * 9; s.visible = t > tE + u.d && y > -2; s.position.set(u.x + k * 6, y, u.z); });
    // a terra treme (a partir de "world")
    const tre = sm(kit, tM - 0.1, tM + 0.3, t) * (1 - sm(kit, tM + 2.5, tM + 3.5, t));
    C.casas.position.set(Math.sin(t * 38) * 0.09 * tre, 0, Math.cos(t * 31) * 0.07 * tre); C.casas.rotation.z = Math.sin(t * 27) * 0.008 * tre;
    C.janelas.forEach((j, i) => { j.material.emissiveIntensity = 0.5 + 0.4 * Math.max(0, Math.sin(t * 13 + i)) * tre; });
    // relâmpagos irregulares
    const f = Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 5.1 + 1) - 0.82) * 5.5;
    raio.intensity = 900 * f; ceu.f.value = 0.25 * f;
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  return { root, atualizar, estilo: { grade: { contraste: 1.1, saturacao: 1.1, vinheta: 0.32 }, quente: 0.06 }, nevoa: { cor: 0x3a1a22, densidade: 0.008 },
    planos: (m, fim, inicio) => { C0 = { inicio, fim }; M = { ...(m || {}) };
      const tE = M.estrelas ?? inicio + (fim - inicio) * 0.33, tM = M.mundo ?? inicio + (fim - inicio) * 0.62;
      return [
        { inicio, fim: tE, fn: (tt, u) => ({ pos: v3(-3 + 2 * u, 2.2, 12 - 2 * u), alvo: v3(0 + 6 * u, 18, -34), fov: 50 }) },          // de baixo, os cavalos de fogo cruzando o céu
        { inicio: tE, fim: tM, fn: (tt, u) => ({ pos: v3(-1 + 1.4 * u, 3.0, 9 - 1.4 * u), alvo: v3(4, 14 - 4 * u, -30), fov: 48 }) },   // as estrelas caindo
        { inicio: tM, fim, fn: (tt, u) => ({ pos: v3(0.6, 7.5 - 1.5 * u, 14 - 3 * u), alvo: v3(0, 2.2, -12), fov: 48 }) } ]; } };      // a cidadezinha tremendo
}

// ---------- o MAL indo embora da cidade: nuvens escuras saindo, o dia voltando, gente saindo de casa ----------
export function malSome(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { em, bola } = pecas(THREE, kit);
  const ceu = ceuVivo(THREE, root, 0x4a2a3a, 0x1a1428);
  const C = cidade(THREE, kit, root);
  // a "fumaça" escura do mal entre as casas
  const fum = []; const r = kit.rng(41);
  for (let i = 0; i < 34; i++) { const b = em(bola(1.6 + r() * 1.6, 1.0 + r(), 1.6 + r() * 1.6, 0x3a2a48, { transparent: true, opacity: 0.55, roughness: 1, depthWrite: false }), -8 + r() * 16, 0.6 + r() * 3, -2 - r() * 30); b.userData = { y: b.position.y, s: r() * 9, d: r() * 1.4 }; root.add(b); fum.push(b); }
  // faíscas de luz onde o mal some
  const fa = [];
  for (let i = 0; i < 40; i++) { const p = em(bola(0.06, 0.06, 0.06, 0xfff2c0, { emissive: 0xffe090, emissiveIntensity: 2 }), 0, 0, 0); p.userData = { x: -8 + r() * 16, z: -2 - r() * 30, s: r() * 9 }; root.add(p); fa.push(p); }
  const gente = [["fielB", -2.6, -10, 0.0], ["fielA", 2.6, -13, 1.2], ["fielE", -2.2, -18, 2.2], ["fielF", 2.4, -22, 0.6], ["filhoElam", -0.8, -15, 1.8]].map(([n, x, z, s]) => { const c = criar(THREE, kit, n); c.root.position.set(x, 0, z); root.add(c.root); return { c, x, z, s }; });
  const ps = passaros(THREE, kit, root, { n: 5, y: 11, z: -26, dur: 12, cor: 0x3a3440 });
  const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x6a6048, 0.3); root.add(hemi);
  const sol = luzCinema(THREE, root, { sol: 0.4, pos: [-8, 12, 6], hemi: 0.2, contra: 0.4 });
  let C0 = { inicio: 0, fim: 5 };
  const corA0 = new THREE.Color(0x4a2a3a), corB0 = new THREE.Color(0x1a1428), corA1 = new THREE.Color(0xf4d8b0), corB1 = new THREE.Color(0x5a9ad8);
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const d = Math.max(2, C0.fim - C0.inicio), k = S(kit.clamp01((t - C0.inicio - 0.4) / (d * 0.65)));
    ceu.a.value.copy(corA0).lerp(corA1, k); ceu.b.value.copy(corB0).lerp(corB1, k);
    fum.forEach((b) => { const u = b.userData, kk = kit.clamp01(k * 1.6 - u.d * 0.4); b.position.y = u.y + kk * 8 + Math.sin(t + u.s) * 0.2; b.material.opacity = 0.55 * (1 - kk); b.visible = kk < 0.99; b.scale.multiplyScalar(1); });
    fa.forEach((p) => { const u = p.userData, a = Math.sin(Math.PI * kit.clamp01(k * 1.3)); p.position.set(u.x + Math.sin(t + u.s) * 0.4, 1 + ((t * 0.8 + u.s) % 5), u.z); p.visible = a > 0.05; p.scale.setScalar(0.06 + 0.05 * a); });
    hemi.intensity = 0.3 + 0.9 * k; sol.intensity = 0.4 + 2.0 * k;
    C.janelas.forEach((j) => { j.material.emissiveIntensity = 0.6 * (1 - k); });
    gente.forEach(({ c, x, z, s }, i) => { const sai = kit.clamp01((k - 0.45 - i * 0.06) * 2.4); c.root.visible = sai > 0;
      c.root.position.set(x + (x < 0 ? 1 : -1) * 1.2 * sai, 0, z + 1.5 * Math.max(0, sai - 0.5)); c.root.rotation.y = x < 0 ? 0.8 : -0.8;
      c.pose(t, { andar: sai > 0 && sai < 1 ? 1 : 0, fase: t * 2 + s, cabeca: { yaw: 0, pitch: -0.25 * sai }, bracos: sai >= 1 ? { lx: -0.9, lz: 0.3, le: 0.3, rx: -0.9, rz: -0.3, re: 0.3 } : undefined, expr: { smile: 0.3 + 0.5 * sai } }); });
    ps.atualizar(t);
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  return { root, atualizar, estilo: ESTILO_DIA, nevoa: { cor: 0xe8d8c8, densidade: 0.006 },
    planos: (m, fim, inicio) => { C0 = { inicio, fim }; return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(0.8 - 0.6 * u, 6.5 - 2.0 * u, 12 - 3 * u), alvo: v3(0, 2.6 + 1.0 * u, -14), fov: 48 }) } ]; } };
}

// ---------- a PRAIA de dia com o SALVA-VIDAS: "apito", "volta", "toalha" ----------
export function praiaSalva(THREE, kit, modo = "apito") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  ceuSol(THREE, root, { baixo: [0.9, 0.92, 0.96], alto: [0.3, 0.58, 0.92], sol: [-0.5, 0.45, -0.75], corSol: [1.0, 0.95, 0.82] });
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(140, 60), matTex(THREE, "areia", [34, 15], { corTex: "#ecd6a8" })); areia.rotation.x = -Math.PI / 2; areia.position.set(0, 0.04, 36.5); areia.receiveShadow = true; root.add(areia);
  const marM = new THREE.MeshStandardMaterial({ color: 0x3aa0c8, roughness: 0.12, metalness: 0.15 });   // opaco: o que está debaixo d'água não aparece
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(220, 140, 70, 40), marM); mar.rotation.x = -Math.PI / 2; mar.position.set(0, -0.12, -62.5); root.add(mar);
  const posMar = mar.geometry.attributes.position, base = posMar.array.slice();
  root.add(em(rb(140, 0.01, 1.6, 0xd8bc8a, 0.005), 0, 0.05, 7.3));
  const espuma = em(rb(140, 0.03, 0.4, 0xffffff, 0.01), 0, 0.03, 6.4); root.add(espuma);
  // a torre do salva-vidas (vermelha e branca), a bandeira, guarda-sóis e toalhas na areia
  const torre = new THREE.Group(); torre.position.set(4.2, 0, 13); root.add(torre);
  for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) torre.add(em(cil(0.08, 0.08, 3.2, 0xf2efe8), x, 1.6, z));
  torre.add(em(rb(2.4, 0.18, 2.4, 0xd8302a, 0.05), 0, 3.2, 0)); torre.add(em(rb(2.4, 1.0, 0.12, 0xd8302a, 0.04), 0, 3.8, -1.15));
  torre.add(em(rb(2.6, 0.12, 2.6, 0xf2efe8, 0.05), 0, 5.0, 0)); for (const [x, z] of [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]]) torre.add(em(cil(0.05, 0.05, 1.8, 0xf2efe8), x, 4.1, z));
  for (let i = 0; i < 6; i++) torre.add(em(rb(1.0, 0.06, 0.12, 0xf2efe8, 0.02), 0, 0.4 + i * 0.5, 1.6, -0.2));
  const band = em(rb(0.9, 0.55, 0.02, 0xd8302a, 0.01), 1.6, 6.3, 0); torre.add(em(cil(0.03, 0.03, 2.4, 0xdddddd), 1.15, 5.6, 0)); torre.add(band);
  const boiaM = (x, y, z) => { const b = em(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.14, 12, 28), kit.mat(0xe8402a)), x, y, z); b.castShadow = true; return b; };
  torre.add(boiaM(-1.25, 3.7, 0.0)).rotation.y = Math.PI / 2;
  for (const [x, z, c] of [[-7, 15, 0xf2c230], [-12, 18, 0x3fc0b0], [10, 18, 0xe86aa8]]) {
    root.add(em(cil(0.05, 0.05, 2.8, 0xf2efe8), x, 1.4, z)); const gs = new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.7, 16), kit.mat(c)); gs.position.set(x, 2.9, z); gs.castShadow = true; root.add(gs);
    root.add(em(rb(1.0, 0.03, 2.0, c, 0.01), x + 1.2, 0.03, z + 0.6)); }
  // personagens
  const salva = criar(THREE, kit, "salvaVidas"); root.add(salva.root);
  const apito = em(bola(0.07, 0.05, 0.1, 0xf2c230), 0, 0, 0); root.add(apito);
  const menino = criar(THREE, kit, "nadadorElam"); root.add(menino.root);
  const banh = ["banhista1", "banhista2", "fielF"].map((n, i) => { const c = criar(THREE, kit, n, n === "fielF" ? { semente: 411 } : {}); root.add(c.root); return c; });
  const toalha = new THREE.Group(); toalha.visible = false;
  { menino.root.updateMatrixWorld(true); const b = new THREE.Box3(), inv = new THREE.Matrix4().copy(menino.tronco.matrixWorld).invert();
    for (const ch of menino.tronco.children) if (ch.isMesh) { ch.geometry.computeBoundingBox(); b.union(ch.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, ch.matrixWorld))); }
    const tw = b.max.x - b.min.x, th = b.max.y - b.min.y, cz = b.min.z;
    toalha.add(em(rb(tw * 1.12, th * 0.9, 0.08, 0xf28a3a, 0.03), 0, b.min.y + th * 0.52, cz - 0.06));                    // nas costas
    toalha.add(em(rb(tw * 1.16, 0.1, (b.max.z - b.min.z) * 0.55, 0xf28a3a, 0.04), 0, b.max.y + 0.03, cz + (b.max.z - b.min.z) * 0.22));   // dobrada por cima dos ombros
    for (const sx of [-1, 1]) toalha.add(em(rb(tw * 0.24, th * 0.62, 0.07, 0xf28a3a, 0.03), sx * tw * 0.42, b.min.y + th * 0.62, b.max.z + 0.05));   // as pontas caindo na frente
    menino.tronco.add(toalha); }
  const boiaMao = boiaM(0, 0, 0); boiaMao.visible = false; root.add(boiaMao);
  const ps = passaros(THREE, kit, root, { n: 4, y: 10, z: -24, dur: 13, cor: 0xffffff, esc: 0.8 });
  luzCinema(THREE, root, { sol: 2.4, pos: [-8, 12, 10], hemi: 0.95, contra: 0.7, corSol: 0xfff0d8 });
  // nadando (só ombros e cabeça pra fora; braçada de crawl)
  const nada = (c, t, x, z, ry, s = 0, esc = 1) => { c.root.position.set(x, -1.75 * esc, z); c.root.rotation.set(0.55, ry, 0); const w = t * 4.2 + s;
    c.pose(t, { lean: 0.2, bracos: { lx: -2.4 + 1.6 * Math.max(0, Math.sin(w)), lz: 0.2, le: 0.2, rx: -2.4 + 1.6 * Math.max(0, Math.sin(w + Math.PI)), rz: -0.2, re: 0.2 }, cabeca: { yaw: 0.25 * Math.sin(w), pitch: -0.35 }, expr: { smile: 0.2 } }); };
  let C0 = { inicio: 0, fim: 7 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, d = Math.max(2, C0.fim - C0.inicio);
    for (let i = 0; i < posMar.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; posMar.array[i * 3 + 2] = Math.sin(x * 0.22 + t * 1.4) * 0.14 + Math.cos(y * 0.28 + t * 1.1) * 0.12; } posMar.needsUpdate = true;
    espuma.position.z = 6.3 + 0.25 * Math.sin(t * 1.2); band.rotation.y = 0.3 * Math.sin(t * 3); ps.atualizar(t);
    apito.visible = false; toalha.visible = false; boiaMao.visible = false;
    if (modo === "apito") {
      const tA = M.apito ?? C0.inicio + d * 0.45, ap = sm(kit, tA - 0.35, tA, t);
      // o menino bem longe, nadando pro fundo (e depois parado, olhando pra praia)
      const vira = sm(kit, tA + 0.5, tA + 1.6, t), zM = -14 - 2.5 * S(kit.clamp01(Math.min(tt, tA - C0.inicio + 0.4) / (d * 0.6)));
      nada(menino, t, -3.0 + 0.4 * Math.sin(t * 0.3) * (1 - vira), zM, Math.PI + 0.2 - (Math.PI + 0.2) * vira, 0.7);
      menino.root.rotation.x = 0.55 * (1 - vira); menino.root.position.y += 0.35 * vira;   // boiando em pé, olhando pra praia
      if (vira > 0.6) menino.pose(t, { lean: 0.1, bracos: { lx: -0.6, lz: 0.3, le: 0.3, rx: -2.6, rz: -0.3 - 0.25 * Math.sin(t * 8), re: 0.2 }, cabeca: { yaw: 0, pitch: -0.15 }, expr: { smile: 0.5 } });
      // o salva-vidas na torre: de pé, apita com a mão e acena com a outra
      salva.root.position.set(4.2, 3.28, 13.2); salva.root.rotation.y = Math.PI + 0.35;
      const ac = Math.sin(t * 9) * ap;
      salva.pose(t, { lean: 0.08 * ap, bracos: { lx: -1.9 * ap - 0.2, lz: 0.25, le: 1.9 * ap, rx: -2.6 * ap - 0.1, rz: -0.35 - 0.3 * ac, re: 0.2 }, cabeca: { yaw: 0.0, pitch: 0.05 }, expr: { smile: 0.1, surpresa: 0.5 * ap, aberta: 0.6 * ap } });
      salva.root.updateMatrixWorld(true); const cab = new THREE.Vector3(); salva.cabeca?.getWorldPosition ? salva.cabeca.getWorldPosition(cab) : cab.set(4.2, 5.4, 13);
      apito.visible = ap > 0.6; apito.position.copy(root.worldToLocal(cab.clone().add(new THREE.Vector3(Math.sin(Math.PI + 0.35) * 0.35, -0.12, Math.cos(Math.PI + 0.35) * 0.35))));
      banh.forEach((c, i) => { c.root.position.set(-9 + i * 4.5, 0, 12 + (i % 2) * 2); c.root.rotation.y = Math.PI * 0.9; c.pose(t, { andar: 0, lean: 0.02, bracos: { lx: -0.2, lz: 0.1, le: 0.3, rx: -0.2, rz: -0.1, re: 0.3 }, cabeca: { yaw: 0.3 * ap * Math.sin(i + 1), pitch: -0.05 }, expr: { smile: 0.4 } }); });
    } else if (modo === "volta") {
      // todos ouviram o apito: nadam de volta pra areia; o salva-vidas na beira com a boia estendida
      salva.root.position.set(9.5, 0, 9.0); salva.root.rotation.y = Math.PI + 0.5;
      salva.pose(t, { lean: 0.1, bracos: { lx: -1.5, lz: 0.2, le: 0.3, rx: -0.4 - 1.6 * Math.max(0, Math.sin(t * 5)), rz: -0.5, re: 0.2 }, cabeca: { yaw: 0.1 * Math.sin(t), pitch: 0.05 }, expr: { smile: 0.5 } });
      boiaMao.visible = true; boiaMao.position.set(8.7, 1.9, 7.9); boiaMao.rotation.set(Math.PI / 2, 0, 0);
      const quem = [menino, ...banh];
      quem.forEach((c, i) => { const u = kit.clamp01((tt - i * 0.35) / (d * 0.85)), e = S(u); const x = -5 + i * 3.2, z0 = -12 - i * 1.5, z = z0 + (10 - z0) * e;
        if (z < 4.2) nada(c, t, x, z, 0.0, i * 1.3, c === menino ? 0.8 : 1);
        else { c.root.rotation.set(0, 0.0, 0); c.root.position.set(x, -0.9 * kit.clamp01((6.5 - z) / 2.3), z); c.pose(t, { andar: 1, fase: t * 2.2 + i, cabeca: { yaw: 0, pitch: 0 }, expr: { smile: 0.6 } }); } });
    } else {
      // "toalha": o salva-vidas sai da água andando AO LADO do menino (2,2 de distância, nunca se encostam); na areia o menino
      // já está com a toalha nas costas (presa no tronco dele) e o salva-vidas acena, sorrindo
      const u = kit.clamp01(tt / (d * 0.6)), e = S(u);
      const z = 1.0 + 8.4 * e, y = -1.7 * kit.clamp01((6.4 - z) / 4.6), anda = u > 0 && u < 1 ? 1 : 0;
      const fim = sm(kit, C0.inicio + d * 0.62, C0.inicio + d * 0.75, t);
      salva.root.position.set(0.9, y, z); salva.root.rotation.set(0, -0.12 * fim, 0);
      salva.pose(t, { andar: anda, fase: t * 1.8, lean: 0.04, bracos: { lx: -0.2, lz: 0.12, le: 0.3, rx: -0.2 - 2.3 * fim, rz: -0.15 - 0.35 * fim + 0.25 * Math.sin(t * 7) * fim, re: 0.2 }, cabeca: { yaw: 0.35, pitch: 0.1 }, expr: { smile: 0.5 + 0.3 * fim } });
      menino.root.position.set(-1.4, -1.35 * kit.clamp01((6.4 - z - 0.3) / 4.6), z + 0.3); menino.root.rotation.set(0, 0.15 * fim, 0);
      menino.pose(t, { andar: anda, fase: t * 2.2 + 1, lean: 0.02, bracos: { lx: -0.35, lz: 0.2, le: 1.3, rx: -0.35, rz: -0.2, re: 1.3 }, cabeca: { yaw: -0.3 * fim, pitch: 0.05 }, expr: { smile: 0.35 + 0.45 * fim } });
      toalha.visible = z > 6.2;
      banh.forEach((c, i) => { const [bx, bz, ry] = [[-12, 3, 0.5], [10, 2.5, -0.6], [13, 7, -0.8]][i]; c.root.position.set(bx, 0, bz); c.root.rotation.y = ry; c.pose(t, { bracos: { lx: -0.3, lz: 0.1, le: 0.4, rx: -0.3, rz: -0.1, re: 0.4 }, cabeca: { pitch: 0 }, expr: { smile: 0.6 } }); });
    }
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  const planos = (m, fim, inicio) => { C0 = { inicio, fim }; M = { ...(m || {}) }; const d = fim - inicio;
    if (modo === "apito") { const tA = M.apito ?? inicio + d * 0.45; return [
      { inicio, fim: tA - 0.25, fn: (tt, u) => ({ pos: v3(9.5 - 1.5 * u, 6.0, 26 - 2 * u), alvo: v3(-2.6, 0.6, -12), fov: 44 }) },                     // a praia e o menino lá longe
      { inicio: tA - 0.25, fim: tA + 1.9, fn: (tt, u) => ({ pos: v3(-1.5 + 0.6 * u, 4.8, 2.5 + 1.0 * u), alvo: v3(4.0, 5.0, 13.2), fov: 42 }) },
      { inicio: tA + 1.9, fim, fn: (tt, u) => ({ pos: v3(-1.6 - 0.3 * u, 1.5, -6.5 - 1.0 * u), alvo: v3(-3.0, 0.9, -16.4), fov: 40 }) } ]; }   // o menino ouve, vira pra praia e acena        // o salva-vidas apitando
    if (modo === "volta") return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(-6 + 1.2 * u, 6.0, 24 - 2.5 * u), alvo: v3(-1, 0.6, -4 + 6 * u), fov: 46 }) } ];                        // todo mundo nadando de volta
    return [
      { inicio, fim: inicio + d * 0.55, fn: (tt, u) => ({ pos: v3(-2.5 + 0.8 * u, 4.4, 19.5 - 1 * u), alvo: v3(-0.2, 2.6, 1 + 8 * S(u)), fov: 44 }) },  // saindo da água com o menino
      { inicio: inicio + d * 0.55, fim, fn: (tt, u) => ({ pos: v3(-3.0 + 0.6 * u, 4.0, 19.0 - 0.8 * u), alvo: v3(-0.2, 3.0, 9.6), fov: 40 }) } ];     // a toalha e o abraço
  };
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xd8e8f2, densidade: 0.006 } };
}

// arca (casco, casa em cima, porta lateral que vira rampa)
function arcaObj(THREE, kit, root, { pronta = true } = {}) {
  const { rb, em } = pecas(THREE, kit);
  const g = new THREE.Group(); root.add(g);
  const mad = matTex(THREE, "madeira", [6, 2], { corTex: "#8a5a34" });
  const casco = new THREE.Mesh(new THREE.BoxGeometry(22, 5, 7), mad); casco.position.y = 3.2; casco.castShadow = casco.receiveShadow = true; g.add(casco);
  const fundo = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 22, 24, 1, false, Math.PI / 2, Math.PI), mad); fundo.rotation.z = Math.PI / 2; fundo.scale.set(1, 1, 0.55); fundo.position.y = 0.9; fundo.castShadow = true; g.add(fundo);
  const casa = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 5.4), matTex(THREE, "madeira", [5, 1], { corTex: "#9a6a40" })); casa.position.y = 7.2; casa.castShadow = true; g.add(casa);
  const tel = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.9, 2.2, 4, 1), kit.mat(0x6a4a2a)); tel.scale.set(2.95, 1, 1); tel.position.y = 9.8; tel.rotation.y = Math.PI / 4; tel.castShadow = true; g.add(tel);
  for (let i = 0; i < 6; i++) g.add(em(rb(1.0, 0.7, 0.1, 0x2a1a10, 0.04), -6 + i * 2.4, 7.4, 2.72));
  for (let i = 0; i < 9; i++) g.add(em(rb(22.2, 0.08, 0.1, 0x6a4024, 0.02), 0, 1.3 + i * 0.6, 3.56));
  // a PORTA lateral: dobradiça embaixo; aberta = rampa até o chão
  const piv = new THREE.Group(); piv.position.set(4.5, 1.0, 3.78); g.add(piv);
  const porta = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.2, 0.25), matTex(THREE, "madeira", [1, 2], { corTex: "#7a4a2a" })); porta.position.y = 2.1; porta.castShadow = true; piv.add(porta);
  const brilho = new THREE.Mesh(new THREE.BoxGeometry(3.7, 4.5, 0.05), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  brilho.position.set(4.5, 3.1, 3.98); g.add(brilho);
  const vao = em(rb(3.3, 4.1, 0.06, 0x1a0e08, 0.02), 4.5, 3.05, 3.56); g.add(vao);
  // andaime (pra fase da construção)
  const andaime = new THREE.Group(); g.add(andaime);
  for (let i = 0; i < 7; i++) { andaime.add(em(rb(0.18, 9, 0.18, 0xb08a5a, 0.03), -10 + i * 3.4, 4.5, 4.4)); }
  andaime.add(em(rb(22, 0.15, 0.9, 0xb08a5a, 0.03), 0, 4.0, 4.4)); andaime.add(em(rb(22, 0.15, 0.9, 0xb08a5a, 0.03), 0, 7.6, 4.4));
  andaime.visible = !pronta; casa.visible = pronta; tel.visible = pronta;
  return { g, piv, brilho, casa, tel, andaime, vao };
}

// bichos simples (aos pares)
function bicho(THREE, kit, tipo) {
  const { em, bola, cil } = pecas(THREE, kit); const g = new THREE.Group(); const pernas = [];
  const add4 = (cor, h, sx, sz, r = 0.12) => { for (const [x, z] of [[sx, sz], [sx, -sz], [-sx, sz], [-sx, -sz]]) { const p = new THREE.Group(); p.position.set(x, h, z); p.add(em(cil(r, r * 0.8, h, cor), 0, -h / 2, 0)); g.add(p); pernas.push(p); } };
  if (tipo === "elefante") { g.add(em(bola(1.4, 1.0, 0.9, 0x9a9aa4), 0, 2.0, 0)); g.add(em(bola(0.7, 0.65, 0.6, 0x9a9aa4), 1.4, 2.4, 0)); g.add(em(cil(0.14, 0.1, 1.3, 0x9a9aa4), 1.95, 1.7, 0, 0, 0, 0.3)); for (const s of [-1, 1]) g.add(em(bola(0.12, 0.5, 0.45, 0x8a8a94), 1.2, 2.5, s * 0.6)); add4(0x8a8a94, 1.2, 0.8, 0.5, 0.25); }
  else if (tipo === "girafa") { g.add(em(bola(0.9, 0.55, 0.45, 0xe8b85a), 0, 2.6, 0)); g.add(em(cil(0.14, 0.18, 2.4, 0xe8b85a), 0.8, 3.8, 0, 0, 0, -0.35)); g.add(em(bola(0.38, 0.22, 0.22, 0xe8b85a), 1.3, 5.0, 0)); for (let i = 0; i < 6; i++) g.add(em(bola(0.16, 0.12, 0.05, 0x9a6a2a), -0.5 + i * 0.2, 2.75 + (i % 2) * 0.15, 0.43)); add4(0xd8a84a, 2.1, 0.55, 0.25, 0.08); }
  else { g.add(em(bola(0.6, 0.45, 0.4, 0xf6f2ea), 0, 0.9, 0)); g.add(em(bola(0.24, 0.2, 0.2, 0x3a3030), 0.6, 1.05, 0)); add4(0x3a3030, 0.55, 0.35, 0.2, 0.06); }
  return { g, anda: (t, f = 0) => pernas.forEach((p, i) => { p.rotation.z = 0.4 * Math.sin(t * 6 + f + (i % 2 ? Math.PI : 0) + (i < 2 ? 0 : 0.8)); }) };
}

// ---------- A ARCA (bíblica): "porta" (os bichos entram, chove, a porta se fecha sozinha; lá dentro todos seguros) e "obra" ----------
export function arca(THREE, kit, modo = "porta") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const ceu = ceuVivo(THREE, root, modo === "porta" ? 0x8a8a9a : 0xf4d8b0, modo === "porta" ? 0x4a5060 : 0x5a9ad8);
  const chao = new THREE.Mesh(new THREE.CircleGeometry(90, 80), matTex(THREE, "grama", [40, 40])); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  for (const [x, z, s] of [[-16, -8, 1.2], [18, -6, 1], [-22, 6, 1.4], [24, 10, 1.1], [-26, 22, 0.9]]) { root.add(em(cil(0.3 * s, 0.4 * s, 3 * s, 0x7a4a2a), x, 1.5 * s, z)); root.add(em(bola(2 * s, 1.8 * s, 2 * s, 0x5a9a3c), x, 3.6 * s, z)); }
  for (const [x, z] of [[-30, -30], [10, -40], [40, -25]]) root.add(em(bola(18, 7, 10, 0x8aa86a), x, 0, z));      // morros
  const A = arcaObj(THREE, kit, root, { pronta: modo === "porta" }); A.g.position.set(0, 0, -4);
  const noe = criar(THREE, kit, "noeElam"); root.add(noe.root);
  const pares = [["elefante", 0], ["elefante", 0.8], ["ovelha", 2.0], ["ovelha", 2.5]].map(([tp, atraso]) => { const b = bicho(THREE, kit, tp); root.add(b.g); return { ...b, atraso }; });
  // chuva (riscos)
  const chuva = []; const r = kit.rng(51);
  if (modo === "porta") for (let i = 0; i < 160; i++) { const c = em(cil(0.012, 0.012, 0.9, 0xc8d8f0, { transparent: true, opacity: 0.55 }), 0, 0, 0); c.userData = { x: -20 + r() * 40, z: -14 + r() * 32, s: r() * 20 }; root.add(c); chuva.push(c); }
  // o INTERIOR (seguro, quente, lamparina): fica longe, em x = 200
  const dentro = new THREE.Group(); dentro.position.set(200, 0, 0); root.add(dentro);
  if (modo === "porta") {
    dentro.add(em(rb(16, 0.3, 10, 0x8a5a34, 0.05), 0, 0, 0)); dentro.add(em(rb(16, 7, 0.3, 0x7a4a2a, 0.05), 0, 3.5, -4.5)); for (const s of [-1, 1]) dentro.add(em(rb(0.3, 7, 10, 0x7a4a2a, 0.05), s * 7.5, 3.5, 0));
    for (let i = 0; i < 7; i++) dentro.add(em(rb(16, 0.4, 0.4, 0x5a3a20, 0.05), 0, 6.8, -4 + i * 1.4));
    for (const [x, z] of [[-5, -3.2], [5.2, -3.0]]) dentro.add(em(rb(2.4, 1.0, 1.4, 0xc8a050, 0.1), x, 0.5, z));                                                   // fardos de feno
    const lamp = em(bola(0.18, 0.24, 0.18, 0xffe0a0, { emissive: 0xffb040, emissiveIntensity: 1.2 }), 0, 5.4, -3.6); dentro.add(lamp); dentro.add(em(cil(0.02, 0.02, 1.4, 0x3a2a1a), 0, 6.2, -3.6));
    const pl = new THREE.PointLight(0xffc070, 12, 18, 1.4); pl.position.set(0, 5.0, -1.0); pl.castShadow = true; dentro.add(pl);
    dentro.add(new THREE.HemisphereLight(0xffd8a0, 0x3a2418, 0.5));
    dentro.userData.lamp = lamp; dentro.userData.pl = pl;
  }
  const familia = modo === "porta" ? [["esposaNoe", -2.3, -1.2, 0.3], ["filhoNoe", 2.4, -1.4, -0.3], ["noeElam", 0.05, -0.5, 0], ["vizinhaRi", -4.8, -2.0, 0.6]].map(([n, x, z, ry], i) => { const c = criar(THREE, kit, n, n === "vizinhaRi" ? { semente: 412 } : {}); c.root.position.set(200 + x, 0.15, z); c.root.rotation.y = ry; root.add(c.root); return c; }) : [];
  const ovelhaDentro = modo === "porta" ? bicho(THREE, kit, "ovelha") : null; if (ovelhaDentro) { ovelhaDentro.g.position.set(204.6, 0.15, -2.6); ovelhaDentro.g.rotation.y = -2.2; root.add(ovelhaDentro.g); }
  // vizinhos que passam e riem (obra)
  const viz = modo === "obra" ? [["vizinhoRi", 0], ["vizinhaRi", 1], ["fielF", 2]].map(([n, i]) => { const c = criar(THREE, kit, n, n === "fielF" ? { semente: 413 } : {}); root.add(c.root); return { c, i }; }) : [];
  const sol3 = new THREE.Mesh(new THREE.SphereGeometry(4, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff0b0, fog: false })); sol3.visible = modo === "obra"; root.add(sol3);
  const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x6a6048, modo === "porta" ? 0.55 : 0.9); root.add(hemi);
  const sol = luzCinema(THREE, root, { sol: modo === "porta" ? 0.9 : 2.2, pos: [-10, 14, 12], hemi: 0.3, contra: 0.5 });
  const luzPorta = new THREE.PointLight(0xffe8a0, 0, 20, 1.4); luzPorta.position.set(4.5, 3.5, 1.5); root.add(luzPorta);
  let C0 = { inicio: 0, fim: 8 }, M = {};
  const cDia = [new THREE.Color(0xf4d8b0), new THREE.Color(0x5a9ad8)], cNoite = [new THREE.Color(0x2a2a4a), new THREE.Color(0x0a0a1e)];
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, d = Math.max(2, C0.fim - C0.inicio);
    if (modo === "porta") {
      const tF = M.fecha ?? C0.inicio + d * 0.45, fk = S(kit.clamp01((t - (tF - 2.0)) / 3.0));
      A.piv.rotation.x = (Math.PI / 2 - 0.22) * (1 - fk);                                       // a porta sobe sozinha
      const gl = Math.sin(Math.PI * kit.clamp01((t - (tF - 2.0)) / 3.6)); A.brilho.material.opacity = 0.75 * gl; luzPorta.intensity = 40 * gl;
      pares.forEach((b, i) => { const u = kit.clamp01((tt - b.atraso * 0.35) / 3.2), e = u; const x = 4.5 + (i % 2 ? 1.1 : -1.1), z = 14 - 11.5 * e, y = z < 6.5 ? (6.5 - z) * 0.32 : 0;
        b.g.position.set(x, y, z); b.g.rotation.y = Math.PI / 2; b.g.visible = z > 4.6 && t < tF - 1.8; b.anda(t, i); });
      noe.root.position.set(0.2, 0, 5.6); noe.root.rotation.y = 0.9; noe.root.visible = t < tF - 2.4;
      noe.pose(t, { bracos: { lx: -1.0, lz: 0.4, le: 0.3, rx: -0.5, rz: -0.2, re: 0.3 }, cabeca: { yaw: -0.3, pitch: -0.15 }, expr: { smile: 0.5 } });
      const chov = sm(kit, C0.inicio + 0.6, C0.inicio + 2.4, t);
      chuva.forEach((c) => { const u = c.userData; c.visible = chov > 0.05 && ((u.s * 13) % 1) < chov; c.position.set(u.x, 16 - ((t * 22 + u.s * 10) % 16), u.z); });
      ceu.f.value = 0; hemi.intensity = 0.55 - 0.15 * chov;
      if (dentro.userData.lamp) { dentro.userData.lamp.position.x = Math.sin(t * 1.3) * 0.12; dentro.userData.pl.intensity = 12 + 1 * Math.sin(t * 6); }
      familia.forEach((c, i) => c.pose(t, { sentado: true, lean: 0.02, bracos: i === 0 ? { lx: -0.9, lz: 0.2, le: 1.0, rx: -0.9, rz: -0.2, re: 1.0 } : { lx: -0.4, lz: 0.2, le: 0.6, rx: -0.4, rz: -0.2, re: 0.6 }, cabeca: { yaw: 0.2 * Math.sin(t * 0.5 + i), pitch: -0.1 }, expr: { smile: 0.65, fechados: i === 2 ? 0.4 : 0 } }));
      if (ovelhaDentro) ovelhaDentro.anda(0);
    } else {
      pares.forEach((b) => { b.g.visible = false; });
      const tAb = M.aberta ?? C0.inicio + d * 0.4, tS = M.sete ?? C0.inicio + d * 0.68;
      const pronta = t >= tAb; A.casa.visible = pronta; A.tel.visible = pronta; A.andaime.visible = !pronta; A.piv.rotation.x = pronta ? Math.PI / 2 - 0.22 : 0; A.vao.visible = true;
      // Noé martelando (antes) e esperando na porta (depois)
      if (!pronta) { noe.root.position.set(-3, 0, 5.0); noe.root.rotation.y = Math.PI * 0.72; const mart = Math.max(0, Math.sin(t * 7));
        noe.pose(t, { lean: 0.12, bracos: { lx: -1.0 - 1.4 * mart, lz: -0.1, le: 0.6, rx: -1.1, rz: -0.2, re: 0.8 }, cabeca: { yaw: 0, pitch: 0.2 }, expr: { smile: 0.4 } }); }
      else { noe.root.position.set(6.6, 0, 7.4); noe.root.rotation.y = -0.4; noe.pose(t, { bracos: { lx: -0.6, lz: 0.5, le: 0.3, rx: -0.6, rz: -0.5, re: 0.3 }, cabeca: { yaw: 0.1 * Math.sin(t * 0.6), pitch: -0.1 }, expr: { smile: 0.5 } }); }
      viz.forEach(({ c, i }) => { const k = ((tt * 0.12 + i * 0.3) % 1); c.root.visible = !pronta; c.root.position.set(-14 + 24 * k, 0, 9.0 + i * 1.0); c.root.rotation.y = Math.PI / 2;
        const ri = Math.max(0, Math.sin(t * 8 + i)); c.pose(t, { andar: 1, fase: t * 2 + i, lean: -0.05, bracos: i === 0 ? { lx: -1.6, lz: 0.2, le: 0.1, rx: -0.3, rz: -0.6, re: 1.6 } : { lx: -0.3, lz: 0.6, le: 1.6, rx: -0.3, rz: -0.6, re: 1.6 }, cabeca: { yaw: -0.9, pitch: -0.1 + 0.08 * ri }, expr: { smile: 0.9, aberta: 0.5 * ri } }); });
      // os SETE DIAS: o sol nasce e se põe 7 vezes, e não chove
      const kd = kit.clamp01((t - tS) / Math.max(1.5, C0.fim - tS - 0.3)), fase = kd * 7, dia = 0.5 - 0.5 * Math.cos(fase * Math.PI * 2);
      const luzK = t < tS ? 1 : 0.25 + 0.75 * dia;
      ceu.a.value.copy(cNoite[0]).lerp(cDia[0], luzK); ceu.b.value.copy(cNoite[1]).lerp(cDia[1], luzK);
      const ang = t < tS ? 0.9 : fase * Math.PI * 2 - Math.PI / 2; sol3.position.set(Math.cos(ang) * 60 - 0, Math.sin(ang) * 40 + 6, -80); sol3.visible = sol3.position.y > -2;
      hemi.intensity = 0.25 + 0.7 * luzK; sol.intensity = 0.3 + 1.9 * luzK;
    }
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  const planos = (m, fim, inicio) => { C0 = { inicio, fim }; M = { ...(m || {}) }; const d = fim - inicio;
    if (modo === "porta") { const tF = M.fecha ?? inicio + d * 0.45, tD = M.dentro ?? inicio + d * 0.72; return [
      { inicio, fim: tF - 3.0, fn: (tt, u) => ({ pos: v3(-6 + 2 * u, 5.0, 22 - 2 * u), alvo: v3(4.5, 2.8, 3), fov: 46 }) },                      // os bichos subindo a rampa, a chuva começando
      { inicio: tF - 3.0, fim: tD + 0.4, fn: (tt, u) => ({ pos: v3(9.5 - 0.6 * u, 4.2, 17 - 1.2 * u), alvo: v3(4.5, 3.4, 2.5), fov: 42 }) },          // a porta se fechando sozinha, com a luz
      { inicio: tD + 0.4, fim, fn: (tt, u) => ({ pos: v3(200.6 - 0.4 * u, 3.6, 10.5 - 1.5 * u), alvo: v3(200, 2.0, -1.4), fov: 44 }) } ]; }         // lá dentro: seguros, quentinhos
    const tAb = M.aberta ?? inicio + d * 0.4, tS = M.sete ?? inicio + d * 0.68; return [
      { inicio, fim: tAb, fn: (tt, u) => ({ pos: v3(-15 + 2.5 * u, 6.0, 23 - 1.5 * u), alvo: v3(-2, 3.2, 2), fov: 46 }) },                     // Noé martelando; os vizinhos passando e rindo
      { inicio: tAb, fim: tS, fn: (tt, u) => ({ pos: v3(12 - 1.5 * u, 3.0, 17 - 2 * u), alvo: v3(4.5, 2.4, 2), fov: 44 }) },                   // a porta aberta o tempo todo
      { inicio: tS, fim, fn: (tt, u) => ({ pos: v3(16 - 2 * u, 6.0, 26 - 2 * u), alvo: v3(0, 5.5, -10), fov: 50 }) } ];                       // o sol nascendo e se pondo sete vezes
  };
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: modo === "porta" ? { cor: 0x7a8090, densidade: 0.012 } : { cor: 0xe8e0d0, densidade: 0.005 } };
}

// ---------- a CASA do Pai à noite: a porta aberta, a luz acesa, Ele esperando na varanda ----------
export function casaPai(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  ceuVivo(THREE, root, 0x2a2a5a, 0x0a0a22);
  const chao = new THREE.Mesh(new THREE.CircleGeometry(90, 80), matTex(THREE, "grama", [40, 40], { corTex: "#4a6a4a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const trilha = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 40), matTex(THREE, "pedra", [1, 20], { corTex: "#9a8a74" })); trilha.rotation.x = -Math.PI / 2; trilha.position.set(0, 0.02, 14); root.add(trilha);
  // a casa
  const casa = new THREE.Group(); root.add(casa);
  casa.add(em(rb(9, 4.6, 6, 0xf0e2c8, 0.14), 0, 2.3, -3)); const tel = new THREE.Mesh(new THREE.ConeGeometry(7, 2.6, 4), kit.mat(0x8a3a2a)); tel.position.set(0, 5.9, -3); tel.rotation.y = Math.PI / 4; tel.scale.set(1, 1, 0.75); tel.castShadow = true; casa.add(tel);
  casa.add(em(rb(9.6, 0.25, 2.4, 0xa87a4a, 0.05), 0, 0.5, 1.2)); for (const s of [-1, 1]) casa.add(em(cil(0.12, 0.12, 3.2, 0xf2efe8), s * 4.4, 2.1, 2.2)); casa.add(em(rb(9.8, 0.3, 2.6, 0x8a3a2a, 0.05), 0, 3.8, 1.2));
  casa.add(em(rb(1.6, 3.0, 0.1, 0xffd890, 0.02, { emissive: 0xffc060, emissiveIntensity: 0.9 }), 0, 2.0, 0.02));                          // a porta aberta, cheia de luz
  const folha = em(rb(1.5, 2.9, 0.12, 0x7a4a2c, 0.04), -1.3, 2.0, 0.55, 0, -1.2, 0); casa.add(folha);
  for (const s of [-1, 1]) casa.add(em(rb(1.4, 1.2, 0.1, 0xffe4a0, 0.03, { emissive: 0xffc870, emissiveIntensity: 1.2 }), s * 2.8, 2.6, 0.02));
  const lampiao = em(bola(0.2, 0.28, 0.2, 0xffe0a0, { emissive: 0xffb040, emissiveIntensity: 2.5 }), 1.6, 3.2, 1.6); casa.add(lampiao);
  const luzC = new THREE.PointLight(0xffc070, 9, 18, 1.4); luzC.position.set(0, 3.4, 1.0); luzC.castShadow = true; root.add(luzC);
  for (const [x, z] of [[-9, -2], [9, -4], [-13, 6], [12, 7]]) { root.add(em(cil(0.25, 0.35, 2.6, 0x5a3a22), x, 1.3, z)); root.add(em(bola(1.8, 1.6, 1.8, 0x2f5a3a), x, 3.4, z)); }
  // o Pai na varanda, olhando a estrada, de braços que se abrem
  const frenteP = new THREE.PointLight(0xffe2c0, 12, 9, 1.6); frenteP.position.set(0.6, 4.0, 7.8); root.add(frenteP);
  const pai = criar(THREE, kit, "paiCasa"); pai.root.position.set(0.6, 0, 3.9); root.add(pai.root);
  // vaga-lumes e estrelas
  const vg = []; const r = kit.rng(61);
  for (let i = 0; i < 30; i++) { const p = em(bola(0.05, 0.05, 0.05, 0xfff2a0, { emissive: 0xffe060, emissiveIntensity: 2.2 }), 0, 0, 0); p.userData = { x: -6 + r() * 12, y: 0.4 + r() * 2.2, z: 2 + r() * 14, s: r() * 9 }; root.add(p); vg.push(p); }
  const est = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: 1500 }, (_, i) => { const a = r() * Math.PI * 2, e = 0.15 + r() * 1.2; return i % 3 === 0 ? Math.cos(a) * Math.cos(e) * 160 : i % 3 === 1 ? Math.sin(e) * 160 : Math.sin(a) * Math.cos(e) * 160; }), 3)), new THREE.PointsMaterial({ color: 0xffffff, size: 0.6, fog: false }));
  root.add(est);
  root.add(new THREE.HemisphereLight(0x6a7ab8, 0x1a1a2a, 0.5)); const lua = new THREE.DirectionalLight(0xa8b8ff, 0.7); lua.position.set(-10, 12, 8); root.add(lua);
  let C0 = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const d = Math.max(2, C0.fim - C0.inicio), ab = sm(kit, C0.inicio + d * 0.55, C0.inicio + d * 0.75, t);
    pai.root.rotation.y = 0.1 * Math.sin(t * 0.4);
    pai.pose(t, { lean: 0.03, bracos: { lx: -0.4 - 0.9 * ab, lz: 0.2 + 0.9 * ab, le: 0.4, rx: -0.4 - 0.9 * ab, rz: -0.2 - 0.9 * ab, re: 0.4 }, cabeca: { yaw: 0.1 * Math.sin(t * 0.5), pitch: 0.02 }, expr: { smile: 0.55 + 0.35 * ab } });
    vg.forEach((p) => { const u = p.userData; p.position.set(u.x + Math.sin(t * 0.5 + u.s), u.y + Math.sin(t * 0.8 + u.s) * 0.3, u.z + Math.cos(t * 0.4 + u.s)); p.material.emissiveIntensity = 1.2 + Math.sin(t * 3 + u.s); });
    luzC.intensity = 9 + 1 * Math.sin(t * 5);
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  return { root, atualizar, estilo: ESTILO_NOITE, nevoa: { cor: 0x1a1a3a, densidade: 0.012 },
    planos: (m, fim, inicio) => { C0 = { inicio, fim }; return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(0.8, 3.0, 19 - 5 * u), alvo: v3(0.6, 2.8, 1.5), fov: 44 }) } ]; } };             // pela trilha, chegando na casa: Ele esperando
}

// ---------- o AMANHECER final: o sol nascendo enorme sobre um mar de nuvens douradas ----------
export function amanhecer(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { em, bola } = pecas(THREE, kit);
  const ceu = ceuVivo(THREE, root, 0x3a2a5a, 0x0a0a2a);
  const sol = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), new THREE.MeshBasicMaterial({ color: 0xfff2c8, fog: false })); root.add(sol);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(22, 32, 20), new THREE.MeshBasicMaterial({ color: 0xffc870, transparent: true, opacity: 0.25, fog: false, blending: THREE.AdditiveBlending, depthWrite: false })); root.add(halo);
  // raios de luz
  const cv = document.createElement("canvas"); cv.width = 32; cv.height = 256; { const g = cv.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,230,170,0)"); gr.addColorStop(1, "rgba(255,230,170,0.5)"); g.fillStyle = gr; g.fillRect(0, 0, 32, 256); }
  const tx = new THREE.CanvasTexture(cv); const raios = [];
  for (let i = 0; i < 12; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(6, 120), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
    f.userData = { a: -1.3 + i * 0.24 }; root.add(f); raios.push(f); }
  // mar de nuvens
  const nuv = []; const r = kit.rng(71);
  for (let i = 0; i < 70; i++) { const n = em(bola(6 + r() * 6, 2 + r() * 1.5, 5 + r() * 4, 0xf6e6f0, { emissive: 0xff9a6a, emissiveIntensity: 0.15 }), -80 + r() * 160, -4 + r() * 3, -10 - r() * 110); n.userData = { x: n.position.x, s: r() * 9 }; root.add(n); nuv.push(n); }
  const ps = passaros(THREE, kit, root, { n: 6, y: 8, z: -40, dur: 16, cor: 0x2a2030, esc: 1.4 });
  root.add(new THREE.HemisphereLight(0xffe0c0, 0x6a4a6a, 0.8)); const l = new THREE.DirectionalLight(0xffc890, 2.4); l.position.set(0, 10, -80); root.add(l);
  let C0 = { inicio: 0, fim: 9 };
  const a0 = new THREE.Color(0x3a2a5a), b0 = new THREE.Color(0x0a0a2a), a1 = new THREE.Color(0xffb878), b1 = new THREE.Color(0x6aa0e0);
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const d = Math.max(2, C0.fim - C0.inicio), k = S(kit.clamp01((t - C0.inicio) / (d * 0.8)));
    ceu.a.value.copy(a0).lerp(a1, k); ceu.b.value.copy(b0).lerp(b1, k);
    sol.position.set(0, -12 + 22 * k, -120); halo.position.copy(sol.position); halo.scale.setScalar(0.9 + 0.3 * k + 0.03 * Math.sin(t * 2));
    raios.forEach((f, i) => { const a = f.userData.a + 0.03 * Math.sin(t * 0.4 + i); f.position.set(sol.position.x + Math.sin(a) * 60, sol.position.y + Math.cos(a) * 60, -118); f.rotation.set(0, 0, -a); f.material.opacity = 0.8 * k; });
    nuv.forEach((n) => { n.position.x = n.userData.x + Math.sin(t * 0.08 + n.userData.s) * 2; n.material.emissiveIntensity = 0.1 + 0.4 * k; });
    ps.atualizar(t);
    return { miguel: { visivel: false } };
  }
  atualizar(0);
  return { root, atualizar, estilo: { grade: { contraste: 1.06, saturacao: 1.12, vinheta: 0.25 }, quente: 0.08 }, nevoa: { cor: 0xf0c8a8, densidade: 0.004 },
    planos: (m, fim, inicio) => { C0 = { inicio, fim }; return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(0, 4 + 10 * S(u), 30 - 10 * u), alvo: v3(0, 2 + 10 * S(u), -120), fov: 50 }) } ]; } };
}
