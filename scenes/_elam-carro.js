// ELAM 08 "O farol" (20/dez/2026): o CARRO da família do Elam à noite, numa estrada no meio da floresta.
// Peças compartilhadas pelas cenas do episódio:
//   noite(THREE, kit, root)  -> céu escuro com estrelas, lua, estrada com faixas e floresta que PASSAM (o carro anda em +z)
//   carro(THREE, kit, opts)  -> carro liso (lataria, vidros, bancos, painel aceso, volante, faróis com cone de luz)
//   livro(THREE)             -> o caderninho do Elam: capa "WHAT COULD GO WRONG" e a página com a lista (canvas)
// Escala: o Elam sentado tem ~2,6 de altura acima do assento; o carro é feito na escala dele.
import { pecas } from "./_redondo.js";

export const VEL = 11; // velocidade do carro (unidades/s) — o mundo passa por baixo
const ESTRADA_L = 7.5;

// ---------- céu, lua, estrelas, estrada, floresta ----------
export function noite(THREE, kit, root, { arvores = 120, semente = 7 } = {}) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const r = kit.rng(semente);
  // céu: esfera com degradê (azul-marinho no alto, azul-violeta no horizonte)
  const ceuMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: {},
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "varying vec3 vP; void main(){ float h = clamp(vP.y*1.4+0.1, 0.0, 1.0); vec3 baixo = vec3(0.16,0.17,0.36); vec3 alto = vec3(0.02,0.03,0.10); gl_FragColor = vec4(mix(baixo, alto, h), 1.0); }" });
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), ceuMat); ceu.renderOrder = -10; root.add(ceu);
  // estrelas
  const n = 2600, pos = new Float32Array(n * 3), cor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = r() * Math.PI * 2, y = 0.08 + r() * 0.92, rr = Math.sqrt(1 - y * y);
    pos.set([Math.cos(th) * rr * 380, y * 380, Math.sin(th) * rr * 380], i * 3);
    const b = 0.55 + r() * 0.45; cor.set([b, b, b * (0.92 + r() * 0.08)], i * 3);
  }
  const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); eg.setAttribute("color", new THREE.BufferAttribute(cor, 3));
  const estrelas = new THREE.Points(eg, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false }));
  root.add(estrelas);
  // lua cheia com halo
  const lua = new THREE.Group(); lua.position.set(-90, 120, 230);
  lua.add(new THREE.Mesh(new THREE.SphereGeometry(13, 32, 20), new THREE.MeshBasicMaterial({ color: 0xfff6dc, fog: false })));
  const halo = new THREE.Mesh(new THREE.SphereGeometry(30, 24, 16), new THREE.MeshBasicMaterial({ color: 0x8aa0e8, transparent: true, opacity: 0.12, fog: false, depthWrite: false }));
  lua.add(halo); root.add(lua);
  // chão da floresta
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x14241a, roughness: 1 }));
  chao.rotation.x = -Math.PI / 2; chao.position.y = -0.02; chao.receiveShadow = true; root.add(chao);
  // estrada (asfalto) + acostamento + faixas tracejadas que passam
  const asfalto = new THREE.Mesh(new THREE.PlaneGeometry(ESTRADA_L * 2, 600), new THREE.MeshStandardMaterial({ color: 0x24262c, roughness: 0.85 }));
  asfalto.rotation.x = -Math.PI / 2; asfalto.position.set(0, 0, 0); asfalto.receiveShadow = true; root.add(asfalto);
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 600), new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.6 })); b.rotation.x = -Math.PI / 2; b.position.set(s * (ESTRADA_L - 0.5), 0.01, 0); root.add(b); }
  const faixas = []; const fMat = new THREE.MeshStandardMaterial({ color: 0xf2c84a, emissive: 0x3a2a08, roughness: 0.5 });
  for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 3.2), fMat); f.rotation.x = -Math.PI / 2; f.position.set(0, 0.015, -60 + i * 8); root.add(f); faixas.push(f); }
  // floresta: pinheiros lisos (cones empilhados) de várias alturas, dos dois lados
  const arv = [];
  const verdes = [0x1f4a32, 0x245238, 0x1a3f2c, 0x2a5a3e];
  for (let i = 0; i < arvores; i++) {
    const g = new THREE.Group(); const lado = i % 2 ? 1 : -1; const esc = 1.6 + r() * 2.4;
    g.add(em(cil(0.25, 0.32, 1.6, 0x3a2a20), 0, 0.8, 0));
    const c = verdes[Math.floor(r() * verdes.length)];
    for (let k = 0; k < 3; k++) { const cone = new THREE.Mesh(new THREE.ConeGeometry(1.6 - k * 0.38, 2.2, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, flatShading: false })); cone.position.y = 2.2 + k * 1.25; cone.castShadow = true; g.add(cone); }
    g.scale.setScalar(esc); g.rotation.y = r() * 6;
    g.userData = { x: lado * (ESTRADA_L + 2.5 + r() * 38), z0: -80 + r() * 260 };
    g.position.x = g.userData.x; root.add(g); arv.push(g);
  }
  // vaga-lumes na beira da estrada
  const vl = []; const vlMat = new THREE.MeshBasicMaterial({ color: 0xfff2a0, transparent: true, opacity: 0.9, fog: false });
  for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), vlMat); m.userData = { x: (i % 2 ? 1 : -1) * (ESTRADA_L + 1 + r() * 6), y: 0.6 + r() * 2.2, z0: -40 + r() * 140, f: r() * 6 }; root.add(m); vl.push(m); }
  const LOOP = 260;
  function atualizar(t, { vel = VEL } = {}) {
    const d = t * vel;
    faixas.forEach((f, i) => { f.position.z = ((((-60 + i * 8 - d) % 320) + 320) % 320) - 60; });
    arv.forEach((g) => { g.position.z = ((((g.userData.z0 - d) % LOOP) + LOOP) % LOOP) - 80; });
    vl.forEach((m) => { const u = m.userData; m.position.set(u.x + Math.sin(t * 0.7 + u.f) * 0.4, u.y + Math.sin(t * 1.3 + u.f) * 0.3, ((((u.z0 - d * 0.98) % 180) + 180) % 180) - 40); m.material.opacity = 0.5 + 0.5 * Math.max(0, Math.sin(t * 2.2 + u.f)); });
    estrelas.rotation.y = t * 0.002;
  }
  return { atualizar, lua, ceu };
}

// ---------- o carro ----------
// Frente do carro em +z. Assento traseiro (o Elam) em z ≈ -1.7; bancos da frente em z ≈ +1.7 (motorista em +x).
export const ASSENTO_ELAM = [0, 1.0, -1.7];
export const MOTORISTA = [1.75, 1.05, 1.55];
export function carro(THREE, kit, { cor, interior = true, semFrente = false } = {}) {
  // (22/dez) `carro: prata` no roteiro: o carro do Elam vira OUTRO modelo (prata, bancos bege, bagageiro no teto, lanterna em barra)
  const PRATA = cor === undefined && typeof window !== "undefined" && window.ELAM_CARRO === "prata";
  if (cor === undefined) cor = PRATA ? 0xd3d8df : 0xb8302a;
  // semFrente: esconde capô, para-choque, rodas e colunas da frente (as câmeras de frente do Elam ficam ali fora e veem através)
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const g = new THREE.Group();
  const lata = (w, h, d, x, y, z, c = cor, rr = 0.2) => { const m = em(rb(w, h, d, c, rr), x, y, z); g.add(m); return m; };
  // lataria de baixo (portas), capô e porta-malas
  // lataria OCA (o interior não pode ficar dentro de um bloco sólido): laterais (portas), assoalho, traseira e frente
  const corpo = new THREE.Group(); g.add(corpo);
  const painelL = (w, h, d, x, y, z) => { const m = em(rb(w, h, d, cor, 0.15), x, y, z); corpo.add(m); return m; };
  for (const sx of [-1, 1]) painelL(0.25, 1.6, 11.6, sx * 2.98, 1.25, 0.2);       // portas
  corpo.add(em(rb(6.0, 0.25, 11.4, 0x1e2026, 0.08), 0, 0.5, 0.2));                 // assoalho
  const tras = painelL(6.2, 1.6, 0.3, 0, 1.25, -5.6);                               // traseira
  const frenteP = painelL(6.2, 1.6, 0.3, 0, 1.25, 5.95);                            // frente
  const capo = lata(6.0, 0.7, 3.2, 0, 2.05, 5.0, cor, 0.3);   // capô
  lata(6.0, 0.6, 2.2, 0, 2.0, -4.8, cor, 0.3);   // porta-malas
  const pcF = lata(6.3, 0.5, 0.5, 0, 0.75, 6.1, 0x2a2a30, 0.2); lata(6.3, 0.5, 0.5, 0, 0.75, -5.7, 0x2a2a30, 0.2); // para-choques
  // colunas e teto
  const pil = 0x22343e;
  for (const s of [-1, 1]) {
    for (const [z, inc] of [[3.15, -0.55], [0.0, 0], [-3.4, 0.45]]) { const p = em(rb(0.22, 2.5, 0.3, pil, 0.08), s * 2.95, 3.25, z); p.rotation.x = inc; g.add(p); }
  }
  lata(6.0, 0.28, 7.0, 0, 4.55, -0.15, cor, 0.25); // teto
  if (PRATA) {
    for (const sx of [-1, 1]) lata(0.14, 0.14, 6.2, sx * 2.55, 4.82, -0.15, 0x26282e, 0.06);       // bagageiro no teto
    for (const z of [-2.2, 0.0, 2.2]) lata(5.2, 0.1, 0.14, 0, 4.86, z, 0x26282e, 0.04);
  }
  // vidros (transparentes)
  const vidro = new THREE.MeshStandardMaterial({ color: 0x9ab8d8, transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const pb = (w, h, x, y, z, rx = 0, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), vidro); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); g.add(m); return m; };
  pb(5.8, 2.6, 0, 3.3, 3.75, -0.55);    // para-brisa
  pb(5.8, 2.4, 0, 3.3, -3.95, 0.45);    // vidro traseiro
  for (const s of [-1, 1]) pb(6.8, 2.2, s * 3.0, 3.3, -0.2, 0, Math.PI / 2); // janelas laterais
  // rodas
  const rodas = [];
  for (const [x, z] of [[-2.9, 3.9], [2.9, 3.9], [-2.9, -3.6], [2.9, -3.6]]) { const w = new THREE.Group(); const pn = em(cil(1.1, 1.1, 0.7, 0x16161a), 0, 0, 0); pn.rotation.z = Math.PI / 2; w.add(pn); const cb = em(cil(0.55, 0.55, 0.72, 0xb8bcc4), 0, 0, 0); cb.rotation.z = Math.PI / 2; w.add(cb); w.position.set(x, 1.1, z); g.add(w); rodas.push(w); }
  // faróis (frente) e lanternas (trás)
  const farolMat = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff2c8, emissiveIntensity: 2.2 });
  for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 0.1), farolMat); f.position.set(s * 2.2, 1.7, 6.06); g.add(f); }
  const lanternaMat = new THREE.MeshStandardMaterial({ color: 0xff3a3a, emissive: 0xff2020, emissiveIntensity: 1.6 });
  if (PRATA) { const f = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 0.1), lanternaMat); f.position.set(0, 1.85, -5.66); g.add(f); }
  else for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.4, 0.1), lanternaMat); f.position.set(s * 2.3, 1.75, -5.66); g.add(f); }
  // cones de luz dos faróis (SpotLights) — iluminam só um pedaço da estrada
  const farois = [];
  for (const s of [-1, 1]) {
    const sp = new THREE.SpotLight(0xfff0d0, 900, 48, 0.42, 0.55, 1.0); sp.position.set(s * 2.2, 1.7, 6.2); sp.target.position.set(s * 1.2, 0, 26);
    g.add(sp, sp.target); farois.push(sp);
  }
  // feixe visível (cone translúcido)
  // escapamento (de onde sai a fumaça na partida)
  const escap = em(cil(0.16, 0.16, 0.6, 0x6a6a72), 1.9, 0.55, -5.9); escap.rotation.x = Math.PI / 2; g.add(escap);
  let painel = null, volante = null, tela = null;
  if (interior) {
    const tecido = PRATA ? 0x9c876a : 0x3a3e4a, tecido2 = PRATA ? 0xb09a7c : 0x464a58;
    // banco traseiro (o Elam) e bancos da frente
    g.add(em(rb(5.4, 0.55, 2.0, tecido, 0.22), 0, 0.75, -1.9));
    const enc = em(rb(5.4, 2.3, 0.5, tecido2, 0.22), 0, 2.0, -3.0); enc.rotation.x = -0.12; g.add(enc);
    for (const s of [-1, 1]) {
      g.add(em(rb(1.9, 0.5, 1.8, tecido, 0.22), s * 1.75, 0.85, 1.55));
      const e2 = em(rb(1.9, 2.2, 0.45, tecido2, 0.22), s * 1.75, 2.0, 0.55); e2.rotation.x = -0.12; g.add(e2);
      g.add(em(rb(1.1, 0.7, 0.4, tecido2, 0.2), s * 1.75, 3.45, 0.45)); // encosto de cabeça
    }
    // painel com luzinhas
    painel = em(rb(5.8, 0.6, 1.2, 0x22252e, 0.25), 0, 1.25, 3.3); g.add(painel); // painel baixo (não tampa as câmeras de baixo)
    const telaMat = new THREE.MeshStandardMaterial({ color: 0x0a1420, emissive: 0x2a8ac8, emissiveIntensity: 1.2 });
    tela = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.05), telaMat); tela.position.set(0, 1.6, 2.72); tela.rotation.x = -0.4; g.add(tela);
    const relogio = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 0.05), new THREE.MeshStandardMaterial({ color: 0x0a0a10, emissive: 0xff9a3a, emissiveIntensity: 1.0 })); relogio.position.set(1.75, 1.62, 2.8); relogio.rotation.x = -0.4; g.add(relogio);
    volante = new THREE.Group(); volante.position.set(1.75, 2.2, 2.3); volante.rotation.x = -0.5;
    const aro = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 10, 28), new THREE.MeshStandardMaterial({ color: 0x18181c, roughness: 0.6 })); volante.add(aro);
    volante.add(em(cil(0.12, 0.12, 0.3, 0x18181c), 0, 0, -0.1)); g.add(volante);
    // retrovisor
    // (22/dez) removido: aparecia como barra escura no topo da tela (regra: nada parecendo interface)
  }
  if (semFrente) {
    capo.visible = false; pcF.visible = false;
    frenteP.visible = false; corpo.children.forEach((m) => { if (Math.abs(m.position.x) > 2.5) { m.scale.z = 7.0 / 11.6; m.position.z = -2.1; } }); // portas só até o banco de trás
    tela.visible = false;
    rodas.slice(0, 2).forEach((w) => (w.visible = false));
    g.children.forEach((c) => { if (c.isMesh && c.position.z > 2.9 && c.position.y > 2.2 && Math.abs(c.position.x) > 2.5) c.visible = false; }); // colunas da frente
    g.children.forEach((c) => { if (c.isMesh && c.material === farolMat) c.visible = false; });
    g.children.forEach((c) => { if (c.isMesh && c.position.z > 0 && c.position.y < 2.1 && Math.abs(c.position.x) < 0.1 && c.geometry.parameters === undefined) {} });
  }
  return { root: g, rodas, farois, painel, volante, escap, capo };
}

// ---------- o caderninho do Elam ----------
export const ITENS = ["Throw up on the bus", "Nobody sits with me", "Forget my toothbrush", "Bugs in my sleeping bag", "Get lost on the trail", "Bear??", "Rain all week", "Snoring kid in my cabin", "Too shy to sing at the campfire", "Miss my mom", "Fall in the canoe", "Everybody has a flashlight but me", "The camp catches on fire"];
export const ITENS_KAI = ["Get carsick", "Lose my water bottle", "Spiders in the cabin", "Not making any friends", "Forget the camp song", "Sunburn", "Lose my shoe in the lake", "Nobody wants to be my partner", "Homesick", "Talk too much", "Mosquitoes", "Wet socks", "Get lost at night"];
export function livro(THREE, { itens = ITENS, autor = "Elam", capa1 = "#c8452e", capa2 = "#e85a3e", item14 = "14. What if Elam doesn't like me?" } = {}) {
  // capa
  const cc = document.createElement("canvas"); cc.width = 1024; cc.height = 1360; // 2x: letras nítidas
  const g = cc.getContext("2d"); g.setTransform(2, 0, 0, 2, 0, 0);
  g.fillStyle = capa1; g.fillRect(0, 0, 512, 680);
  g.fillStyle = capa2; g.fillRect(24, 24, 464, 632);
  g.fillStyle = "#fff4e0"; g.font = "bold 64px 'Comic Sans MS', 'Chalkboard SE', sans-serif"; g.textAlign = "center";
  ["WHAT", "COULD", "GO", "WRONG"].forEach((w, i) => g.fillText(w, 256, 200 + i * 82));
  g.font = "bold 34px sans-serif"; g.fillText("by " + autor, 256, 590);
  g.strokeStyle = "#fff4e0"; g.lineWidth = 6; g.beginPath(); g.moveTo(130, 535); g.lineTo(382, 535); g.stroke();
  const capaTex = new THREE.CanvasTexture(cc); capaTex.colorSpace = THREE.SRGBColorSpace; capaTex.anisotropy = 8;
  // página com a lista (redesenhada com o item 13 sendo escrito)
  const cp = document.createElement("canvas"); cp.width = 1024; cp.height = 1360;
  const pg = cp.getContext("2d"); pg.setTransform(2, 0, 0, 2, 0, 0);
  const paginaTex = new THREE.CanvasTexture(cp); paginaTex.colorSpace = THREE.SRGBColorSpace; paginaTex.anisotropy = 8;
  let ultimo = -1;
  function pagina(k13, ate = 13, n14 = 0) {
    // k13: 0..1 quanto do item 13 já foi escrito
    const chave = Math.round(itens[12].length * k13) + ate * 100 + Math.round(item14.length * n14) * 10000; // (v4) redesenha a cada LETRA (antes a última letra podia ficar de fora)
    if (chave === ultimo) return; ultimo = chave;
    pg.fillStyle = "#fffaf0"; pg.fillRect(0, 0, 512, 680);
    pg.strokeStyle = "#a8c8e8"; pg.lineWidth = 2;
    for (let y = 70; y < 680; y += 44) { pg.beginPath(); pg.moveTo(0, y); pg.lineTo(512, y); pg.stroke(); }
    pg.strokeStyle = "#e88a8a"; pg.beginPath(); pg.moveTo(58, 0); pg.lineTo(58, 680); pg.stroke();
    pg.fillStyle = "#1a2550"; pg.font = "bold 28px 'Comic Sans MS', 'Chalkboard SE', cursive"; pg.textAlign = "left";
    for (let i = 0; i < Math.min(ate, 12); i++) pg.fillText(`${i + 1}. ${itens[i]}`, 66, 62 + i * 44 + 2, 438);
    if (ate >= 13) { const tx = `13. ${itens[12]}`; pg.fillStyle = "#c8302a"; pg.fillText(tx.slice(0, Math.round(tx.length * k13)), 66, 62 + 12 * 44 + 2, 438); }
    if (n14 > 0) { const tx = item14; pg.fillStyle = "#c8302a"; pg.fillText(tx.slice(0, Math.round(tx.length * n14)), 66, 62 + 13 * 44 + 2, 438); }
    paginaTex.needsUpdate = true;
  }
  pagina(0, 12);
  return { capaTex, paginaTex, pagina };
}
