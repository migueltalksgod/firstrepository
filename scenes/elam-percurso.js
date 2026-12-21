// ELAM 10 (farol v3, 23/dez): "I see all of it" — refeito do zero. Começa na janela do carro (o Elam lá dentro, o carro
// andando), a câmera se afasta e sobe como um DRONE até mostrar o MAPA INTEIRO: a estrada cheia de curvas (como um mapa de
// circuito de jogo de corrida: grampos, "S", retas curtas) cortando a floresta, da cidadezinha (casas com janelas acesas)
// até o acampamento na beira do lago. A pista inteira vai acendendo AMARELA a partir do carro, pros dois lados (Deus vê tudo).
import { carro } from "./_elam-carro.js";
import { pecas } from "./_redondo.js";
import { ESTILO_NOITE } from "./_elam-mundos.js";

export const perfil = { id: "elam-percurso", nome: "O mapa inteiro: da janela do Elam até a estrada cheia de curvas toda brilhando", tipo: "acao" };
export function sons(m, c) { return [{ som: "floresta-noite", t: c.inicio, vol: 0.4 }]; }
export function expressoes() { return [{ t: 0, expr: "pensativo" }]; }

// o traçado (x, z): sai da cidade (sul) e chega no acampamento do lago (norte), cheio de curvas
const TRACADO = [[-96, -262], [-40, -266], [20, -262], [72, -250], [108, -226], [112, -196], [86, -180], [52, -188], [26, -204], [0, -200], [-14, -178],
  [-2, -156], [-26, -140], [-12, -118], [-40, -100], [-84, -96], [-116, -74], [-124, -36], [-100, -14], [-64, -26], [-40, -50], [-8, -56], [30, -44],
  [70, -56], [108, -48], [122, -14], [104, 18], [60, 22], [24, 12], [-10, 24], [-24, 52], [-6, 78], [32, 76], [64, 86], [84, 112], [70, 142], [30, 148],
  [-14, 132], [-52, 118], [-92, 128], [-112, 160], [-96, 192], [-56, 200], [-20, 186], [14, 200], [40, 226], [30, 252], [-4, 262]];
const VEL = 11, LAR = 7.5;

export function construir(THREE, kit) {
  const { rb, bola, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const r = kit.rng(1010);
  const curva = new THREE.CatmullRomCurve3(TRACADO.map(([x, z]) => v3(x, 0, z)), false, "catmullrom", 0.5);
  const LEN = curva.getLength();

  // ---- céu (esfera que cobre o drone lá em cima), estrelas, lua ----
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(620, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "varying vec3 vP; void main(){ float h = clamp(vP.y*1.2+0.35, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.10,0.12,0.26), vec3(0.02,0.03,0.10), h), 1.0); }" }));
  ceu.position.set(0, 380, 0); ceu.renderOrder = -10; root.add(ceu);
  const n = 2200, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, y = 0.05 + r() * 0.95, rr = Math.sqrt(1 - y * y); pos.set([Math.cos(th) * rr * 580, 380 + y * 580, Math.sin(th) * rr * 580], i * 3); }
  const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  root.add(new THREE.Points(eg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.9, depthWrite: false, fog: false })));
  const lua = new THREE.Mesh(new THREE.SphereGeometry(16, 32, 20), new THREE.MeshBasicMaterial({ color: 0xfff6dc, fog: false })); lua.position.set(-260, 420, 330); root.add(lua);

  // ---- chão, morros ----
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(1300, 1300), new THREE.MeshStandardMaterial({ color: 0x22402a, roughness: 1 }));
  chao.rotation.x = -Math.PI / 2; chao.position.y = -0.05; chao.receiveShadow = true; root.add(chao);
  const morroMat = new THREE.MeshStandardMaterial({ color: 0x1a3524, roughness: 1 });
  for (const [x, z, sx, sy, sz] of [[-250, -120, 90, 40, 140], [260, 60, 100, 46, 160], [-240, 200, 80, 34, 110], [240, -260, 90, 30, 100], [0, 410, 220, 50, 90], [0, -430, 220, 44, 90]]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), morroMat); m.scale.set(sx, sy, sz); m.position.set(x, -sy * 0.35, z); root.add(m);
  }

  // ---- a estrada: faixa contínua seguindo a curva (acostamento, asfalto, bordas brancas, faixa central tracejada) ----
  const NS = 1400, amostras = [];
  for (let i = 0; i <= NS; i++) { const u = i / NS; amostras.push({ p: curva.getPointAt(u), t: curva.getTangentAt(u), s: u * LEN }); }
  let camada = 0;
  function fita(larg, desl, y, mat, filtro) {
    camada++; mat.polygonOffset = true; mat.polygonOffsetFactor = -camada; mat.polygonOffsetUnits = -camada * 4;
    const P = [], S = [], I = [];
    amostras.forEach(({ p, t, s }, i) => {
      const nx = -t.z, nz = t.x;
      for (const k of [-1, 1]) P.push(p.x + nx * (desl + k * larg / 2), y, p.z + nz * (desl + k * larg / 2));
      S.push(s, s);
      if (i > 0 && (!filtro || filtro(i))) { const a = (i - 1) * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("s", new THREE.Float32BufferAttribute(S, 1)); g.setIndex(I); g.computeVertexNormals();
    mat.side = THREE.DoubleSide;
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; root.add(m); return m;
  }
  fita(LAR * 2 + 3, 0, 0.02, new THREE.MeshStandardMaterial({ color: 0x3a3a32, roughness: 1 }));
  fita(LAR * 2, 0, 0.05, new THREE.MeshStandardMaterial({ color: 0x26282e, roughness: 0.85 }));
  for (const sd of [-1, 1]) fita(0.4, sd * (LAR - 0.5), 0.07, new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.6 }));
  fita(0.3, 0, 0.07, new THREE.MeshStandardMaterial({ color: 0xf2c84a, emissive: 0x3a2a08, roughness: 0.5 }), (i) => Math.floor(i / 3) % 2 === 0);

  // ---- a pista ACENDENDO amarela a partir do carro (acende onde |s - carro| < revela) ----
  const U = { carro: { value: 0 }, revela: { value: 0 }, op: { value: 0 } };
  const brilho = (larg, y, forca) => fita(larg, 0, y, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: "attribute float s; varying float vS; void main(){ vS = s; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: `uniform float carro; uniform float revela; uniform float op; varying float vS;
      void main(){ float d = abs(vS - carro); if (d > revela) discard; float frente = smoothstep(revela - 40.0, revela, d);
        gl_FragColor = vec4(vec3(1.0, 0.78, 0.18) * (1.0 + 0.8 * frente), op * ${forca.toFixed(2)}); }` }));
  brilho(LAR * 2 + 1, 0.12, 0.7);   // a pista em si, amarela
  brilho(LAR * 2 + 14, 0.1, 0.12);   // um halo largo em volta, pra ler de longe

  // ---- floresta: pinheiros (instanciados), longe da estrada, do lago e da cidade ----
  const LAGO = v3(-6, 0, 292), CIDADE = v3(-118, 0, -282);
  const perto = (x, z, lim) => { for (let i = 0; i <= NS; i += 4) { const p = amostras[i].p; if ((p.x - x) ** 2 + (p.z - z) ** 2 < lim * lim) return true; } return false; };
  const arvs = [];
  for (let k = 0; arvs.length < 2600 && k < 20000; k++) {
    const x = (r() - 0.5) * 520, z = (r() - 0.5) * 760;
    if (((x - LAGO.x) / 70) ** 2 + ((z - LAGO.z) / 42) ** 2 < 1) continue;
    if (Math.hypot(x - CIDADE.x, z - CIDADE.z) < 40) continue;
    if (Math.hypot(x + 30, z - 278) < 46) continue; // o acampamento
    if (perto(x, z, 15)) continue;
    arvs.push([x, z, 1.4 + r() * 2.2, r() * 6]);
  }
  const verdes = [0x2a5e40, 0x316846, 0x24523a, 0x3a7048];
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S3 = new THREE.Vector3(), PP = new THREE.Vector3(), cor = new THREE.Color();
  const tronco = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.25, 0.32, 1.6, 6), new THREE.MeshStandardMaterial({ color: 0x3a2a20 }), arvs.length);
  const cones = [0, 1, 2].map((k) => new THREE.InstancedMesh(new THREE.ConeGeometry(1.6 - k * 0.38, 2.2, 9), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), arvs.length));
  arvs.forEach(([x, z, e, rot], i) => {
    Q.setFromAxisAngle(v3(0, 1, 0), rot); S3.setScalar(e);
    tronco.setMatrixAt(i, M4.compose(PP.set(x, 0.8 * e, z), Q, S3));
    cor.setHex(verdes[i % 4]);
    cones.forEach((c, k) => { c.setMatrixAt(i, M4.compose(PP.set(x, (2.2 + k * 1.25) * e, z), Q, S3)); c.setColorAt(i, cor); });
  });
  root.add(tronco, ...cones);

  // ---- a cidadezinha (casas com janelas acesas) no começo e o ACAMPAMENTO na beira do lago no fim ----
  const janela = new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffc060, emissiveIntensity: 2.2 });
  const casa = (x, z, ry, corP, corT, w = 8) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    g.add(em(rb(w, w * 0.68, w * 0.88, corP, 0.4), 0, w * 0.34, 0));
    const tel = new THREE.Mesh(new THREE.ConeGeometry(w * 0.8, w * 0.42, 4), new THREE.MeshStandardMaterial({ color: corT, roughness: 0.9 })); tel.position.y = w * 0.9; tel.rotation.y = Math.PI / 4; g.add(tel);
    for (const jx of [-w / 4, w / 4]) { const j = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.16, w * 0.16), janela); j.position.set(jx, w * 0.38, w * 0.445); g.add(j); }
  };
  [[-132, -270, 0.3], [-112, -300, -0.2], [-140, -298, 0.6], [-100, -262, 0.1], [-150, -260, -0.5], [-122, -248, 0.9]].forEach(([x, z, ry], i) => casa(x, z, ry, [0xd8c8a8, 0xc8b8d8, 0xe0d0b8][i % 3], [0x8a3a2a, 0x4a4a5a][i % 2]));
  for (let i = 0; i < 5; i++) { const l = new THREE.PointLight(0xffc070, 60, 50, 1.5); l.position.set(CIDADE.x + (r() - 0.5) * 50, 8, CIDADE.z + (r() - 0.5) * 50); root.add(l); }
  const lago = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: 0x1a3a6a, roughness: 0.08, metalness: 0.6, emissive: 0x0a1a3a }));
  lago.rotation.x = -Math.PI / 2; lago.scale.set(64, 38, 1); lago.position.set(LAGO.x, 0.03, LAGO.z); root.add(lago);
  const reflexo = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: 0.35, fog: false })); reflexo.rotation.x = -Math.PI / 2; reflexo.scale.set(8, 3, 1); reflexo.position.set(LAGO.x - 18, 0.06, LAGO.z + 10); root.add(reflexo);
  for (const [x, z, ry] of [[-58, 262, 0.4], [-64, 282, 0.2], [-46, 300, -0.2], [-12, 270, -0.6], [-28, 304, -0.3]]) casa(x, z, ry, 0x7a5232, 0x4a3020, 6);
  const fogueira = em(bola(2.2, 1.6, 2.2, 0xff8a30, { emissive: 0xff7020, emissiveIntensity: 3 }), -34, 0.8, 282); root.add(fogueira);
  const luzFog = new THREE.PointLight(0xff9a40, 90, 60, 1.6); luzFog.position.set(-34, 5, 282); root.add(luzFog);

  // ---- o carro andando na pista (com o Elam no banco de trás) ----
  const C = carro(THREE, kit, { interior: true });
  const carroG = new THREE.Group(); carroG.add(C.root); root.add(carroG);
  const rostoLuz = new THREE.PointLight(0xffd8b0, 5, 8, 1.5); rostoLuz.position.set(-4.5, 3.6, -1.2); carroG.add(rostoLuz);
  root.add(new THREE.HemisphereLight(0x9aaae8, 0x3a4a3a, 2.4));
  const luar = new THREE.DirectionalLight(0xaabfff, 2.6); luar.position.set(-200, 300, 200); root.add(luar);
  const S0 = LEN * 0.44; // onde o carro está quando a cena começa (meio do caminho)

  let C0 = { inicio: 0, fim: 5 };
  function carroEm(t) {
    const s = S0 + VEL * Math.max(0, t - C0.inicio), u = Math.min(0.999, s / LEN);
    const p = curva.getPointAt(u), tg = curva.getTangentAt(u);
    return { s, p, ang: Math.atan2(tg.x, tg.z) };
  }
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const D = Math.max(1, C0.fim - C0.inicio), u = kit.clamp01((t - C0.inicio) / D);
    const c = carroEm(t);
    carroG.position.set(c.p.x, Math.sin(t * 7.3) * 0.015, c.p.z); carroG.rotation.y = c.ang;
    C.rodas.forEach((w) => (w.rotation.x = t * VEL / 1.1));
    C.farois.forEach((f) => (f.intensity = 900));
    U.carro.value = c.s; U.revela.value = 8 + LEN * kit.smooth(0.22, 0.92, u); U.op.value = kit.smooth(0.15, 0.35, u) * (0.92 + 0.08 * Math.sin(t * 3));
    reflexo.material.opacity = 0.3 + 0.06 * Math.sin(t * 1.3);
    fogueira.scale.setScalar(1 + 0.08 * Math.sin(t * 11)); luzFog.intensity = 80 + 15 * Math.sin(t * 9);
    // o Elam no banco de trás do lado esquerdo, virado pra janela, pensativo
    const pos = v3(-1.45, 1.0 + carroG.position.y, -1.7).applyAxisAngle(v3(0, 1, 0), c.ang).add(v3(c.p.x, 0, c.p.z));
    return { miguel: { visivel: true, pos, rot: [0, -1.05 + c.ang, 0],
      pose: { bracos: { lx: -0.9, lz: 0.2, le: 0.6, rx: -0.25, rz: -0.12, re: 0.2, soUm: 1 }, lean: 0.12 },
      olhar: { yaw: 0.1 + Math.sin(t * 0.4) * 0.05, pitch: -0.32 } } };
  }
  const doCarro = (c, x, y, z) => v3(x, y, z).applyAxisAngle(v3(0, 1, 0), c.ang).add(v3(c.p.x, 0, c.p.z));
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim };
    const k1 = inicio + Math.min(1.8, (fim - inicio) * 0.3);
    // o drone final: o mapa inteiro de cima, levemente inclinado (como o mapa de um circuito)
    const dronePos = v3(0, 690, 130), droneAlvo = v3(0, 0, 12);
    return [
      // a janela: o Elam lá dentro olhando pra fora, o carro andando
      { inicio, fim: k1, fn: (tt, u) => { const c = carroEm(tt); return { pos: doCarro(c, -8.4 + 0.4 * u, 3.5, 1.6 - 0.4 * u), alvo: doCarro(c, -1.7, 3.2, -1.6), fov: 38 }; } },
      // sobe como um drone: o carro na estrada -> as curvas em volta -> o mapa inteiro acendendo
      { inicio: k1, fim, fn: (tt, u) => {
        const c = carroEm(tt);
        const p0 = doCarro(c, -8.0, 3.6, 1.2), a0 = doCarro(c, -1.7, 3.2, -1.6), meio = doCarro(c, -30, 55, -50);
        const pos = u < 0.35 ? p0.lerp(meio, kit.smooth(0, 0.35, u)) : meio.lerp(dronePos, kit.smooth(0.35, 1, u));
        const alvo = a0.lerp(v3(c.p.x, 0, c.p.z), kit.smooth(0, 0.3, u)).lerp(droneAlvo, kit.smooth(0.3, 1, u));
        return { pos, alvo, fov: 38 + 12 * kit.smooth(0, 1, u) };
      } },
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x10162e, densidade: 0.0007 }, ancoras: { centro: () => v3(0, 0, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
