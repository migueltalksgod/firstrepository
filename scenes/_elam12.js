// ELAM 12: cenas encenadas — a cantina (o "you too" e os replays), a cozinha (a moça rindo sozinha),
// a fogueira da negação de Pedro e a praia com Jesus (peixe e pão na brasa, "Venham comer", "Segue-Me").
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ceuSol, luzCinema, passaros, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";
import { textoGlow } from "./_luz.js";

const sm = (kit, a, b, t) => kit.smooth(a, b, t);
function balao(THREE, texto, cor = "#ffffff") {
  const c = document.createElement("canvas"); c.width = 512; c.height = 220; const g = c.getContext("2d");
  g.fillStyle = cor; g.beginPath(); g.roundRect(10, 10, 492, 160, 70); g.fill(); g.beginPath(); g.moveTo(200, 168); g.lineTo(240, 215); g.lineTo(270, 168); g.fill();
  g.fillStyle = "#1a1a2a"; g.textAlign = "center"; let fs = 78; do { g.font = `bold ${fs}px Arial`; fs -= 2; } while (g.measureText(texto).width > 440 && fs > 28); g.fillText(texto, 256, 90 + fs * 0.35);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color: 0xcfcfcf, transparent: true, depthWrite: false, depthTest: false }));
  s.scale.set(1.7, 0.73, 1); s.renderOrder = 20; return s;
}
// faíscas/brasas subindo de uma fogueira
function brasas(THREE, kit, root, centro, n = 26) {
  const tex = textoGlow(THREE, "rgba(255,200,90,1)", "rgba(255,120,30,0.5)"); const r = kit.rng(44); const L = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); s.userData = { x: (r() - 0.5) * 0.7, z: (r() - 0.5) * 0.7, v: 0.6 + r() * 0.8, f: r() }; s.scale.setScalar(0.06 + r() * 0.06); root.add(s); L.push(s); }
  return { atualizar(t, k = 1) { L.forEach((s) => { const u = s.userData, y = ((t * u.v * 0.5 + u.f) % 1); s.position.set(centro[0] + u.x + Math.sin(t * 2 + u.f * 9) * 0.1 * y, centro[1] + y * 2.2, centro[2] + u.z); s.material.opacity = k * (1 - y); }); } };
}
function fogueira(THREE, kit, root, x, z, { esc = 1, grelha = false } = {}) {
  const { bola, cil, rb, em } = pecas(THREE, kit); const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g.add(em(bola(0.22 * esc, 0.16 * esc, 0.2 * esc, 0x6a6a6a), Math.cos(a) * 0.62 * esc, 0.1, Math.sin(a) * 0.62 * esc)); }
  const brasaM = new THREE.MeshStandardMaterial({ color: 0x3a1a0a, emissive: 0xff5a10, emissiveIntensity: 1.6, roughness: 0.8 });
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13 * esc), brasaM); b.position.set((Math.random() - 0.5) * 0.6 * esc, 0.1, (Math.random() - 0.5) * 0.6 * esc); g.add(b); }
  const chama = new THREE.Mesh(new THREE.ConeGeometry(0.3 * esc, 0.8 * esc, 10), new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })); chama.position.y = 0.45 * esc; g.add(chama);
  const luz = new THREE.PointLight(0xff9a40, 7, 12, 1.3); luz.position.y = 0.8; g.add(luz);
  if (grelha) { g.add(em(cil(0.02, 0.02, 1.2, 0x3a3a3a), 0, 0.38, 0)); const peixe = (px) => { const p = new THREE.Group(); p.add(em(bola(0.24, 0.08, 0.09, 0xc8905a), 0, 0, 0)); const cauda = em(bola(0.07, 0.07, 0.03, 0xb07a4a), 0.27, 0, 0); p.add(cauda); p.position.set(px, 0.42, 0.1); return p; };
    g.add(peixe(-0.2)); g.add(peixe(0.2)); g.add(em(rb(0.3, 0.12, 0.2, 0xe8c080, 0.06), 0.55, 0.15, -0.45)); g.add(em(rb(0.28, 0.12, 0.2, 0xe0b070, 0.06), 0.8, 0.15, -0.3)); }
  const br = brasas(THREE, kit, root, [x, 0.4, z]);
  return { g, atualizar(t, k = 1) { chama.scale.set(1 + Math.sin(t * 13) * 0.08, 1 + Math.sin(t * 9) * 0.15, 1); luz.intensity = (4.5 + Math.sin(t * 17) * 0.6 + Math.sin(t * 7) * 0.4) * k; br.atualizar(t, k); } };
}

// ---------------- CANTINA ----------------
export function cantina(THREE, kit, modo) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "pedra", [10, 10], { corTex: "#d8d4c8" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  const par = matTex(THREE, "reboco", [6, 2], { corTex: "#f2e6c8" });
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(30, 9), par); fundo.position.set(0, 4.5, -4.5); root.add(fundo);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(30, 9), par); fr.position.set(0, 4.5, 9); fr.rotation.y = Math.PI; root.add(fr);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), par); w.position.set(sx * 9, 4.5, 2); w.rotation.y = -sx * Math.PI / 2; root.add(w); }
  // balcão com bandejas de comida, vidro, cardápio
  root.add(em(rb(9, 1.9, 1.3, 0xb8c4d0, 0.08), 0, 0.95, 0));
  root.add(em(rb(9.2, 0.1, 1.5, 0xe8eef4, 0.03, { metalness: 0.5, roughness: 0.3 }), 0, 1.95, 0));
  for (let i = 0; i < 5; i++) { root.add(em(rb(1.2, 0.18, 0.8, 0xd8dde4, 0.04, { metalness: 0.6, roughness: 0.3 }), -3.2 + i * 1.6, 2.05, -0.1)); root.add(em(bola(0.45, 0.12, 0.3, [0xe8a04a, 0x8ac06a, 0xf2d06a, 0xd86a4a, 0xf4f0e0][i]), -3.2 + i * 1.6, 2.14, -0.1)); }
  const vidro = new THREE.Mesh(new THREE.PlaneGeometry(9, 0.9), new THREE.MeshStandardMaterial({ color: 0xcfe8f4, transparent: true, opacity: 0.25, roughness: 0.05 })); vidro.position.set(0, 2.7, 0.5); vidro.rotation.x = -0.25; root.add(vidro);
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 256; const g = cv.getContext("2d"); g.fillStyle = "#2a4a3a"; g.fillRect(0, 0, 512, 256); g.fillStyle = "#fff"; g.font = "bold 46px Arial"; g.fillText("TODAY'S LUNCH", 70, 70); g.font = "34px Arial"; ["Pizza  •  Salad", "Mac & Cheese", "Apple  •  Milk"].forEach((l, i) => g.fillText(l, 80, 130 + i * 44));
  const menu = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); menu.position.set(-2.5, 5.2, -4.45); root.add(menu);
  for (let i = 0; i < 4; i++) root.add(em(rb(1.6, 0.08, 0.5, 0xffffff, 0.02, { emissive: 0xffffff, emissiveIntensity: 1 }), -3 + i * 2, 6.9, 2));
  const moca = criar(THREE, kit, "cantinaElam"); root.add(moca.root);
  const touca = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); touca.visible = false;
  const avental = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.4, 0.05), new THREE.MeshStandardMaterial({ color: 0xffffff })); avental.visible = false;
  // colegas na fila ao fundo
  const fila = ["ava", "kai"].map((n, i) => { const c = criar(THREE, kit, n); c.root.scale.setScalar(1.3); root.add(c.root); return c; });
  const bandeja = new THREE.Group(); bandeja.add(em(rb(1.3, 0.07, 0.85, 0xe07a4a, 0.03), 0, 0, 0)); bandeja.add(em(rb(0.5, 0.12, 0.4, 0xf2d06a, 0.04), -0.25, 0.08, 0)); bandeja.add(em(bola(0.13, 0.13, 0.13, 0xd83a3a), 0.35, 0.12, -0.1)); bandeja.add(em(rb(0.16, 0.3, 0.16, 0xffffff, 0.03), 0.35, 0.18, 0.22)); root.add(bandeja);
  // carrinho de bandejas ao lado do Elam (esconde a parte de baixo dele nos planos de lado da cantina)
  { const car = new THREE.Group(); car.position.set(-1.35, 0, 2.2); root.add(car);
    car.add(em(rb(0.9, 2.3, 1.7, 0xb8bcc4, 0.06, { metalness: 0.5, roughness: 0.35 }), 0, 1.25, 0));
    for (let i = 0; i < 6; i++) car.add(em(rb(0.95, 0.06, 1.6, [0xe07a4a, 0x4a9ae0, 0x6ac46a][i % 3], 0.02), 0, 2.43 + i * 0.07, 0));
    for (const z of [-0.7, 0.7]) for (const x of [-0.35, 0.35]) car.add(em(bola(0.09, 0.09, 0.09, 0x222222), x, 0.09, z)); }
  root.add(new THREE.HemisphereLight(0xfff8ec, 0xb0a890, 1.35));
  const sol = new THREE.DirectionalLight(0xfff4e0, 1.3); sol.position.set(-4, 9, 8); sol.castShadow = true; root.add(sol);
  // efeito de REBOBINAR: faixa azulada com listras na frente da câmera + ícone
  const cr = document.createElement("canvas"); cr.width = 256; cr.height = 512; const gr = cr.getContext("2d"); for (let y = 0; y < 512; y += 6) { gr.fillStyle = `rgba(200,220,255,${0.08 + Math.random() * 0.18})`; gr.fillRect(0, y, 256, 3); } gr.fillStyle = "rgba(255,255,255,0.95)"; gr.font = "bold 90px Arial"; gr.textAlign = "center"; gr.fillText("◀◀", 128, 120);
  const rew = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cr), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false })); rew.renderOrder = 30; root.add(rew);
  const baloes = { too: balao(THREE, "Love you, Mom!"), r1: balao(THREE, "Thanks!"), r2: balao(THREE, "Thank you, ma'am!"), r3: balao(THREE, "Cool, cool 👍"), r4: balao(THREE, "Have a great day!") };
  const RK = ["r1", "r2", "r3", "r4"];
  const marcasR = () => { const o = { ...M }; return RK.map((k) => [k, o[k]]).filter(([, x]) => x != null); };
  // (fila) cada um revivendo a própria cena
  const pensa = (txt) => { const b = balao(THREE, txt, "#fff6d8"); b.scale.set(2.0, 0.86, 1); b.visible = false; root.add(b); return b; };
  const pensamentos = modo === "fila" ? [pensa("I waved back… at no one"), pensa("Why did I laugh so loud?"), pensa("Did they see me trip?")] : [];
  // (gentil) brilho dourado e partículas quando Deus diz como Ele vê
  const ouro = new THREE.PointLight(0xffd890, 0, 9, 1.4); ouro.position.set(0.2, 4, 1.5); root.add(ouro);
  const tg = textoGlow(THREE, "rgba(255,240,200,1)", "rgba(255,210,120,0.5)"); const faisca = [];
  if ((modo === "gentil" || modo === "chegou" || modo === "dourado")) for (let i = 0; i < 40; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tg, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); sp.userData = { a: Math.random() * 6.28, r: 0.8 + Math.random() * 1.6, y: Math.random() * 3, v: 0.3 + Math.random() * 0.5 }; sp.scale.setScalar(0.08 + Math.random() * 0.08); root.add(sp); faisca.push(sp); }
  Object.values(baloes).forEach((b) => { b.visible = false; root.add(b); });
  let C0 = { inicio: 0, fim: 5 }, M = {}, camAtual = null;
  const ELAM = v3(0.2, 1.3, 2.2);
  const camR = (tt, u) => ({ pos: v3(-1.4 + 0.4 * u, 4.6, -5.6 + 0.8 * u), alvo: v3(0.4, 3.1, 2.2), fov: 44 });
  const camR2 = (tt, u) => ({ pos: v3(-2.4 + 0.3 * u, 4.4, -3.8 + 0.6 * u), alvo: v3(0.3, 3.3, 2.2), fov: 40 });
  const camR3 = (tt, u) => ({ pos: v3(-0.3 + 0.2 * u, 4.8, -3.6 + 0.6 * u), alvo: v3(0.2, 3.3, 2.2), fov: 40 });
  const CAMS = [camR, camR2, camR3];
  const camLado = (tt, u) => ({ pos: v3(-10.8 + 1.0 * u, 4.6, 0.5), alvo: v3(0.6, 3.7, 0.45), fov: 48 });
  function camRep(t) { const ks = marcasR(); let i = -1; ks.forEach(([, x], j) => { if (t >= x) i = j; }); const a = i >= 0 ? ks[i][1] : C0.inicio, b = i + 1 < ks.length ? ks[i + 1][1] : C0.fim; const u = kit.clamp01((t - a) / Math.max(0.5, b - a)); return CAMS[(i + 1) % 3](t - a, u); }
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = true;
    const tt = t - C0.inicio;
    if (modo === "fila") { [[-2.2, 2.6], [2.6, 2.6]].forEach(([x, z], i) => { fila[i].root.position.set(x, 0, z); fila[i].root.rotation.y = Math.PI; fila[i].pose(t + i, { cabeca: { yaw: 0, pitch: 0.15 }, expr: { vergonha: 0.6, smile: 0.0 } }); }); pensamentos.forEach((b, i) => { const P = [[-1.5, 7.0, 2.6], [0.4, 5.9, 2.2], [1.9, 7.0, 2.6]][i]; b.position.set(...P); }); }
    else fila.forEach((c, i) => { c.root.position.set(-2.4 - i * 1.6, 0, 3.4 + i * 0.6); c.root.rotation.y = 0.5; c.pose(t + i, { cabeca: { yaw: Math.sin(t * 0.7 + i) * 0.3, pitch: 0 }, expr: { smile: 0.3 } }); });
    moca.root.position.set(1.6, 0, -1.3); moca.root.lookAt(0.2, 0, 2.2); moca.root.visible = modo !== "fila";
    // o momento: ela entrega a bandeja e deseja bom almoço; o Elam pega e responde
    let ent = sm(kit, 0, 1.4, tt), confusa = 0, variante = null, expMoca = { smile: 0.6 };
    if ((modo === "gentil" || modo === "chegou" || modo === "dourado") || modo === "fila") {
      ent = 1; confusa = 0;
      if ((modo === "gentil" || modo === "chegou" || modo === "dourado")) { const tv = modo === "dourado" ? C0.inicio + 0.25 : (M.ver ?? C0.inicio + 2.5), k = sm(kit, tv - 0.2, tv + 1.0, t);
        ouro.intensity = 5 * k; expMoca = { smile: 0.9 * k }; faisca.forEach((sp, i) => { const u = sp.userData, y = (u.y + t * u.v) % 3; sp.position.set(0.2 + Math.cos(u.a + t * 0.3) * u.r, 1.8 + y, 1.0 + Math.sin(u.a + t * 0.3) * u.r * 0.6); sp.material.opacity = k * (1 - y / 3); });
        Object.values(baloes).forEach((b) => (b.visible = false)); baloes.too.visible = modo === "dourado" ? tt > 0.5 : t < tv - 0.3;
        if (modo === "dourado") { rew.material.opacity = Math.max(0, 1 - tt / 0.35) * 0.95; const c = camLado(tt, kit.clamp01(tt / Math.max(1, C0.fim - C0.inicio))); const d = c.alvo.clone().sub(c.pos).normalize(); rew.position.copy(c.pos).add(d); rew.lookAt(c.pos); rew.scale.set(0.62, 1.0, 1); } }
      else { Object.values(baloes).forEach((b) => (b.visible = false));
        pensamentos.forEach((b, i) => { const ti = C0.inicio + 0.4 + i * 1.3; b.visible = t > ti; b.scale.set(2.0 * sm(kit, ti, ti + 0.25, t), 0.86 * sm(kit, ti, ti + 0.25, t), 1); }); }
    }
    else if (modo === "original") { const tc = M.careta ?? C0.inicio + 3; confusa = sm(kit, tc - 0.6, tc - 0.1, t); baloes.too.visible = t > tc - 0.9 && t < tc + 0.6; }
    else { // replays: cada marca rebobina e mostra outra resposta
      const ks = marcasR();
      let idx = -1; ks.forEach(([, x], i) => { if (t >= x) idx = i; });
      const tk = idx >= 0 ? ks[idx][1] : C0.inicio; const dt = t - tk;
      rew.material.opacity = idx >= 0 ? Math.max(0, 1 - dt / 0.22) * 0.95 : 0;
      { const c = camRep(t); const d = c.alvo.clone().sub(c.pos).normalize(); rew.position.copy(c.pos).add(d); rew.lookAt(c.pos); rew.scale.set(0.62, 1.0, 1); }
      ent = idx >= 0 ? sm(kit, 0.0, 0.3, dt) : ent;
      variante = idx >= 0 ? ks[idx][0] : "too";
      Object.entries(baloes).forEach(([k, b]) => (b.visible = k === variante && (idx < 0 ? tt > 0.6 : dt > 0.15)));
      confusa = variante === "r5" ? sm(kit, 0.6, 0.9, dt) : 0.3;
    }
    if (modo !== "gentil") expMoca = { smile: 0.6 - 0.7 * confusa, surpresa: confusa, olhoY: 0 };
    let olho = 0; if (modo === "original") { const tc = M.careta ?? C0.inicio + 3; olho = sm(kit, tc + 0.25, tc + 0.5, t) * (1 - sm(kit, tc + 1.1, tc + 1.4, t)); }
    if (modo === "chegou" || modo === "dourado") expMoca = { smile: 1.0, olhoY: 0 };
    moca.pose(t, { lean: 0.05 + 0.1 * olho, bracos: { lx: -1.1 + 0.9 * ent, lz: 0.1, le: 0.3, rx: -1.1 + 0.9 * ent - 1.6 * olho, rz: -0.1 - 0.2 * olho, re: 0.3 + 1.6 * olho }, cabeca: { pitch: 0.05 + 0.08 * confusa + 0.25 * olho, yaw: 0.15 * confusa + 0.6 * olho }, expr: olho > 0.1 ? { smile: 0.2, triste: 0.6 * olho, olhoY: 0 } : expMoca });
    bandeja.position.set(1.2 - 1.0 * ent, 2.12 + 0.05 * ent, -0.6 + 1.6 * ent);
    Object.values(baloes).forEach((b) => b.position.set(ELAM.x - 0.2, ELAM.y + 3.6, ELAM.z));
    // o Elam (de pé atrás do balcão do lado dele; o balcão esconde as pernas)
    let br = { lx: -1.0, lz: 0.08, le: 0.6, rx: -1.0, rz: -0.08, re: 0.6 }, lean = 0.05;
    if (variante === "r3") br = { lx: -1.6, lz: 0.2, le: 0.5, rx: -1.6, rz: -0.2, re: 0.5 };
    if (variante === "r5") br = { lx: -1.55, lz: 0.05, le: 0.1, rx: -1.55, rz: -0.05, re: 0.1 }, lean = -0.05;
    if (variante === "r1") br = { lx: -1.0, lz: 0.08, le: 0.6, rx: -2.4, rz: -0.4, re: 0.3 };
    if (variante === "r2") br = { lx: -1.2, lz: 0.1, le: 0.6, rx: -1.2, rz: -0.1, re: 0.6 }, lean = 0.22;
    if (variante === "r4") br = { lx: -2.6, lz: 0.5, le: 0.2, rx: -1.0, rz: -0.08, re: 0.6 };
    return { miguel: { visivel: true, pos: ELAM, rot: [0, Math.PI, 0], pose: { lean, bracos: br }, olhar: { yaw: 0, pitch: 0.1 } } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) };
    const cam = camR;   // por trás da moça, olhando o Elam do outro lado do balcão
    const lado = (tt, u) => ({ pos: v3(-9.0 + 0.8 * u, 3.9, 0.6 + 0.3 * u), alvo: v3(0.8, 2.9, 0.5), fov: 46 });   // de lado: os dois e o balcão
    if (modo === "original") { const tc = M.careta ?? inicio + (fim - inicio) * 0.7; return [{ inicio, fim: inicio + (fim - inicio) * 0.45, fn: lado }, { inicio: inicio + (fim - inicio) * 0.45, fim: tc + 0.05, fn: cam }, { inicio: tc + 0.05, fim, fn: (tt, u) => ({ pos: v3(-6.0 + 0.6 * u, 3.9, 0.2), alvo: v3(1.0, 3.2, -0.6), fov: 40 }) }]; }
    if (modo === "chegou") return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(4.6 - 0.4 * u, 4.0, 4.6 - 0.8 * u), alvo: v3(1.5, 3.0, -1.3), fov: 42 }) }];
    if (modo === "dourado") return [{ inicio, fim, fn: camLado }];
    if (modo === "gentil") return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-1.6 + 0.6 * u, 4.4, -5.2 + 1.2 * u), alvo: v3(0.6, 3.0, 2.0), fov: 44 - 4 * u }) }];
    if (modo === "fila") return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.2, 4.4, -7.2 + 0.8 * u), alvo: v3(0.2, 4.6, 2.4), fov: 54 }) }];
    const ks = marcasR(); if (!ks.length) return [{ inicio, fim, fn: cam }];
    const cortes = [inicio, ...ks.map(([, x]) => x), fim];
    return cortes.slice(0, -1).map((a, i) => ({ inicio: a, fim: cortes[i + 1], fn: CAMS[i % 3] }));
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf2e6c8, densidade: 0.003 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- COZINHA: a moça rindo sozinha ----------------
export function cozinha(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "pedra", [10, 10], { corTex: "#c8c4b8" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(30, 9), matTex(THREE, "reboco", [6, 2], { corTex: "#e8e0cc" })); fundo.position.set(0, 4.5, -3.5); root.add(fundo);
  for (let i = 0; i < 6; i++) root.add(em(rb(0.9, 0.9, 0.05, 0xf4f4f4, 0.02), -4 + i * 1.0, 2.6 + (i % 2) * 0.0, -3.45));
  root.add(em(rb(7, 1.7, 1.2, 0xc8ccd4, 0.06, { metalness: 0.5, roughness: 0.35 }), 0, 0.85, -2.6));
  for (let i = 0; i < 3; i++) { root.add(em(cil(0.45, 0.42, 0.6, 0xb8bcc4, { metalness: 0.7, roughness: 0.3 }), -2 + i * 1.5, 2.0, -2.6)); }
  for (let i = 0; i < 4; i++) root.add(em(cil(0.05, 0.05, 0.5, 0x8a8a8a), -2.5 + i * 1.6, 4.5, -3.3));
  const moca = criar(THREE, kit, "cantinaElam"); root.add(moca.root);
  const touca = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); touca.visible = false;
  const avental = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.4, 0.05), new THREE.MeshStandardMaterial({ color: 0xffffff })); avental.visible = false;
  // vapor das panelas
  const vap = []; const tv = textoGlow(THREE, "rgba(255,255,255,0.7)", "rgba(255,255,255,0.2)"); for (let i = 0; i < 14; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tv, transparent: true, depthWrite: false, opacity: 0.3 })); s.userData = { x: -2 + (i % 3) * 1.5, f: i / 14 }; root.add(s); vap.push(s); }
  root.add(new THREE.HemisphereLight(0xfff4e0, 0x8a8070, 1.3)); const l = new THREE.DirectionalLight(0xffe8c8, 1.4); l.position.set(3, 8, 6); root.add(l);
  let C0 = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; const tt = t - C0.inicio;
    vap.forEach((s) => { const u = (t * 0.25 + s.userData.f) % 1; s.position.set(s.userData.x + Math.sin(t + s.userData.f * 9) * 0.2, 2.4 + u * 2.5, -2.6); s.scale.setScalar(0.5 + u * 0.8); s.material.opacity = 0.35 * (1 - u); });
    // ela entra no fundo da cozinha, encosta, ri sozinha (ombros sacudindo) e enxuga o olho
    const anda = kit.clamp01(tt / 1.6), ri = sm(kit, 1.4, 1.9, tt), enx = sm(kit, 2.8, 3.3, tt) * (1 - sm(kit, 4.0, 4.5, tt));
    moca.root.position.set(2.6 - 2.2 * (anda * anda * (3 - 2 * anda)), 0, -1.2); moca.root.rotation.y = anda < 1 ? -1.2 : -0.2;
    const sac = Math.max(0, Math.sin(t * 11)) * 0.05 * ri;
    moca.pose(t, { andar: anda < 1 ? 1 : 0, fase: t * 2, lean: 0.08 * ri + sac, bracos: { lx: -0.3 - 2.0 * enx, lz: 0.1, le: 1.9 * enx, rx: -0.6 * ri, rz: -0.1, re: 1.2 * ri }, cabeca: { pitch: 0.12 * ri - 0.1 * enx + sac, yaw: 0 }, expr: { smile: 0.4 + 0.6 * ri, fechados: 0.6 * ri, lagrima: 0.4 * enx } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; const a = inicio + Math.min(2.6, (fim - inicio) * 0.55); return [{ inicio, fim: a, fn: (tt, u) => ({ pos: v3(2.6 - 1.4 * u, 3.6, 8.0 - 1.0 * u), alvo: v3(0.8, 2.6, -1.2), fov: 46 }) }, { inicio: a, fim, fn: (tt, u) => ({ pos: v3(-1.4 + 0.4 * u, 3.4, 5.2 - 0.6 * u), alvo: v3(0.4, 3.2, -1.2), fov: 42 }) }]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8e0cc, densidade: 0.003 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- FOGUEIRA: Pedro nega Jesus (noite, pátio) ----------------
export function fogueiraNoite(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 12), new THREE.MeshBasicMaterial({ color: 0x141a34, side: THREE.BackSide })); root.add(ceu);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), matTex(THREE, "pedra", [12, 12], { corTex: "#8a8070" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const muro = matTex(THREE, "pedra", [6, 2], { corTex: "#a89a80" });
  for (const [x, z, ry, w] of [[0, -6, 0, 24], [-9, 2, Math.PI / 2, 16], [9, 2, -Math.PI / 2, 16]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 5, 0.6), muro); m.position.set(x, 2.5, z); m.rotation.y = ry; root.add(m); }
  root.add(em(rb(2.2, 3.4, 0.3, 0x2a1a10, 0.05), -6.5, 1.7, -5.65));  // portão (por onde ele sai)
  for (const x of [-6, 4]) { root.add(em(cil(0.1, 0.12, 2.4, 0x5a4030), x, 3.6, -5.6)); root.add(em(bola(0.25, 0.3, 0.25, 0xffb050, { emissive: 0xff8a20, emissiveIntensity: 1.5 }), x, 4.9, -5.5)); }
  const fogo = fogueira(THREE, kit, root, 0, 0, { esc: 1.1 });
  const pedro = criar(THREE, kit, "discipuloA"); root.add(pedro.root);
  const serva = criar(THREE, kit, "mamaeElam", { cabelo: { estilo: "longo", cor: [0x2a1d16] }, roupa: { tunica: true, tronco: 0x9a7a5a, faixa: 0x6a4a3a, calca: 0x9a7a5a, sapato: 0x5a3a2a } }); root.add(serva.root);
  const guardas = ["discipuloB", "discipuloC"].map((n, i) => { const g = criar(THREE, kit, n, { roupa: { tunica: true, tronco: [0x6a3a2a, 0x4a4a5a][i], faixa: 0x2a2a2a, calca: 0x3a3a3a, sapato: 0x2a2a2a } }); root.add(g.root); return g; });
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x3a3030, 1.1));
  const rostoP = new THREE.PointLight(0xffb070, 4, 7, 1.4); root.add(rostoP);
  const lua = new THREE.DirectionalLight(0x9ab0f0, 1.0); lua.position.set(-8, 12, 6); root.add(lua);
  let C0 = { inicio: 0, fim: 10 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    fogo.atualizar(t);
    const tN = M.nega ?? C0.inicio + 3, tC = M.chora ?? C0.fim - 2;
    const nega = sm(kit, tN - 0.2, tN + 0.3, t) * (1 - sm(kit, tN + 2.2, tN + 2.8, t));
    const sai = kit.clamp01((t - (tC - 2.6)) / 2.4), saiE = sai * sai * (3 - 2 * sai);
    // guardas se aquecendo
    guardas.forEach((g, i) => { const a = i ? -2.3 : -0.8; g.root.position.set(Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8); g.root.lookAt(0, 0, 0); g.pose(t + i, { lean: 0.15, bracos: { lx: -1.2, lz: 0.1, le: 0.3, rx: -1.2, rz: -0.1, re: 0.3 }, cabeca: { pitch: 0.15, yaw: Math.sin(t * 0.5 + i) * 0.2 }, expr: { smile: 0.1 } }); });
    // a serva aponta pro Pedro
    serva.root.position.set(2.4, 0, 2.0); serva.root.lookAt(-2.3, 0, 1.4);
    const aponta = sm(kit, tN - 1.2, tN - 0.6, t) * (1 - sm(kit, tN + 1.8, tN + 2.4, t));
    serva.pose(t, { lean: 0.05, bracos: { lx: -0.2, lz: 0.05, le: 0.2, rx: -1.5 * aponta, rz: -0.1, re: 0.1 }, cabeca: { pitch: 0.05, yaw: 0 }, expr: { smile: 0.2, surpresa: 0.5 * aponta } });
    // Pedro: aquecendo as mãos, nega (mão balançando, cabeça "não"), depois sai pelo portão chorando
    const p0 = v3(-2.3, 0, 1.4), p1 = v3(-6.5, 0, -5.2);
    pedro.root.position.copy(p0.clone().lerp(p1, saiE));
    if (sai > 0) pedro.root.lookAt(p1.x, 0, p1.z); else pedro.root.lookAt(0, 0, 0);
    const chora = sm(kit, tC - 0.3, tC + 0.4, t);
    pedro.pose(t, { andar: sai > 0 && sai < 1 ? 1 : 0, fase: t * 2, lean: 0.12 + 0.2 * chora, bracos: sai > 0 ? { lx: -2.2 * chora, lz: 0.2, le: 1.9 * chora, rx: -2.2 * chora, rz: -0.2, re: 1.9 * chora } : { lx: -1.2 - 0.4 * nega, lz: 0.1, le: 0.3, rx: -1.2 + 0.6 * nega * Math.sin(t * 14), rz: -0.1 - 0.4 * nega, re: 0.3 }, cabeca: { pitch: 0.1 + 0.4 * chora, yaw: nega * 0.35 * Math.sin(t * 10) }, expr: { triste: 0.4 + 0.5 * chora, lagrima: chora, medo: 0.6 * nega } });
    pedro.root.visible = !(sai >= 1); rostoP.position.copy(pedro.root.position).add(v3(0.6, 3.2, 1.6));
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const tN = M.nega ?? inicio + 3, tC = M.chora ?? fim - 2;
    const L = [
      // (v6) mais planos e movimento: brasas → pátio → por cima do ombro da serva → Pedro de frente → através do fogo → saída
      ...(() => {
        const t1 = Math.min(inicio + 2.2, tN - 1.6), t2 = tN - 0.8, t3 = Math.min(tN + 1.0, tC - 3.2), t4 = Math.max(t3 + 0.6, (t3 + tC - 2.6) / 2);
        return [
          { inicio, fim: t1, fn: (tt, u) => ({ pos: v3(0.8 - 0.6 * u, 8.0 - 2.4 * u, 2.6 + 1.6 * u), alvo: v3(-0.8 * u, 0.4 + 1.0 * u, 0.5 * u), fov: 42 }) },      // as brasas, subindo até o Pedro
          { inicio: t1, fim: t2, fn: (tt, u) => ({ pos: v3(-6.0 + 2.2 * u, 4.4 - 0.3 * u, 10.0 - 1.4 * u), alvo: v3(-0.6, 2.0, 0.4), fov: 44 }) },            // o pátio, girando
          { inicio: t2, fim: t3, fn: (tt, u) => ({ pos: v3(6.6 - 0.4 * u, 3.8, 6.2 - 0.5 * u), alvo: v3(-2.3, 2.6, 1.4), fov: 36 }) },                          // por cima do ombro da serva que aponta
          { inicio: t3, fim: t4, fn: (tt, u) => ({ pos: v3(1.3 - 0.2 * u, 4.2, 5.8 - 0.5 * u), alvo: v3(-2.3, 2.7, 1.4), fov: 44 }) },                         // Pedro de frente, negando
          { inicio: t4, fim: tC - 2.6, fn: (tt, u) => ({ pos: v3(1.9 - 0.3 * u, 1.3 + 0.2 * u, -0.6 + 0.4 * u), alvo: v3(-2.3, 2.4, 1.4), fov: 44 }) },        // através do fogo
        ];
      })(),
      { inicio: tC - 2.6, fim, fn: (tt, u) => ({ pos: v3(1.5 - 0.5 * u, 4.0, 8.5 - 0.4 * u), alvo: v3(-2.8 - 2.5 * u, 2.2, -1.0 - 2.8 * u), fov: 46 }) }, // ele sai pelo portão chorando
    ];
    return L.filter((p) => p.fim > p.inicio + 0.3);
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x141a34, densidade: 0.01 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- PRAIA: Jesus com peixe e pão na brasa, ao amanhecer ----------------
export function praia(THREE, kit, modo) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [0.92, 0.66, 0.5], alto: [0.38, 0.52, 0.8], sol: [0.2, 0.08, -0.97], corSol: [0.9, 0.7, 0.45] });
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), matTex(THREE, "areia", [30, 15], { corTex: "#e2c89a" })); areia.rotation.x = -Math.PI / 2; areia.position.z = 14; areia.receiveShadow = true; root.add(areia);
  const marM = new THREE.MeshStandardMaterial({ color: 0x4a8ab8, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.95 });
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(200, 120, 60, 30), marM); mar.rotation.x = -Math.PI / 2; mar.position.set(0, 0.02, -64.8); root.add(mar);
  // a margem fica longe do fogo: areia molhada + espuma na beira
  root.add(em(rb(120, 0.01, 1.6, 0xc9ad80, 0.005), 0, 0.012, -4.2)); const espuma = em(rb(120, 0.02, 0.35, 0xf4f4ee, 0.01), 0, 0.03, -4.85); root.add(espuma);
  const posMar = mar.geometry.attributes.position; const base = posMar.array.slice();
  // barco perto da margem com a rede cheia
  const barco = new THREE.Group(); barco.add(em(rb(5.5, 1.0, 1.8, 0x8a5a32, 0.4), 0, 0.5, 0)); barco.add(em(cil(0.08, 0.08, 5, 0x6a4a2a), 0, 3, 0)); barco.add(em(bola(1.4, 0.4, 0.9, 0x9a9a8a), 3.2, 0.3, 0.6)); barco.position.set(-6, 0, -7); barco.rotation.y = 0.3; root.add(barco);
  const fogo = fogueira(THREE, kit, root, 0, 0, { esc: 1.0, grelha: true });
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const pedro = criar(THREE, kit, "discipuloA"); root.add(pedro.root);
  const outros = ["discipuloB", "discipuloC"].map((n) => { const d = criar(THREE, kit, n); root.add(d.root); return d; });
  const ps = passaros(THREE, kit, root, { n: 4, y: 9, z: -20, dur: 15, cor: 0xffffff, esc: 0.8 });
  luzCinema(THREE, root, { sol: 1.4, pos: [4, 5, -10], hemi: 0.8, contra: 0.6, corSol: 0xffd8a8 });
  const frente = new THREE.DirectionalLight(0xffe8d0, 1.2); frente.position.set(-3, 6, 10); root.add(frente);
  let C0 = { inicio: 0, fim: 8 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio;
    for (let i = 0; i < posMar.count; i++) { const x = base[i * 3], y = base[i * 3 + 1]; posMar.array[i * 3 + 2] = Math.sin(x * 0.25 + t * 1.2) * 0.12 + Math.cos(y * 0.3 + t) * 0.1; } posMar.needsUpdate = true;
    fogo.atualizar(t); ps.atualizar(t); barco.position.y = Math.sin(t * 1.1) * 0.06;
    if (modo === "chegada") {
      const tCh = M.chama ?? C0.fim - 1.5, cham = sm(kit, tCh - 0.2, tCh + 0.4, t) * (1 - sm(kit, tCh + 1.6, tCh + 2.2, t));
      jesus.root.position.set(1.4, 0, 0.6); jesus.root.lookAt(-4, 0, -5);
      jesus.pose(t, { lean: 0.15 * (1 - cham), bracos: { lx: -1.0 * (1 - cham), lz: 0.1, le: 0.5, rx: -1.0 - 1.3 * cham, rz: -0.1 - 0.3 * cham, re: 0.4 + 0.5 * Math.max(0, Math.sin(t * 9)) * cham }, cabeca: { pitch: 0.1 * (1 - cham), yaw: 0 }, expr: { smile: 0.6 } });
      // Pedro sai da água molhado e vem andando; os outros perto do barco
      // Pedro se joga do barco e vem andando pela água até a praia (~5 s), depois fica perto do fogo
      const an = kit.clamp01((tt - 0.6) / 5.0), anE = an * an * (3 - 2 * an);
      const pz = -6.8 + 6.6 * anE, naAgua = kit.clamp01((-4.8 - pz) / 1.2);
      pedro.root.position.set(-5.4 + 4.0 * anE, -0.5 * naAgua, pz); pedro.root.lookAt(0.6, 0, 0.4);
      pedro.pose(t, { andar: an > 0 && an < 1 ? 1 : 0, fase: (t - C0.inicio) * 2.4, lean: 0.12 * (an > 0 && an < 1 ? 1 : 0), bracos: { lx: 0, lz: 0.2 + 0.2 * naAgua, le: 0.2, rx: 0, rz: -0.2 - 0.2 * naAgua, re: 0.2 }, cabeca: { pitch: 0, yaw: 0 }, expr: { smile: 0.5, surpresa: 0.3 } });
      // os outros puxando a rede cheia junto ao barco
      outros.forEach((d, i) => { d.root.position.set(-7.4 + i * 1.5, 0, -4.4); d.root.lookAt(-4, 0, -8); const pux = Math.sin(t * 2.2 + i) * 0.5 + 0.5; d.pose(t + i, { andar: 0, lean: -0.15 * pux, bracos: { lx: -1.3 + 0.5 * pux, lz: 0.1, le: 0.4 + 0.4 * pux, rx: -1.3 + 0.5 * pux, rz: -0.1, re: 0.4 + 0.4 * pux }, cabeca: { pitch: 0.1, yaw: 0 }, expr: { smile: 0.6 } }); });
    } else {
      // perto do fogo: Jesus pergunta ("Você Me ama?"), Pedro com a mão no peito; em "Follow Me" Jesus anda pela praia e Pedro vai atrás
      const tP = M.pergunta ?? C0.inicio + 1, tS = M.segue ?? C0.inicio + 4, tF = M.fogo ?? C0.fim + 99;
      const anda = kit.clamp01((t - tS) / 5.5), andaE = anda * anda * (3 - 2 * anda);
      const fala = sm(kit, tP - 0.2, tP + 0.3, t) * (1 - sm(kit, tS - 0.4, tS, t));
      jesus.root.position.set(1.6 + 4.5 * andaE, 0, 0.4 - 1.0 * andaE);
      if (anda > 0) { jesus.root.lookAt(8, 0, -1.5); } else jesus.root.lookAt(-1.6, 0, 0.6);
      jesus.pose(t, { andar: anda > 0 && anda < 1 ? 1 : 0, fase: t * 2, lean: 0.05, bracos: { lx: -0.2, lz: 0.05, le: 0.2, rx: -0.2 - 0.9 * fala, rz: -0.1, re: 0.3 + 0.6 * fala }, cabeca: { pitch: 0.05, yaw: anda > 0 ? 0.6 * (1 - sm(kit, tS + 1.5, tS + 2.5, t)) : 0 }, expr: { smile: 0.55 } });
      const pa = kit.clamp01((t - tS - 0.8) / 5.5), paE = pa * pa * (3 - 2 * pa);
      pedro.root.position.set(-1.6 + 4.6 * paE, 0, 0.8 - 1.0 * paE);
      if (pa > 0) pedro.root.lookAt(8, 0, -1.5); else pedro.root.lookAt(1.6, 0, 0.4);
      const peito = fala;
      pedro.pose(t, { andar: pa > 0 && pa < 1 ? 1 : 0, fase: t * 2, lean: 0.1 * (1 - pa), bracos: { lx: -0.3, lz: 0.05, le: 0.3, rx: -1.2 * peito, rz: 0.6 * peito, re: 1.6 * peito }, cabeca: { pitch: 0.15 * (1 - pa) - 0.05, yaw: 0 }, expr: { triste: 0.4 * (1 - pa), smile: 0.2 + 0.5 * pa, lagrima: 0.4 * fala } });
      outros.forEach((d, i) => { d.root.position.set(-3.6 + i * 1.4, 0, -2.2); d.root.lookAt(0, 0, 0); d.pose(t + i, { sentado: true, bracos: { lx: -0.9, lz: 0.1, le: 1.2, rx: -0.9, rz: -0.1, re: 1.2 }, cabeca: { pitch: 0.1, yaw: 0 }, expr: { smile: 0.5 } }); });
    }
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) };
    if (modo === "chegada") return [
      { inicio, fim: inicio + 3.0, fn: (tt, u) => ({ pos: v3(4.5 - 1.0 * u, 4.6 - 0.6 * u, 10.5 - 1.5 * u), alvo: v3(-3.0, 1.4, -4), fov: 46 }) },   // a praia ao amanhecer, o barco, a rede, Pedro na água
      { inicio: inicio + 3.0, fim: inicio + (fim - inicio) * 0.55, fn: (tt, u) => { const an = kit.clamp01((tt - inicio - 0.6) / 5.0), e = an * an * (3 - 2 * an); const px = -5.4 + 4.0 * e, pz = -6.2 + 6.0 * e; return { pos: v3(px - 6.5, 3.8, pz + 5.5), alvo: v3(px, 2.0, pz), fov: 44 }; } },   // de lado, acompanhando Pedro saindo da água
      { inicio: inicio + (fim - inicio) * 0.45, fim, fn: (tt, u) => ({ pos: v3(-4.6 + 0.6 * u, 3.4, 8.6 - 0.8 * u), alvo: v3(0.4, 1.8, 0.2), fov: 44 }) },          // o peixe e o pão na brasa, Jesus chamando
    ];
    const dentro = (x) => (x != null && x > inicio && x < fim ? x : null);
    const tS0 = dentro(M.segue), tF = dentro(M.fogo), tS = tS0 ?? (tF ?? fim) + 0.2;
    const L = [
      { inicio, fim: tS - 0.2, fn: (tt, u) => ({ pos: v3(-0.4 + 0.4 * u, 3.8, 12.6 - 0.8 * u), alvo: v3(0, 2.6, 0.5), fov: 46 }) },                   // Jesus e Pedro perto do fogo
      { inicio: tS - 0.2, fim: tF != null && tF > tS ? tF - 0.1 : fim, fn: (tt, u) => ({ pos: v3(0.5 + 3.0 * u, 4.0, 11.0), alvo: v3(2.0 + 3.0 * u, 2.2, 0), fov: 46 }) }, // "Segue-Me": os dois andando pela praia
    ];
    if (tF != null) L.push({ inicio: Math.max(tF - 0.1, tS0 != null ? tS - 0.2 : inicio), fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(-1.2 - 0.6 * e, 3.6 + 1.8 * e, 7.2 + 3.6 * e), alvo: v3(0 + 4.5 * e, 0.6 + 1.2 * e, 0 - 1.0 * e), fov: 44 + 2 * e }; } }); // o fogo da praia e os dois indo embora juntos
    return L.filter((p) => p.fim > p.inicio + 0.3);
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xd8b8a0, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- ENTREGA: no balanço, o replay da cantina sobe e vira luz ("Yesterday, you hand over to Me") ----------------
import { construir as balancoC } from "./elam-balanco.js";
export function entrega(THREE, kit) {
  const q = balancoC(THREE, kit); const root = q.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const b = balao(THREE, "You too!"); b.scale.set(2.2, 0.95, 1); root.add(b);
  const tg = textoGlow(THREE, "rgba(255,244,210,1)", "rgba(255,210,130,0.5)"); const fs = [];
  for (let i = 0; i < 50; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tg, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); sp.userData = { x: (Math.random() - 0.5) * 2, y: Math.random(), v: 0.4 + Math.random() * 0.6 }; sp.scale.setScalar(0.1 + Math.random() * 0.1); root.add(sp); fs.push(sp); }
  const luz = new THREE.PointLight(0xffd8a0, 0, 10, 1.3); root.add(luz);
  let C0 = { inicio: 0, fim: 8 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    q.atualizar(t);
    const tE = M.entrega ?? C0.inicio + 3, tH = M.hoje ?? C0.fim - 2;
    const sobe = sm(kit, tE - 0.2, tE + 2.0, t), some = sm(kit, tE + 1.2, tE + 2.2, t), hoje = sm(kit, tH - 0.2, tH + 0.8, t);
    b.position.set(0.9, 4.0 + 4.5 * sobe, 0.2); b.material.opacity = 1 - some; b.visible = some < 0.99;
    fs.forEach((sp) => { const u = sp.userData, y = (u.y + (t - tE) * u.v * 0.4) % 1; sp.position.set(0.9 + u.x * (0.4 + y), 4.0 + 4.5 * sobe + y * 3, 0.2); sp.material.opacity = some * (1 - y) * (1 - sm(kit, tE + 3, tE + 4.5, t)); });
    luz.position.set(0.9, 5 + 4 * sobe, 1); luz.intensity = 4 * sobe * (1 - sm(kit, tE + 3, tE + 4.5, t)) + 2 * hoje;
    return { miguel: { visivel: true, pos: v3(0, 0.72, -0.05), rot: [0, 0, 0], pose: { lean: 0.05 - 0.1 * sobe, bracos: { lx: -0.4, lz: 0.15, le: 0.6, rx: -0.4, rz: -0.15, re: 0.6 } }, olhar: { yaw: 0.1, pitch: -0.35 * sobe * (1 - hoje) } } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; M = { ...(m || {}) };
    return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-1.2 + 0.4 * u, 2.8 + 1.0 * u, 7.0 - 0.6 * u), alvo: v3(0.3, 2.8 + 2.2 * u, 0), fov: 48 }) }]; }
  return { root, atualizar, planos, estilo: q.estilo, nevoa: q.nevoa, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- CARRO: de manhã, no estacionamento da escola, ela chora no carro antes de entrar ----------------
export function carroManha(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [0.86, 0.82, 0.8], alto: [0.55, 0.64, 0.8], sol: [0.6, 0.15, -0.78], corSol: [0.9, 0.8, 0.65] });
  const asf = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), matTex(THREE, "pedra", [16, 16], { corTex: "#6a6a70" })); asf.rotation.x = -Math.PI / 2; asf.receiveShadow = true; root.add(asf);
  for (let i = -3; i <= 3; i++) root.add(em(rb(0.12, 0.02, 3.2, 0xf4f4f4, 0.01), i * 3.2 + 1.6, 0.02, -0.5));
  // a escola ao fundo
  root.add(em(rb(22, 6, 4, 0xc87a5a, 0.1), 0, 3, -14)); for (let i = 0; i < 6; i++) root.add(em(rb(1.6, 1.4, 0.1, 0xbfe0f0, 0.03), -8 + i * 3.2, 3.6, -11.95));
  // o carro dela: carroceria arredondada, colunas finas, teto, vidros transparentes, rodas e faróis
  const car = new THREE.Group(); root.add(car);
  const pint = { metalness: 0.35, roughness: 0.4 };
  car.add(em(rb(4.4, 0.85, 2.0, 0x8fa6c0, 0.38, pint), 0, 0.85, 0));                 // carroceria
  car.add(em(rb(1.2, 0.35, 1.9, 0x8fa6c0, 0.15, pint), 1.75, 1.35, 0));              // capô
  car.add(em(rb(0.7, 0.3, 1.9, 0x8fa6c0, 0.12, pint), -1.95, 1.33, 0));              // porta-malas
  car.add(em(rb(2.5, 0.1, 1.9, 0x8fa6c0, 0.05, pint), -0.25, 2.42, 0));              // teto
  for (const [x, z] of [[1.0, 0.9], [1.0, -0.9], [-1.45, 0.9], [-1.45, -0.9]]) { const c = em(rb(0.09, 0.95, 0.09, 0x8fa6c0, 0.03, pint), x, 1.92, z); if (x > 0) c.rotation.z = 0.35; car.add(c); }
  const vid = new THREE.MeshStandardMaterial({ color: 0xcfe2f0, transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.1, depthWrite: false });
  const pb = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.0), vid); pb.position.set(1.18, 1.9, 0); pb.rotation.y = Math.PI / 2; pb.rotation.x = 0; pb.rotation.z = 0; car.add(pb);
  for (const z of [1.0, -1.0]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.9), vid); pl.position.set(-0.25, 1.9, z); car.add(pl); }
  for (const x of [-1.35, 1.35]) for (const z of [-1.0, 1.0]) { const r = em(cil(0.42, 0.42, 0.3, 0x1c1c1e), x, 0.42, z); r.rotation.x = Math.PI / 2; car.add(r); const ca = em(cil(0.22, 0.22, 0.32, 0xc8c8cc), x, 0.42, z); ca.rotation.x = Math.PI / 2; car.add(ca); }
  for (const z of [0.65, -0.65]) car.add(em(bola(0.06, 0.12, 0.2, 0xfff6d8, { emissive: 0xfff0c0, emissiveIntensity: 0.6 }), 2.22, 1.0, z));
  car.add(em(rb(0.12, 0.2, 1.4, 0x3a3a40, 0.04), 2.2, 0.72, 0));                     // grade
  // bancos
  car.add(em(rb(0.7, 0.18, 0.75, 0x4a3a34, 0.06), 0.05, 1.3, 0.45)); car.add(em(rb(0.15, 0.85, 0.75, 0x4a3a34, 0.06), -0.35, 1.7, 0.45));
  car.add(em(rb(0.7, 0.18, 0.75, 0x4a3a34, 0.06), 0.05, 1.3, -0.45)); car.add(em(rb(0.15, 0.85, 0.75, 0x4a3a34, 0.06), -0.35, 1.7, -0.45));
  const volante = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 20), new THREE.MeshStandardMaterial({ color: 0x222222 })); volante.position.set(0.72, 1.3, 0.45); volante.rotation.z = 0; volante.rotation.y = Math.PI / 2; volante.rotation.x = 0.5; car.add(volante);
  const moca = criar(THREE, kit, "cantinaElam"); moca.root.scale.setScalar(0.5); car.add(moca.root);
  root.add(new THREE.HemisphereLight(0xe8eef8, 0x5a5a60, 1.1)); const l = new THREE.DirectionalLight(0xfff0dc, 1.6); l.position.set(6, 8, 8); l.castShadow = true; root.add(l);
  const dentro = new THREE.PointLight(0xffe8d0, 1.5, 3, 1.5); dentro.position.set(0, 2.2, 0.6); car.add(dentro);
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const solu = Math.max(0, Math.sin(t * 7)) * 0.04;
    moca.root.position.set(0.0, 0.92, 0.45); moca.root.rotation.y = Math.PI / 2;
    moca.pose(t, { sentado: true, lean: 0.08 + solu, bracos: { lx: -0.6, lz: 0.15, le: 1.0, rx: -1.9, rz: -0.3, re: 2.0 }, cabeca: { pitch: 0.18 + solu, yaw: 0 }, expr: { triste: 1, lagrima: 1, fechados: 0.6 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(7.2 - 0.8 * u, 2.4, 0.55), alvo: v3(0.1, 1.8, 0.45), fov: 30 }) }]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xd8dce4, densidade: 0.006 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
