// ELAM 08 "O farol": ABRAÃO e o filho subindo o monte (Gn 22). Liso, com texturas, deserto de pedras claras.
//   "subida": os três dias passam no céu (dia -> noite -> dia) enquanto os dois caminham; o filho pergunta ("Father, where is
//             the lamb?" -> [acao: pergunta]); Abraão responde com calma ([acao: responde]); a câmera sobe até o TOPO e mostra o
//             carneiro preso pelos chifres no arbusto, já esperando ([acao: topo])
//   "topo"  : o carneiro já está lá em cima enquanto os dois ainda estão lá embaixo começando a subir; no fim ([acao: descansa])
//             Abraão chega, senta numa pedra, respira e descansa; o filho do lado
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ESTILO_DIA } from "./_elam-mundos.js";

// caminho em zigue-zague da base (z +26) até o topo (y 15, z -18)
const CAMINHO = [[-6, 0.2, 30], [6, 2.2, 22], [-5, 4.6, 13], [6, 7.2, 4], [-4, 9.8, -5], [4, 12.4, -12], [0.5, 14.6, -17.5]];
const TOPO = [0, 15, -19];

// (v2) altura da superfície do monte em (x, z): os dois elipsoides + o topo achatado (antes eles andavam "dentro" do monte)
const MORROS = [[0, -6, -14, 30, 21, 26], [0, 6, -17, 12, 9.5, 9]];
export function alturaMonte(x, z) {
  let y = 0;
  for (const [cx, cy, cz, sx, sy, sz] of MORROS) { const q = 1 - ((x - cx) / sx) ** 2 - ((z - cz) / sz) ** 2; if (q > 0) y = Math.max(y, cy + sy * Math.sqrt(q)); }
  if (Math.hypot(x - TOPO[0], z - TOPO[2]) < 6.8) y = Math.max(y, 15.3);
  return y;
}
function noCaminho(THREE, s) {
  // s: 0..1 ao longo do caminho
  const n = CAMINHO.length - 1, x = Math.min(0.9999, Math.max(0, s)) * n, i = Math.floor(x), f = x - i;
  const a = CAMINHO[i], b = CAMINHO[i + 1];
  const px = a[0] + (b[0] - a[0]) * f, pz = a[2] + (b[2] - a[2]) * f;
  return { p: new THREE.Vector3(px, alturaMonte(px, pz) + 0.02, pz), ang: Math.atan2(b[0] - a[0], b[2] - a[2]) };
}

// (23/dez) "jornada": posição por DISTÂNCIA andada (para o pé acompanhar o chão, sem deslizar)
const SEGS = []; let L_TOT = 0;
for (let i = 0; i < CAMINHO.length - 1; i++) { const a = CAMINHO[i], b = CAMINHO[i + 1], l = Math.hypot(b[0] - a[0], b[2] - a[2]); SEGS.push({ a, b, l, d0: L_TOT }); L_TOT += l; }
function naDistancia(d) {
  d = Math.max(0, Math.min(L_TOT - 0.01, d));
  const sg = SEGS.find((q) => d <= q.d0 + q.l) || SEGS[SEGS.length - 1], f = (d - sg.d0) / sg.l;
  const x = sg.a[0] + (sg.b[0] - sg.a[0]) * f, z = sg.a[2] + (sg.b[2] - sg.a[2]) * f;
  return { x, z };
}
function rumo(d) { const a = naDistancia(d - 2.5), b = naDistancia(d + 2.5); return Math.atan2(b.x - a.x, b.z - a.z); } // curva suave

function carneiro(THREE, kit) {
  const { bola, cil, em } = pecas(THREE, kit);
  const g = new THREE.Group();
  const la = 0xf2ead8, cara = 0x4a3a32, chifre = 0xc8b088;
  for (const [x, y, z, s] of [[0, 1.15, 0, 0.75], [0.35, 1.25, 0.3, 0.5], [-0.35, 1.25, 0.3, 0.5], [0.3, 1.2, -0.35, 0.5], [-0.3, 1.2, -0.35, 0.5], [0, 1.5, 0, 0.5], [0, 1.2, 0.6, 0.45], [0, 1.2, -0.6, 0.45]])
    g.add(em(bola(s, s * 0.9, s, la), x, y, z));
  for (const [x, z] of [[0.3, 0.45], [-0.3, 0.45], [0.3, -0.45], [-0.3, -0.45]]) g.add(em(cil(0.09, 0.08, 0.85, cara), x, 0.42, z));
  const cab = new THREE.Group(); cab.position.set(0, 1.55, 1.05); g.add(cab);
  cab.add(em(bola(0.32, 0.3, 0.42, cara), 0, 0, 0.1));
  cab.add(em(bola(0.3, 0.22, 0.3, la), 0, 0.2, -0.05));
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 10, 18, Math.PI * 1.6), new THREE.MeshStandardMaterial({ color: chifre, roughness: 0.6 }));
    c.position.set(s * 0.3, 0.12, 0); c.rotation.set(0, s * Math.PI / 2, 0.6); cab.add(c);
    const o = em(bola(0.04, 0.04, 0.02, 0x111111), s * 0.13, 0.08, 0.42); cab.add(o);
  }
  g.userData.cab = cab;
  return g;
}

function arbustoEnroscado(THREE, kit, r) {
  const { bola, cil, em } = pecas(THREE, kit);
  const g = new THREE.Group();
  for (let i = 0; i < 22; i++) {
    const b = em(cil(0.05, 0.07, 1.2 + r() * 1.2, 0x6a4a2a), (r() - 0.5) * 1.6, 0.8 + r() * 0.6, (r() - 0.5) * 1.2);
    b.rotation.set((r() - 0.5) * 2.2, r() * 3, (r() - 0.5) * 2.2); g.add(b);
  }
  for (let i = 0; i < 14; i++) g.add(em(bola(0.35 + r() * 0.3, 0.3 + r() * 0.2, 0.35 + r() * 0.3, [0x6a8a3a, 0x7a9a46, 0x5a7a30][i % 3]), (r() - 0.5) * 2, 1.0 + r() * 1.0, (r() - 0.5) * 1.4));
  return g;
}

export function monte(THREE, kit, modo) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const r = kit.rng(2222);
  // céu com ciclo dia/noite (uniforms)
  const U = { baixo: { value: new THREE.Color(0xf4d8b0) }, alto: { value: new THREE.Color(0x6aa0d8) }, estrelas: { value: 0 } };
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "uniform vec3 baixo; uniform vec3 alto; uniform float estrelas; varying vec3 vP; float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); } void main(){ float k = clamp(vP.y*1.3+0.12,0.0,1.0); vec3 c = mix(baixo, alto, k); vec3 q = floor(vP*260.0); float s = step(0.996, h(q)) * estrelas * smoothstep(0.0,0.3,vP.y); gl_FragColor = vec4(c + vec3(s), 1.0); }" }));
  ceu.renderOrder = -10; root.add(ceu);
  const sol = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff0c8, fog: false })); root.add(sol);
  const lua = new THREE.Mesh(new THREE.SphereGeometry(7, 24, 16), new THREE.MeshBasicMaterial({ color: 0xeef0ff, fog: false })); root.add(lua);
  // chão de areia e o monte (morros lisos empilhados) + morros ao fundo
  const areia = matTex(THREE, "areia", [30, 30], { corTex: "#d8c29a" });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), areia); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const pedraMat = matTex(THREE, "pedra", [6, 6], { corTex: "#c8a882" });
  const morro = (x, y, z, sx, sy, sz, mat = pedraMat) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = true; root.add(m); return m; };
  morro(0, -6, -14, 30, 21, 26); morro(0, 6, -17, 12, 9.5, 9); // o monte (topo achatado ~ y 15)
  const topoChato = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 8, 1.2, 40), pedraMat); topoChato.position.set(...TOPO); topoChato.position.y = 14.7; topoChato.receiveShadow = true; root.add(topoChato);
  const longe = matTex(THREE, "pedra", [4, 4], { corTex: "#b89a7a" });
  for (const [x, z, sx, sy] of [[-80, -90, 50, 26], [70, -110, 60, 30], [-120, -40, 40, 18], [120, -30, 45, 20], [0, -160, 90, 34]]) morro(x, -4, z, sx, sy, sx * 0.7, longe);
  // trilha clara
  const trilhaMat = new THREE.MeshStandardMaterial({ color: 0xe8d4b0, roughness: 1 });
  // (v2) a trilha acompanha a superfície do monte (pedacinhos de ~1,2 colados no chão)
  for (let i = 0; i < CAMINHO.length - 1; i++) {
    const A = CAMINHO[i], B = CAMINHO[i + 1], n = Math.ceil(Math.hypot(B[0] - A[0], B[2] - A[2]) / 1.2);
    for (let k = 0; k < n; k++) {
      const f0 = k / n, f1 = (k + 1) / n;
      const x0 = A[0] + (B[0] - A[0]) * f0, z0 = A[2] + (B[2] - A[2]) * f0, x1 = A[0] + (B[0] - A[0]) * f1, z1 = A[2] + (B[2] - A[2]) * f1;
      if (Math.hypot(x0 - TOPO[0], z0 - TOPO[2]) < 7.2) continue; // no topo achatado não precisa de trilha
      const a = v3(x0, alturaMonte(x0, z0) + 0.06, z0), b = v3(x1, alturaMonte(x1, z1) + 0.06, z1);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, a.distanceTo(b) + 0.25), trilhaMat);
      seg.position.copy(a).add(b).multiplyScalar(0.5); seg.lookAt(b); seg.receiveShadow = true; root.add(seg);
    }
  }
  // pedras, arbustos secos e algumas oliveiras
  for (let i = 0; i < 60; i++) { const a = r() * Math.PI * 2, d = 18 + r() * 70; root.add(em(bola(0.6 + r() * 1.4, 0.4 + r() * 0.8, 0.6 + r() * 1.2, [0xc8b090, 0xb89a7a, 0xd8c0a0][i % 3]), Math.cos(a) * d, 0.2, Math.sin(a) * d + 10)); }
  for (let i = 0; i < 18; i++) { const x = (r() - 0.5) * 90, z = 10 + r() * 60; if (modo === "jornada" && SEGS.some((q) => { const dx = q.b[0] - q.a[0], dz = q.b[2] - q.a[2], k = Math.max(0, Math.min(1, ((x - q.a[0]) * dx + (z - q.a[2]) * dz) / (q.l * q.l))); return Math.hypot(x - q.a[0] - dx * k, z - q.a[2] - dz * k) < 14; })) continue; const g = new THREE.Group(); g.add(em(cil(0.2, 0.3, 1.8, 0x6a5a42), 0, 0.9, 0)); g.add(em(bola(1.4, 0.9, 1.4, 0x8a9a62), 0, 2.2, 0)); g.position.set(x, 0, z); root.add(g); }
  // o carneiro preso no arbusto, no topo
  const arb = arbustoEnroscado(THREE, kit, r); arb.position.set(TOPO[0] - 2.2, 15.3, TOPO[2] - 1.5); root.add(arb);
  const ram = carneiro(THREE, kit); ram.position.set(TOPO[0] - 1.0, 15.3, TOPO[2] - 0.6); ram.rotation.y = 0.9; root.add(ram);
  const brilhoTopo = new THREE.PointLight(0xffe2a8, 0, 14, 1.5); brilhoTopo.position.set(TOPO[0] - 1, 18, TOPO[2] + 1); root.add(brilhoTopo);
  // pedra onde Abraão senta (modo topo)
  const banco = em(bola(1.1, 0.6, 0.9, 0xc0a888), TOPO[0] + 1.6, 15.55, TOPO[2] + 2.6); root.add(banco);
  // os dois
  const ab = criar(THREE, kit, "abraao"); root.add(ab.root);
  const is = criar(THREE, kit, "isaque"); root.add(is.root);
  // cajado de Abraão (na mão direita) e o feixe de lenha nas costas do filho
  const cajado = em(cil(0.06, 0.07, 3.4, 0x6a4a2a), 0, -0.9, 0.1); ab.bracos.find((b) => b.lado === -1).segura.add(cajado);
  const lenha = new THREE.Group(); for (let i = 0; i < 5; i++) { const l = em(cil(0.11, 0.11, 1.7, [0x7a5232, 0x8a6240, 0x6a4628][i % 3]), (i - 2) * 0.16, 0, (i % 2) * 0.08); l.rotation.z = Math.PI / 2 + (r() - 0.5) * 0.15; lenha.add(l); } lenha.add(em(cil(0.03, 0.03, 0.9, 0xc8a878), 0, 0, 0.1));
  is.tronco.add(lenha); lenha.position.set(0, 0.55, -0.42);
  // (22/dez, Elam 10) o ALTAR no topo (pedras + lenha), a FACA na mão de Abraão e o ANJO de luz que segura as mãos dele
  const ALT = [TOPO[0] + 1.6, 15.3, TOPO[2] + 0.8];
  const altar = new THREE.Group(); altar.position.set(...ALT); root.add(altar);
  for (let i = 0; i < 9; i++) altar.add(em(bola(0.62 + r() * 0.2, 0.42, 0.5 + r() * 0.15, [0xb8a080, 0xa89070, 0xc8b090][i % 3]), (i % 3 - 1) * 0.95, 0.35 + Math.floor(i / 3) * 0.02, (Math.floor(i / 3) - 1) * 0.55));
  for (let i = 0; i < 4; i++) { const l = em(cil(0.12, 0.12, 2.8, [0x7a5232, 0x8a6240][i % 2]), 0, 0.85, (i - 1.5) * 0.24); l.rotation.z = Math.PI / 2; altar.add(l); }
  altar.visible = modo !== "subida" && modo !== "topo";
  const faca = new THREE.Group(); faca.add(em(rb(0.07, 0.6, 0.03, 0xd8dce4, 0.02), 0, -0.45, 0)); faca.add(em(cil(0.06, 0.06, 0.3, 0x4a3020), 0, -0.05, 0));
  ab.bracos.find((b) => b.lado === 1).segura.add(faca); faca.visible = false;
  const anjo = new THREE.Group(); root.add(anjo); anjo.visible = false;
  const luzBranca = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8e8, emissiveIntensity: 0.45, roughness: 0.5 });
  const manto = new THREE.Mesh(new THREE.ConeGeometry(1.0, 3.4, 24), luzBranca); manto.position.y = 1.7; anjo.add(manto);
  const cabA = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff6ec, emissive: 0xfff0dc, emissiveIntensity: 0.4 })); cabA.position.y = 3.7; anjo.add(cabA);
  for (const sx of [-1, 1]) { const asa = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfffaf0, emissiveIntensity: 0.4, transparent: true, opacity: 0.75 })); asa.scale.set(0.25, 1.6, 0.9); asa.position.set(sx * 0.9, 2.9, -0.5); asa.rotation.z = sx * 0.35; anjo.add(asa); }
  const bracoA = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1, 12), luzBranca); anjo.add(bracoA);
  const maoA = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), luzBranca); anjo.add(maoA);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"); const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, "rgba(255,250,235,0.9)"); rg.addColorStop(1, "rgba(255,250,235,0)"); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.setScalar(5); halo.position.y = 2.4; anjo.add(halo);
  const luzAnjo = new THREE.PointLight(0xfff6e0, 0, 12, 1.4); luzAnjo.position.y = 2.5; anjo.add(luzAnjo);
  // luzes
  const hemi = new THREE.HemisphereLight(0xcfe0ff, 0x8a6a4a, 1.0); root.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe8c8, 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, far: 200 }); root.add(sun, sun.target);
  const frente = new THREE.PointLight(0xffd8b0, 0, 12, 1.4); root.add(frente);

  let C0 = { inicio: 0, fim: 20 }, M = {};
  const sm = (a, b, t) => kit.smooth(a, b, t);
  function ceuEm(k) {
    // k: 0 dia, 1 noite
    U.baixo.value.setRGB(0.96 - 0.82 * k, 0.85 - 0.7 * k, 0.69 - 0.4 * k);
    U.alto.value.setRGB(0.42 - 0.38 * k, 0.63 - 0.58 * k, 0.88 - 0.72 * k);
    U.estrelas.value = k;
    hemi.intensity = 1.0 - 0.65 * k; sun.intensity = 2.6 * (1 - k) + 0.25; sun.color.setRGB(1, 0.91 - 0.1 * k, 0.78 + 0.2 * k);
  }
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (marcos) M = { ...M, ...marcos };
    const tl = t - C0.inicio, D = Math.max(1, C0.fim - C0.inicio);
    let s = 0, sIs = 0, noite = 0, senta = 0;
    if (modo === "subida") {
      const tP = M.pergunta ?? C0.inicio + D * 0.4, tT = M.topo ?? C0.inicio + D * 0.85;
      // (v3) 1ª subida (devagar): DIA o tempo todo
      noite = 0;
      s = 0.05 + 0.55 * kit.clamp01(tl / (tT - C0.inicio));
      sIs = s - 0.025;
    } else {
      const tD = M.descansa ?? C0.fim - 3;
      // começam lá embaixo e chegam no topo pouco antes de "rest"
      s = 0.0 + 0.97 * kit.clamp01((t - C0.inicio) / Math.max(1, tD - 0.6 - C0.inicio));
      sIs = Math.max(0, s - 0.02);
      senta = sm(tD - 0.6, tD + 0.4, t);
      noite = 0.0;
    }
    if (modo === "subida") {
      ceuEm(0);
      sol.position.set(Math.cos(0.9) * 300, 60 + Math.sin(0.9) * 140, -260); sol.visible = true; lua.visible = false;
      sun.position.set(-40, 70, 40); sun.target.position.set(0, 8, -6);
    } else {
      // (v3) 2ª subida (acelerada): TRÊS DIAS passam no céu e na luz do cenário inteiro — manhã, meio-dia, entardecer, noite,
      // amanhecer... — no ritmo da subida; quando eles chegam no topo é a MANHÃ do quarto dia
      const tD = M.descansa ?? C0.fim - 3;
      const tDi = M.dias ?? C0.inicio + 2, tPe = M.pergunta ?? C0.fim - 3;
      const prog = (modo === "caminho3" || modo === "jornada") ? kit.clamp01((t - tDi) / Math.max(1, tPe - 0.3 - tDi)) : (modo === "medo" || modo === "altar") ? 1 : kit.clamp01((t - C0.inicio) / Math.max(1, tD - 0.6 - C0.inicio));
      const h = 0.31 + 3 * prog;                                    // hora do dia (0,25 = nascer do sol; 0,75 = pôr do sol)
      const a = 2 * Math.PI * (h - 0.25), e = Math.sin(a);         // altura do sol (-1..1)
      noite = kit.clamp01((0.12 - e) / 0.42);
      const dusk = Math.exp(-((e / 0.2) ** 2));                     // entardecer / amanhecer: tons alaranjados
      ceuEm(noite * 0.97);
      U.baixo.value.r += 0.35 * dusk; U.baixo.value.g += 0.02 * dusk; U.baixo.value.b -= 0.12 * dusk;
      U.alto.value.r += 0.12 * dusk; U.alto.value.g -= 0.08 * dusk; U.alto.value.b -= 0.1 * dusk;
      sun.color.setRGB(1, 0.92 - 0.35 * dusk, 0.8 - 0.45 * dusk);
      // o sol cruza o céu (sombras andando); de noite a luz vem da lua, fria e fraca
      const sx = -Math.cos(a) * 80, sy = Math.sin(a) * 90;
      if (e > -0.05) { sun.position.set(sx, Math.max(6, sy), 30); sun.intensity = 0.3 + 2.4 * Math.sqrt(Math.max(0, e + 0.05)); }
      else { sun.position.set(-sx, -sy, 30); sun.color.setRGB(0.6, 0.7, 1); sun.intensity = 0.45; }
      sun.target.position.set(0, 8, -6);
      sol.position.set(-Math.cos(a) * 300, 20 + Math.sin(a) * 220, -260); sol.visible = e > -0.15;
      lua.position.set(Math.cos(a) * 300, 20 - Math.sin(a) * 220, -250); lua.visible = e < 0.1;
    }
    if (modo === "caminho3") { const tRe = M.responde ?? C0.fim; s = 0.1 + 0.78 * kit.clamp01((t - C0.inicio) / Math.max(1, tRe - C0.inicio)); sIs = Math.max(0, s - 0.02); senta = 0; }
    if (modo === "medo") { s = 0.86 + 0.03 * kit.clamp01(tl / D); sIs = s - 0.012; senta = 0; }
    if (modo === "altar") { s = 0.99; sIs = 0.99; senta = 0; }
    // personagens andando
    const A = noCaminho(THREE, s), I = noCaminho(THREE, sIs);
    const anda = (modo === "subida" ? 1 : 1 - senta);
    ab.root.position.copy(A.p); ab.root.rotation.y = A.ang;
    is.root.position.copy(I.p).add(v3(0.9, 0, 0)); is.root.rotation.y = I.ang;
    let abCab = { pitch: 0.05, yaw: 0 }, isCab = { pitch: 0, yaw: 0 }, abBr = { lx: -0.3, lz: 0.15, le: 0.2, rx: -0.55, rz: -0.12, re: 0.5 }, isBr = { lx: -0.6, lz: 0.2, le: 1.0, rx: -0.6, rz: -0.2, re: 1.0 };
    let abExpr = { smile: 0.25 }, isExpr = { smile: 0.2 };
    if (modo === "subida") {
      const tP = M.pergunta ?? 1e9, tR = M.responde ?? 1e9;
      const pg = sm(tP - 0.6, tP, t) * (1 - sm(tR + 1.2, tR + 2.0, t)), rs = sm(tR - 0.3, tR + 0.4, t);
      isCab = { pitch: -0.45 * pg, yaw: -0.6 * pg }; isExpr = { smile: 0.1, triste: 0.3 * pg };
      abCab = { pitch: 0.15 * rs - 0.35 * (1 - rs) * pg, yaw: 0.5 * rs }; abExpr = { smile: 0.25 + 0.35 * rs };
      abBr = { ...abBr, lx: -0.3 - 0.5 * rs, lz: 0.15 - 0.55 * rs, le: 0.2 + 0.4 * rs }; // mão no ombro do filho
    }
    if (senta > 0) {
      // Abraão senta na pedra e descansa; o filho senta ao lado
      ab.root.position.lerp(v3(TOPO[0] + 1.6, 15.85, TOPO[2] + 2.6), senta); ab.root.rotation.y = ab.root.rotation.y * (1 - senta) + 0.35 * senta;
      is.root.position.lerp(v3(TOPO[0] + 0.0, 15.4, TOPO[2] + 2.9), senta); is.root.rotation.y = is.root.rotation.y * (1 - senta) + 0.1 * senta;
      abCab = { pitch: -0.25 * senta, yaw: -0.2 * senta }; abExpr = { smile: 0.55 * senta, fechados: 0.6 * senta };
      isExpr = { smile: 0.5 };
    }
    ab.pose(t, { sentado: senta > 0.5, andar: anda, fase: s * 60, lean: 0.06 * anda, bracos: abBr, cabeca: abCab, expr: abExpr });
    is.pose(t, { sentado: senta > 0.5, andar: anda, fase: sIs * 62 + 0.3, lean: 0.12 * anda, bracos: isBr, cabeca: isCab, expr: isExpr });
    if (modo === "caminho3") {
      // o filho com a lenha; na pergunta ele olha pro pai; na resposta Abraão olha pra ele com calma
      const tP = M.pergunta ?? 1e9, tR = M.responde ?? 1e9;
      const pg = sm(tP - 0.5, tP, t), rs = sm(tR - 0.3, tR + 0.4, t);
      is.pose(t, { andar: 1 - 0.6 * pg, fase: sIs * 62 + 0.3, lean: 0.12, bracos: isBr, cabeca: { pitch: -0.4 * pg, yaw: -0.7 * pg }, expr: { smile: 0.15 - 0.15 * pg, triste: 0.2 * pg } });
      ab.pose(t, { andar: 1 - 0.6 * rs, fase: s * 60, lean: 0.06, bracos: { ...abBr, lx: -0.3 - 0.5 * rs, lz: 0.15 - 0.55 * rs, le: 0.2 + 0.4 * rs }, cabeca: { pitch: 0.15 * rs, yaw: 0.55 * rs + 0.3 * pg }, expr: { smile: 0.15 + 0.2 * rs, triste: 0.25 * (1 - rs) } });
    }
    if (modo === "medo") {
      // (23/dez) o rosto preocupado de Abraão; em "trusted" ele respira, segura a mão do filho e segue. Os dois ANDAM de verdade
      // (posição pela distância, o passo acompanha o chão): devagar e preocupados antes, passo normal depois de "trusted"
      const tC = M.confia ?? C0.inicio + D * 0.5, k = sm(tC - 0.2, tC + 0.6, t);
      const vel = (x) => 1.3 + 1.2 * sm(tC - 0.2, tC + 0.6, x);
      let d = SEGS[4].d0; for (let x = C0.inicio; x < t; x += 0.05) { const h = Math.min(0.05, t - x); d += vel(x + h / 2) * h; }
      const ang = rumo(d), Pa = naDistancia(d), dir = v3(Math.cos(ang), 0, -Math.sin(ang));
      ab.root.position.set(Pa.x, alturaMonte(Pa.x, Pa.z) + 0.02, Pa.z); ab.root.rotation.set(0, ang, 0);
      const Pi = naDistancia(d + 0.25), ip = v3(Pi.x, 0, Pi.z).addScaledVector(dir, 1.25);
      is.root.position.set(ip.x, alturaMonte(ip.x, ip.z) + 0.02, ip.z); is.root.rotation.set(0, ang, 0);
      ab.pose(t, { andar: 1, fase: d / 2.4, lean: 0.05, bracos: { lx: -0.15 - 0.55 * k, lz: 0.12 - 0.62 * k, le: 0.15 + 0.45 * k, rx: -0.5, rz: -0.12, re: 0.55 }, cabeca: { pitch: 0.25 * (1 - k) - 0.05 * k, yaw: 0.45 * k }, expr: { smile: 0.1 + 0.25 * k, triste: 0.55 * (1 - k) } });
      is.pose(t, { andar: 1, fase: d / 1.9 + 0.35, lean: 0.1, bracos: isBr, cabeca: { pitch: -0.3, yaw: -0.5 }, expr: { smile: 0.2 } });
    }
    if (modo === "altar") {
      // o filho deitado no altar; Abraão com a faca erguida; o anjo de luz segura as mãos dele; depois ele abaixa e vê o carneiro
      const tS = M.segura ?? C0.inicio + 0.8, tCa = M.carneiro ?? C0.inicio + D * 0.6;
      const solta = sm(tCa + 0.2, tCa + 1.4, t), chega = sm(tS - 0.9, tS - 0.1, t);
      cajado.visible = false; faca.visible = true; anjo.visible = true;
      is.root.position.set(ALT[0] - 1.15, ALT[1] + 1.05, ALT[2]); is.root.rotation.set(0, Math.PI / 2, Math.PI / 2);
      is.pose(t, { sentado: false, andar: 0, bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.1, rz: -0.1, re: 0 }, cabeca: { pitch: 0, yaw: 0.6 }, expr: { smile: 0.05, fechados: 0.2 } });
      ab.root.position.set(ALT[0], 15.3, ALT[2] + 1.9); ab.root.rotation.set(0, Math.PI, 0);
      const cima = 1 - solta;
      ab.pose(t, { andar: 0, lean: -0.08 * cima, bracos: { lx: -2.75 * cima - 0.2 * solta, lz: 0.25 * cima, le: 0.35 * cima, rx: -2.75 * cima - 0.2 * solta, rz: -0.25 * cima, re: 0.35 * cima }, cabeca: { pitch: -0.25 * cima, yaw: -0.9 * solta }, expr: { triste: 0.6 * cima, smile: 0.4 * solta } });
      anjo.position.set(ALT[0] + 1.6 - 0.5 * chega, 15.3, ALT[2] + 3.4); anjo.rotation.y = Math.PI + 0.5;
      root.updateMatrixWorld(true);
      const alvoMao = faca.getWorldPosition(v3(0, 0, 0)).add(v3(0, -0.15, 0));
      const ombro = anjo.localToWorld(v3(0.55, 3.0, 0.2));
      const fim = ombro.clone().lerp(alvoMao, 0.25 + 0.75 * chega);
      const meio = ombro.clone().add(fim).multiplyScalar(0.5), dir = fim.clone().sub(ombro);
      bracoA.position.copy(anjo.worldToLocal(meio.clone())); bracoA.scale.set(1, Math.max(0.1, dir.length()), 1);
      bracoA.quaternion.setFromUnitVectors(v3(0, 1, 0), dir.clone().normalize()); bracoA.quaternion.premultiply(anjo.quaternion.clone().invert());
      maoA.position.copy(anjo.worldToLocal(fim.clone()));
      luzAnjo.intensity = 4 * (0.4 + 0.6 * chega); halo.material.opacity = 0.3 + 0.1 * Math.sin(t * 3);
      brilhoTopo.intensity = 4 + 6 * sm(tCa - 0.2, tCa + 0.8, t);
    }
    if (modo === "jornada") {
      // passada NORMAL: 1,9 m/s de cena (o Abraão ≈ 0,75 ciclo/s; o filho, de perna mais curta, ≈ 0,95 ciclo/s)
      const V = 2.5, D0 = 3;
      const tP = M.pergunta ?? 1e9, tR = M.responde ?? 1e9;
      const fator = (x) => 1 - sm(tP - 0.5, tP + 0.3, x);   // param na pergunta (o pai responde parado, com a mão no ombro do filho)
      let d = D0; for (let x = C0.inicio; x < t; x += 0.05) { const h = Math.min(0.05, t - x); d += V * h * fator(x + h / 2); } // (passo parcial no fim: movimento contínuo, sem solavanco)
      const k = fator(t);
      const ang = rumo(d), Pa = naDistancia(d), dir = v3(Math.cos(ang), 0, -Math.sin(ang));
      ab.root.position.set(Pa.x, alturaMonte(Pa.x, Pa.z) + 0.02, Pa.z); ab.root.rotation.set(0, ang, 0);
      const Pi = naDistancia(d + 0.25), ip = v3(Pi.x, 0, Pi.z).addScaledVector(dir, 1.25);
      is.root.position.set(ip.x, alturaMonte(ip.x, ip.z) + 0.02, ip.z); is.root.rotation.set(0, ang, 0);
      const pg = sm(tP - 0.5, tP + 0.1, t), rs = sm(tR - 0.3, tR + 0.5, t);
      const olhaLonge = sm((M.altar ?? 1e9) - 0.3, (M.altar ?? 1e9) + 0.4, t) * (1 - sm((M.dias ?? 1e9) - 0.2, (M.dias ?? 1e9) + 0.6, t));
      ab.pose(t, { andar: k, fase: d / 2.4, lean: 0.05 * k,
        bracos: { lx: -0.15 - 0.55 * rs, lz: 0.12 - 0.62 * rs, le: 0.15 + 0.45 * rs, rx: -0.5, rz: -0.12, re: 0.55 },
        cabeca: { pitch: 0.06 - 0.2 * olhaLonge + 0.18 * rs, yaw: 0.6 * rs + 0.25 * pg }, expr: { smile: 0.1 + 0.25 * rs, triste: 0.3 * (1 - rs) } });
      is.pose(t, { andar: k, fase: d / 1.9 + 0.35, lean: 0.1 * k,
        bracos: { lx: -0.6, lz: 0.2, le: 1.0, rx: -0.6, rz: -0.2, re: 1.0 },
        cabeca: { pitch: -0.45 * pg - 0.12 * olhaLonge + Math.sin(t * 0.7) * 0.03, yaw: -0.75 * pg + Math.sin(t * 0.45) * 0.2 * (1 - pg) }, expr: { smile: 0.25 - 0.2 * pg + 0.15 * rs, triste: 0.15 * pg } });
      cajado.visible = true; faca.visible = false; anjo.visible = false;
    }
    // carneiro mexe a cabeça, preso pelos chifres
    ram.userData.cab.rotation.set(Math.sin(t * 1.3) * 0.12, Math.sin(t * 0.9) * 0.25, Math.sin(t * 1.7) * 0.08);
    const tT = M.topo ?? 1e9;
    brilhoTopo.intensity = modo === "topo" ? 6 : 8 * sm(tT - 0.3, tT + 1.2, t);
    frente.position.copy(A.p).add(v3(0, 4, 4)); frente.intensity = 2.5 * noite;
    return { miguel: { visivel: false } };
  }
  const P = (p0, p1, a0, a1, fov) => (tt, u) => ({ pos: v3(...p0).lerp(v3(...p1), u), alvo: v3(...a0).lerp(v3(...a1), u), fov });
  const seguir = (offA, offB, alvoOff, fov, quem = "ab") => (tt, u) => {
    atualizar(tt); const base = (quem === "ab" ? ab : is).root.position.clone();
    const pos = base.clone().add(v3(...offA).lerp(v3(...offB), u));
    pos.y = Math.max(pos.y, alturaMonte(pos.x, pos.z) + 2.2); // (v2) a câmera nunca entra no monte
    return { pos, alvo: base.clone().add(v3(...alvoOff)), fov };
  };
  // (22/dez) câmera relativa à FRENTE do personagem (z+ = na frente dele), para ver o rosto e não as costas
  const seguirL = (offA, offB, alvoOff, fov, quem = "ab") => (tt, u) => {
    atualizar(tt); const ro = (quem === "ab" ? ab : is).root, base = ro.position.clone(), q = new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), ro.rotation.y);
    const pos = base.clone().add(v3(...offA).lerp(v3(...offB), u).applyQuaternion(q));
    pos.y = Math.max(pos.y, alturaMonte(pos.x, pos.z) + 2.2);
    return { pos, alvo: base.clone().add(v3(...alvoOff)), fov };
  };
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(marcos || {}) };
    if (modo === "jornada") {
      const tA = M.altar ?? inicio + 3, tDi = M.dias ?? inicio + 5, tP = M.pergunta ?? inicio + (fim - inicio) * 0.6, tR = M.responde ?? inicio + (fim - inicio) * 0.8;
      // câmera e alvo no referencial do Abraão (z+ = pra onde ele anda, x+ = o lado do filho)
      // fixoEm: o ângulo da câmera fica preso ao rumo daquele instante (não gira quando a trilha faz a curva)
      const parL = (offA, offB, alvoL, fov, alvoMundo, fixoEm) => (tt, u) => {
        let rumoF = null; if (fixoEm != null) { atualizar(fixoEm); rumoF = ab.root.rotation.y; }
        atualizar(tt); const ro = ab.root, q = new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), rumoF ?? ro.rotation.y);
        const pos = ro.position.clone().add(v3(...offA).lerp(v3(...offB), u).applyQuaternion(q)); pos.y = Math.max(pos.y, alturaMonte(pos.x, pos.z) + 2.2);
        const alvo = alvoMundo ? alvoMundo.clone() : ro.position.clone().add(v3(...alvoL).applyQuaternion(q));
        return { pos, alvo, fov };
      };
      return [
        { inicio, fim: tA - 0.1, fn: parL([-6.6, 3.2, 8.2], [-6.0, 3.1, 7.2], [0.6, 2.5, 0.6], 40) },                    // 3/4 de frente: os dois andando lado a lado, passada calma
        { inicio: tA - 0.1, fim: tDi - 0.1, fn: parL([-1.8, 9.0, -9.0], [-1.6, 9.4, -10.0], null, 30, v3(TOPO[0] + 1.2, 16.2, TOPO[2] + 0.8)) }, // por trás deles: o monte lá longe
        { inicio: tDi - 0.1, fim: tP - 0.4, fn: parL([-17, 7.5, 7], [-16, 7, 4], [0.6, 2.8, 0], 46) },                    // três dias: o céu girando, eles seguindo
        { inicio: tP - 0.4, fim: tR - 0.3, fn: parL([6.0, 2.6, 3.4], [5.4, 2.6, 3.0], [0.9, 2.8, 0.3], 42) },            // o filho pergunta, olhando pro pai
        { inicio: tR - 0.3, fim, fn: parL([7.2, 5.4, 5.4], [6.8, 5.3, 6.0], [0.5, 2.9, 0.3], 42, null, tR) },                       // "God will provide." (e voltam a andar)
      ].filter((p) => p.fim > p.inicio + 0.2);
    }
    if (modo === "caminho3") {
      const tA = M.altar ?? inicio + 3, tDi = M.dias ?? inicio + 5, tP = M.pergunta ?? inicio + (fim - inicio) * 0.6, tR = M.responde ?? inicio + (fim - inicio) * 0.8;
      const altarPos = v3(ALT[0], 16.2, ALT[2]);
      return [
        { inicio, fim: tA - 0.1, fn: seguirL([8.4, 3.0, 2.6], [7.4, 2.8, 2.8], [0.3, 2.3, 0], 44, "is") },                                     // o filho com a lenha nas costas, Abraão olhando pra ele
        { inicio: tA - 0.1, fim: tDi - 0.1, fn: (tt, u) => ({ pos: altarPos.clone().add(v3(5 - 1.2 * u, 2.4, 7 - 1.5 * u)), alvo: altarPos, fov: 42 }) }, // o altar de pedras lá em cima
        { inicio: tDi - 0.1, fim: tP - 0.4, fn: P([34, 22, 70], [26, 17, 54], [0, 6, 0], [0, 7, -4], 46) },                                     // três dias: o monte inteiro, o céu passando
        { inicio: tP - 0.4, fim: tR - 0.3, fn: seguirL([1.8, 2.2, 6.2], [1.5, 2.1, 5.4], [0, 2.6, 0], 42, "is") },                                // "Father, where's the lamb?"
        { inicio: tR - 0.3, fim, fn: seguirL([-1.6, 2.6, 6.4], [-1.3, 2.5, 5.6], [0.3, 3.0, 0], 42) },                                           // "God will provide."
      ].filter((p) => p.fim > p.inicio + 0.2);
    }
    if (modo === "medo") {
      const tC = M.confia ?? inicio + (fim - inicio) * 0.5;
      return [
        { inicio, fim: tC - 0.1, fn: seguirL([-1.0, 3.0, 5.6], [-0.8, 2.9, 4.9], [0, 3.1, 0], 40) },                                             // o rosto preocupado de Abraão
        { inicio: tC - 0.1, fim, fn: seguirL([3.4, 2.8, 6.4], [3.0, 2.6, 5.6], [0.5, 2.4, 0], 44) },                                              // ele segura a mão do filho e segue
      ].filter((p) => p.fim > p.inicio + 0.2);
    }
    if (modo === "altar") {
      const tS = M.segura ?? inicio + 1, tCa = M.carneiro ?? inicio + (fim - inicio) * 0.6, c = v3(ALT[0], 16.6, ALT[2] + 1.2);
      const ramPos = v3(TOPO[0] - 1.0, 16.2, TOPO[2] - 0.6);
      return [
        { inicio, fim: tS + 0.6, fn: (tt, u) => ({ pos: c.clone().add(v3(5.5 - 1.0 * u, 3.0, -7.5 + 1.2 * u)), alvo: c.clone().add(v3(0.3, 0.6, 0.4)), fov: 46 }) },              // o altar: o filho deitado, a faca erguida, o anjo chegando
        { inicio: tS + 0.6, fim: tCa - 0.1, fn: (tt, u) => ({ pos: c.clone().add(v3(2.6 - 0.4 * u, 3.4, -5.0 + 0.6 * u)), alvo: c.clone().add(v3(0.2, 2.4, 0.8)), fov: 42 }) }, // as mãos seguradas pelo anjo
        { inicio: tCa - 0.1, fim, fn: (tt, u) => ({ pos: ramPos.clone().add(v3(1.4 - 0.3 * u, 2.4, 8.6 - 1.2 * u)), alvo: ramPos.clone().add(v3(-0.4, 0, -0.4)), fov: 40 }) },     // o carneiro preso no arbusto
      ].filter((p) => p.fim > p.inicio + 0.2);
    }
    if (modo === "subida") {
      const tP = M.pergunta ?? inicio + (fim - inicio) * 0.45, tR = M.responde ?? inicio + (fim - inicio) * 0.65, tT = M.topo ?? inicio + (fim - inicio) * 0.85;
      return [
        { inicio, fim: inicio + 6, fn: P([34, 22, 70], [28, 18, 58], [0, 6, 0], [0, 7, -4], 46) },                                     // os 3 dias: monte inteiro, céu girando
        { inicio: inicio + 6, fim: tP - 0.5, fn: seguir([9, 3.2, 8], [8, 3.0, 5], [0, 2.4, 0], 42) },                                  // andando, de lado
        { inicio: tP - 0.5, fim: tR - 0.4, fn: seguir([4.6, 1.6, 4.4], [4.2, 1.5, 4.0], [0, 2.3, 0], 40, "is") },                       // o filho pergunta, olhando pro pai
        { inicio: tR - 0.4, fim: tT - 0.3, fn: seguir([-7.0, 5.0, 8.4], [-6.2, 4.8, 7.4], [0.4, 3.0, 0], 40) },                         // Abraão responde, calmo
        { inicio: tT - 0.3, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(8 - 3 * e, 20 + 3 * e, -6 - 3 * e), alvo: v3(TOPO[0] - 1.2, 15.8 + 0.4 * e, TOPO[2] - 0.8), fov: 42 - 6 * e }; } }, // sobe até o topo: o carneiro
      ].filter((p) => p.fim > p.inicio + 0.2);
    }
    const tD = M.descansa ?? fim - 3;
    return [
      { inicio, fim: inicio + (tD - inicio) * 0.5, fn: P([-6, 20, -10], [-5, 21, -8], [6, 2, 30], [5, 3, 26], 44) },          // do topo (carneiro em primeiro plano) vendo os dois lá embaixo
      { inicio: inicio + (tD - inicio) * 0.5, fim: tD - 0.7, fn: seguir([16, 10, 6], [14, 9, 4], [0, 2.0, 0], 42) },                // subindo
      { inicio: tD - 0.7, fim, fn: P([TOPO[0] - 3, 18.2, TOPO[2] + 10], [TOPO[0] - 2.4, 18.0, TOPO[2] + 8.6], [TOPO[0] + 0.6, 16.8, TOPO[2] + 2.4], [TOPO[0] + 0.6, 16.9, TOPO[2] + 2.4], 40) }, // ele senta e descansa
    ].filter((p) => p.fim > p.inicio + 0.2);
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8d8c0, densidade: 0.004 }, ancoras: { centro: () => v3(0, 8, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
