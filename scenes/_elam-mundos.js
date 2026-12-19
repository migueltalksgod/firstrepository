// (19/dez/2026) Cenários LISOS do universo do ELAM (flashbacks, exemplos e partes bíblicas).
// Tudo contínuo e arredondado (nada de "pecinhas"/voxels como no mundo do Miguel): chão liso, formas suaves,
// luz quente de sol ou de abajur, fundo levemente desfocado. Cada cena monta o seu lugar com estas peças.
import { pecas } from "./_redondo.js";

export const ESTILO_DIA = { /* (19/dez) SEM desfoque: a imagem nunca pode ficar embaçada */ grade: { contraste: 1.05, saturacao: 1.08, vinheta: 0.22 }, quente: 0.05 };
export const ESTILO_NOITE = { grade: { contraste: 1.05, saturacao: 1.05, vinheta: 0.28 }, quente: 0.04 };

// céu em degradê (esfera grande, sem névoa)
export function ceuGrad(THREE, root, baixo = [0.98, 0.86, 0.72], alto = [0.46, 0.68, 0.95]) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { a: { value: new THREE.Vector3(...baixo) }, b: { value: new THREE.Vector3(...alto) } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 a; uniform vec3 b; varying vec3 d; void main(){ gl_FragColor = vec4(mix(a, b, smoothstep(-0.05, 0.55, d.y)), 1.); }" });
  const s = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 16), m); s.renderOrder = -10; root.add(s); return s;
}

// nuvens fofas (bolhas brancas)
export function nuvens(THREE, kit, root, lista) {
  const { bola, em } = pecas(THREE, kit); const gs = [];
  for (const [x, y, z, s] of lista) {
    const g = new THREE.Group();
    for (const [dx, dy, r] of [[0, 0, 1], [1.1, -0.2, 0.75], [-1.0, -0.25, 0.7], [0.4, 0.45, 0.65]]) g.add(em(bola(r * s, r * s * 0.8, r * s, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.25 }), dx * s, dy * s, 0));
    g.position.set(x, y, z); root.add(g); gs.push(g);
  }
  return gs;
}

// chão liso (disco grande) com uma variação suave de tom
export function chaoLiso(THREE, kit, root, cor = 0x79b85a, raio = 90) {
  const g = new THREE.CircleGeometry(raio, 96); const c = [], p = new THREE.Vector3(), a = new THREE.Color(cor), b = a.clone().offsetHSL(0, 0, -0.06);
  for (let i = 0; i < g.attributes.position.count; i++) { p.fromBufferAttribute(g.attributes.position, i); const k = 0.5 + 0.5 * Math.sin(p.x * 0.35) * Math.cos(p.y * 0.3); const cc = a.clone().lerp(b, k); c.push(cc.r, cc.g, cc.b); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; root.add(m); return m;
}

// árvore lisa de copa redonda
export function arvoreLisa(THREE, kit, root, x, z, esc = 1, folhas = [0x5aa845, 0x4f9a3c, 0x67b650]) {
  const { bola, cil, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(cil(0.22 * esc, 0.32 * esc, 2.6 * esc, 0x8a5a36), 0, 1.3 * esc, 0));
  g.add(em(cil(0.08 * esc, 0.12 * esc, 1.2 * esc, 0x7a4a2a), -0.45 * esc, 2.6 * esc, 0.1 * esc, 0, 0, 0.7)); g.add(em(cil(0.08 * esc, 0.12 * esc, 1.1 * esc, 0x7a4a2a), 0.45 * esc, 2.7 * esc, -0.1 * esc, 0, 0, -0.7));
  g.add(em(bola(1.35 * esc, 1.15 * esc, 1.35 * esc, new THREE.Color(folhas[0]).multiplyScalar(0.6).getHex()), 0, 3.3 * esc, 0));
  const rr = kit.rng(Math.round(x * 13 + z * 7) + 99);
  for (let i = 0; i < 16; i++) { const a = rr() * 6.28, h = 2.6 + rr() * 1.9, rad = 0.7 + rr() * 0.9, r = 0.5 + rr() * 0.55;
    const c = new THREE.Color(folhas[i % folhas.length]).offsetHSL((rr() - 0.5) * 0.03, 0, (rr() - 0.5) * 0.08);
    g.add(em(bola(r * esc, r * esc * 0.85, r * esc, c.getHex()), Math.cos(a) * rad * esc, h * esc, Math.sin(a) * rad * esc)); }
  g.position.set(x, 0, z); root.add(g); return g;
}

// arbustos redondos e florzinhas
export function arbustos(THREE, kit, root, lista, cor = 0x4f9a3c) {
  const { bola, em } = pecas(THREE, kit);
  for (const [x, z, s] of lista) { root.add(em(bola(0.7 * s, 0.55 * s, 0.7 * s, cor), x, 0.3 * s, z)); root.add(em(bola(0.45 * s, 0.4 * s, 0.45 * s, 0x5fae45), x + 0.5 * s, 0.25 * s, z + 0.2 * s)); }
}
export function florzinhas(THREE, kit, root, n, { x0 = -6, x1 = 6, z0 = -4, z1 = 6, evitar = null, semente = 3 } = {}) {
  const { bola, cil, em } = pecas(THREE, kit); const r = kit.rng(semente); const cores = [0xffb3c8, 0xfff0a0, 0xffffff, 0xc8b8ff, 0xffc890];
  for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0); if (evitar && evitar(x, z)) continue;
    root.add(em(cil(0.012, 0.012, 0.22, 0x3f8f35), x, 0.11, z)); root.add(em(bola(0.06, 0.05, 0.06, cores[i % 5], { emissive: cores[i % 5], emissiveIntensity: 0.1 }), x, 0.23, z)); }
}

// banco liso (assento no topo em y = 0.62)
export function banco(THREE, kit, root, x, z, larg = 3.4, ry = 0, cor = 0xc8864a) {
  const { rb, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(rb(larg, 0.16, 0.9, cor, 0.07), 0, 0.54, 0));
  g.add(em(rb(larg, 0.7, 0.14, cor, 0.07), 0, 1.05, -0.45, -0.12));
  for (const sx of [-1, 1]) g.add(em(rb(0.16, 0.5, 0.75, 0x6a5a5a, 0.06), sx * (larg / 2 - 0.3), 0.25, 0));
  g.position.set(x, 0, z); g.rotation.y = ry; root.add(g); return g;
}

// prédio da escola (19/dez v2): reboco texturizado, telhado de telhas, base de pedra, janelas com moldura/divisória/peitoril,
// porta com batente e degraus, placa, luminárias e mastro com bandeira
export function escolaLisa(THREE, kit, root, x, z, ry = 0) {
  const { rb, bola, cil, em } = pecas(THREE, kit); const g = new THREE.Group();
  const parede = new THREE.Mesh(new THREE.BoxGeometry(18, 6, 4.4), matTex(THREE, "reboco", [6, 2], { corTex: "#ecd3a6" })); parede.position.set(0, 3, 0); parede.castShadow = parede.receiveShadow = true; g.add(parede);
  g.add(em(rb(18.3, 0.9, 4.7, 0x9a8a78, 0.08), 0, 0.45, 0));                               // base de pedra
  g.add(em(rb(18.6, 0.35, 4.9, 0xf4ead8, 0.06), 0, 6.05, 0));                               // cornija clara
  const telhado = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 19.4, 3, 1, false), matTex(THREE, "telha", [10, 2]));
  telhado.rotation.z = Math.PI / 2; telhado.rotation.x = Math.PI / 6; telhado.scale.set(1, 1, 0.75); telhado.position.set(0, 7.0, 0); telhado.castShadow = true; g.add(telhado);
  for (let i = -3; i <= 3; i++) for (const yy of [2.0, 4.4]) { if (i === 0 && yy === 2.0) continue;
    const w = new THREE.Group();
    w.add(em(rb(1.9, 1.7, 0.16, 0xf8f6f0, 0.04), 0, 0, 0));
    w.add(em(rb(1.6, 1.4, 0.06, 0x8ec4e4, 0.02, { emissive: 0x2a5a7a, emissiveIntensity: 0.18, roughness: 0.15, metalness: 0.2 }), 0, 0, 0.06));
    w.add(em(rb(0.08, 1.4, 0.1, 0xf8f6f0, 0.02), 0, 0, 0.1)); w.add(em(rb(1.6, 0.08, 0.1, 0xf8f6f0, 0.02), 0, 0.1, 0.1));
    w.add(em(rb(2.1, 0.14, 0.34, 0xe8e2d4, 0.04), 0, -0.92, 0.12));
    w.position.set(i * 2.5, yy, 2.22); g.add(w); }
  g.add(em(rb(2.6, 3.4, 0.2, 0xf8f6f0, 0.06), 0, 1.7, 2.22)); g.add(em(rb(2.2, 3.1, 0.12, 0x3f78b0, 0.08), 0, 1.6, 2.3));
  g.add(em(rb(0.06, 2.8, 0.06, 0x2f5f90, 0.02), 0, 1.6, 2.38)); g.add(em(bola(0.07, 0.07, 0.05, 0xe8c04a, { metalness: 0.6, roughness: 0.3 }), 0.25, 1.6, 2.4));
  for (let k = 0; k < 3; k++) g.add(em(rb(3.4 - k * 0.3, 0.18, 0.6, 0xc8c0b0, 0.04), 0, 0.09 + k * 0.18, 2.7 - k * 0.25));
  g.add(em(rb(4.2, 0.8, 0.12, 0x2f5f90, 0.08), 0, 3.6, 2.26)); g.add(em(rb(3.9, 0.6, 0.05, 0xf4ead8, 0.06), 0, 3.6, 2.33));
  for (const sx of [-1.6, 1.6]) { g.add(em(cil(0.12, 0.12, 0.3, 0x2a2e36), sx, 3.0, 2.35, Math.PI / 2)); g.add(em(bola(0.16, 0.2, 0.16, 0xfff0d0, { emissive: 0xffd8a0, emissiveIntensity: 0.4 }), sx, 2.85, 2.5)); }
  const relogio = em(cil(0.55, 0.55, 0.1, 0xffffff), 0, 6.9, 2.3, Math.PI / 2); g.add(relogio); g.add(em(cil(0.6, 0.6, 0.06, 0x2a2e36), 0, 6.9, 2.26, Math.PI / 2));
  // mastro com bandeira
  g.add(em(cil(0.06, 0.08, 9, 0xd8dce4, { metalness: 0.6, roughness: 0.3 }), 10.6, 4.5, 3.2)); const band = em(rb(1.6, 1.0, 0.03, 0x3f78b0, 0.02), 11.45, 8.3, 3.2); g.add(band); g.userData.bandeira = band;
  g.position.set(x, 0, z); g.rotation.y = ry; root.add(g); return g;
}

// luz de sol quente + céu (para cenas de dia)
export function luzDia(THREE, root, { sol = 2.0, hemi = 1.05, pos = [-6, 10, 8] } = {}) {
  root.add(new THREE.HemisphereLight(0xfff4e0, 0x7a8a5a, hemi));
  const l = new THREE.DirectionalLight(0xffe2b8, sol); l.position.set(...pos); l.castShadow = true;
  Object.assign(l.shadow.camera, { left: -10, right: 10, top: 10, bottom: -6, near: 1, far: 40 }); l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 6; l.shadow.bias = -0.0005; l.shadow.normalBias = 0.03;
  root.add(l);
  const pre = new THREE.DirectionalLight(0xd8e4ff, 0.5); pre.position.set(6, 4, 6); root.add(pre);
  return l;
}

// Bíblia azul (caixa lisa com cruz dourada)
export function biblia(THREE, kit, cor = 0x2f5aa8) {
  const { rb, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(rb(0.34, 0.44, 0.09, cor, 0.03)); g.add(em(rb(0.3, 0.4, 0.07, 0xf6f0e0, 0.02), 0.02, 0, 0));
  g.add(em(rb(0.04, 0.17, 0.012, 0xe8c04a, 0.005), 0, 0.04, 0.05)); g.add(em(rb(0.12, 0.04, 0.012, 0xe8c04a, 0.005), 0, 0.08, 0.05));
  return g;
}

// coração liso (extrudado e arredondado)
export function coracaoGeo(THREE, s = 1, prof = 0.35) {
  const sh = new THREE.Shape();
  sh.moveTo(0, -1.0 * s);
  sh.bezierCurveTo(-0.2 * s, -0.75 * s, -1.15 * s, -0.25 * s, -1.0 * s, 0.35 * s);
  sh.bezierCurveTo(-0.9 * s, 0.95 * s, -0.15 * s, 1.0 * s, 0, 0.45 * s);
  sh.bezierCurveTo(0.15 * s, 1.0 * s, 0.9 * s, 0.95 * s, 1.0 * s, 0.35 * s);
  sh.bezierCurveTo(1.15 * s, -0.25 * s, 0.2 * s, -0.75 * s, 0, -1.0 * s);
  const g = new THREE.ExtrudeGeometry(sh, { depth: prof * s, bevelEnabled: true, bevelSize: 0.12 * s, bevelThickness: 0.12 * s, bevelSegments: 6, curveSegments: 36 });
  g.center(); return { geo: g, shape: sh };
}

// ---------------- (19/dez) VIDA NO CENÁRIO: nada de plano parado sem nada acontecendo ----------------
// vaga-lumes / luzinhas: pontos brilhantes voando devagar numa caixa em volta de `centro`
export function vagalumes(THREE, kit, root, { n = 28, centro = [0, 1.6, 0], raio = [4, 1.4, 3], cor = 0xfff2a0, tam = 0.045, semente = 9 } = {}) {
  const r = kit.rng(semente);
  const geo = new THREE.SphereGeometry(1, 8, 6);
  const mat = new THREE.MeshBasicMaterial({ color: cor, toneMapped: false, transparent: true, opacity: 1 });
  const im = new THREE.InstancedMesh(geo, mat, n); im.frustumCulled = false; root.add(im);
  const S = Array.from({ length: n }, () => [r() * 6.28, r() * 6.28, r() * 6.28, 0.25 + r() * 0.35, r()]);
  const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Vector3();
  return { im, mat, atualizar(t, { forca = 1, junta = 0 } = {}) {
    for (let i = 0; i < n; i++) {
      const [a, b, c, v, k] = S[i];
      P.set(centro[0] + Math.sin(a + t * v) * raio[0] * (1 - 0.45 * junta), centro[1] + Math.sin(b + t * v * 1.3) * raio[1] * (1 - 0.3 * junta), centro[2] + Math.cos(c + t * v * 0.8) * raio[2] * (1 - 0.45 * junta));
      const pis = 0.45 + 0.55 * Math.max(0, Math.sin(t * (1.6 + k * 2.2) + i * 1.7));
      M.compose(P, Q, E.setScalar(tam * pis * (0.6 + 0.6 * forca))); im.setMatrixAt(i, M);
    }
    im.instanceMatrix.needsUpdate = true;
  } };
}
// bando de pássaros cruzando o céu (asas batendo), em loop
export function passaros(THREE, kit, root, { n = 5, y = 9, z = -18, de = -26, ate = 26, dur = 14, cor = 0x3a3440, esc = 1, off = 0 } = {}) {
  const { capsula, rb, em } = pecas(THREE, kit); const bs = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group(); g.add(em(capsula(0.1 * esc, 0.35 * esc, cor), 0, 0, 0, 0, 0, Math.PI / 2));
    const a1 = rb(0.7 * esc, 0.04, 0.24 * esc, cor, 0.02), a2 = rb(0.7 * esc, 0.04, 0.24 * esc, cor, 0.02); a1.geometry.translate(0.35 * esc, 0, 0); a2.geometry.translate(-0.35 * esc, 0, 0);
    const w1 = new THREE.Group(), w2 = new THREE.Group(); w1.add(a1); w2.add(a2); w1.rotation.y = Math.PI / 2; w2.rotation.y = Math.PI / 2; g.add(w1, w2);
    root.add(g); bs.push({ g, w1, w2, dx: (i % 3) * 1.3 - i * 0.6, dy: (i % 2) * 0.8 + i * 0.25, f: i * 1.3 });
  }
  return { atualizar(t) { const u = (((t + off) / dur) % 1 + 1) % 1;
    bs.forEach((b) => { b.g.position.set(de + (ate - de) * u + b.dx, y + b.dy + Math.sin(t * 1.2 + b.f) * 0.3, z + b.dx * 0.4);
      const bate = Math.sin(t * 9 + b.f) * 0.7; b.w1.rotation.z = bate; b.w2.rotation.z = -bate; }); } };
}
// folhas caindo devagar, balançando, de uma copa
export function folhasCaindo(THREE, kit, root, { centro = [0, 4, 0], n = 8, cor = 0x6ab84f, raio = 1.5, altura = 4, semente = 5 } = {}) {
  const r = kit.rng(semente); const fs = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: i % 2 ? cor : 0xb8c84a, roughness: 0.8 }));
    m.scale.set(0.1, 0.025, 0.07); root.add(m); fs.push({ m, x: (r() - 0.5) * raio * 2, z: (r() - 0.5) * raio * 2, o: r() * 10, v: 0.18 + r() * 0.1 }); }
  return { atualizar(t) { fs.forEach((f) => { const u = ((t * f.v + f.o) % 1);
    f.m.position.set(centro[0] + f.x + Math.sin(t * 1.6 + f.o) * 0.5, centro[1] - u * altura, centro[2] + f.z + Math.cos(t * 1.2 + f.o) * 0.3);
    f.m.rotation.set(Math.sin(t * 3 + f.o) * 0.8, t + f.o, Math.cos(t * 2.4 + f.o) * 0.8); }); } };
}
// borboletinhas coloridas voando em volta de um ponto
export function borboletas(THREE, kit, root, { n = 3, centro = [0, 1, 2], raio = 2.5, cores = [0xffd24a, 0xff9ac8, 0x9ad8ff] } = {}) {
  const bs = [];
  for (let i = 0; i < n; i++) { const g = new THREE.Group(); const geo = new THREE.CircleGeometry(0.11, 10); geo.translate(0.11, 0, 0);
    const mat = new THREE.MeshStandardMaterial({ color: cores[i % cores.length], side: THREE.DoubleSide, emissive: cores[i % cores.length], emissiveIntensity: 0.2 });
    const a1 = new THREE.Mesh(geo, mat), a2 = new THREE.Mesh(geo, mat); a2.rotation.y = Math.PI; g.add(a1, a2); root.add(g); bs.push({ g, a1, a2, f: i * 2.1 }); }
  return { atualizar(t) { bs.forEach((b, i) => { const a = b.f + t * (0.35 + i * 0.07);
    b.g.position.set(centro[0] + Math.cos(a) * raio, centro[1] + 0.5 * Math.sin(t * 1.7 + i) + 0.3, centro[2] + Math.sin(a) * raio * 0.6); b.g.rotation.y = -a;
    const bate = 0.3 + 1.0 * Math.abs(Math.sin(t * 10 + i)); b.a1.rotation.y = -bate; b.a2.rotation.y = Math.PI + bate; }); } };
}
// nuvens que andam devagar (lista vinda de nuvens())
export function andarNuvens(gs, t, v = 0.35) { gs.forEach((g, i) => { if (g.userData.x0 === undefined) g.userData.x0 = g.position.x; g.position.x = g.userData.x0 + ((t * v * (0.7 + 0.15 * i)) % 30) - 8; }); }

// ---------------- (19/dez) GRÁFICOS MAIS RICOS (pedido do usuário: "não parecer infantil ou simples demais") ----------------
// Texturas procedurais em canvas (repetidas): dão material de verdade ao chão, paredes, madeira, areia e telhado.
const _texCache = {};
function _ruido(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
export function textura(THREE, tipo, rep = [8, 8], cor = null) {
  const chave = tipo + rep.join("x") + (cor ?? "");
  if (_texCache[chave]) return _texCache[chave];
  const N = 512, cv = document.createElement("canvas"); cv.width = cv.height = N; const g = cv.getContext("2d"); const r = _ruido(tipo.length * 977 + 13);
  const base = (c) => { g.fillStyle = c; g.fillRect(0, 0, N, N); };
  const manchas = (n, cores, rmin, rmax, a = 0.18) => { for (let i = 0; i < n; i++) { const x = r() * N, y = r() * N, rr = rmin + r() * (rmax - rmin);
    const gr = g.createRadialGradient(x, y, 0, x, y, rr); const c = cores[i % cores.length]; gr.addColorStop(0, c.replace("A", a)); gr.addColorStop(1, c.replace("A", 0)); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); } };
  if (tipo === "grama") {
    base(cor || "#5f9a45"); manchas(60, ["rgba(40,80,30,A)", "rgba(120,170,70,A)", "rgba(90,130,50,A)"], 20, 80, 0.35);
    for (let i = 0; i < 5000; i++) { const x = r() * N, y = r() * N, h = 3 + r() * 7; g.strokeStyle = r() < 0.5 ? "rgba(40,90,30,0.55)" : "rgba(150,200,90,0.45)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 3, y - h); g.stroke(); }
  } else if (tipo === "pedra") {
    base("#cfc4b0"); const L = 64;
    for (let y = 0; y < N; y += L) for (let x = (y / L) % 2 ? -L / 2 : 0; x < N; x += L) {
      const v = 190 + Math.floor(r() * 40); g.fillStyle = `rgb(${v},${v - 8},${v - 22})`; g.beginPath(); g.roundRect(x + 3, y + 3, L - 6, L - 6, 10); g.fill();
      for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(120,100,80,${0.08 + r() * 0.1})`; g.beginPath(); g.arc(x + r() * L, y + r() * L, 2 + r() * 6, 0, 7); g.fill(); } }
  } else if (tipo === "reboco") {
    base(cor || "#e9d2a8"); manchas(50, ["rgba(180,140,90,A)", "rgba(255,245,220,A)", "rgba(150,120,80,A)"], 10, 40, 0.08);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "90,70,40" : "255,250,235"},${0.05 + r() * 0.08})`; g.fillRect(r() * N, r() * N, 1.5, 1.5); }
  } else if (tipo === "madeira") {
    base(cor || "#b07a4a"); const L = 64;
    for (let y = 0; y < N; y += L) { const v = r() * 30 - 15; g.fillStyle = `rgba(${v > 0 ? "255,220,170" : "60,30,10"},${Math.abs(v) / 120})`; g.fillRect(0, y, N, L);
      g.fillStyle = "rgba(50,25,10,0.45)"; g.fillRect(0, y, N, 2); const cx = r() * N; g.fillRect(cx, y, 2, L);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(70,40,15,${0.08 + r() * 0.12})`; g.lineWidth = 1; g.beginPath(); const yy = y + 4 + r() * (L - 8); g.moveTo(0, yy); g.bezierCurveTo(N * 0.3, yy + (r() - 0.5) * 8, N * 0.6, yy + (r() - 0.5) * 8, N, yy); g.stroke(); } }
  } else if (tipo === "areia") {
    base(cor || "#dcc08e"); manchas(60, ["rgba(170,130,80,A)", "rgba(250,230,190,A)"], 30, 110, 0.3);
    for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(160,120,70,0.12)"; g.lineWidth = 2; g.beginPath(); const y = r() * N; g.moveTo(0, y); for (let x = 0; x <= N; x += 32) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 6); g.stroke(); }
    for (let i = 0; i < 7000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,90,50" : "255,245,220"},${0.1 + r() * 0.12})`; g.fillRect(r() * N, r() * N, 1.5, 1.5); }
  } else if (tipo === "telha") {
    base("#b8553a"); const W = 64, H = 40;
    for (let y = 0; y < N; y += H) for (let x = (y / H) % 2 ? -W / 2 : 0; x < N; x += W) { const v = r() * 30; const gr = g.createLinearGradient(0, y, 0, y + H); gr.addColorStop(0, `rgb(${200 + v},${100 + v * 0.5},${70})`); gr.addColorStop(1, `rgb(${140 + v},${60},${40})`);
      g.fillStyle = gr; g.beginPath(); g.roundRect(x + 2, y + 2, W - 4, H - 2, 14); g.fill(); }
  } else if (tipo === "papel") { // papel de parede com estrelinhas (quarto do bebê)
    base(cor || "#e8d8f0"); for (let y = 0; y < N; y += 64) for (let x = ((y / 64) % 2) * 32; x < N; x += 64) { g.fillStyle = "rgba(255,255,255,0.7)"; g.font = "28px sans-serif"; g.fillText("★", x + 8, y + 40); }
    for (let x = 0; x < N; x += 128) { g.fillStyle = "rgba(200,180,220,0.35)"; g.fillRect(x, 0, 6, N); }
  }
  const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(rep[0], rep[1]); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  _texCache[chave] = tx; return tx;
}
export function matTex(THREE, tipo, rep, extra = {}) { return new THREE.MeshStandardMaterial({ map: textura(THREE, tipo, rep, extra.corTex), roughness: extra.roughness ?? 0.9, color: extra.color ?? 0xffffff }); }
// chão com textura (substitui o chaoLiso nas cenas novas)
export function chaoTex(THREE, root, tipo = "grama", raio = 90, rep = 60) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(raio, 96), matTex(THREE, tipo, [rep, rep])); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; root.add(m); return m;
}
// céu de dia com sol e brilho no horizonte (mais "cinema", menos chapado)
export function ceuSol(THREE, root, { baixo = [0.96, 0.86, 0.74], alto = [0.32, 0.55, 0.88], sol = [-0.45, 0.32, -0.83], corSol = [1.0, 0.92, 0.75] } = {}) {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { a: { value: new THREE.Vector3(...baixo) }, b: { value: new THREE.Vector3(...alto) }, s: { value: new THREE.Vector3(...sol).normalize() }, cs: { value: new THREE.Vector3(...corSol) } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 a; uniform vec3 b; uniform vec3 s; uniform vec3 cs; varying vec3 d; void main(){ float y = d.y; vec3 c = mix(a, b, smoothstep(-0.02, 0.6, y)); float k = max(dot(d, s), 0.0); c += cs * (pow(k, 400.0) * 1.2 + pow(k, 12.0) * 0.35 + pow(k, 3.0) * 0.08); c = mix(c, a * 1.04, smoothstep(0.12, 0.0, abs(y)) * 0.5); gl_FragColor = vec4(c, 1.); }" });
  const s = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 24), m); s.renderOrder = -10; root.add(s); return s;
}
// luz de dia "de cinema": sol quente com sombra macia, contraluz fria recortando, ambiente mais baixo
export function luzCinema(THREE, root, { sol = 2.6, pos = [-8, 9, 7], hemi = 0.75, contra = 1.1, corSol = 0xffdcb0 } = {}) {
  root.add(new THREE.HemisphereLight(0xdfe8ff, 0x6a6048, hemi));
  const l = new THREE.DirectionalLight(corSol, sol); l.position.set(...pos); l.castShadow = true;
  Object.assign(l.shadow.camera, { left: -14, right: 14, top: 14, bottom: -8, near: 1, far: 50 }); l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004; l.shadow.normalBias = 0.03; root.add(l);
  const c = new THREE.DirectionalLight(0xbcd0ff, contra); c.position.set(6, 6, -9); root.add(c);
  const p = new THREE.DirectionalLight(0xfff0e0, 0.35); p.position.set(4, 3, 9); root.add(p);
  return l;
}
// postes de luz, cerca e lixeira (vida urbana)
export function poste(THREE, kit, root, x, z, acesa = false) {
  const { cil, bola, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(cil(0.08, 0.12, 4.2, 0x3a3f48, { metalness: 0.5, roughness: 0.45 }), 0, 2.1, 0)); g.add(em(cil(0.2, 0.2, 0.2, 0x2a2e36), 0, 0.1, 0));
  g.add(em(bola(0.32, 0.38, 0.32, 0xfff2d0, acesa ? { emissive: 0xffd8a0, emissiveIntensity: 1.4 } : { roughness: 0.3 }), 0, 4.45, 0)); g.add(em(cil(0.05, 0.36, 0.18, 0x2a2e36), 0, 4.8, 0));
  g.position.set(x, 0, z); root.add(g); return g;
}
export function cerca(THREE, kit, root, x0, x1, z, cor = 0xf2efe8) {
  const { rb, em } = pecas(THREE, kit); const g = new THREE.Group();
  for (let x = x0; x <= x1; x += 0.7) g.add(em(rb(0.14, 1.1, 0.1, cor, 0.05), x, 0.55, 0));
  g.add(em(rb(x1 - x0 + 0.3, 0.1, 0.08, cor, 0.03), (x0 + x1) / 2, 0.85, 0.06)); g.add(em(rb(x1 - x0 + 0.3, 0.1, 0.08, cor, 0.03), (x0 + x1) / 2, 0.4, 0.06));
  g.position.z = z; root.add(g); return g;
}
