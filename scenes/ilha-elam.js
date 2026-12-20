// Cenário do perfil novo "ELAM & GOD" (12/dez/2026, versão 2 pedida pelo usuário):
//  · um MUNDINHO REDONDO, verde e LISO (sem quadradinhos), flutuando no espaço;
//  · grama que BALANÇA no chão (tufos finos animados);
//  · SEM árvore; o Elam senta numa PEDRA pequena e lisa (topo do assento em y = 0.62, como o banco do Miguel);
//  · céu bem ESCURO: azul-escuro, preto e roxo, com estrelas;
//  · as MESMAS partículas amarelas flutuando da ilha antiga (vaga-lumes 0xffd27a);
//  · planetas bem lá no fundo.
// Mesma interface do ilha-flutuante: construir() -> { root, atualizar(t), ancoras, lugares, nevoa }

export const perfil = { id: "ilha-elam", nome: "Mundinho do Elam" };

export function construir(THREE, kit) {
  const { rng } = kit;
  const root = new THREE.Group();
  root.name = "ilha-elam";
  const r = rng(7272);
  // (12/dez) o moletom é roxo → céu AZUL estrelado (mesmos elementos). Opções: azul (padrão), azulclaro, azulnoite, roxo (antigo)
  const CEUS = {
    roxo: { baixo: "vec3(0.15,0.10,0.34)", meio: "vec3(0.20,0.12,0.43)", alto: "vec3(0.08,0.08,0.26)", neb: "vec3(0.31,0.15,0.50)", v1: "vec3(0.45,0.18,0.75)", v2: "vec3(0.2,0.3,0.95)", brilho: "vec3(0.5,0.4,0.9)", hemi: 0x8a80ff },
    azul: { baixo: "vec3(0.06,0.14,0.36)", meio: "vec3(0.08,0.18,0.46)", alto: "vec3(0.03,0.07,0.24)", neb: "vec3(0.10,0.24,0.52)", v1: "vec3(0.25,0.45,0.95)", v2: "vec3(0.35,0.7,1.0)", brilho: "vec3(0.6,0.8,1.0)", hemi: 0x7fa8ff },
    azulclaro: { baixo: "vec3(0.12,0.26,0.52)", meio: "vec3(0.16,0.34,0.64)", alto: "vec3(0.07,0.15,0.38)", neb: "vec3(0.2,0.4,0.72)", v1: "vec3(0.4,0.6,1.0)", v2: "vec3(0.5,0.8,1.0)", brilho: "vec3(0.7,0.85,1.0)", hemi: 0x8fb8ff },
    // (12/dez) mistura roxo + azul: dois gradientes. misto = roxo embaixo -> azul em cima; misto2 = diagonal (roxo à esquerda, azul à direita)
    misto: { baixo: "vec3(0.20,0.10,0.40)", meio: "vec3(0.15,0.13,0.46)", alto: "vec3(0.04,0.09,0.30)", neb: "vec3(0.28,0.16,0.52)", v1: "vec3(0.48,0.20,0.80)", v2: "vec3(0.25,0.5,1.0)", brilho: "vec3(0.6,0.6,1.0)", hemi: 0x8494ff },
    misto2: { baixo: "vec3(0.17,0.10,0.37)", meio: "vec3(0.21,0.12,0.45)", alto: "vec3(0.09,0.08,0.28)", neb: "vec3(0.30,0.15,0.50)", v1: "vec3(0.48,0.20,0.80)", v2: "vec3(0.25,0.5,1.0)", brilho: "vec3(0.6,0.6,1.0)", hemi: 0x8494ff,
      b2: "vec3(0.06,0.15,0.40)", m2: "vec3(0.08,0.19,0.50)", a2: "vec3(0.03,0.07,0.26)", eixo2: "vec3(-0.75,0.45,-0.2)" },
    // (12/dez) pedido: mais azul-escuro, preto e um pouco de roxo, com estrelas
    noite: { baixo: "vec3(0.07,0.07,0.20)", meio: "vec3(0.04,0.06,0.17)", alto: "vec3(0.01,0.015,0.06)", neb: "vec3(0.20,0.09,0.34)", v1: "vec3(0.42,0.16,0.70)", v2: "vec3(0.15,0.30,0.80)", brilho: "vec3(0.6,0.55,1.0)", hemi: 0x6f7fe0, mult: "0.55" },
    noite2: { baixo: "vec3(0.04,0.06,0.18)", meio: "vec3(0.03,0.05,0.15)", alto: "vec3(0.005,0.01,0.045)", neb: "vec3(0.14,0.08,0.28)", v1: "vec3(0.40,0.15,0.68)", v2: "vec3(0.12,0.25,0.75)", brilho: "vec3(0.6,0.55,1.0)", hemi: 0x6f7fe0,
      b2: "vec3(0.13,0.06,0.26)", m2: "vec3(0.09,0.05,0.20)", a2: "vec3(0.03,0.02,0.09)", eixo2: "vec3(-0.75,0.45,-0.2)", mult: "0.32", estrelas: 6000 }, // ✅ escolhido (12/dez): mais escuro e com mais estrelas
    noite3: { baixo: "vec3(0.05,0.06,0.18)", meio: "vec3(0.02,0.03,0.10)", alto: "vec3(0.0,0.0,0.02)", neb: "vec3(0.22,0.08,0.36)", v1: "vec3(0.55,0.2,0.85)", v2: "vec3(0.15,0.3,0.85)", brilho: "vec3(0.7,0.6,1.0)", hemi: 0x6f7fe0, mult: "0.45" },
    // (12/dez) 5 opções novas, bem diferentes entre si
    aurora: { baixo: "vec3(0.04,0.10,0.14)", meio: "vec3(0.02,0.06,0.12)", alto: "vec3(0.0,0.01,0.04)", neb: "vec3(0.05,0.35,0.25)", v1: "vec3(0.15,0.95,0.55)", v2: "vec3(0.2,0.7,0.95)", brilho: "vec3(0.5,1.0,0.8)", hemi: 0x7fd8c0,
      b2: "vec3(0.06,0.30,0.20)", m2: "vec3(0.05,0.22,0.18)", a2: "vec3(0.02,0.05,0.10)", eixo2: "vec3(-0.6,0.6,-0.5)", mult: "0.6", estrelas: 5000 },
    crepusculo: { baixo: "vec3(0.70,0.30,0.25)", meio: "vec3(0.40,0.13,0.38)", alto: "vec3(0.06,0.03,0.18)", neb: "vec3(0.50,0.18,0.40)", v1: "vec3(1.0,0.45,0.6)", v2: "vec3(1.0,0.65,0.35)", brilho: "vec3(1.0,0.75,0.6)", hemi: 0xffb39a, mult: "0.6", estrelas: 4000 },
    rosa: { baixo: "vec3(0.30,0.05,0.22)", meio: "vec3(0.36,0.07,0.32)", alto: "vec3(0.08,0.02,0.12)", neb: "vec3(0.65,0.15,0.48)", v1: "vec3(0.95,0.3,0.65)", v2: "vec3(0.55,0.3,0.95)", brilho: "vec3(1.0,0.6,0.9)", hemi: 0xff8fd0, mult: "0.5", estrelas: 5000 },
    oceano: { baixo: "vec3(0.03,0.30,0.34)", meio: "vec3(0.02,0.17,0.24)", alto: "vec3(0.0,0.03,0.08)", neb: "vec3(0.05,0.40,0.45)", v1: "vec3(0.2,0.85,0.85)", v2: "vec3(0.3,0.55,1.0)", brilho: "vec3(0.6,1.0,1.0)", hemi: 0x7fe0e0, mult: "0.55", estrelas: 5000 },
    ambar: { baixo: "vec3(0.45,0.24,0.06)", meio: "vec3(0.22,0.10,0.08)", alto: "vec3(0.04,0.03,0.06)", neb: "vec3(0.55,0.32,0.10)", v1: "vec3(1.0,0.72,0.3)", v2: "vec3(0.95,0.5,0.3)", brilho: "vec3(1.0,0.85,0.5)", hemi: 0xffc98a, mult: "0.5", estrelas: 5000 },
    // (12/dez) "suave": azul-índigo médio (não preto), estilo céu de estúdio; vai desfocado atrás do personagem (ELAM_LUZ = "suave")
    suave: { baixo: "vec3(0.20,0.25,0.62)", meio: "vec3(0.16,0.20,0.55)", alto: "vec3(0.08,0.10,0.34)", neb: "vec3(0.24,0.26,0.62)", v1: "vec3(0.40,0.38,0.85)", v2: "vec3(0.30,0.45,0.95)", brilho: "vec3(0.7,0.7,1.0)", hemi: 0xb8b8ff, mult: "0.55", estrelas: 4000 },
    // (13/dez) "classico": o MESMO degradê do céu do Miguel (ilha-flutuante) — violeta-índigo médio + névoa da mesma cor
    classico: { baixo: "vec3(0.05,0.04,0.16)", meio: "vec3(0.12,0.08,0.36)", alto: "vec3(0.06,0.07,0.28)", neb: "vec3(0.14,0.09,0.38)", v1: "vec3(0.45,0.18,0.75)", v2: "vec3(0.2,0.3,0.95)", brilho: "vec3(0.5,0.4,0.9)", hemi: 0x8f86ff, nevoa: 0x1c1446, estrelas: 1800 },
    // (14/dez) céu REAL: azul-marinho quase preto, Via Láctea esbranquiçada com poeira escura e MUITAS estrelas brancas
    real: { baixo: "vec3(0.025,0.045,0.11)", meio: "vec3(0.012,0.022,0.065)", alto: "vec3(0.002,0.006,0.025)", neb: "vec3(0.03,0.05,0.12)", v1: "vec3(0.50,0.52,0.62)", v2: "vec3(0.30,0.40,0.70)", brilho: "vec3(0.95,0.95,1.0)", hemi: 0x7d8fd0, nevoa: 0x060b1c, estrelas: 24000, real: true },
    // (14/dez) AZUL-ESCURO estrelado (teste pedido): azul-marinho profundo, névoa azul, muitas estrelas
    azulescuro: { baixo: "vec3(0.03,0.06,0.17)", meio: "vec3(0.04,0.08,0.24)", alto: "vec3(0.01,0.025,0.10)", neb: "vec3(0.06,0.13,0.32)", v1: "vec3(0.22,0.42,0.90)", v2: "vec3(0.35,0.65,1.0)", brilho: "vec3(0.55,0.75,1.0)", hemi: 0x7d9cff, nevoa: 0x0b1634, estrelas: 3500 },
    azulnoite: { baixo: "vec3(0.03,0.07,0.2)", meio: "vec3(0.04,0.1,0.28)", alto: "vec3(0.01,0.03,0.12)", neb: "vec3(0.05,0.16,0.34)", v1: "vec3(0.2,0.5,0.9)", v2: "vec3(0.3,0.85,0.95)", brilho: "vec3(0.5,0.9,1.0)", hemi: 0x6f98f0 },
  };
  const CEU = CEUS[(typeof window !== "undefined" && window.ELAM_CEU) || "real"] || CEUS.classico; // ✅ padrão (13/dez): o céu roxo do Miguel ("classico")
  const R = 7.5; // raio do mundinho; o topo fica em y = 0
  const C = new THREE.Vector3(0, -R, 0);

  // ---------------- o mundinho: esfera verde lisa com variação suave de tom ----------------
  const geo = new THREE.IcosahedronGeometry(R, 12).toNonIndexed(); // liso, com facetas bem sutis
  const cores = [], p = new THREE.Vector3();
  const verdes = [new THREE.Color(0x3c7a26), new THREE.Color(0x4a8c2e), new THREE.Color(0x2f6420), new THREE.Color(0x58993a)]; // grama mais escura (12/dez)
  for (let i = 0; i < geo.attributes.position.count; i++) {
    p.fromBufferAttribute(geo.attributes.position, i);
    const n = 0.5 + 0.25 * Math.sin(p.x * 0.9 + p.z * 0.7) + 0.25 * Math.cos(p.y * 1.1 - p.x * 0.5);
    const c = verdes[0].clone().lerp(verdes[1], n).lerp(verdes[2], 0.3 * (0.5 + 0.5 * Math.sin(p.z * 2.1)));
    // a parte de baixo vira terra
    const baixo = THREE.MathUtils.smoothstep(-p.y / R, 0.15, 0.55);
    c.lerp(new THREE.Color(0x7a4a32), baixo);
    cores.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(cores, 3));
  const mundo = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true }));
  mundo.position.copy(C);
  mundo.receiveShadow = true;
  root.add(mundo);

  // posição na superfície a partir de (x, z) "de cima" (projeta na esfera) + normal
  const naSuperficie = (x, z) => {
    const v = new THREE.Vector3(x, 0, z);
    const y = Math.sqrt(Math.max(0, R * R - x * x - z * z)) - R;
    v.y = y;
    const nrm = v.clone().sub(C).normalize();
    return { pos: v, nrm };
  };
  const alinhar = (obj, x, z, girar = 0) => {
    const { pos, nrm } = naSuperficie(x, z);
    obj.position.copy(pos);
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nrm);
    if (girar) obj.rotateY(girar);
    return obj;
  };

  // ---------------- a pedra onde o Elam senta (lisa, arredondada) ----------------
  const pedraGeo = new THREE.IcosahedronGeometry(1, 3);
  const pp = pedraGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    p.fromBufferAttribute(pp, i);
    const k = 1 + 0.06 * Math.sin(p.x * 3.1 + p.y * 2.3) + 0.04 * Math.cos(p.z * 4.2);
    pp.setXYZ(i, p.x * k, p.y * k, p.z * k);
  }
  pedraGeo.computeVertexNormals();
  const matPedra = new THREE.MeshStandardMaterial({ color: 0x9a93b2, roughness: 0.9 });
  // pedra-seixo: lisa e oval, como pedra de rio (topo achatado onde ele senta), com duas pedrinhas encostadas
  const matSeixo = new THREE.MeshStandardMaterial({ color: 0xa79fbf, roughness: 0.75 });
  const seixoGeo = new THREE.SphereGeometry(1, 48, 32);
  const sp = seixoGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) { p.fromBufferAttribute(sp, i); if (p.y > 0.55) sp.setY(i, 0.55 + (p.y - 0.55) * 0.35); } // achata o topo
  seixoGeo.computeVertexNormals();
  const pedra = new THREE.Mesh(seixoGeo, matSeixo);
  pedra.scale.set(1.05, 0.5, 0.8); pedra.position.set(0, 0.28, -0.48); pedra.rotation.y = 0.12; // topo ≈ 0.62
  if (typeof window !== "undefined" && window.ELAM_SENTADO === "joelhos") { pedra.scale.z = 0.62; pedra.position.z = -0.72; pedra.rotation.y = 0; } // (20/dez) joelhos dobrados: ele senta na beirada e as pernas descem pela frente
  pedra.castShadow = pedra.receiveShadow = true; root.add(pedra);
  for (const [x, y, z, sx, sy, sz, c] of [[1.15, 0.12, -0.15, 0.38, 0.22, 0.32, 0x9a93b2], [-1.12, 0.09, -0.75, 0.28, 0.16, 0.24, 0xb3abc9]]) {
    const m = new THREE.Mesh(seixoGeo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }));
    m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true; root.add(m);
  }
  // pedrinhas lisas espalhadas
  for (const [x, z, s] of [[-2.4, 0.9, 0.28], [2.6, -0.6, 0.22], [1.6, 1.9, 0.16], [-1.5, -2.2, 0.24], [3.2, 1.4, 0.18], [-3.3, -0.8, 0.2]]) {
    const m = new THREE.Mesh(pedraGeo, matPedra);
    m.scale.set(s * 1.2, s * 0.7, s);
    alinhar(m, x, z, r() * 3);
    m.castShadow = true;
    root.add(m);
  }

  // ---------------- grama que balança (tufos finos instanciados) ----------------
  // folhinha macia: cápsula achatada e curta (nada pontudo)
  const laminaGeo = new THREE.CapsuleGeometry(0.035, 0.14, 4, 8);
  laminaGeo.scale(1, 1, 0.45); laminaGeo.translate(0, 0.1, 0);
  const NG = 150; // poucos tufinhos espalhados (3 folhinhas cada = 50 tufos)
  const grama = new THREE.InstancedMesh(laminaGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), NG);
  grama.castShadow = false;
  const laminas = [];
  const tonsG = [0x5fa35a, 0x6fb368, 0x7cbd72, 0x569a52];
  const cor = new THREE.Color();
  let tx = 0, tz = 0;
  for (let i = 0; i < NG; i++) {
    let x, z;
    if (i % 3 === 0) { do { const a = r() * 6.283, d = 1.4 + Math.sqrt(r()) * 4.4; tx = Math.cos(a) * d; tz = Math.sin(a) * d; }
      while ((Math.abs(tx) < 1.5 && tz > -1.4 && tz < 0.6) || Math.hypot(tx - 2.9, tz + 2.0) < 1.1 || Math.hypot(tx + 2.7, tz + 1.8) < 1.0 || Math.hypot(tx - 1.75, tz + 0.75) < 0.6 || Math.hypot(tx + 1.05, tz - 0.25) < 0.5 || Math.hypot(tx - 2.5, tz + 0.1) < 0.4 || Math.hypot(tx - 1.1, tz + 2.2) < 0.4); }
    x = tx + (r() - 0.5) * 0.08; z = tz + (r() - 0.5) * 0.08;
    const { pos, nrm } = naSuperficie(x, z);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), nrm);
    const esc = 1.0 + r() * 0.6;
    laminas.push({ pos, q, nrm, esc, giro: (i % 3) * 2.1 + r() * 0.4, incl: 0.35, fase: r() * 0.5 + tx * 0.6 + tz * 0.4 });
    grama.setColorAt(i, cor.setHex(tonsG[Math.floor(r() * tonsG.length)]));
  }
  root.add(grama);

  // ---------------- árvore suave: tronco curvo e copa redonda de bolhas, com luzinhas penduradas ----------------
  const arvore = new THREE.Group();
  const matTronco = new THREE.MeshStandardMaterial({ color: 0x7a5a48, roughness: 0.85 });
  const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.24, 2.5, 16), matTronco); t1.position.y = 1.25;
  arvore.add(t1);
  const tonsCopa = [0x4f9a33, 0x5aa83a, 0x6cbd45, 0x3f8f35];
  for (const [x, y, z, rr] of [[0, 2.9, 0, 1.0], [0.75, 2.6, 0.2, 0.72], [-0.7, 2.65, -0.1, 0.75], [0.15, 3.45, -0.15, 0.7], [-0.2, 2.5, 0.6, 0.6]]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(rr, 32, 24), new THREE.MeshStandardMaterial({ color: tonsCopa[Math.floor(r() * 4)], roughness: 0.85 }));
    b.position.set(x, y, z); b.castShadow = true; arvore.add(b);
  }
  const luzinhas = [];
  for (const [x, y, z] of [[0.6, 2.05, 0.55], [-0.5, 2.1, 0.5], [0.05, 1.95, 0.85], [-0.9, 2.2, 0.0], [0.95, 2.15, -0.1]]) {
    const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.25, 4), matTronco); fio.position.set(x, y + 0.14, z);
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb860, emissiveIntensity: 2.2 }));
    l.position.set(x, y, z); arvore.add(fio, l); luzinhas.push(l);
  }
  const galho = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.9, 10), matTronco);
  galho.position.set(-0.5, 2.05, 0.15); galho.rotation.z = 1.2; arvore.add(galho);
  const lanternaA = new THREE.Group(); lanternaA.position.set(-0.85, 1.95, 0.2);
  const fioA = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.25, 6), matTronco); fioA.position.y = -0.12;
  const vidroA = kit.box(0.22, 0.26, 0.22, 0, { material: new THREE.MeshStandardMaterial({ color: 0xffd36b, emissive: 0xffae3a, emissiveIntensity: 2.6 }), radius: 0.06 });
  vidroA.position.y = -0.38; lanternaA.add(fioA, vidroA); arvore.add(lanternaA);
  alinhar(arvore, 2.9, -2.0, -0.5);
  arvore.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -0.5); // em pé
  arvore.position.y -= 0.05;
  root.add(arvore);
  const luzArvore = new THREE.PointLight(0xffa64a, 4.5, 6, 1.5); luzArvore.position.set(2.2, 1.6, -1.6); root.add(luzArvore);
  // (14/dez) 2ª árvore no lado ESQUERDO (o lado estava vazio): copa redonda menor, com uma lanterna pendurada num galho virado pro Elam
  const arvore2 = new THREE.Group();
  const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.21, 2.2, 16), matTronco); t2.position.y = 1.1; t2.rotation.z = -0.06; arvore2.add(t2);
  for (const [x, y, z, rr] of [[0, 2.55, 0, 0.88], [-0.65, 2.3, 0.1, 0.62], [0.6, 2.35, -0.1, 0.66], [-0.1, 3.05, -0.1, 0.6], [0.25, 2.2, 0.55, 0.5]]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(rr, 32, 24), new THREE.MeshStandardMaterial({ color: tonsCopa[Math.floor(r() * 4)], roughness: 0.85 }));
    b.position.set(x, y, z); b.castShadow = true; arvore2.add(b);
  }
  for (const [x, y, z] of [[-0.55, 1.8, 0.45], [0.4, 1.85, 0.5], [0.0, 1.7, 0.75], [0.8, 1.95, 0.05]]) {
    const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.25, 4), matTronco); fio.position.set(x, y + 0.14, z);
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb860, emissiveIntensity: 2.2 }));
    l.position.set(x, y, z); arvore2.add(fio, l); luzinhas.push(l);
  }
  const galho2 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.075, 0.85, 10), matTronco);
  galho2.position.set(0.45, 1.85, 0.12); galho2.rotation.z = -1.2; arvore2.add(galho2);
  const lanternaB = new THREE.Group(); lanternaB.position.set(0.82, 1.75, 0.15);
  const fioB = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.25, 6), matTronco); fioB.position.y = -0.12;
  const vidroB = kit.box(0.2, 0.24, 0.2, 0, { material: new THREE.MeshStandardMaterial({ color: 0xffd36b, emissive: 0xffae3a, emissiveIntensity: 2.6 }), radius: 0.06 });
  vidroB.position.y = -0.36; lanternaB.add(fioB, vidroB); arvore2.add(lanternaB);
  const POS2 = ((typeof window !== "undefined" && window.ELAM_ARV2) || "-2.0,-3.4").split(",").map(Number);
  alinhar(arvore2, POS2[0], POS2[1], 0);
  arvore2.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.55);
  arvore2.position.y -= 0.05;
  root.add(arvore2);
  const luzArvore2 = new THREE.PointLight(0xffa64a, 3.2, 5, 1.5); luzArvore2.position.set(POS2[0] + 0.7, 1.4, POS2[1] + 0.5); root.add(luzArvore2);
  // (16/dez, pedido do usuário) SEM ÁRVORES no cenário do Elam (as duas somem junto com as luzes das lanternas).
  // window.ELAM_ARVORES = true traz de volta.
  if (!(typeof window !== "undefined" && window.ELAM_ARVORES)) { arvore.visible = false; arvore2.visible = false; luzArvore.visible = false; luzArvore2.visible = false; }

  // ---------------- arbustos redondos, cogumelos e um poste com lampião (tudo liso) ----------------
  const suaves = new THREE.Group();
  for (const [x, z, s] of [[2.9, -1.3, 0.9], [-3.6, 0.8, 0.75], [1.4, 2.6, 0.6], [3.6, 1.6, 0.7]]) {
    const g = new THREE.Group();
    [[0, 0.22, 0, 0.32], [0.28, 0.16, 0.08, 0.24], [-0.24, 0.15, 0.05, 0.22]].forEach(([x2, y2, z2, rr]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(rr * s, 24, 16), new THREE.MeshStandardMaterial({ color: tonsCopa[Math.floor(r() * 4)], roughness: 0.9 }));
      b.position.set(x2 * s, y2 * s, z2 * s); b.castShadow = true; g.add(b);
    });
    suaves.add(alinhar(g, x, z, r() * 3));
  }
  const matLuzinha = new THREE.MeshStandardMaterial({ color: 0xffe08a, emissive: 0xffc04a, emissiveIntensity: 2.4 });
  for (const [x, z] of [[-1.9, 1.7], [1.0, 2.6], [-3.3, -1.0], [3.7, 0.5], [0.4, -2.6]]) {
    const c = kit.box(0.14, 0.14, 0.14, 0, { material: matLuzinha, radius: 0.05 });
    suaves.add(alinhar(c, x, z)); c.translateY(0.07);
  }
  root.add(suaves);

  // ---------------- PORTAL (como o arco do Miguel, mas liso): pilares de pedras redondas, arco, trepadeira,
  //                  lanterna pendurada e um véu de luz suave por dentro ----------------
  const portal = new THREE.Group();
  const matArco = new THREE.MeshStandardMaterial({ color: 0xa49cbc, roughness: 0.8 });
  const ARCO_R = 0.95, ARCO_H = 1.55;
  for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) {
    const b = kit.box(0.42, 0.4, 0.42, 0, { material: matArco, radius: 0.13 });
    b.position.set(sx * ARCO_R, 0.2 + k * 0.39, 0); b.rotation.y = (r() - 0.5) * 0.3; b.castShadow = true; portal.add(b);
  }
  const topo = new THREE.Mesh(new THREE.TorusGeometry(ARCO_R, 0.21, 16, 40, Math.PI), matArco);
  topo.position.y = ARCO_H; topo.castShadow = true; portal.add(topo);
  const matFolha = new THREE.MeshStandardMaterial({ color: 0x5f9f73, roughness: 0.85 });
  for (let k = 0; k < 22; k++) { // trepadeira de bolinhas descendo pelo arco e por um pilar
    const a2 = (k / 22) * Math.PI;
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.07 + r() * 0.05, 12, 10), matFolha);
    if (k < 15) f.position.set(Math.cos(a2) * ARCO_R, ARCO_H + Math.sin(a2) * ARCO_R + 0.18, 0.18);
    else f.position.set(-ARCO_R + 0.2, ARCO_H - (k - 14) * 0.2, 0.22);
    portal.add(f);
  }
  const lant = new THREE.Group(); lant.position.set(0, ARCO_H + ARCO_R - 0.25, 0);
  const fioL = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.3, 6), new THREE.MeshStandardMaterial({ color: 0x3b2b22 })); fioL.position.y = -0.15;
  const vidroL = kit.box(0.2, 0.24, 0.2, 0, { material: new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffb860, emissiveIntensity: 2.4 }), radius: 0.06 });
  vidroL.position.y = -0.42; lant.add(fioL, vidroL); portal.add(lant);
  const veu = new THREE.Mesh(new THREE.CircleGeometry(ARCO_R - 0.12, 40), new THREE.MeshBasicMaterial({ color: 0x9fb8ff, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }));
  veu.position.y = ARCO_H - 0.3; veu.scale.y = 1.35; portal.add(veu);
  alinhar(portal, -2.5, -1.8, 0.45);
  portal.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.45); // em pé (sem inclinar com a curva)
  portal.position.y -= 0.12; // pilares bem apoiados no chão
  // (portal removido a pedido do usuário, 12/dez)

  // ---------------- BAÚ (como o do Miguel, mas liso e arredondado) ----------------
  const bau = new THREE.Group();
  const matMad = new THREE.MeshStandardMaterial({ color: 0x9a6a46, roughness: 0.8 });
  const matMad2 = new THREE.MeshStandardMaterial({ color: 0x7e5436, roughness: 0.8 });
  const corpo = kit.box(0.82, 0.46, 0.54, 0, { material: matMad, radius: 0.08 }); corpo.position.y = 0.25;
  const tampa = kit.box(0.84, 0.2, 0.56, 0, { material: matMad2, radius: 0.09 }); tampa.position.y = 0.57;
  const fecho = kit.box(0.12, 0.14, 0.05, 0, { material: new THREE.MeshStandardMaterial({ color: 0xe0c070, roughness: 0.35, metalness: 0.4 }), radius: 0.03 }); fecho.position.set(0, 0.47, 0.29);
  for (const yy of [0.14, 0.38]) { const fx = kit.box(0.85, 0.04, 0.57, 0, { material: matMad2, radius: 0.02 }); fx.position.y = yy; bau.add(fx); }
  bau.add(corpo, tampa, fecho);
  for (const m of bau.children) m.castShadow = true;
  alinhar(bau, 1.75, -0.75, -0.35);
  root.add(bau);
  

  // ---------------- elementos extras (12/dez/2026) ----------------
  // livros empilhados ao lado da pedra (herança do Miguel)
  const livros = new THREE.Group();
  [[0xb8312b, 0.62], [0x2f56a8, 0.58], [0x3f8f5a, 0.52]].forEach(([capa, w], i) => {
    const l = kit.box(w, 0.12, 0.42, 0, { material: new THREE.MeshStandardMaterial({ color: capa, roughness: 0.7 }), radius: 0.04 });
    l.position.y = 0.06 + i * 0.125; l.rotation.y = (r() - 0.5) * 0.35;
    const pg = kit.box(w - 0.05, 0.085, 0.4, 0, { material: new THREE.MeshStandardMaterial({ color: 0xf2e6cf }), radius: 0.02 });
    pg.position.set(0.03, l.position.y, 0.015); pg.rotation.y = l.rotation.y;
    livros.add(l, pg);
  });
  // (livros removidos a pedido do usuário, 12/dez)

  // estrela dourada flutuando sobre um pedestal redondo (herança do Miguel)
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.7, 24), new THREE.MeshStandardMaterial({ color: 0xa49cbc, roughness: 0.8 }));
  pedestal.position.y = 0.35;
  const pedG = new THREE.Group(); pedG.add(pedestal); alinhar(pedG, 2.5, -0.1); root.add(pedG);
  const estrelaForma = new THREE.Shape();
  for (let k = 0; k < 10; k++) { const a2 = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? 0.11 : 0.26; k ? estrelaForma.lineTo(Math.cos(a2) * rr, Math.sin(a2) * rr) : estrelaForma.moveTo(Math.cos(a2) * rr, Math.sin(a2) * rr); }
  const estrelaGeo = new THREE.ExtrudeGeometry(estrelaForma, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 });
  estrelaGeo.center();
  const estrelaD = new THREE.Mesh(estrelaGeo, new THREE.MeshStandardMaterial({ color: 0xffd23a, emissive: 0xffb300, emissiveIntensity: 1.3, roughness: 0.45 }));
  const pedTop = naSuperficie(2.5, -0.1).pos; estrelaD.position.set(pedTop.x, pedTop.y + 1.05, pedTop.z); root.add(estrelaD);
  const luzEstrela = new THREE.PointLight(0xffc54a, 2.5, 4, 1.6); luzEstrela.position.copy(estrelaD.position); root.add(luzEstrela);

  // luneta no tripé, apontando pro céu (atrás, à direita)
  const luneta = new THREE.Group();
  const matTri = new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: 0.7 });
  for (const a2 of [0, 2.1, 4.2]) { const perna = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.95, 8), matTri); perna.position.set(Math.cos(a2) * 0.16, 0.45, Math.sin(a2) * 0.16); perna.rotation.set(Math.sin(a2) * 0.2, 0, -Math.cos(a2) * 0.2); luneta.add(perna); }
  const tubo = new THREE.Group(); tubo.position.y = 0.92; tubo.rotation.set(0, 0.6, 0.85);
  const tb1 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.85, 20), new THREE.MeshStandardMaterial({ color: 0xc9a24a, roughness: 0.35, metalness: 0.3 })); tb1.position.y = 0.25;
  const tb2 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 20), new THREE.MeshStandardMaterial({ color: 0x3a3a48 })); tb2.position.y = 0.68;
  tubo.add(tb1, tb2); luneta.add(tubo);
  alinhar(luneta, 1.1, -2.2, 0.3); root.add(luneta);

  // canteiros de flores coloridas (bolinhas lisas)
  const canteiros = new THREE.Group();
  for (const [cx, cz, cor1] of [[-2.0, 1.9, 0xffb3c8], [2.6, 1.9, 0xfff0a0], [-3.4, 0.2, 0xc8b8ff], [0.7, 3.0, 0xffd0b0]]) {
    for (let k = 0; k < 7; k++) {
      const g = new THREE.Group();
      const caule = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 5), new THREE.MeshStandardMaterial({ color: 0x3f8f35 })); caule.position.y = 0.1;
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), new THREE.MeshStandardMaterial({ color: k % 3 ? cor1 : 0xffffff, emissive: cor1, emissiveIntensity: 0.12 }));
      fl.position.y = 0.21; g.add(caule, fl);
      canteiros.add(alinhar(g, cx + (r() - 0.5) * 0.5, cz + (r() - 0.5) * 0.4));
    }
  }
  root.add(canteiros);

  // borboletas de luz (duas asinhas que batem) voando pela ilha
  const borboletas = [];
  const matAsa = new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
  for (let k = 0; k < 0; k++) { // (12/dez) SEM borboletas — só as luzinhas flutuando
    const b = new THREE.Group();
    const asaGeo = new THREE.CircleGeometry(0.07, 12); asaGeo.translate(0.07, 0, 0);
    const a1 = new THREE.Mesh(asaGeo, matAsa), a2 = new THREE.Mesh(asaGeo, matAsa); a2.rotation.y = Math.PI;
    b.add(a1, a2); root.add(b);
    borboletas.push({ b, a1, a2, f: r() * 6.28, rr: 1.4 + r() * 2.2, h: 0.7 + r() * 1.6, v: 0.25 + r() * 0.25 });
  }

  // pedrinhas orbitando o planetinha
  const orbita = new THREE.Group(); orbita.position.copy(C); root.add(orbita);
  for (let k = 0; k < 6; k++) {
    const m = new THREE.Mesh(pedraGeo, new THREE.MeshStandardMaterial({ color: 0x9a93b2, roughness: 0.85 }));
    const a2 = (k / 6) * Math.PI * 2, rr = R + 1.6 + (k % 2) * 0.6;
    m.position.set(Math.cos(a2) * rr, (k % 3 - 1) * 1.2, Math.sin(a2) * rr); m.scale.setScalar(0.18 + r() * 0.16);
    orbita.add(m);
  }

  // ---------------- lado esquerdo (equilibra a árvore): opções em teste (12/dez) ----------------
  // LADO = "cristais" | "poco" | "fogueira" | "balao"  (escolhido pelo usuário; em teste via window.ELAM_LADO)
  const LADO = (typeof window !== "undefined" && window.ELAM_LADO) || "fogueira"; // escolhido pelo usuário (12/dez): fogueira
  const lado = new THREE.Group();
  const animLado = [];
  let luzLado = null;
  const madeira = new THREE.MeshStandardMaterial({ color: 0x8a5a3a, roughness: 0.8 });
  const madeira2 = new THREE.MeshStandardMaterial({ color: 0x6e4428, roughness: 0.8 });
  if (LADO === "cristais") {
    const corCr = [0x8fd8ff, 0xb9a6ff, 0x7fc4ff, 0xd0b8ff];
    for (const [x, z, h, rr, inc] of [[0, 0, 1.5, 0.22, 0], [0.32, 0.1, 1.05, 0.17, -0.35], [-0.3, 0.12, 0.95, 0.16, 0.38], [0.12, -0.28, 0.75, 0.13, 0.25], [-0.15, 0.36, 0.55, 0.11, -0.2], [0.45, -0.2, 0.5, 0.1, -0.5]]) {
      const geoC = new THREE.CylinderGeometry(rr * 0.15, rr, h, 6, 1); geoC.translate(0, h / 2, 0);
      const c = corCr[Math.floor(r() * 4)];
      const m = new THREE.Mesh(geoC, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, roughness: 0.2, transparent: true, opacity: 0.92 }));
      m.position.set(x, 0, z); m.rotation.z = inc; m.rotation.x = inc * 0.4; m.castShadow = true; lado.add(m);
      animLado.push((t, k) => (m.material.emissiveIntensity = 0.45 + 0.2 * Math.sin(t * 1.6 + k)));
    }
    lado.scale.setScalar(1.7);
    luzLado = new THREE.PointLight(0x9fb8ff, 3.2, 6, 1.6);
  } else if (LADO === "poco") {
    const matP = new THREE.MeshStandardMaterial({ color: 0xa49cbc, roughness: 0.85 });
    const anelP = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.6, 32, 1, true), matP); anelP.position.y = 0.3; anelP.material.side = THREE.DoubleSide;
    const borda = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.09, 12, 40), matP); borda.rotation.x = Math.PI / 2; borda.position.y = 0.6;
    const aguaP = new THREE.Mesh(new THREE.CircleGeometry(0.58, 32), new THREE.MeshStandardMaterial({ color: 0x4fa8e8, emissive: 0x1a5aa0, emissiveIntensity: 0.6, roughness: 0.1 }));
    aguaP.rotation.x = -Math.PI / 2; aguaP.position.y = 0.42;
    lado.add(anelP, borda, aguaP);
    for (const sx of [-1, 1]) { const poste = kit.box(0.1, 1.3, 0.1, 0, { material: madeira, radius: 0.03 }); poste.position.set(sx * 0.62, 1.0, 0); lado.add(poste); }
    const eixo = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.3, 10), madeira2); eixo.rotation.z = Math.PI / 2; eixo.position.y = 1.35; lado.add(eixo);
    const telhado = new THREE.Group();
    for (const sx of [-1, 1]) { const t1 = kit.box(0.9, 0.06, 1.0, 0, { material: new THREE.MeshStandardMaterial({ color: 0xb85a4a, roughness: 0.7 }), radius: 0.03 }); t1.position.set(sx * 0.36, 1.82, 0); t1.rotation.z = -sx * 0.55; telhado.add(t1); }
    lado.add(telhado);
    const corda = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), madeira2); corda.position.y = 1.1; lado.add(corda);
    const balde = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.18, 16), madeira); balde.position.y = 0.8; lado.add(balde);
    animLado.push((t) => { aguaP.material.emissiveIntensity = 0.5 + 0.15 * Math.sin(t * 1.4); balde.position.y = 0.8 + Math.sin(t * 0.9) * 0.02; });
    luzLado = new THREE.PointLight(0x8fc8ff, 1.6, 4, 1.6);
  } else if (LADO === "fogueira") {
    const matP = new THREE.MeshStandardMaterial({ color: 0x9a93b2, roughness: 0.85 });
    for (let k = 0; k < 9; k++) { const a2 = k / 9 * Math.PI * 2; const p2 = new THREE.Mesh(pedraGeo, matP); p2.scale.set(0.14, 0.1, 0.12); p2.position.set(Math.cos(a2) * 0.42, 0.06, Math.sin(a2) * 0.42); lado.add(p2); }
    for (const [ry, y] of [[0.3, 0.1], [-0.6, 0.14], [1.4, 0.12]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.6, 12), madeira2); l.rotation.set(Math.PI / 2, 0, ry); l.position.y = y; lado.add(l); }
    const chamas = [];
    [[0, 0.28, 0, 0.2, 0xff8a3a], [0.05, 0.42, 0.03, 0.15, 0xffb347], [-0.04, 0.55, -0.02, 0.1, 0xfff0a8]].forEach(([x, y, z, rr, c], k) => {
      const f = new THREE.Mesh(new THREE.SphereGeometry(rr, 16, 12), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 2.6, transparent: true, opacity: 0.95 }));
      f.position.set(x, y, z); f.scale.y = 1.6; lado.add(f); chamas.push([f, y, k]);
    });
    for (const [x, z, ry] of [[0.95, 0.1, 0.3], [-0.3, 0.9, 1.6]]) { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.75, 20), madeira); tr.rotation.set(Math.PI / 2, 0, ry); tr.position.set(x, 0.17, z); lado.add(tr); }
    animLado.push((t) => chamas.forEach(([f, y, k]) => { const s2 = 1 + 0.15 * Math.sin(t * (8 + k * 3) + k); f.scale.set(s2, 1.6 * (0.9 + 0.2 * Math.abs(Math.sin(t * (6 + k * 2) + k))), s2); f.position.y = y + Math.sin(t * 5 + k) * 0.02; }));
    luzLado = new THREE.PointLight(0xff9a4a, 4.5, 6, 1.4);
  } else if (LADO === "balao") {
    const balao = new THREE.Group(); balao.position.y = 3.2;
    const bolsa = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf2a65a, roughness: 0.6 }));
    bolsa.scale.y = 1.15;
    const faixa = new THREE.Mesh(new THREE.SphereGeometry(0.905, 32, 24, 0, 6.283, 1.2, 0.6), new THREE.MeshStandardMaterial({ color: 0xf2e6cf, roughness: 0.6 })); faixa.scale.y = 1.15;
    const cesto = kit.box(0.42, 0.32, 0.42, 0, { material: madeira, radius: 0.06 }); cesto.position.y = -1.45;
    for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) { const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.55, 4), madeira2); c2.position.set(x * 1.6, -1.05, z * 1.6); balao.add(c2); }
    const chama = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffd36b, emissive: 0xffa040, emissiveIntensity: 2.6 })); chama.position.y = -1.15;
    balao.add(bolsa, faixa, cesto, chama); lado.add(balao);
    const cordaB = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.75, 6), madeira2); cordaB.position.y = 0.88; lado.add(cordaB);
    const estaca = kit.box(0.1, 0.3, 0.1, 0, { material: madeira2, radius: 0.03 }); estaca.position.y = 0.12; lado.add(estaca);
    animLado.push((t) => { balao.position.y = 3.2 + Math.sin(t * 0.8) * 0.12; balao.rotation.z = Math.sin(t * 0.6) * 0.05; chama.material.emissiveIntensity = 2.2 + 0.5 * Math.sin(t * 7); });
    luzLado = new THREE.PointLight(0xffb070, 1.8, 4, 1.6);
  }
  alinhar(lado, -2.7, -1.8, 0.3);
  { const sc = lado.scale.x; lado.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.3); lado.scale.setScalar(sc); }
  root.add(lado);
  if (luzLado) { luzLado.position.set(-2.5, LADO === "balao" ? 2.4 : 1.2, -1.4); root.add(luzLado); }
  for (const [x, z, sx] of [[-2.0, -1.5, 0.22], [-3.2, -1.3, 0.18]]) { const m = new THREE.Mesh(pedraGeo, matPedra); m.scale.set(sx * 1.2, sx * 0.7, sx); alinhar(m, x, z); root.add(m); }

  // florzinhas lisas (poucas, delicadas)
  const flores = new THREE.Group();
  const matCaule = new THREE.MeshStandardMaterial({ color: 0x3f8f35 });
  for (let n = 0; n < 14; n++) {
    const a = r() * 6.283, d = 1.6 + r() * 3.6, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (Math.abs(x) < 1.1 && z > -1.1 && z < 0.4) continue;
    const g = new THREE.Group();
    const caule = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), matCaule); caule.position.y = 0.11; g.add(caule);
    const c = [0xfff4e0, 0xffd1e3, 0xfff08a, 0xcfc2ff][n % 4];
    const flor = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.15 }));
    flor.position.y = 0.24; flor.scale.set(1, 0.6, 1); g.add(flor);
    alinhar(g, x, z);
    flores.add(g);
  }
  root.add(flores);

  // ---------------- céu escuro: azul-escuro, preto e roxo ----------------
  const ceu = new THREE.Mesh(
    new THREE.SphereGeometry(300, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vDir;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=.5; } return s; }
        void main(){
          vec3 d = normalize(vDir); float y = d.y;
          vec3 baixo = ${CEU.baixo}, meio = ${CEU.meio}, alto = ${CEU.alto}, roxo = ${CEU.neb}; // cores do céu (CEU, 12/dez)
          vec3 c = mix(baixo, meio, smoothstep(-0.3, 0.2, y)); c = mix(c, alto, smoothstep(0.3, 0.95, y));
          ${CEU.b2 ? `{ vec3 c2 = mix(${CEU.b2}, ${CEU.m2}, smoothstep(-0.3, 0.2, y)); c2 = mix(c2, ${CEU.a2}, smoothstep(0.3, 0.95, y));
            c = mix(c, c2, smoothstep(-0.55, 0.55, dot(d, normalize(${CEU.eixo2})))); }` : ""}
          // nuvens roxas bem suaves (nebulosa discreta)
          float nuv = fbm(d * 3.2 + 5.0), nuv2 = fbm(d * 8.0 - 2.0);
          c = mix(c, roxo, smoothstep(0.45, 0.85, nuv) * 0.6);
          // faixa da via-láctea inclinada (como no céu do Miguel)
          vec3 eixo = normalize(vec3(0.55, 0.35, 0.75));
          float faixa = exp(-pow(dot(d, eixo) / 0.22, 2.0));
          vec3 roxoV = ${CEU.v1}, azulV = ${CEU.v2};
          c += faixa * (mix(azulV, roxoV, nuv) * (0.65 * nuv + 0.45 * nuv2));
          c += faixa * smoothstep(0.62, 0.9, nuv2) * ${CEU.brilho} * 0.35;
          c += vec3(0.08,0.05,0.14) * smoothstep(0.6, 0.95, nuv2) * 0.4;
          c *= ${CEU.mult || "1.0"}; // escurece o céu inteiro (paletas "noite")
          ${CEU.real ? `
          // Via Láctea "de verdade": nuvem esbranquiçada com faixas de poeira escura + poeira de estrelas no próprio céu
          float pe = fbm(d * 14.0 + 3.0);
          c *= 1.0 - faixa * smoothstep(0.5, 0.72, pe) * 0.55;
          float fx2 = exp(-pow(dot(d, eixo) / 0.12, 2.0));
          c += fx2 * vec3(0.10,0.10,0.13) * fbm(d * 22.0);
          for (int k = 0; k < 3; k++) {
            float S = k == 0 ? 180.0 : (k == 1 ? 360.0 : 700.0);
            vec3 p = d * S; vec3 ci = floor(p); float hh = h(ci);
            float lim = k == 0 ? 0.985 : (k == 1 ? 0.97 : 0.94) - faixa * 0.08;
            if (hh > lim) { vec3 o = vec3(h(ci+1.3), h(ci+2.7), h(ci+4.1)) * 0.6 + 0.2; float r2 = dot(fract(p) - o, fract(p) - o);
              c += vec3(0.9,0.93,1.0) * exp(-r2 * (k == 0 ? 90.0 : 140.0)) * (k == 0 ? 0.9 : (k == 1 ? 0.6 : 0.4)); }
          }` : ""}
          gl_FragColor = vec4(c, 1.0);
        }`,
    })
  );
  ceu.renderOrder = -10;
  root.add(ceu);

  // estrelas (as mesmas da ilha antiga: pontinhos cintilantes)
  const NE = CEU.estrelas || (CEU.mult ? 3600 : 2400); // mais estrelas (12/dez)
  const pos = new Float32Array(NE * 3), tam = new Float32Array(NE), fase = new Float32Array(NE), corE = new Float32Array(NE * 3);
  const paleta = [[1, 1, 1], [0.85, 0.85, 1], [0.95, 0.9, 1], [0.85, 0.75, 1]];
  const EIXO = new THREE.Vector3(0.55, 0.35, 0.75).normalize();
  const paletaReal = [[1, 1, 1], [1, 1, 1], [0.88, 0.92, 1], [1, 0.96, 0.9]];
  for (let i = 0; i < NE; i++) {
    let u, a, s, x, y, z;
    for (let tent = 0; tent < 30; tent++) { // céu real: ~45% das estrelas concentradas na faixa da Via Láctea
      u = r() * 2 - 1; a = r() * 6.283; s = Math.sqrt(1 - u * u); x = Math.cos(a) * s; y = u; z = Math.sin(a) * s;
      if (!CEU.real || i > NE * 0.45) break;
      const dd = x * EIXO.x + y * EIXO.y + z * EIXO.z; if (Math.exp(-Math.pow(dd / 0.2, 2)) > r()) break;
    }
    pos.set([x * 250, y * 250, z * 250], i * 3);
    if (CEU.real) { const q = r(); tam[i] = q < 0.02 ? 9 + r() * 7 : q < 0.15 ? 3.5 + r() * 3 : 1.6 + r() * 1.8; }
    else tam[i] = r() < 0.18 ? 14 + r() * 14 : 4 + r() * 5;
    fase[i] = r() * 50;
    corE.set((CEU.real ? paletaReal : paleta)[Math.floor(r() * 4)], i * 3);
  }
  const ge = new THREE.BufferGeometry();
  ge.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  ge.setAttribute("tam", new THREE.BufferAttribute(tam, 1));
  ge.setAttribute("fase", new THREE.BufferAttribute(fase, 1));
  ge.setAttribute("cor", new THREE.BufferAttribute(corE, 3));
  const matE = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uEsc: { value: 1 } },
    vertexShader: `attribute float tam; attribute float fase; attribute vec3 cor; uniform float uT; uniform float uEsc; varying vec3 vC; varying float vA;
      void main(){ vC = cor; vA = ${CEU.real ? "0.8 + 0.2*sin(uT*1.3 + fase)" : "0.55 + 0.45*sin(uT*1.7 + fase)"}; gl_PointSize = tam * uEsc; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - 0.5; float a = exp(-dot(q,q) * 22.0); gl_FragColor = vec4(vC * vA * a * 2.6, 1.0); }`,
  });
  const estrelas = new THREE.Points(ge, matE);
  estrelas.renderOrder = -9;
  root.add(estrelas);

  // ---------------- planetas bem lá no fundo (lisos) ----------------
  const planetas = [];
  const planeta = (raio, cor1, cor2, x, y, z, anel) => {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const pg = new THREE.SphereGeometry(raio, 40, 28); // planeta liso
    const pc = [];
    for (let i = 0; i < pg.attributes.position.count; i++) {
      p.fromBufferAttribute(pg.attributes.position, i);
      const k = 0.5 + 0.5 * Math.sin(p.y / raio * 6 + Math.sin(p.x / raio * 3));
      const c = new THREE.Color(cor1).lerp(new THREE.Color(cor2), k); pc.push(c.r, c.g, c.b);
    }
    pg.setAttribute("color", new THREE.Float32BufferAttribute(pc, 3));
    const m = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, fog: false, emissive: cor1, emissiveIntensity: 0.3 }));
    g.add(m);
    if (anel) {
      const a = new THREE.Mesh(new THREE.RingGeometry(raio * 1.4, raio * 2.1, 64), new THREE.MeshStandardMaterial({ color: 0xd8c6a0, emissive: 0x8a7a5a, emissiveIntensity: 0.4, side: THREE.DoubleSide, transparent: true, opacity: 0.75, fog: false }));
      a.rotation.set(1.2, 0.2, 0.3); g.add(a);
    }
    root.add(g); planetas.push(m); return g;
  };
  const pls = [
    planeta(0.9, 0xe0a26a, 0xc27a4a, 4, 7.5, -22, false),  // planetinha alaranjado
    planeta(2.2, 0x9a6ad8, 0x6a4ab0, -16, 5, -30, false),  // gigante lilás (sem anel)
    planeta(0.6, 0x5fd0c8, 0x3a9a98, -2, 13, -26, false), // azul-turquesa pequenino
    planeta(1.3, 0xf2a0c0, 0xc86a9a, 15, 6, -30, false),   // rosado
    planeta(0.4, 0xd8584a, 0xa83a30, 8, 15, -28, false),  // vermelhinho
    planeta(3.2, 0x4a5ab8, 0x2a3a88, 30, 24, -70, false),   // azul-escuro bem lá no fundo
  ];

  // lua crescente lisa
  const luaM = new THREE.Mesh(new THREE.SphereGeometry(1.6, 40, 28), new THREE.MeshStandardMaterial({ color: 0xf4f0e2, emissive: 0xd8d2c0, emissiveIntensity: 0.55, fog: false }));
  const luaS = new THREE.Mesh(new THREE.SphereGeometry(1.62, 40, 28), new THREE.MeshBasicMaterial({ color: 0x0c0a22, fog: false }));
  luaM.position.set(18, 20, -48); luaS.position.set(18.9, 20.5, -47.2); root.add(luaM, luaS);

  // ---------------- a TERRA, bem lá no fundo: oceanos azuis, continentes verdes, gelo nos polos e atmosfera ----------------
  const terraG = new THREE.SphereGeometry(4, 64, 48);
  const tc = [];
  for (let i = 0; i < terraG.attributes.position.count; i++) {
    p.fromBufferAttribute(terraG.attributes.position, i);
    const q = p.clone().normalize();
    const n = Math.sin(q.x * 4.1 + Math.sin(q.y * 3.3) * 1.6) + Math.cos(q.z * 3.7 - q.x * 2.1) + 0.6 * Math.sin(q.y * 7.3 + q.z * 5.1);
    let c;
    if (Math.abs(q.y) > 0.86) c = new THREE.Color(0xeef4ff);              // gelo
    else if (n > 0.3) c = new THREE.Color(n > 1.2 ? 0x8a9a5a : 0x4f9a4a); // continentes
    else c = new THREE.Color(0x2a62c8).lerp(new THREE.Color(0x3f86e0), 0.5 + 0.5 * Math.sin(q.x * 9));
    tc.push(c.r, c.g, c.b);
  }
  terraG.setAttribute("color", new THREE.Float32BufferAttribute(tc, 3));
  const terraM = new THREE.Mesh(terraG, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, fog: false, emissive: 0x16306a, emissiveIntensity: 0.35 }));
  const atmos = new THREE.Mesh(new THREE.SphereGeometry(4.35, 48, 32), new THREE.MeshBasicMaterial({ color: 0x7fb8ff, transparent: true, opacity: 0.16, side: THREE.BackSide, depthWrite: false, fog: false }));
  const terra = new THREE.Group(); terra.add(terraM, atmos); terra.position.set(-24, 20, -80); terra.rotation.z = 0.4;
  root.add(terra); planetas.push(terraM);

  // ---------------- estrelas cadentes ----------------
  const cadentes = [];
  for (let k = 0; k < 3; k++) {
    const g = new THREE.Group();
    const rastro = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.05), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    rastro.position.x = 1.3; g.add(rastro);
    const cabeca = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff4d0, transparent: true, opacity: 0, fog: false }));
    g.add(cabeca); root.add(g);
    cadentes.push({ g, rastro, cabeca, ini: new THREE.Vector3(-8 + k * 9, 14 + k * 2.5, -26 - k * 4), dur: 1.4, per: 5.5 + k * 1.7, off: k * 2.1 });
  }

  // ---------------- partículas amarelas flutuando (as MESMAS da ilha antiga) ----------------
  const NV = 34;
  const vag = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffd27a }), NV);
  const sv = Array.from({ length: NV }, () => [r() * 6.28, 1.2 + r() * 5.5, 0.3 + r() * 3.2, r(), r()]);
  root.add(vag);
  const Mx = new THREE.Matrix4(), Pv = new THREE.Vector3(), Qv = new THREE.Quaternion(), Sv = new THREE.Vector3();

  // ---------------- luzes ----------------
  // iluminação (12/dez): luz-chave quente bem definida + contraluz lilás que recorta a silhueta + ambiente baixo (sombras com volume)
  // (12/dez) ELAM_LUZ = "suave": luz difusa e macia (pedido do usuário com foto de referência): ambiente alto, sem contraluz forte,
  // sombras macias e fundo desfocado (foco no personagem)
  const SUAVE = !(typeof window !== "undefined" && window.ELAM_LUZ === "forte"); // ✅ padrão (13/dez): luz suave; "forte" = a antiga
  const hemiL = new THREE.HemisphereLight(SUAVE ? 0xc0c4ff : CEU.hemi, SUAVE ? 0x3a3858 : 0x0e1220, SUAVE ? 1.0 : 0.42); root.add(hemiL);
  // contraluz (rim) mais forte, vindo de trás pelos dois lados: contorna cabeça, cabelo, ombros e braços
  const lua = new THREE.DirectionalLight(0xa8bcff, SUAVE ? 0.5 : 2.0); lua.position.set(4, 5, -7); root.add(lua);
  const rim2 = new THREE.DirectionalLight(0xc6a8ff, SUAVE ? 0.3 : 1.3); rim2.position.set(-5, 4, -6); root.add(rim2);
  // luz de destaque só no personagem (spot suave de frente/lado): o Elam fica mais iluminado que o cenário
  const foco = new THREE.SpotLight(0xfff0e0, SUAVE ? 3.5 : 9, 14, SUAVE ? 0.5 : 0.32, 1.0, 1.2);
  foco.position.set(-2.4, 4.6, 6.5); foco.target.position.set(0, 1.5, -0.45); root.add(foco, foco.target);
  const chave = new THREE.DirectionalLight(0xffe8d6, SUAVE ? 1.1 : 1.8);
  chave.position.set(-5, 8, 6); chave.castShadow = true; chave.shadow.mapSize.set(2048, 2048);
  Object.assign(chave.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 });
  if (SUAVE) chave.shadow.radius = 8; chave.shadow.bias = -0.0005; chave.shadow.normalBias = 0.025; root.add(chave);
  const preench = new THREE.DirectionalLight(0xd8d0ff, SUAVE ? 0.7 : 0.22); preench.position.set(5, 2, 8); root.add(preench);
  const brilhoQuente = new THREE.PointLight(0xffc27a, SUAVE ? 1.0 : 2.2, 6, 1.5); brilhoQuente.position.set(-1.2, 2.2, 1.6); root.add(brilhoQuente);

  // (14/dez) LUZ DE LUA no Elam: branca, leve, fria e macia, como luar ("lua" = suave; "lua2" = luar mais marcado de cima/lado)
  const LUA = typeof window !== "undefined" && /^lua/.test(window.ELAM_LUZ || ""); // (14/dez) o usuário voltou para a luz QUENTE suave; luar só com luz: lua / lua2
  if (LUA) {
    // (14/dez) padrão = A BEM MAIS LEVE (pedido do usuário): só um toque de luar — branco e frio, sem exagero
    const forte = window.ELAM_LUZ === "lua2";
    chave.color.set(forte ? 0xf2f5ff : 0xf6f4fa); chave.intensity = forte ? 2.8 : 1.35; chave.position.set(-3, 10, 3); chave.shadow.radius = forte ? 4 : 9;
    foco.color.set(0xf8f8ff); foco.intensity = forte ? 3.0 : 3.0;
    preench.color.set(0xe6e8ff); preench.intensity = forte ? 0.2 : 0.65;
    brilhoQuente.intensity = forte ? 0 : 0.35; // só um pouquinho de calor no rosto
    lua.color.set(0xffffff); lua.intensity = forte ? 2.6 : 0.9; lua.position.set(3, 7, -6); // contorno de luar bem leve
    rim2.color.set(0xe6ecff); rim2.intensity = forte ? 1.0 : 0.4;
    hemiL.color.set(0xd4d8ff); hemiL.groundColor.set(0x33324f); hemiL.intensity = forte ? 0.75 : 1.0;
  }

  // ---------------- (19/dez) VISUAL V2 (`visual: v2` no roteiro): sugestões em teste ----------------
  const V2 = typeof window !== "undefined" && window.ELAM_VISUAL === "v2";
  let luzDeus = null; const brilhosChao = [];
  if (V2) {
    // luz quente e suave vindo de onde ele olha (Deus: frente-esquerda, acima) — sem mostrar fonte nenhuma
    luzDeus = new THREE.SpotLight(0xffd9a8, 2.2, 16, 0.42, 1.0, 1.1);
    luzDeus.position.set(-3.6, 5.2, 5.0); luzDeus.target.position.set(0, 1.9, -0.42); root.add(luzDeus, luzDeus.target);
    // planeta atrás do ombro nos retratos de frente (canto superior direito do quadro)
    const pg = new THREE.SphereGeometry(4.0, 48, 32), cc = [];
    for (let i = 0; i < pg.attributes.position.count; i++) { const y = pg.attributes.position.getY(i), x = pg.attributes.position.getX(i);
      const k = 0.5 + 0.5 * Math.sin(y * 1.3 + Math.sin(x * 0.7) * 1.5); const c = new THREE.Color(0x5fc9c0).lerp(new THREE.Color(0x2f7fa8), k); cc.push(c.r, c.g, c.b); }
    pg.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3));
    const pl = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, emissive: 0x0d3040, emissiveIntensity: 0.5, fog: false }));
    const halo = new THREE.Mesh(new THREE.SphereGeometry(4.4, 48, 32), new THREE.MeshBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0.14, side: THREE.BackSide, depthWrite: false, fog: false }));
    const plG = new THREE.Group(); plG.add(pl, halo); plG.position.set(4.6, 10.5, -60); root.add(plG); planetas.push(pl);
    // primeiro plano: flores e pedrinhas brilhantes na frente dele (ficam desfocadas nos planos baixos)
    const cores = [0xffb3c8, 0xfff0a0, 0xc8b8ff, 0xffffff, 0xffd0b0];
    for (let k = 0; k < 26; k++) {
      const x = (r() - 0.5) * 4.6, z = 1.4 + r() * 3.0;
      if (Math.abs(x) < 0.7 && z < 2.2) continue;
      const g = new THREE.Group();
      const caule = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 5), new THREE.MeshStandardMaterial({ color: 0x3f8f35 })); caule.position.y = 0.11;
      const cor1 = cores[k % cores.length];
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshStandardMaterial({ color: cor1, emissive: cor1, emissiveIntensity: 0.15 }));
      fl.position.y = 0.23; g.add(caule, fl); root.add(alinhar(g, x, z));
    }
    for (let k = 0; k < 9; k++) {
      const x = (r() - 0.5) * 5, z = 1.2 + r() * 3.2;
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 1), new THREE.MeshStandardMaterial({ color: 0xbfe4ff, emissive: 0x7fc8ff, emissiveIntensity: 1.6 }));
      alinhar(m, x, z); m.position.y += 0.05; root.add(m); brilhosChao.push(m);
    }
  }

  // (19/dez) VIDA na conversa: vaga-lumes dourados em volta do Elam; quando Deus fala eles brilham mais e se juntam perto dele
  const vagaE = (() => { const n = 30, geo = new THREE.SphereGeometry(1, 8, 6), mat = new THREE.MeshBasicMaterial({ color: 0xffe8a0, toneMapped: false });
    const im = new THREE.InstancedMesh(geo, mat, n); im.frustumCulled = false; root.add(im);
    const S = Array.from({ length: n }, () => [r() * 6.28, r() * 6.28, r() * 6.28, 0.2 + r() * 0.3, r()]); return { im, S, n }; })();
  const luzVaga = new THREE.PointLight(0xffd89a, 0, 5, 1.6); luzVaga.position.set(0, 2.0, 0.6); root.add(luzVaga);
  const eixoX = new THREE.Vector3(1, 0, 0), qs = new THREE.Quaternion(), um = new THREE.Vector3();
  function atualizar(t, { escalaPontos = 1, fimEp = 0, deusFala = 0 } = {}) {
    { const Mv = new THREE.Matrix4(), Pv2 = new THREE.Vector3(), Qv2 = new THREE.Quaternion(), Sv2 = new THREE.Vector3();
      const jt = 1 - 0.35 * deusFala;
      for (let i = 0; i < vagaE.n; i++) { const [a, b, c, v, k] = vagaE.S[i];
        Pv2.set(Math.sin(a + t * v) * 2.8 * jt, 1.9 + Math.sin(b + t * v * 1.4) * 1.1 * jt, -0.4 + Math.cos(c + t * v * 0.8) * 2.2 * jt);
        const pis = 0.4 + 0.6 * Math.max(0, Math.sin(t * (1.5 + k * 2) + i * 1.9));
        Mv.compose(Pv2, Qv2, Sv2.setScalar(0.03 * pis * (0.8 + 0.7 * deusFala))); vagaE.im.setMatrixAt(i, Mv); }
      vagaE.im.instanceMatrix.needsUpdate = true; luzVaga.intensity = 0.9 * deusFala; }
    // (V2) no final do vídeo (quando ele entende o amor de Deus) as luzinhas ficam maiores e mais quentes
    const finalK = V2 && fimEp ? Math.min(1, Math.max(0, (t - (fimEp - 12)) / 6)) : 0;
    if (V2) { brilhosChao.forEach((m, i) => (m.material.emissiveIntensity = 1.4 + 0.5 * Math.sin(t * 1.7 + i * 2.3) + finalK)); if (luzDeus) luzDeus.intensity = 2.2 + finalK * 1.2; vag.material.color.setHex(finalK > 0 ? 0xffc560 : 0xffd27a); }
    matE.uniforms.uT.value = t; matE.uniforms.uEsc.value = escalaPontos;
    planetas.forEach((m, i) => (m.rotation.y = t * (0.03 + i * 0.01)));
    pls.forEach((g, i) => (g.position.y += Math.sin(t * 0.5 + i * 1.7) * 0.004));
    mundo.rotation.y = 0; // o mundinho fica parado; quem se mexe é a grama
    // grama balançando: vento suave que passa em ondas
    for (let i = 0; i < NG; i++) {
      const L = laminas[i];
      const vento = L.incl + Math.sin(t * 1.6 + L.fase) * 0.12 + Math.sin(t * 2.7 + L.fase * 1.7) * 0.04;
      qs.setFromAxisAngle(eixoX, vento);
      Qv.copy(L.q).multiply(new THREE.Quaternion().setFromAxisAngle(um.set(0, 1, 0), L.giro)).multiply(qs);
      Mx.compose(L.pos, Qv, Sv.set(L.esc, L.esc, L.esc));
      grama.setMatrixAt(i, Mx);
    }
    grama.instanceMatrix.needsUpdate = true;
    flores.children.forEach((g, i) => (g.children[1].position.x = Math.sin(t * 1.8 + i) * 0.015));
    estrelaD.rotation.y = t * 0.8; estrelaD.position.y = naSuperficie(2.5, -0.1).pos.y + 1.05 + Math.sin(t * 1.3) * 0.05;
    orbita.rotation.y = t * 0.06;
    animLado.forEach((f, k) => f(t, k));
    cadentes.forEach(({ g, rastro, cabeca, ini, dur, per, off }) => {
      const u = ((t + off) % per) / dur; const vis = u < 1 ? Math.sin(u * Math.PI) : 0;
      g.position.set(ini.x + u * 7, ini.y - u * 3.5, ini.z); g.rotation.z = Math.atan2(-3.5, 7) + Math.PI;
      rastro.material.opacity = 0.7 * vis; cabeca.material.opacity = vis;
    });
    borboletas.forEach(({ b, a1, a2, f, rr, h, v }, i) => {
      const ang = f + t * v;
      b.position.set(Math.cos(ang) * rr, h + Math.sin(t * 1.7 + i) * 0.25, Math.sin(ang) * rr * 0.8 - 0.4);
      b.rotation.y = -ang + Math.PI / 2;
      const bate = 0.3 + 0.9 * Math.abs(Math.sin(t * 9 + i)); a1.rotation.y = -bate; a2.rotation.y = Math.PI + bate;
    });
    luzinhas.forEach((l, i) => { l.material.emissiveIntensity = 1.8 + 0.6 * Math.sin(t * 2 + i * 1.4); l.position.x += Math.sin(t * 1.2 + i) * 0.0008; });
    vidroL.material.emissiveIntensity = 2.3 + Math.sin(t * 3.1) * 0.15; lanternaA.rotation.z = Math.sin(t * 0.8) * 0.05; lanternaB.rotation.z = Math.sin(t * 0.85 + 1) * 0.05; luzArvore.intensity = 4.5 + Math.sin(t * 7.1) * 0.25; lant.rotation.z = Math.sin(t * 0.9) * 0.04;
    veu.material.opacity = 0.14 + 0.06 * Math.sin(t * 1.3);
    Qv.identity();
    for (let i = 0; i < NV; i++) {
      const [a, hh, d, s1, s2] = sv[i];
      const ang = a + t * (0.08 + s1 * 0.1);
      Pv.set(Math.cos(ang) * (2.5 + d), hh + Math.sin(t * (0.6 + s2) + i) * 0.3, Math.sin(ang) * (1.5 + d) - 1);
      const pis = 0.5 + 0.5 * Math.sin(t * (1.5 + s1 * 2) + i * 2.1);
      Mx.compose(Pv, Qv, Sv.setScalar((0.03 + 0.05 * pis * (0.5 + s2)) * (1 + finalK * 0.9)));
      vag.setMatrixAt(i, Mx);
    }
    vag.instanceMatrix.needsUpdate = true;
  }
  atualizar(0);

  const V = (x, y, z) => () => new THREE.Vector3(x, y, z);
  return {
    root,
    atualizar,
    ancoras: {
      assento: V(0, 0.62, -0.4),
      ceu: V(-3.2, 8.5, 3.2),
      centro: V(0, 0.4, 0),
      estrela: V(2.2, 1.4, -1.0),
      lanterna: V(-1.2, 2.2, 1.6),
    },
    lugares: { principal: { pos: [0, 0.62, -0.42], rotY: (typeof window !== "undefined" && window.ELAM_COMO_MIGUEL === false) ? -0.38 : 0 } }, // (16/dez) o usuário preferiu o corpo como estava (rotY 0, posição do Miguel) // Elam virado para a esquerda (lado contrário à árvore)
    nevoa: { cor: CEU.nevoa ?? 0x05060f, densidade: CEU.nevoa ? 0.012 : 0.01 },
    // acabamento de imagem: sombreamento de contato (AO), contraste, vinheta e um toque quente
    // (12/dez) o usuário preferiu as cores FORTES de antes (o teste suave foi desfeito)
    estilo: !(typeof window !== "undefined" && window.ELAM_LUZ === "forte")
      ? { dof: (typeof window !== "undefined" && window.ELAM_DOF) ? { abertura: +window.ELAM_DOF.split(",")[0], max: +window.ELAM_DOF.split(",")[1] } : { abertura: 0.002, max: 0.005 } /* ✅ (14/dez) céu real quase nítido */, ao: { raio: 0.6, forca: 0.5 }, grade: { contraste: 1.03, saturacao: 1.05, vinheta: 0.18 }, quente: 0.03 }
      : { ao: { raio: 0.6, forca: 0.9 }, grade: { contraste: 1.1, saturacao: 1.0, vinheta: 0.3 }, quente: 0.04 },
  };
}
