// Cenário: Ilha flutuante no espaço (referência: imagem do Miguel sentado no
// banco de pedra, com arco de pedra coberto de trepadeiras, lanterna, livros,
// baú, estrela dourada, ilhas e planetas voxel ao fundo).
//
// Exporta:
//   perfil      -> nome do cenário
//   construir() -> { root, atualizar(t), ancoras, lugares }

export const perfil = { id: "ilha-flutuante", nome: "Ilha flutuante" };

const P = {
  grama: [0x5aa83a, 0x6cbf3f, 0x4f9a33, 0x7ccc45, 0x64b23c],
  terra: [0x8a4a32, 0x7a3e2b, 0x9b5a3c, 0x83432f],
  pedra: [0x8c8597, 0x9a93a6, 0x7a7486, 0xa59fb0],
  folha: [0x3f8f35, 0x56aa3b, 0x2f7a2c, 0x6cbd45],
  madeira: [0x8a5a2e, 0x7a4b22, 0x9c6a38],
};

import { ilhaLisa, ilhaLisaFundo, assentar, seguir } from "./_ilha-lisa.js";

export function construir(THREE, kit, opcoes = {}) {
  const { Batch: BatchK, rng, jitter, box: boxK, mat, voxelSphere, miniIsland: miniK, noise1 } = kit;
  // opcoes.redonda (pedido do usuário, 10/dez/2026): mesma ilha, com todas as peças bem arredondadas (formas macias)
  const LISA = !!opcoes.redonda; // tudo liso: chão verde contínuo, pedras/árvore/arco em formas suaves (sem pecinhas)
  const RED = LISA ? 5 : 1;
  const Batch = class extends BatchK { constructor(o = {}) { super({ ...o, radius: Math.min(0.42, (o.radius ?? 0.05) * RED) }); } };
  const box = (sx, sy, sz, c, o = {}) => boxK(sx, sy, sz, c, { ...o, radius: Math.min(0.42, (o.radius ?? 0.04) * RED) });
  const miniIsland = (s, n, seed, pal) => { const m = miniK(s, n, seed, pal); if (RED > 1) m.geometry = kit.roundedBox(0.4); return m; };
  const root = new THREE.Group();
  root.name = "ilha";
  const r = rng(4242);
  const pick = (arr) => arr[Math.floor(r() * arr.length)];
  const S = 0.5; // tamanho do voxel do terreno

  // ---------------- terreno ----------------
  const ilha = new THREE.Group();
  root.add(ilha);
  const grama = new Batch({ radius: 0.06 });
  const terra = new Batch({ radius: 0.06 });
  const RX = 9.2, RZ = 7.2; // raio em voxels
  for (let i = -Math.ceil(RX); i <= RX; i++)
    for (let k = -Math.ceil(RZ); k <= RZ; k++) {
      const d = Math.hypot(i / RX, k / RZ);
      const borda = 1 + (noise1(Math.atan2(k, i) * 3, 5) - 0.5) * 0.18;
      if (d > borda) continue;
      const x = i * S, z = k * S;
      const relevo = d < 0.7 && r() < 0.06 ? S * 0.5 : 0;
      grama.add(x, -S / 2 + relevo * 0.3, z, S, S, S, jitter(pick(P.grama), r, 0.08));
      // grama "escorrendo" pela borda
      if (d > borda - 0.13 && r() < 0.55) grama.add(x, -S * 1.5, z, S * 1.01, S, S * 1.01, jitter(pick(P.grama), r, 0.08));
      const prof = Math.max(1, Math.round((1 - d) * 9 + r() * 2.5));
      for (let y = 1; y <= prof; y++) {
        const enc = 1 - (y / (prof + 2)) * 0.12;
        const cor = r() < 0.08 ? pick(P.pedra) : pick(P.terra);
        terra.add(x, -S / 2 - y * S, z, S * enc, S, S * enc, jitter(cor, r, 0.07));
      }
    }
  if (!LISA) ilha.add(grama.build(), terra.build());

  // ---------------- banco de pedra (assento do Miguel) ----------------
  const pedra = new Batch({ radius: 0.07, roughness: 0.92 });
  const B = 0.31;
  for (let i = -2; i <= 2; i++)
    for (let k = -1; k <= 1; k++)
      for (let y = 0; y < 2; y++) pedra.add(i * B, B / 2 + y * B, -0.45 + k * B, B, B, B, jitter(pick(P.pedra), r, 0.06));
  // encosto atrás
  for (let i = -2; i <= 2; i++)
    for (let y = 2; y < 5; y++) if (!(y === 4 && Math.abs(i) === 2)) pedra.add(i * B, B / 2 + y * B, -0.45 - 2 * B, B, B, B, jitter(pick(P.pedra), r, 0.06));

  // ---------------- arco de pedra com trepadeiras ----------------
  const ARCO = { x0: -2.9, x1: -1.1, z: -1.35, h: 3.1 };
  const A = 0.36;
  for (const x of [ARCO.x0, ARCO.x1])
    for (let y = 0; y < ARCO.h; y += A)
      for (const dz of [0, -A]) pedra.add(x + (r() - 0.5) * 0.03, y + A / 2, ARCO.z + dz, A, A, A, jitter(pick(P.pedra), r, 0.06));
  for (let x = ARCO.x0; x <= ARCO.x1 + 0.01; x += A)
    for (const dz of [0, -A]) {
      pedra.add(x, ARCO.h + A / 2, ARCO.z + dz, A, A, A, jitter(pick(P.pedra), r, 0.06));
      if (r() < 0.6) pedra.add(x, ARCO.h + A * 1.5, ARCO.z + dz, A, A * 0.8, A, jitter(pick(P.pedra), r, 0.06));
    }
  // pedras soltas pelo chão
  for (let n = 0; n < 9; n++) {
    const a = r() * 6.28, d = 2 + r() * 2.2;
    const s = 0.25 + r() * 0.35;
    const px = Math.cos(a) * d, pz = Math.sin(a) * d * 0.75;
    if (px > 1.1 && px < 3.7 && pz > 0.4 && pz < 2.8) continue; // não cair no laguinho
    pedra.add(px, s / 2 - 0.05, pz, s, s, s, jitter(pick(P.pedra), r, 0.06));
  }
  if (!LISA) ilha.add(pedra.build());

  const folhas = new Batch({ radius: 0.04 });
  // trepadeira descendo pelos pilares e pelo topo
  for (const x of [ARCO.x0, ARCO.x1]) {
    let y = ARCO.h + A;
    let ox = (x === ARCO.x0 ? 1 : -1) * A * 0.5;
    while (y > 0.2) {
      const s = 0.14 + r() * 0.12;
      folhas.cube(x + ox + (r() - 0.5) * 0.1, y, ARCO.z + A * 0.55 + r() * 0.05, s, jitter(pick(P.folha), r, 0.1));
      if (r() < 0.5) folhas.cube(x + ox + (r() - 0.5) * 0.3, y - 0.1, ARCO.z + A * 0.5, s * 0.8, jitter(pick(P.folha), r, 0.1));
      y -= 0.13 + r() * 0.12;
      ox += (r() - 0.5) * 0.08;
    }
  }
  for (let x = ARCO.x0; x <= ARCO.x1; x += 0.12) {
    folhas.cube(x, ARCO.h + A * 2 + r() * 0.08, ARCO.z - A * 0.4, 0.16 + r() * 0.12, jitter(pick(P.folha), r, 0.1));
    if (r() < 0.45) folhas.cube(x, ARCO.h - 0.05 - r() * 0.4, ARCO.z + A * 0.55, 0.12 + r() * 0.08, jitter(pick(P.folha), r, 0.1));
  }
  // grama baixa: só "relevos" de grama, rente ao chão (sem lâminas altas)
  for (let n = 0; n < 70; n++) {
    const a = r() * 6.28, d = 1.2 + Math.sqrt(r()) * 3.2;
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.78;
    if (x > 1.3 && x < 3.5 && z > 0.6 && z < 2.6) continue; // lago
    folhas.add(x, 0.03, z, 0.22 + r() * 0.2, 0.07, 0.22 + r() * 0.2, jitter(pick([0x7ccc45, 0x8ad44e, 0x6cbf3f]), r, 0.06));
  }
  // arbustos arredondados nas bordas
  const arbustos = [[-3.6, -0.4], [3.9, -0.9], [-2.2, 2.4], [0.9, -2.6], [-4.0, 1.2]];
  for (const [bx, bz] of arbustos) {
    for (let k = 0; k < 7; k++) {
      const s2 = 0.32 + r() * 0.2;
      folhas.cube(bx + (r() - 0.5) * 0.6, s2 / 2 + r() * 0.25, bz + (r() - 0.5) * 0.5, s2, jitter(pick(P.folha), r, 0.1));
    }
  }
  if (!LISA) ilha.add(folhas.build());

  // ---------------- flores ----------------
  const flores = new Batch({ radius: 0.03 });
  const posFlores = [];
  for (let n = 0; n < 16; n++) {
    const a = r() * 6.28, d = 1.4 + r() * 3;
    const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.75;
    if (x > 1.2 && x < 3.6 && z > 0.5 && z < 2.7) continue;
    posFlores.push([x, z]);
    flores.add(x, 0.07, z, 0.04, 0.14, 0.04, 0x4f9a33);
    for (const [dx, dz] of [[0.07, 0], [-0.07, 0], [0, 0.07], [0, -0.07]]) flores.add(x + dx, 0.16, z + dz, 0.08, 0.04, 0.08, 0xf7f4ee);
    flores.add(x, 0.175, z, 0.07, 0.05, 0.07, 0xf2c330);
  }
  if (!LISA) ilha.add(flores.build());

  // ---------------- árvore com lanterna (direita, atrás) ----------------
  const arvore = new Batch({ radius: 0.05 });
  const AX = 3.3, AZ = -2.1;
  for (let y = 0; y < 2.8; y += 0.36) arvore.add(AX, y + 0.18, AZ, 0.5, 0.36, 0.5, jitter(0x7a4a2a, r, 0.06));
  arvore.add(AX - 0.45, 2.0, AZ + 0.1, 0.6, 0.18, 0.18, 0x6e4224); // galho da lanterna
  for (let k = 0; k < 46; k++) {
    const ang = r() * 6.28, rad = Math.sqrt(r()) * 1.5;
    const s3 = 0.42 + r() * 0.2;
    arvore.cube(AX + Math.cos(ang) * rad, 3.0 + r() * 1.3 - rad * 0.25, AZ + Math.sin(ang) * rad * 0.9, s3, jitter(pick([0x4f9a33, 0x5aa83a, 0x6cbd45, 0x3f8f35]), r, 0.08));
  }
  if (!LISA) root.add(arvore.build());
  const lant2 = new THREE.Group();
  lant2.position.set(AX - 0.7, 2.0, AZ + 0.1);
  const h2 = box(0.03, 0.3, 0.03, 0x3b2b22, { radius: 0.01 });
  h2.position.y = -0.15;
  const vid2 = box(0.22, 0.26, 0.22, 0, { material: mat(0xffd36b, { emissive: 0xffae3a, emissiveIntensity: 2.2 }), radius: 0.02, castShadow: false });
  vid2.position.y = -0.45;
  const tp2 = box(0.28, 0.06, 0.28, 0x3b2b22, { radius: 0.02 });
  tp2.position.y = -0.3;
  const bs2 = tp2.clone();
  bs2.position.y = -0.6;
  lant2.add(h2, vid2, tp2, bs2);
  root.add(lant2);
  const luzArvore = new THREE.PointLight(0xffa64a, 4, 6, 1.5);
  luzArvore.position.set(AX - 0.7, 1.5, AZ + 0.4);
  root.add(luzArvore);

  // ---------------- laguinho com vitórias-régias (frente, direita) ----------------
  const lago = new Batch({ radius: 0.05, roughness: 0.9 });
  const LX = 2.4, LZ = 1.6;
  for (let i = -4; i <= 4; i++)
    for (let k = -3; k <= 3; k++) {
      const d = Math.hypot(i / 4.2, k / 3.2);
      if (d > 1.05) continue;
      if (d > 0.78) lago.add(LX + i * 0.25, 0.06, LZ + k * 0.25, 0.27, 0.14, 0.27, jitter(pick(P.pedra), r, 0.06));
    }
  if (!LISA) root.add(lago.build());
  const agua = new THREE.Mesh(
    new THREE.CircleGeometry(1, 32),
    new THREE.MeshStandardMaterial({ color: 0x2c5fb8, roughness: 0.15, metalness: 0.1, emissive: 0x0d1d55, emissiveIntensity: 0.6 })
  );
  agua.rotation.x = -Math.PI / 2;
  agua.scale.set(0.95, 0.72, 1);
  agua.position.set(LX, 0.03, LZ);
  agua.receiveShadow = true;
  root.add(agua);
  const vit = new Batch({ radius: 0.02 });
  for (const [dx, dz, cor] of [[-0.35, 0.1, 0], [0.3, -0.2, 1], [0.1, 0.35, 0]]) {
    vit.add(LX + dx, 0.05, LZ + dz, 0.3, 0.03, 0.26, 0x4fa83a);
    if (cor) vit.add(LX + dx, 0.09, LZ + dz, 0.09, 0.06, 0.09, 0xf29ab8);
  }
  if (!LISA) root.add(vit.build());

  // ---------------- cogumelos e luzinhas no chão ----------------
  const cog = new Batch({ radius: 0.02 });
  for (const [cx, cz] of [[-3.1, 0.6], [-2.9, 0.85], [3.7, -1.3], [1.2, -1.9]]) {
    cog.add(cx, 0.07, cz, 0.06, 0.14, 0.06, 0xf2ead8);
    cog.add(cx, 0.17, cz, 0.18, 0.07, 0.18, 0xd8423a);
    cog.add(cx + 0.04, 0.21, cz + 0.03, 0.04, 0.02, 0.04, 0xffffff);
  }
  if (!LISA) root.add(cog.build());
  const matLuzinha = mat(0xffe08a, { emissive: 0xffc04a, emissiveIntensity: 2.4 });
  for (const [lx, lz] of [[-1.9, 1.7], [1.0, 2.6], [-3.3, -1.6], [3.9, 0.4]]) {
    const c = box(0.14, 0.14, 0.14, 0, { material: matLuzinha, radius: 0.02, castShadow: false });
    c.position.set(lx, 0.07, lz);
    root.add(c);
  }

  // ---------------- livros ----------------
  const livros = new THREE.Group();
  livros.position.set(-1.05, 0.62, -0.35);
  const cores = [[0xb8312b, 0xf2e6cf], [0x2f56a8, 0xf2e6cf], [0xa5322c, 0xf2e6cf]];
  cores.forEach(([capa, papel], i) => {
    const l = box(0.62 - i * 0.04, 0.13, 0.42, capa, { radius: 0.03 });
    l.position.y = i * 0.135 + 0.065;
    l.rotation.y = (r() - 0.5) * 0.3;
    const pg = box(0.58 - i * 0.04, 0.095, 0.4, papel, { radius: 0.02 });
    pg.position.set(0.025, 0, 0.012);
    l.add(pg);
    pg.scale.set(0.96, 0.75, 0.96);
    pg.position.set(0.03, 0, 0.02);
    livros.add(l);
  });
  if (!opcoes.semLivros) root.add(livros); // pedido do usuário (ep. 2 e 3): sem os livros, que piscavam

  // ---------------- baú e estrela dourada ----------------
  const bau = new THREE.Group();
  bau.position.set(1.45, 0, -0.45);
  bau.rotation.y = -0.25;
  const corpoBau = box(0.95, 0.55, 0.62, P.madeira[0], { radius: 0.04 });
  corpoBau.position.y = 0.3;
  const tampa = box(0.97, 0.22, 0.64, P.madeira[2], { radius: 0.05 });
  tampa.position.y = 0.66;
  const fecho = box(0.14, 0.18, 0.05, 0xb9b3bf, { radius: 0.02, roughness: 0.5 });
  fecho.position.set(0, 0.56, 0.33);
  for (const yy of [0.18, 0.42]) {
    const faixa = box(0.97, 0.05, 0.64, 0x5e3a1a, { radius: 0.01 });
    faixa.position.y = yy;
    bau.add(faixa);
  }
  bau.add(corpoBau, tampa, fecho);
  root.add(bau);
  const pedestal = new Batch({ radius: 0.07 });
  for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) for (let y = 0; y < 3; y++) pedestal.add(2.1 + i * 0.33, 0.165 + y * 0.33, -1.25 + k * 0.33, 0.33, 0.33, 0.33, jitter(pick(P.pedra), r, 0.06));
  if (!LISA) root.add(pedestal.build());
  const estrela = new THREE.Group();
  estrela.position.set(2.27, 1.38, -1.08);
  const matEstrela = mat(0xffd23a, { emissive: 0xffb300, emissiveIntensity: 1.4, roughness: 0.5 });
  const forma = ["..X..", "..X..", "XXXXX", ".XXX.", ".X.X."];
  forma.forEach((linha, j) =>
    [...linha].forEach((ch, i) => {
      if (ch !== "X") return;
      const c = box(0.1, 0.1, 0.12, 0, { material: matEstrela, radius: 0.02, castShadow: false });
      c.position.set((i - 2) * 0.1, (2 - j) * 0.1, 0);
      estrela.add(c);
    })
  );
  if (!LISA) root.add(estrela);
  const luzEstrela = new THREE.PointLight(0xffc54a, 4, 5, 1.6);
  luzEstrela.position.set(2.27, 1.45, -0.8);
  root.add(luzEstrela);

  // ---------------- cerca ----------------
  const cerca = new Batch({ radius: 0.04 });
  for (const x of [-3.7, -3.05]) cerca.add(x, 0.35, 0.5, 0.14, 0.7, 0.14, P.madeira[1]);
  for (const y of [0.3, 0.55]) cerca.add(-3.37, y, 0.5, 0.8, 0.09, 0.08, P.madeira[0]);
  if (!LISA) root.add(cerca.build());

  // ---------------- lanterna pendurada no arco ----------------
  const lanterna = new THREE.Group();
  lanterna.position.set((ARCO.x0 + ARCO.x1) / 2, ARCO.h, ARCO.z - A * 0.5);
  const haste = box(0.04, 0.4, 0.04, 0x3b2b22, { radius: 0.01 });
  haste.position.y = -0.2;
  const topoL = box(0.34, 0.08, 0.34, 0x3b2b22, { radius: 0.02 });
  topoL.position.y = -0.42;
  const vidro = box(0.26, 0.32, 0.26, 0xffd36b, {
    material: mat(0xffd36b, { emissive: 0xffae3a, emissiveIntensity: 2.2, roughness: 0.4 }),
    radius: 0.02,
    castShadow: false,
  });
  vidro.position.y = -0.62;
  const baseL = topoL.clone();
  baseL.position.y = -0.8;
  lanterna.add(haste, topoL, vidro, baseL);
  root.add(lanterna);
  const luzLanterna = new THREE.PointLight(0xffa64a, 6, 7, 1.5);
  luzLanterna.position.set(lanterna.position.x, ARCO.h - 0.62, lanterna.position.z + 0.3);
  root.add(luzLanterna);

  // ---------------- céu: degradê + via-láctea ----------------
  const ceu = new THREE.Mesh(
    new THREE.SphereGeometry(300, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {},
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vDir;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=.5; } return s; }
        void main(){
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 baixo = vec3(0.05,0.04,0.16), meio = vec3(0.12,0.08,0.36), alto = vec3(0.06,0.07,0.28);
          vec3 c = mix(baixo, meio, smoothstep(-0.4, 0.15, y));
          c = mix(c, alto, smoothstep(0.2, 0.9, y));
          // faixa da via-láctea inclinada
          vec3 eixo = normalize(vec3(0.55, 0.35, 0.75));
          float faixa = exp(-pow(dot(d, eixo) / 0.22, 2.0));
          float nuv = fbm(d * 4.0 + 3.0);
          float nuv2 = fbm(d * 11.0 - 7.0);
          vec3 roxo = vec3(0.45, 0.18, 0.75), azul = vec3(0.2, 0.3, 0.95);
          c += faixa * (mix(azul, roxo, nuv) * (0.55 * nuv + 0.35 * nuv2));
          c += faixa * smoothstep(0.62, 0.9, nuv2) * vec3(0.5,0.4,0.9) * 0.4;
          gl_FragColor = vec4(c, 1.0);
        }`,
    })
  );
  ceu.renderOrder = -10;
  root.add(ceu);

  // estrelas: pontos quadrados (voxel) com cintilância
  const NE = 1400;
  const pos = new Float32Array(NE * 3), tam = new Float32Array(NE), fase = new Float32Array(NE), cor = new Float32Array(NE * 3);
  const paleta = [[1, 1, 1], [0.7, 0.8, 1], [1, 0.85, 0.5], [0.85, 0.7, 1]];
  for (let i = 0; i < NE; i++) {
    const u = r() * 2 - 1, a = r() * 6.283;
    const s = Math.sqrt(1 - u * u);
    pos.set([Math.cos(a) * s * 250, u * 250, Math.sin(a) * s * 250], i * 3);
    tam[i] = r() < 0.06 ? 7 + r() * 6 : 2 + r() * 3.5;
    fase[i] = r() * 50;
    cor.set(paleta[Math.floor(r() * paleta.length)], i * 3);
  }
  const ge = new THREE.BufferGeometry();
  ge.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  ge.setAttribute("tam", new THREE.BufferAttribute(tam, 1));
  ge.setAttribute("fase", new THREE.BufferAttribute(fase, 1));
  ge.setAttribute("cor", new THREE.BufferAttribute(cor, 3));
  const matE = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uEsc: { value: 1 } },
    vertexShader: `attribute float tam; attribute float fase; attribute vec3 cor; uniform float uT; uniform float uEsc; varying vec3 vC; varying float vA;
      void main(){ vC = cor; vA = 0.55 + 0.45*sin(uT*1.7 + fase); gl_PointSize = tam * uEsc; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 q = abs(gl_PointCoord - 0.5); float m = max(q.x, q.y); float a = smoothstep(0.5, 0.3, m); gl_FragColor = vec4(vC * vA * a * 1.3, 1.0); }`,
  });
  const estrelas = new THREE.Points(ge, matE);
  estrelas.renderOrder = -9;
  root.add(estrelas);

  // ---------------- planetas voxel ----------------
  const planetas = [];
  const terraP = voxelSphere(4.5, 0.75, (x, y, z) => {
    const n = Math.sin(x * 0.9 + z * 0.6) + Math.cos(y * 0.8 - x * 0.3);
    return n > 0.55 ? jitter(0x6fbf4a, r, 0.1) : n > 0.25 ? jitter(0xd9c56a, r, 0.1) : jitter(0x3a5fd0, r, 0.1);
  }, { roughness: 0.7, ...(RED > 1 ? { radius: 0.42 } : {}) });
  terraP.position.set(16, 13, -34);
  terraP.castShadow = terraP.receiveShadow = false;
  const roxoP = voxelSphere(3.2, 0.65, () => jitter(r() < 0.5 ? 0x5a3fb0 : 0x6c4cc8, r, 0.12), { roughness: 0.8, ...(RED > 1 ? { radius: 0.42 } : {}) });
  roxoP.position.set(-18, 17, -42);
  roxoP.castShadow = roxoP.receiveShadow = false;
  if (!LISA) root.add(terraP, roxoP);
  planetas.push(terraP, roxoP);

  // ---------------- ilhas ao fundo ----------------
  const ilhas = [];
  const palIlha = { grass: 0x5aa83a, dirt: 0x8a4a32, dirt2: 0x6b3a2a };
  const lugares = [
    [9, 6, -14, 0.5, 3], [-10, 7, -16, 0.45, 2], [6, 2.5, -9, 0.32, 2], [-7, 3, -8, 0.3, 2],
    [13, 11, -24, 0.6, 3], [-4, 10, -20, 0.4, 2], [3, 8, -18, 0.35, 1], [-12, 0, -11, 0.4, 2],
  ];
  lugares.forEach(([x, y, z, s, n], i) => {
    const m = miniIsland(s, n, 900 + i, palIlha);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = false;
    if (LISA) { const g = ilhaLisaFundo(THREE, kit, s, n, i); g.position.copy(m.position); ilhas.push({ m: g, y, fase: i * 1.3 }); root.add(g); return; }
    root.add(m);
    ilhas.push({ m, y, fase: i * 1.3 });
    if (i % 2 === 0) {
      const arv = new Batch({ radius: 0.04 * s * 4 });
      arv.add(0, s * 1.5, 0, s * 0.8, s * 2.5, s * 0.8, 0x7a4a2a);
      for (let a = 0; a < 7; a++) arv.cube((r() - 0.5) * s * 2.2, s * 3 + r() * s * 1.5, (r() - 0.5) * s * 2.2, s * 1.4, jitter(0x3f8f35, r, 0.12));
      const am = arv.build();
      am.castShadow = false;
      m.add(am);
    }
  });

  if (LISA) {
    const L = ilhaLisa(THREE, kit, { ARCO, A, AX, AZ, LX, LZ, P });
    root.add(L.root);
    // o que é da ilha original e fica no chão acompanha a curva da esfera
    for (const o of [bau, agua, livros]) assentar(o);
    for (const o of root.children) if (o.isMesh && o.material === matLuzinha) assentar(o);
    for (const o of [lanterna, luzLanterna]) seguir(THREE, o, (ARCO.x0 + ARCO.x1) / 2, ARCO.z - A / 2);
    for (const o of [lant2, luzArvore]) seguir(THREE, o, AX, AZ);
    seguir(THREE, luzEstrela, 2.27, -1.08);
    planetas.length = 0; planetas.push(...L.planetas);
  }

  // ---------------- vagalumes / brilhos ----------------
  const NV = 34;
  const vag = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xffd27a }),
    NV
  );
  const sv = Array.from({ length: NV }, () => [r() * 6.28, 1.2 + r() * 5.5, 0.3 + r() * 3.2, r(), r()]);
  root.add(vag);
  const Mx = new THREE.Matrix4(), Pv = new THREE.Vector3(), Qv = new THREE.Quaternion(), Sv = new THREE.Vector3();

  // ---------------- luzes ----------------
  const hemi = new THREE.HemisphereLight(0x8f86ff, 0x2a2030, 0.75);
  root.add(hemi);
  const lua = new THREE.DirectionalLight(0xa9b8ff, 1.1);
  lua.position.set(6, 9, -6);
  root.add(lua);
  const chave = new THREE.DirectionalLight(0xffd6a6, 1.0);
  chave.position.set(-5, 8, 7);
  chave.castShadow = true;
  chave.shadow.mapSize.set(1024, 1024);
  chave.shadow.camera.left = -6;
  chave.shadow.camera.right = 6;
  chave.shadow.camera.top = 6;
  chave.shadow.camera.bottom = -6;
  chave.shadow.bias = -0.0008;
  chave.shadow.normalBias = 0.02;
  root.add(chave);
  const preenchimento = new THREE.DirectionalLight(0xc7b6ff, 0.35);
  preenchimento.position.set(4, 2, 8);
  root.add(preenchimento);

  root.traverse((o) => {
    if (o.isMesh && o.parent === root && o.receiveShadow === undefined) o.receiveShadow = true;
  });

  function atualizar(t, { escalaPontos = 1 } = {}) {
    matE.uniforms.uT.value = t;
    matE.uniforms.uEsc.value = escalaPontos;
    planetas[0].rotation.y = t * 0.05;
    planetas[1].rotation.y = -t * 0.04;
    ilhas.forEach(({ m, y, fase }) => (m.position.y = y + Math.sin(t * 0.5 + fase) * 0.25));
    luzLanterna.intensity = 6 + Math.sin(t * 7.1) * 0.25 + Math.sin(t * 11.3) * 0.2;
    lanterna.rotation.z = Math.sin(t * 0.9) * 0.025;
    estrela.rotation.y = Math.sin(t * 0.8) * 0.35;
    estrela.position.y = 1.38 + Math.sin(t * 1.3) * 0.04;
    for (let i = 0; i < NV; i++) {
      const [a, h, d, s1, s2] = sv[i];
      const ang = a + t * (0.08 + s1 * 0.1);
      Pv.set(Math.cos(ang) * (2.5 + d), h + Math.sin(t * (0.6 + s2) + i) * 0.3, Math.sin(ang) * (1.5 + d) - 1);
      const pis = 0.5 + 0.5 * Math.sin(t * (1.5 + s1 * 2) + i * 2.1);
      Mx.compose(Pv, Qv, Sv.setScalar(0.03 + 0.05 * pis * (0.5 + s2)));
      vag.setMatrixAt(i, Mx);
    }
    vag.instanceMatrix.needsUpdate = true;
  }

  const V = (x, y, z) => () => new THREE.Vector3(x, y, z);
  return {
    root,
    atualizar,
    ancoras: {
      assento: V(0, 0.62, -0.4),
      ceu: V(-3.2, 8.5, 3.2),
      centro: V(0, 0.4, 0),
      estrela: V(2.27, 1.38, -1.08),
      lanterna: V(lanterna.position.x, ARCO.h - 0.6, lanterna.position.z),
    },
    // onde cada personagem com corpo fica
    lugares: { principal: { pos: [0, 0.62, -0.42], rotY: 0 } },
    nevoa: { cor: 0x1c1446, densidade: 0.012 },
  };
}
