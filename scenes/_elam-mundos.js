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
  for (const [dx, dy, dz, r, k] of [[0, 3.2, 0, 1.5, 0], [-1.0, 2.8, 0.3, 1.05, 1], [1.05, 2.9, -0.2, 1.1, 2], [0.2, 3.9, -0.3, 1.0, 1], [-0.3, 2.7, -0.9, 0.9, 2]])
    g.add(em(bola(r * esc, r * esc * 0.85, r * esc, folhas[k]), dx * esc, dy * esc, dz * esc));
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

// prédio da escola: bloco de cantos redondos, janelas, porta e telhado suave
export function escolaLisa(THREE, kit, root, x, z, ry = 0) {
  const { rb, bola, cil, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(rb(16, 5.2, 4, 0xf2d6a8, 0.4), 0, 2.6, 0));
  g.add(em(rb(16.6, 0.5, 4.6, 0xd8704a, 0.22), 0, 5.35, 0));
  for (let i = -3; i <= 3; i++) if (i !== 0) {
    g.add(em(rb(1.5, 1.4, 0.12, 0xffffff, 0.12), i * 2.2, 3.4, 2.02));
    g.add(em(rb(1.25, 1.15, 0.1, 0x9ad0f0, 0.1, { emissive: 0x3a6a8a, emissiveIntensity: 0.25 }), i * 2.2, 3.4, 2.07));
  }
  g.add(em(rb(2.0, 2.8, 0.15, 0x4a8ac8, 0.2), 0, 1.4, 2.02));
  g.add(em(bola(0.08, 0.08, 0.05, 0xf2c94a), 0.6, 1.4, 2.12));
  const relogio = em(cil(0.6, 0.6, 0.12, 0xffffff), 0, 4.4, 2.05, Math.PI / 2); g.add(relogio);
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
