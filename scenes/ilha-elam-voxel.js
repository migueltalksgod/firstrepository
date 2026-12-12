// Cenário do ELAM em VOXEL (12/dez/2026): o mundo do Elam (scenes/ilha-elam.js) refeito em quadradinhos,
// no padrão voxel do Miguel. Mundinho redondo (topo em domo suave com degraus, fundo arredondado),
// árvore com lanterna e luzinhas (direita-atrás), FOGUEIRA (esquerda), baú, estrela no pedestal, luneta,
// canteiros, borboletas de luz, pedrinhas orbitando, pedra-seixo onde o Elam senta.
// Céu: roxo/azul profundo com via-láctea, planetas voxel SEM anel, Terra e lua crescente ao fundo, estrelas cadentes.
// Sem arco/portal, sem livros, sem laguinho, sem cogumelos (para não repetir a ilha do Miguel nem o Nilo).

export const perfil = { id: "ilha-elam-voxel", nome: "Mundo do Elam (voxel)" };

const P = {
  grama: [0x62b83e, 0x74c844, 0x58aa38, 0x84d24c, 0x6abf40, 0x7fcf55],
  terra: [0x8e5236, 0x7c4430, 0x9e6040, 0x86492f],
  pedra: [0xa49cbc, 0xb2abc8, 0x958dae, 0xbcb5cf],
  folha: [0x4f9a38, 0x5fae3e, 0x3f8a32, 0x72c048],
  madeira: [0x8a5a2e, 0x7a4b22, 0x9c6a38],
};

export function construir(THREE, kit) {
  const { Batch, rng, jitter, box, mat } = kit;
  const root = new THREE.Group();
  root.name = "ilha-elam-voxel";
  const r = rng(7171);
  const pick = (a) => a[Math.floor(r() * a.length)];
  const S = 0.5; // voxel do terreno

  // ---------------- terreno: domo suave em degraus + fundo arredondado ----------------
  const RI = 5.3, RD = 8.5;
  const chao = (x, z) => {
    const d = Math.hypot(x, z);
    if (d < 1.4) return 0;
    const y = (Math.sqrt(Math.max(0, RD * RD - d * d)) - Math.sqrt(RD * RD - 1.96)) * 0.5;
    return Math.round(y / (S / 2)) * (S / 2);
  };
  const grama = new Batch({ radius: 0.06 });
  const terra = new Batch({ radius: 0.06 });
  const N = Math.ceil(RI / S);
  for (let i = -N; i <= N; i++)
    for (let k = -N; k <= N; k++) {
      const x = i * S, z = k * S, d = Math.hypot(x, z);
      const borda = RI * (1 + (kit.noise1(Math.atan2(z, x) * 3, 9) - 0.5) * 0.08);
      if (d > borda) continue;
      const top = chao(x, z);
      grama.add(x, top - S / 2, z, S, S, S, jitter(pick(P.grama), r, 0.07));
      if (d > borda - 0.7 && r() < 0.6) grama.add(x, top - S * 1.5, z, S * 1.01, S, S * 1.01, jitter(pick(P.grama), r, 0.07));
      const fundo = -Math.sqrt(Math.max(0, RI * RI - d * d)) * 0.85 - r() * 0.4;
      for (let y = top - S * 1.5; y > fundo; y -= S) {
        const cor = r() < 0.07 ? pick(P.pedra) : pick(P.terra);
        terra.add(x, y, z, S, S, S, jitter(cor, r, 0.07));
      }
    }
  root.add(grama.build(), terra.build());

  // ---------------- pedra-seixo onde o Elam senta (oval de cubos, sem encosto) ----------------
  const pedra = new Batch({ radius: 0.08, roughness: 0.9 });
  const B = 0.31;
  for (let i = -2; i <= 2; i++)
    for (let k = -1; k <= 1; k++) {
      if (Math.abs(i) === 2 && Math.abs(k) === 1) continue;
      pedra.add(i * B, B / 2, -0.45 + k * B, B, B, B, jitter(pick(P.pedra), r, 0.05));
      if (Math.abs(i) < 2) pedra.add(i * B, B * 1.5, -0.45 + k * B, B, B, B, jitter(pick(P.pedra), r, 0.05));
    }
  for (const [x, z, s] of [[-0.95, -0.05, 0.22], [0.9, 0.05, 0.18]]) pedra.add(x, s / 2, z, s * 1.2, s, s, jitter(pick(P.pedra), r, 0.05));
  // pedrinhas soltas
  for (let n = 0; n < 5; n++) {
    const a = r() * 6.28, d = 2 + r() * 2.6, s = 0.16 + r() * 0.18;
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.85;
    pedra.add(x, chao(x, z) + s / 2 - 0.04, z, s, s * 0.8, s, jitter(pick(P.pedra), r, 0.06));
  }

  // ---------------- relevos de grama, arbustos ----------------
  const folhas = new Batch({ radius: 0.04 });
  for (let n = 0; n < 90; n++) {
    const a = r() * 6.28, d = 1.3 + Math.sqrt(r()) * 3.7;
    const x = Math.cos(a) * d, z = Math.sin(a) * d;
    folhas.add(x, chao(x, z) + 0.035, z, 0.22 + r() * 0.2, 0.07, 0.22 + r() * 0.2, jitter(pick([0x84d24c, 0x92da58, 0x74c844]), r, 0.06));
  }
  for (const [bx, bz] of [[3.9, -0.4], [-3.9, 0.7], [-1.6, -3.2], [2.9, 2.4], [-2.7, 2.7], [0.5, -3.5]]) {
    const gy = chao(bx, bz);
    for (let k = 0; k < 8; k++) {
      const s2 = 0.32 + r() * 0.2;
      folhas.cube(bx + (r() - 0.5) * 0.65, gy + s2 / 2 + r() * 0.25, bz + (r() - 0.5) * 0.55, s2, jitter(pick(P.folha), r, 0.1));
    }
  }

  // ---------------- canteiros de flores (cubinhos coloridos) ----------------
  const flores = new Batch({ radius: 0.03 });
  for (const [cx, cz, c1] of [[-1.9, 1.7, 0xffb3c8], [2.3, 1.6, 0xfff0a0], [-3.3, -0.1, 0xc8b8ff], [0.7, 2.7, 0xffd0b0], [-0.9, 3.4, 0xffffff], [1.6, 3.6, 0xc8b8ff]]) {
    for (let k = 0; k < 12; k++) {
      const x = cx + (r() - 0.5) * 0.9, z = cz + (r() - 0.5) * 0.6, gy = chao(x, z);
      flores.add(x, gy + 0.08, z, 0.04, 0.16, 0.04, 0x3f8f35);
      flores.add(x, gy + 0.19, z, 0.11, 0.08, 0.11, k % 3 ? c1 : 0xffffff);
      flores.add(x, gy + 0.235, z, 0.05, 0.03, 0.05, 0xf2c330);
    }
  }

  // ---------------- árvore (direita, atrás) com copa redonda, luzinhas e lanterna ----------------
  const arvore = new Batch({ radius: 0.05 });
  const AX = 3.0, AZ = -2.1, AY = chao(AX, AZ);
  for (let y = 0; y < 2.9; y += 0.36) arvore.add(AX, AY + y + 0.18, AZ, 0.5, 0.36, 0.5, jitter(0x7a4a2a, r, 0.06));
  arvore.add(AX - 0.45, AY + 2.05, AZ + 0.1, 0.6, 0.18, 0.18, 0x6e4224);
  const copa = [];
  for (let x = -4; x <= 4; x++)
    for (let y = -3; y <= 3; y++)
      for (let z = -4; z <= 4; z++) {
        const d = Math.hypot(x / 4.2, y / 3.2, z / 3.8);
        if (d > 1 || d < 0.6) continue;
        const p = [AX + x * 0.38, AY + 3.6 + y * 0.38, AZ + z * 0.38];
        arvore.cube(...p, 0.4, jitter(pick([0x4f9a33, 0x5aa83a, 0x6cbd45, 0x3f8f35]), r, 0.08));
        if (d > 0.88 && r() < 0.07 && z > -1) copa.push(p);
      }
  for (const [x, z] of [[-0.35, 0], [0.35, 0.1], [0, -0.3]]) arvore.add(AX + x, AY + 0.1, AZ + z, 0.32, 0.2, 0.32, 0x6e4224);
  root.add(arvore.build());
  const matLuz = mat(0xffe08a, { emissive: 0xffc04a, emissiveIntensity: 2.2 });
  const luzinhas = [];
  for (const p of copa.slice(0, 16)) {
    const c = box(0.12, 0.12, 0.12, 0, { material: matLuz.clone(), radius: 0.02, castShadow: false });
    c.position.set(p[0], p[1], p[2] + 0.22);
    root.add(c); luzinhas.push(c);
  }
  const lant = new THREE.Group();
  lant.position.set(AX - 0.7, AY + 2.05, AZ + 0.1);
  const hs = box(0.03, 0.3, 0.03, 0x3b2b22, { radius: 0.01 }); hs.position.y = -0.15;
  const vidro = box(0.22, 0.26, 0.22, 0, { material: mat(0xffd36b, { emissive: 0xffae3a, emissiveIntensity: 2.2 }), radius: 0.02, castShadow: false });
  vidro.position.y = -0.45;
  const tp = box(0.28, 0.06, 0.28, 0x3b2b22, { radius: 0.02 }); tp.position.y = -0.3;
  const bs = tp.clone(); bs.position.y = -0.6;
  lant.add(hs, vidro, tp, bs); root.add(lant);
  const luzArvore = new THREE.PointLight(0xffa64a, 4, 6, 1.5);
  luzArvore.position.set(AX - 0.7, AY + 1.5, AZ + 0.4); root.add(luzArvore);

  // ---------------- FOGUEIRA (esquerda) com tronquinhos para sentar ----------------
  const FX = -2.8, FZ = -1.7, FY = chao(FX, FZ);
  const fog = new Batch({ radius: 0.05 });
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    fog.add(FX + Math.cos(a) * 0.5, FY + 0.09, FZ + Math.sin(a) * 0.5, 0.2, 0.18, 0.2, jitter(pick(P.pedra), r, 0.06), a);
  }
  for (const [ry, y] of [[0.4, 0.08], [-0.7, 0.18], [1.5, 0.13]]) fog.add(FX, FY + y, FZ, 0.7, 0.12, 0.12, jitter(0x5e3a1e, r, 0.05), ry);
  for (const [x, z, ry] of [[1.05, 0.2, 0.3], [-0.35, 1.05, 1.6]]) fog.add(FX + x, FY + 0.17, FZ + z, 0.8, 0.32, 0.32, jitter(P.madeira[0], r, 0.05), ry);
  pedra.add(FX, FY + 0.02, FZ, 0.7, 0.04, 0.7, 0x3a2e2a);
  root.add(fog.build(), pedra.build(), folhas.build(), flores.build());
  const chamas = [];
  [[0, 0.22, 0, 0.26, 0xff7a2a], [0.06, 0.4, 0.04, 0.2, 0xff9a3a], [-0.05, 0.36, -0.06, 0.18, 0xffb347], [0.02, 0.56, 0, 0.13, 0xffd36b], [0, 0.7, 0.02, 0.08, 0xfff0a8]].forEach(([x, y, z, s, c], k) => {
    const f = box(s, s, s, 0, { material: mat(c, { emissive: c, emissiveIntensity: 2.6 }), radius: 0.02, castShadow: false });
    f.position.set(FX + x, FY + y, FZ + z); root.add(f); chamas.push([f, y, s, k]);
  });
  const faiscas = [];
  for (let k = 0; k < 6; k++) {
    const f = box(0.04, 0.04, 0.04, 0, { material: mat(0xffc04a, { emissive: 0xffa030, emissiveIntensity: 3 }), radius: 0.01, castShadow: false });
    root.add(f); faiscas.push(f);
  }
  const luzFogo = new THREE.PointLight(0xff9a4a, 5, 7, 1.4);
  luzFogo.position.set(FX, FY + 1.0, FZ + 0.4); root.add(luzFogo);

  // ---------------- baú (ao lado da pedra) ----------------
  const bau = new THREE.Group();
  bau.position.set(1.75, chao(1.75, -0.75), -0.75); bau.rotation.y = -0.3;
  const corpoBau = box(0.95, 0.55, 0.62, P.madeira[0], { radius: 0.04 }); corpoBau.position.y = 0.3;
  const tampa = box(0.97, 0.22, 0.64, P.madeira[2], { radius: 0.05 }); tampa.position.y = 0.66;
  const fecho = box(0.14, 0.18, 0.05, 0xd8b84a, { radius: 0.02, roughness: 0.4 }); fecho.position.set(0, 0.56, 0.33);
  for (const yy of [0.18, 0.42]) { const fx = box(0.97, 0.05, 0.64, 0x5e3a1a, { radius: 0.01 }); fx.position.y = yy; bau.add(fx); }
  bau.add(corpoBau, tampa, fecho); root.add(bau);

  // ---------------- estrela dourada no pedestal ----------------
  const EX = 2.6, EZ = 0.2, EY = chao(EX, EZ);
  const ped = new Batch({ radius: 0.07 });
  for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) for (let y = 0; y < 2; y++) ped.add(EX - 0.165 + i * 0.33, EY + 0.165 + y * 0.33, EZ - 0.165 + k * 0.33, 0.33, 0.33, 0.33, jitter(pick(P.pedra), r, 0.06));
  root.add(ped.build());
  const estrela = new THREE.Group();
  const matEstrela = mat(0xffd23a, { emissive: 0xffb300, emissiveIntensity: 1.4, roughness: 0.5 });
  ["..X..", "..X..", "XXXXX", ".XXX.", ".X.X."].forEach((l, j) => [...l].forEach((ch, i) => {
    if (ch !== "X") return;
    const c = box(0.1, 0.1, 0.12, 0, { material: matEstrela, radius: 0.02, castShadow: false });
    c.position.set((i - 2) * 0.1, (2 - j) * 0.1, 0); estrela.add(c);
  }));
  const EST_Y = EY + 1.05;
  estrela.position.set(EX, EST_Y, EZ); root.add(estrela);
  const luzEstrela = new THREE.PointLight(0xffc54a, 2.5, 4, 1.6); luzEstrela.position.set(EX, EST_Y, EZ + 0.3); root.add(luzEstrela);

  // ---------------- luneta voxel no tripé (atrás) ----------------
  const luneta = new THREE.Group();
  luneta.position.set(1.0, chao(1.0, -2.4), -2.4); luneta.rotation.y = 0.5;
  for (const a of [0, 2.1, 4.2]) {
    const pe = box(0.06, 0.95, 0.06, 0x5a4636, { radius: 0.02 });
    pe.position.set(Math.cos(a) * 0.17, 0.45, Math.sin(a) * 0.17); pe.rotation.set(Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22);
    luneta.add(pe);
  }
  const tubo = new THREE.Group(); tubo.position.y = 0.95; tubo.rotation.set(0, 0, 0.85);
  const t1 = box(0.16, 0.8, 0.16, 0xc9a24a, { radius: 0.03, roughness: 0.4 }); t1.position.y = 0.22;
  const t2 = box(0.2, 0.12, 0.2, 0x3a3a48, { radius: 0.03 }); t2.position.y = 0.66;
  const t3 = box(0.1, 0.16, 0.1, 0x3a3a48, { radius: 0.02 }); t3.position.y = -0.22;
  tubo.add(t1, t2, t3); luneta.add(tubo); root.add(luneta);

  // ---------------- luzinhas no chão ----------------
  const luzChao = [];
  for (const [x, z] of [[-1.4, 1.2], [1.1, 2.1], [-3.2, -2.6], [3.6, 0.9], [-0.9, -2.4], [-2.2, 3.4]]) {
    const c = box(0.14, 0.14, 0.14, 0, { material: matLuz.clone(), radius: 0.02, castShadow: false });
    c.position.set(x, chao(x, z) + 0.07, z); root.add(c); luzChao.push(c);
  }

  // ---------------- borboletas de luz (asas = plaquinhas quadradas) ----------------
  const borboletas = [];
  const matAsa = new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
  const asaGeo = new THREE.PlaneGeometry(0.12, 0.1); asaGeo.translate(0.06, 0, 0);
  for (let k = 0; k < 6; k++) {
    const b = new THREE.Group();
    const a1 = new THREE.Mesh(asaGeo, matAsa), a2 = new THREE.Mesh(asaGeo, matAsa);
    a1.rotation.x = a2.rotation.x = -Math.PI / 2;
    const p1 = new THREE.Group(), p2 = new THREE.Group(); p1.add(a1); p2.add(a2); p2.rotation.y = Math.PI;
    b.add(p1, p2); root.add(b);
    borboletas.push({ b, p1, p2, f: r() * 6.28, rr: 1.6 + r() * 2.6, h: 0.8 + r() * 1.6, v: 0.25 + r() * 0.25 });
  }

  // ---------------- pedrinhas voxel orbitando o mundinho ----------------
  const orbita = new THREE.Group(); orbita.position.set(0, -1.5, 0); root.add(orbita);
  const orb = new Batch({ radius: 0.06 });
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * Math.PI * 2, rr = RI + 1.2 + (k % 2) * 0.6, s = 0.2 + r() * 0.2;
    orb.cube(Math.cos(a) * rr, (k % 3 - 1) * 1.1, Math.sin(a) * rr, s, jitter(pick(P.pedra), r, 0.08));
  }
  orbita.add(orb.build());

  // ---------------- céu: roxo/azul profundo + via-láctea (o do Elam) ----------------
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
          vec3 baixo = vec3(0.09,0.06,0.24), meio = vec3(0.14,0.08,0.32), alto = vec3(0.04,0.04,0.16), roxo = vec3(0.24,0.10,0.40);
          vec3 c = mix(baixo, meio, smoothstep(-0.3, 0.2, y)); c = mix(c, alto, smoothstep(0.3, 0.95, y));
          float nuv = fbm(d * 3.2 + 5.0), nuv2 = fbm(d * 8.0 - 2.0);
          c = mix(c, roxo, smoothstep(0.45, 0.85, nuv) * 0.6);
          vec3 eixo = normalize(vec3(0.55, 0.35, 0.75));
          float faixa = exp(-pow(dot(d, eixo) / 0.22, 2.0));
          c += faixa * (mix(vec3(0.2,0.3,0.95), vec3(0.45,0.18,0.75), nuv) * (0.45 * nuv + 0.3 * nuv2));
          c += faixa * smoothstep(0.62, 0.9, nuv2) * vec3(0.5,0.4,0.9) * 0.35;
          gl_FragColor = vec4(c, 1.0);
        }`,
    })
  );
  ceu.renderOrder = -10; root.add(ceu);

  // estrelas quadradinhas (voxel) cintilando
  const NE = 1200;
  const pos = new Float32Array(NE * 3), tam = new Float32Array(NE), fase = new Float32Array(NE), corE = new Float32Array(NE * 3);
  const paleta = [[1, 1, 1], [0.8, 0.85, 1], [1, 0.9, 0.6], [0.85, 0.75, 1]];
  for (let i = 0; i < NE; i++) {
    const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u);
    pos.set([Math.cos(a) * s * 250, u * 250, Math.sin(a) * s * 250], i * 3);
    tam[i] = r() < 0.06 ? 7 + r() * 6 : 2 + r() * 3.5; fase[i] = r() * 50;
    corE.set(paleta[Math.floor(r() * paleta.length)], i * 3);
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
      void main(){ vC = cor; vA = 0.55 + 0.45*sin(uT*1.7 + fase); gl_PointSize = tam * uEsc; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 q = abs(gl_PointCoord - 0.5); float m = max(q.x, q.y); float a = smoothstep(0.5, 0.3, m); gl_FragColor = vec4(vC * vA * a * 1.2, 1.0); }`,
  });
  const estrelas = new THREE.Points(ge, matE); estrelas.renderOrder = -9; root.add(estrelas);

  // ---------------- planetas VOXEL sem anel, Terra e lua crescente ----------------
  const esferaVoxel = (raio, passo, corFn, pular = () => false) => {
    const b = new Batch({ radius: 0.12 * passo, roughness: 0.75 });
    const n = Math.ceil(raio / passo);
    for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) {
      const d = Math.hypot(x, y, z) * passo;
      if (d <= raio && d > raio - passo * 1.8 && !pular(x, y, z)) b.cube(x * passo, y * passo, z * passo, passo, corFn(x, y, z));
    }
    const m = b.build(); m.castShadow = m.receiveShadow = false;
    m.material.emissive = new THREE.Color(0xffffff); m.material.emissiveIntensity = 0.12; m.material.fog = false;
    return m;
  };
  const planetas = [];
  const planeta = (raio, c1, c2, x, y, z) => {
    const m = esferaVoxel(raio, raio / 4, (i, j) => jitter(Math.sin(j * 1.3 + i * 0.4) > 0 ? c1 : c2, r, 0.07));
    m.position.set(x, y, z); root.add(m); planetas.push({ m, y, f: planetas.length * 1.7 }); return m;
  };
  planeta(0.9, 0xe0a26a, 0xc27a4a, 4, 7.5, -22);   // alaranjado
  planeta(2.2, 0x9a6ad8, 0x6a4ab0, -16, 5, -30);   // lilás
  planeta(0.6, 0x5fd0c8, 0x3a9a98, -2, 13, -26);   // turquesa
  planeta(1.3, 0xf2a0c0, 0xc86a9a, 15, 6, -30);    // rosado
  planeta(0.45, 0xd8584a, 0xa83a30, 8, 15, -28);   // vermelhinho
  planeta(3.2, 0x4a5ab8, 0x2a3a88, 30, 24, -70);   // azul-escuro
  const terraP = esferaVoxel(4, 0.7, (x, y, z) => {
    const q = new THREE.Vector3(x, y, z).normalize();
    if (Math.abs(q.y) > 0.82) return jitter(0xeef4ff, r, 0.03);
    const n = Math.sin(q.x * 4.1 + Math.sin(q.y * 3.3) * 1.6) + Math.cos(q.z * 3.7 - q.x * 2.1) + 0.6 * Math.sin(q.y * 7.3 + q.z * 5.1);
    return n > 0.3 ? jitter(n > 1.2 ? 0x8a9a5a : 0x4f9a4a, r, 0.08) : jitter(0x2f6ad0, r, 0.08);
  });
  terraP.position.set(-24, 20, -80); terraP.rotation.z = 0.4; root.add(terraP);
  const luaP = esferaVoxel(1.6, 0.32, () => jitter(0xf4f0e2, r, 0.04), (x, y, z) => Math.hypot(x - 2.2, y - 1.2, z + 1) * 0.32 < 1.55);
  luaP.material.emissiveIntensity = 0.45;
  luaP.position.set(18, 20, -48); luaP.lookAt(0, 2, 8); root.add(luaP);

  // ---------------- estrelas cadentes ----------------
  const cadentes = [];
  for (let k = 0; k < 3; k++) {
    const g = new THREE.Group();
    const rastro = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.06), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    rastro.position.x = 1.3; g.add(rastro);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: 0xfff4d0, transparent: true, opacity: 0, fog: false }));
    g.add(cab); root.add(g);
    cadentes.push({ g, rastro, cab, ini: new THREE.Vector3(-8 + k * 9, 14 + k * 2.5, -26 - k * 4), dur: 1.4, per: 5.5 + k * 1.7, off: k * 2.1 });
  }

  // ---------------- partículas amarelas (as mesmas) ----------------
  const NV = 34;
  const vag = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffd27a }), NV);
  const sv = Array.from({ length: NV }, () => [r() * 6.28, 1.2 + r() * 5.5, 0.3 + r() * 3.2, r(), r()]);
  root.add(vag);
  const Mx = new THREE.Matrix4(), Pv = new THREE.Vector3(), Qv = new THREE.Quaternion(), Sv = new THREE.Vector3();

  // ---------------- luzes ----------------
  root.add(new THREE.HemisphereLight(0x8f86ff, 0x2a2030, 0.75));
  const lua = new THREE.DirectionalLight(0xa9b8ff, 1.0); lua.position.set(6, 9, -6); root.add(lua);
  const chave = new THREE.DirectionalLight(0xffd6a6, 1.05);
  chave.position.set(-5, 8, 7); chave.castShadow = true; chave.shadow.mapSize.set(1024, 1024);
  Object.assign(chave.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  chave.shadow.bias = -0.0008; chave.shadow.normalBias = 0.02; root.add(chave);
  const preench = new THREE.DirectionalLight(0xc7b6ff, 0.35); preench.position.set(4, 2, 8); root.add(preench);

  function atualizar(t, { escalaPontos = 1 } = {}) {
    matE.uniforms.uT.value = t; matE.uniforms.uEsc.value = escalaPontos;
    planetas.forEach(({ m, y, f }, i) => { m.rotation.y = t * (0.04 + i * 0.01); m.position.y = y + Math.sin(t * 0.5 + f) * 0.15; });
    terraP.rotation.y = t * 0.03;
    estrela.rotation.y = Math.sin(t * 0.8) * 0.35; estrela.position.y = EST_Y + Math.sin(t * 1.3) * 0.05;
    lant.rotation.z = Math.sin(t * 0.9) * 0.04;
    luzArvore.intensity = 4 + Math.sin(t * 7.1) * 0.25;
    luzinhas.forEach((l, i) => (l.material.emissiveIntensity = 1.6 + 0.8 * Math.sin(t * 2 + i * 1.3)));
    luzChao.forEach((l, i) => (l.material.emissiveIntensity = 1.8 + 0.6 * Math.sin(t * 1.6 + i * 2)));
    chamas.forEach(([f, y, s, k]) => {
      const sx = s * (1 + 0.15 * Math.sin(t * (8 + k * 3) + k));
      f.scale.set(sx, s * (0.9 + 0.3 * Math.abs(Math.sin(t * (6 + k * 2) + k))), sx);
      f.position.y = FY + y + Math.sin(t * 5 + k) * 0.03; f.rotation.y = t * (0.6 + k * 0.2);
    });
    faiscas.forEach((f, k) => {
      const u = ((t * 0.6 + k / 6) % 1);
      f.position.set(FX + Math.sin(k * 2.3 + t) * 0.15 * u, FY + 0.5 + u * 1.4, FZ + Math.cos(k * 1.7) * 0.12 * u);
      f.scale.setScalar(0.04 * (1 - u) + 0.005);
    });
    luzFogo.intensity = 5 + Math.sin(t * 9.3) * 0.5 + Math.sin(t * 13.1) * 0.3;
    orbita.rotation.y = t * 0.06;
    cadentes.forEach(({ g, rastro, cab, ini, dur, per, off }) => {
      const u = ((t + off) % per) / dur; const vis = u < 1 ? Math.sin(u * Math.PI) : 0;
      g.position.set(ini.x + u * 7, ini.y - u * 3.5, ini.z); g.rotation.z = Math.atan2(-3.5, 7) + Math.PI;
      rastro.material.opacity = 0.7 * vis; cab.material.opacity = vis;
    });
    borboletas.forEach(({ b, p1, p2, f, rr, h, v }, i) => {
      const ang = f + t * v;
      b.position.set(Math.cos(ang) * rr, h + Math.sin(t * 1.7 + i) * 0.25, Math.sin(ang) * rr * 0.8 - 0.4);
      b.rotation.y = -ang;
      const bate = 0.3 + 0.9 * Math.abs(Math.sin(t * 9 + i)); p1.rotation.z = bate; p2.rotation.z = -bate;
    });
    Qv.identity();
    for (let i = 0; i < NV; i++) {
      const [a, hh, d, s1, s2] = sv[i];
      const ang = a + t * (0.08 + s1 * 0.1);
      Pv.set(Math.cos(ang) * (2.5 + d), hh + Math.sin(t * (0.6 + s2) + i) * 0.3, Math.sin(ang) * (1.5 + d) - 1);
      const pis = 0.5 + 0.5 * Math.sin(t * (1.5 + s1 * 2) + i * 2.1);
      Mx.compose(Pv, Qv, Sv.setScalar(0.03 + 0.05 * pis * (0.5 + s2)));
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
      estrela: V(EX, EST_Y, EZ),
      lanterna: V(FX, FY + 0.6, FZ),
    },
    lugares: { principal: { pos: [0, 0.62, -0.42], rotY: 0 } },
    nevoa: { cor: 0x120c30, densidade: 0.01 },
  };
}
