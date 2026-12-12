// Cenário do perfil novo "ELAM & GOD" (12/dez/2026): continua uma ilha flutuante VOXEL no espaço (mesmo estilo
// dos personagens), mas com ELEMENTOS e FUNDO novos, para não parecer o canal antigo:
//  · grama verde-menta, terra cor de areia/terracota, pedras bege;
//  · banco de madeira com encosto (onde o Elam senta) — mesmo lugar do banco antigo (0, 0.62, -0.42);
//  · árvore de flores cor-de-rosa com pétalas caindo, fogueirinha com brilho quente, luneta apontada pro céu,
//    poste com lampião e varal de luzinhas, cristais azuis brilhando, riachinho que cai da beirada (cachoeira);
//  · céu azul-petróleo/meia-noite com nebulosa rosa e dourada, aurora, planeta com anéis, lua crescente e
//    ilhas ao fundo com árvores floridas.
// Mesma interface do ilha-flutuante: construir() -> { root, atualizar(t), ancoras, lugares, nevoa }

export const perfil = { id: "ilha-elam", nome: "Ilha do Elam" };

const P = {
  grama: [0x4fbf8f, 0x5ccf9a, 0x45b083, 0x6fd9a8, 0x52c493],
  terra: [0xc98a5a, 0xb87a4e, 0xd69a68, 0xbf7f52],
  pedra: [0xd9c7a3, 0xcbb894, 0xe4d4b2, 0xc4af8b],
  madeira: [0x9a6a3a, 0x86592e, 0xab7a45],
  flor: [0xf7a8c8, 0xf28bb5, 0xffc4db, 0xfbe0ec, 0xe97aa8],
  cristal: [0x7fe3ff, 0x5cc8ff, 0xa58bff],
};

export function construir(THREE, kit) {
  const { Batch, rng, jitter, box, mat, voxelSphere, miniIsland, noise1 } = kit;
  const root = new THREE.Group();
  root.name = "ilha-elam";
  const r = rng(7171);
  const pick = (arr) => arr[Math.floor(r() * arr.length)];
  const S = 0.5;

  // ---------------- terreno ----------------
  const grama = new Batch({ radius: 0.06 });
  const terra = new Batch({ radius: 0.06 });
  const RX = 9.4, RZ = 7.4;
  const RIO = (x, z) => Math.abs(z - (0.55 + (x - 1.0) * 0.42)) < 0.32 && x > 1.0; // riachinho até a beirada
  for (let i = -Math.ceil(RX); i <= RX; i++)
    for (let k = -Math.ceil(RZ); k <= RZ; k++) {
      const d = Math.hypot(i / RX, k / RZ);
      const borda = 1 + (noise1(Math.atan2(k, i) * 3, 9) - 0.5) * 0.2;
      if (d > borda) continue;
      const x = i * S, z = k * S;
      if (RIO(x, z)) { terra.add(x, -S / 2 - S * 0.5, z, S, S, S, jitter(pick(P.terra), r, 0.07)); }
      else {
        const relevo = d < 0.7 && r() < 0.06 ? S * 0.5 : 0;
        grama.add(x, -S / 2 + relevo * 0.3, z, S, S, S, jitter(pick(P.grama), r, 0.07));
        if (d > borda - 0.13 && r() < 0.55) grama.add(x, -S * 1.5, z, S * 1.01, S, S * 1.01, jitter(pick(P.grama), r, 0.07));
      }
      const prof = Math.max(1, Math.round((1 - d) * 10 + r() * 2.5));
      for (let y = 1; y <= prof; y++) {
        const enc = 1 - (y / (prof + 2)) * 0.12;
        const cor = r() < 0.1 ? pick(P.pedra) : pick(P.terra);
        terra.add(x, -S / 2 - y * S, z, S * enc, S, S * enc, jitter(cor, r, 0.07));
      }
    }
  root.add(grama.build(), terra.build());

  // ---------------- riachinho + cachoeira caindo da beirada ----------------
  const matAgua = mat(0x5fd0ff, { emissive: 0x1f7fc0, emissiveIntensity: 0.9, roughness: 0.15 });
  const agua = new Batch({ radius: 0.03, material: matAgua });
  let fimRio = null;
  for (let x = 1.0; x < 5.2; x += 0.25) {
    const z = 0.55 + (x - 1.0) * 0.42;
    const d = Math.hypot(x / (RX * S), z / (RZ * S));
    if (d > 1.02) { fimRio = [x, z]; break; }
    agua.add(x, -0.08, z, 0.27, 0.06, 0.55, 0x5fd0ff);
  }
  const cachoeira = [];
  if (fimRio) for (let k = 0; k < 14; k++) {
    const c = box(0.5, 0.35, 0.22, 0, { material: matAgua, radius: 0.04, castShadow: false });
    c.position.set(fimRio[0] + 0.1, -0.3 - k * 0.35, fimRio[1]);
    root.add(c); cachoeira.push(c);
  }
  root.add(agua.build());

  // ---------------- banco de madeira (assento do Elam): topo do assento em y = 0.62 ----------------
  const banco = new Batch({ radius: 0.04, roughness: 0.85 });
  for (let i = -3; i <= 3; i++) banco.add(i * 0.26, 0.56, -0.42, 0.25, 0.12, 0.72, jitter(pick(P.madeira), r, 0.05)); // tábuas do assento
  for (const x of [-0.72, 0.72]) for (const z of [-0.7, -0.14]) banco.add(x, 0.25, z, 0.14, 0.5, 0.14, P.madeira[1]); // pés
  for (let y = 0; y < 3; y++) banco.add(0, 0.85 + y * 0.24, -0.86, 1.8, 0.16, 0.1, jitter(pick(P.madeira), r, 0.05)); // encosto
  for (const x of [-0.84, 0.84]) banco.add(x, 0.9, -0.86, 0.14, 0.9, 0.14, P.madeira[1]);
  root.add(banco.build());

  // ---------------- árvore de flores (esquerda, atrás) ----------------
  const arvore = new Batch({ radius: 0.05 });
  const AX = -2.7, AZ = -1.9;
  for (let y = 0; y < 2.6; y += 0.36) arvore.add(AX + (y > 1.6 ? 0.1 : 0), y + 0.18, AZ, 0.5, 0.36, 0.5, jitter(0x6e4a32, r, 0.06));
  arvore.add(AX + 0.5, 2.2, AZ + 0.1, 0.7, 0.18, 0.18, 0x5e3f2a);
  for (let k = 0; k < 60; k++) {
    const ang = r() * 6.28, rad = Math.sqrt(r()) * 1.7;
    arvore.cube(AX + Math.cos(ang) * rad, 2.9 + r() * 1.4 - rad * 0.25, AZ + Math.sin(ang) * rad * 0.9, 0.4 + r() * 0.22, jitter(pick(P.flor), r, 0.06));
  }
  root.add(arvore.build());
  // pétalas caindo
  const NP = 26;
  const petalas = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.3, 1), new THREE.MeshStandardMaterial({ color: 0xffb8d4, emissive: 0x6a1a3a, emissiveIntensity: 0.25 }), NP);
  const sp = Array.from({ length: NP }, () => [r() * 3.4 - 1.7, r() * 3.0, r() * 3.4 - 1.7, r(), r()]);
  root.add(petalas);
  // tapete de pétalas no chão sob a árvore
  const chaoFlor = new Batch({ radius: 0.02 });
  for (let n = 0; n < 40; n++) { const a = r() * 6.28, d = Math.sqrt(r()) * 1.9; chaoFlor.add(AX + Math.cos(a) * d, 0.02, AZ + Math.sin(a) * d * 0.8, 0.12, 0.03, 0.12, jitter(pick(P.flor), r, 0.05)); }
  root.add(chaoFlor.build());

  // ---------------- pedras e cristais azuis brilhando ----------------
  const pedras = new Batch({ radius: 0.07, roughness: 0.92 });
  for (let n = 0; n < 9; n++) {
    const a = r() * 6.28, d = 2.1 + r() * 2.2, s = 0.25 + r() * 0.35;
    const px = Math.cos(a) * d, pz = Math.sin(a) * d * 0.75;
    if (RIO(px, pz) || (px < -1.5 && px > -3.6 && pz < 0 && pz > -3)) continue;
    pedras.add(px, s / 2 - 0.05, pz, s, s, s, jitter(pick(P.pedra), r, 0.06));
  }
  root.add(pedras.build());
  const matCristal = (c) => mat(c, { emissive: c, emissiveIntensity: 1.3, roughness: 0.25 });
  const cristais = new THREE.Group();
  for (const [cx, cz, s] of [[-3.7, 0.4, 1], [3.8, -1.3, 0.85], [-1.6, 2.4, 0.7], [1.0, -2.7, 0.8]]) {
    const g = new THREE.Group(); g.position.set(cx, 0, cz);
    [[0, 0.5, 0, 0.22, 1.0, 0], [0.22, 0.3, 0.05, 0.16, 0.6, 0.35], [-0.2, 0.25, -0.05, 0.14, 0.5, -0.4]].forEach(([x, y, z, w, h, rz], i) => {
      const m = box(w * s, h * s, w * s, 0, { material: matCristal(P.cristal[i % 3]), radius: 0.03, castShadow: false });
      m.position.set(x * s, y * s, z * s); m.rotation.z = rz; g.add(m);
    });
    cristais.add(g);
  }
  root.add(cristais);
  const luzCristal = new THREE.PointLight(0x7fd8ff, 2.2, 5, 1.6); luzCristal.position.set(-3.5, 0.8, 0.6); root.add(luzCristal);

  // ---------------- fogueirinha (frente, esquerda) — luz quente no rosto ----------------
  const FX = -1.35, FZ = 1.15;
  const fog = new Batch({ radius: 0.04 });
  for (let a = 0; a < 8; a++) fog.add(FX + Math.cos(a / 8 * 6.28) * 0.42, 0.08, FZ + Math.sin(a / 8 * 6.28) * 0.42, 0.2, 0.16, 0.2, jitter(pick(P.pedra), r, 0.06));
  fog.add(FX, 0.1, FZ, 0.6, 0.1, 0.12, 0x6a4326); fog.add(FX, 0.14, FZ, 0.12, 0.1, 0.6, 0x5a3820);
  root.add(fog.build());
  const chamas = [];
  [[0, 0.28, 0, 0.26, 0xffb347], [0.06, 0.48, 0.03, 0.18, 0xffd36b], [-0.05, 0.62, -0.02, 0.11, 0xfff0a8]].forEach(([x, y, z, s, c]) => {
    const m = box(s, s, s, 0, { material: mat(c, { emissive: c, emissiveIntensity: 2.6 }), radius: 0.02, castShadow: false });
    m.position.set(FX + x, y, FZ + z); root.add(m); chamas.push([m, y, s]);
  });
  const luzFogo = new THREE.PointLight(0xff9a4a, 5, 6, 1.4); luzFogo.position.set(FX, 0.7, FZ); root.add(luzFogo);

  // ---------------- luneta no tripé (direita), apontada pro céu ----------------
  const luneta = new THREE.Group(); luneta.position.set(1.85, 0, -0.55);
  const tri = new Batch({ radius: 0.02 });
  for (const a of [0, 2.1, 4.2]) tri.add(Math.cos(a) * 0.22, 0.42, Math.sin(a) * 0.22, 0.06, 0.86, 0.06, 0x4a3426);
  luneta.add(tri.build());
  const tubo = new THREE.Group(); tubo.position.y = 0.9; tubo.rotation.set(0.0, 0.5, 0.75);
  const t1 = box(0.16, 0.8, 0.16, 0xc9a24a, { radius: 0.03, roughness: 0.35 }); t1.position.y = 0.3;
  const t2 = box(0.22, 0.14, 0.22, 0x3a3a48, { radius: 0.02 }); t2.position.y = 0.72;
  const t3 = box(0.12, 0.16, 0.12, 0x3a3a48, { radius: 0.02 }); t3.position.y = -0.12;
  tubo.add(t1, t2, t3); luneta.add(tubo); root.add(luneta);

  // ---------------- poste com lampião + varal de luzinhas até a árvore ----------------
  const POSTE = [3.0, -1.9];
  const poste = new Batch({ radius: 0.03 });
  poste.add(POSTE[0], 1.3, POSTE[1], 0.16, 2.6, 0.16, P.madeira[1]);
  poste.add(POSTE[0] - 0.25, 2.55, POSTE[1], 0.5, 0.1, 0.1, P.madeira[0]);
  root.add(poste.build());
  const lanterna = new THREE.Group(); lanterna.position.set(POSTE[0] - 0.45, 2.5, POSTE[1]);
  const vid = box(0.24, 0.28, 0.24, 0, { material: mat(0xffd9a0, { emissive: 0xffa860, emissiveIntensity: 2.2 }), radius: 0.02, castShadow: false });
  vid.position.y = -0.3;
  const tpL = box(0.3, 0.06, 0.3, 0x3b2b22, { radius: 0.02 }); tpL.position.y = -0.14;
  const bsL = tpL.clone(); bsL.position.y = -0.46;
  lanterna.add(vid, tpL, bsL); root.add(lanterna);
  const luzLanterna = new THREE.PointLight(0xffb070, 4.5, 7, 1.5); luzLanterna.position.set(POSTE[0] - 0.45, 2.1, POSTE[1] + 0.3); root.add(luzLanterna);
  // varal: catenária entre o galho da árvore e o poste, com lampadinhas coloridas
  const varalA = new THREE.Vector3(AX + 0.8, 2.25, AZ + 0.1), varalB = new THREE.Vector3(POSTE[0], 2.5, POSTE[1]);
  const fio = new Batch({ radius: 0.005 });
  const bulbos = [];
  const coresB = [0xffd36b, 0xff8fb8, 0x8fe3ff, 0xb59bff];
  for (let k = 0; k <= 30; k++) {
    const u = k / 30, p = varalA.clone().lerp(varalB, u); p.y -= Math.sin(u * Math.PI) * 0.55;
    fio.add(p.x, p.y, p.z, 0.2, 0.02, 0.02, 0x2a2228);
    if (k % 3 === 1) {
      const c = coresB[(k / 3 | 0) % 4];
      const b = box(0.1, 0.12, 0.1, 0, { material: mat(c, { emissive: c, emissiveIntensity: 2.4 }), radius: 0.02, castShadow: false });
      b.position.set(p.x, p.y - 0.09, p.z); root.add(b); bulbos.push(b);
    }
  }
  root.add(fio.build());

  // ---------------- flores pequenas e cogumelos azuis ----------------
  const miudos = new Batch({ radius: 0.02 });
  for (let n = 0; n < 18; n++) {
    const a = r() * 6.28, d = 1.5 + r() * 3, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.75;
    if (RIO(x, z)) continue;
    miudos.add(x, 0.07, z, 0.04, 0.14, 0.04, 0x3f9a6a);
    const c = pick([0xfff3c4, 0xffb8d4, 0xb7a6ff]);
    for (const [dx, dz] of [[0.07, 0], [-0.07, 0], [0, 0.07], [0, -0.07]]) miudos.add(x + dx, 0.16, z + dz, 0.08, 0.04, 0.08, c);
    miudos.add(x, 0.175, z, 0.07, 0.05, 0.07, 0xf2c330);
  }
  for (const [cx, cz] of [[-3.2, -0.6], [3.6, 0.6], [0.6, 2.7]]) {
    miudos.add(cx, 0.07, cz, 0.06, 0.14, 0.06, 0xf2ead8);
    miudos.add(cx, 0.17, cz, 0.18, 0.07, 0.18, 0x3f7fe0);
  }
  root.add(miudos.build());

  // ---------------- céu: azul-petróleo/meia-noite + nebulosa rosa e dourada + aurora ----------------
  const ceu = new THREE.Mesh(
    new THREE.SphereGeometry(300, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uT: { value: 0 } },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vDir; uniform float uT;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
        float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=.5; } return s; }
        void main(){
          vec3 d = normalize(vDir); float y = d.y;
          vec3 baixo = vec3(0.02,0.09,0.13), meio = vec3(0.03,0.16,0.22), alto = vec3(0.03,0.05,0.16);
          vec3 c = mix(baixo, meio, smoothstep(-0.4, 0.1, y));
          c = mix(c, alto, smoothstep(0.15, 0.9, y));
          // nebulosa rosa e dourada
          vec3 eixo = normalize(vec3(-0.6, 0.45, -0.65));
          float faixa = exp(-pow(dot(d, eixo) / 0.28, 2.0));
          float nuv = fbm(d * 3.6 + 11.0), nuv2 = fbm(d * 10.0 - 3.0);
          vec3 rosa = vec3(0.95, 0.35, 0.62), ouro = vec3(1.0, 0.72, 0.32);
          c += faixa * mix(rosa, ouro, nuv) * (0.42 * nuv + 0.28 * nuv2);
          // aurora verde-água ondulando perto do horizonte
          float onda = sin(d.x * 6.0 + uT * 0.25 + fbm(d * 3.0) * 4.0);
          float aur = smoothstep(0.05, 0.25, y) * (1.0 - smoothstep(0.25, 0.55, y)) * (0.5 + 0.5 * onda);
          c += aur * vec3(0.15, 0.85, 0.65) * 0.32;
          gl_FragColor = vec4(c, 1.0);
        }`,
    })
  );
  ceu.renderOrder = -10;
  root.add(ceu);

  // estrelas quadradas cintilantes (rosa, dourado, branco, azul)
  const NE = 1400;
  const pos = new Float32Array(NE * 3), tam = new Float32Array(NE), fase = new Float32Array(NE), cor = new Float32Array(NE * 3);
  const paleta = [[1, 1, 1], [1, 0.75, 0.85], [1, 0.85, 0.5], [0.7, 0.9, 1]];
  for (let i = 0; i < NE; i++) {
    const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u);
    pos.set([Math.cos(a) * s * 250, u * 250, Math.sin(a) * s * 250], i * 3);
    tam[i] = r() < 0.06 ? 7 + r() * 6 : 2 + r() * 3.5; fase[i] = r() * 50;
    cor.set(paleta[Math.floor(r() * paleta.length)], i * 3);
  }
  const ge = new THREE.BufferGeometry();
  ge.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  ge.setAttribute("tam", new THREE.BufferAttribute(tam, 1));
  ge.setAttribute("fase", new THREE.BufferAttribute(fase, 1));
  ge.setAttribute("cor", new THREE.BufferAttribute(cor, 3));
  const matE = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uEsc: { value: 1 } },
    vertexShader: `attribute float tam; attribute float fase; attribute vec3 cor; uniform float uT; uniform float uEsc; varying vec3 vC; varying float vA;
      void main(){ vC = cor; vA = 0.55 + 0.45*sin(uT*1.7 + fase); gl_PointSize = tam * uEsc; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 q = abs(gl_PointCoord - 0.5); float m = max(q.x, q.y); float a = smoothstep(0.5, 0.3, m); gl_FragColor = vec4(vC * vA * a * 1.3, 1.0); }`,
  });
  const estrelas = new THREE.Points(ge, matE);
  estrelas.renderOrder = -9;
  root.add(estrelas);

  // ---------------- planeta com anéis + lua crescente (voxel) ----------------
  const planeta = new THREE.Group(); planeta.position.set(-17, 15, -38);
  const esf = voxelSphere(4.2, 0.7, (x, y) => jitter(Math.sin(y * 1.3) > 0.2 ? 0xe9a46a : (Math.sin(y * 1.3) > -0.4 ? 0xd77f5a : 0xf3c98e), r, 0.08), { roughness: 0.75 });
  esf.castShadow = esf.receiveShadow = false; planeta.add(esf);
  const anel = new Batch({ radius: 0.05 });
  for (let k = 0; k < 90; k++) { const a = k / 90 * 6.283, rr = 6.6 + (k % 3) * 0.55; anel.add(Math.cos(a) * rr, 0, Math.sin(a) * rr, 0.6, 0.18, 0.6, jitter(pick([0xf6e2b8, 0xe7c48e, 0xffe9c9]), r, 0.06)); }
  const am = anel.build(); am.castShadow = false; am.rotation.set(0.35, 0, 0.25); planeta.add(am);
  root.add(planeta);
  const lua = voxelSphere(2.4, 0.5, () => jitter(0xf2efe2, r, 0.05), { roughness: 0.9 });
  const sombraLua = voxelSphere(2.45, 0.5, () => 0x06141c, { roughness: 1 });
  lua.position.set(19, 19, -46); sombraLua.position.set(20.1, 19.6, -45.2);
  for (const m of [lua, sombraLua]) { m.castShadow = m.receiveShadow = false; root.add(m); }
  const planetas = [esf, am];

  // ---------------- ilhas ao fundo com árvores floridas ----------------
  const ilhas = [];
  const palIlha = { grass: 0x4fbf8f, dirt: 0xc98a5a, dirt2: 0xa86c44 };
  [[9, 6, -14, 0.5, 3], [-10, 7, -16, 0.45, 2], [6, 2.5, -9, 0.32, 2], [-7, 3, -8, 0.3, 2],
   [13, 11, -24, 0.6, 3], [-4, 10, -20, 0.4, 2], [3, 8, -18, 0.35, 1], [-12, 0, -11, 0.4, 2]].forEach(([x, y, z, s, n], i) => {
    const m = miniIsland(s, n, 1900 + i, palIlha);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = false;
    root.add(m); ilhas.push({ m, y, fase: i * 1.3 });
    if (i % 2 === 0) {
      const arv = new Batch({ radius: 0.04 * s * 4 });
      arv.add(0, s * 1.5, 0, s * 0.8, s * 2.5, s * 0.8, 0x6e4a32);
      for (let a = 0; a < 7; a++) arv.cube((r() - 0.5) * s * 2.2, s * 3 + r() * s * 1.5, (r() - 0.5) * s * 2.2, s * 1.4, jitter(pick(P.flor), r, 0.08));
      const a2 = arv.build(); a2.castShadow = false; m.add(a2);
    }
  });

  // ---------------- vaga-lumes ----------------
  const NV = 30;
  const vag = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xbff6ff }), NV);
  const sv = Array.from({ length: NV }, () => [r() * 6.28, 1.2 + r() * 5.5, 0.3 + r() * 3.2, r(), r()]);
  root.add(vag);
  const Mx = new THREE.Matrix4(), Pv = new THREE.Vector3(), Qv = new THREE.Quaternion(), Sv = new THREE.Vector3();

  // ---------------- luzes ----------------
  root.add(new THREE.HemisphereLight(0x7fd8d0, 0x2a2030, 0.75));
  const luaLuz = new THREE.DirectionalLight(0xb0e6ff, 1.0); luaLuz.position.set(6, 9, -6); root.add(luaLuz);
  const chave = new THREE.DirectionalLight(0xffd9b0, 1.05);
  chave.position.set(-5, 8, 7); chave.castShadow = true; chave.shadow.mapSize.set(1024, 1024);
  Object.assign(chave.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  chave.shadow.bias = -0.0008; chave.shadow.normalBias = 0.02; root.add(chave);
  const preench = new THREE.DirectionalLight(0xffc6e0, 0.35); preench.position.set(4, 2, 8); root.add(preench);

  root.traverse((o) => { if (o.isMesh && o.parent === root && o.receiveShadow === undefined) o.receiveShadow = true; });

  function atualizar(t, { escalaPontos = 1 } = {}) {
    matE.uniforms.uT.value = t; matE.uniforms.uEsc.value = escalaPontos;
    ceu.material.uniforms.uT.value = t;
    esf.rotation.y = t * 0.05;
    ilhas.forEach(({ m, y, fase }) => (m.position.y = y + Math.sin(t * 0.5 + fase) * 0.25));
    // fogueira: chamas pulsando, luz tremulando
    chamas.forEach(([m, y, s], i) => { const f = 0.85 + 0.25 * Math.sin(t * (9 + i * 3) + i); m.scale.set(s * f, s * (0.8 + 0.4 * Math.abs(Math.sin(t * (7 + i * 2) + i * 1.7))), s * f); m.position.y = y + Math.sin(t * 6 + i) * 0.02; });
    luzFogo.intensity = 5 + Math.sin(t * 9.1) * 0.6 + Math.sin(t * 13.7) * 0.4;
    luzLanterna.intensity = 4.5 + Math.sin(t * 7.1) * 0.2;
    lanterna.rotation.z = Math.sin(t * 0.9) * 0.03;
    bulbos.forEach((b, i) => (b.material.emissiveIntensity = 1.8 + 0.8 * Math.sin(t * 2.2 + i * 1.3)));
    cristais.children.forEach((g, i) => (g.position.y = Math.sin(t * 1.2 + i) * 0.03));
    // cachoeira: blocos descendo e voltando ao topo
    cachoeira.forEach((c, k) => { const yy = -0.3 - ((k * 0.35 + t * 1.6) % (14 * 0.35)); c.position.y = yy; c.scale.x = 0.5 * (1 - 0.3 * ((-yy) / 5)); });
    // pétalas caindo da árvore, em espiral
    for (let i = 0; i < NP; i++) {
      const [ox, oy, oz, s1, s2] = sp[i];
      const ciclo = (t * (0.25 + s1 * 0.15) + s2) % 1;
      Pv.set(AX + ox + Math.sin(t * 1.3 + i) * 0.3, 3.4 - ciclo * 3.4, AZ + oz + Math.cos(t * 1.1 + i) * 0.3);
      Qv.setFromEuler(new THREE.Euler(t * 2 + i, t * 1.5 + i * 2, 0));
      Mx.compose(Pv, Qv, Sv.set(0.09, 0.09, 0.09));
      petalas.setMatrixAt(i, Mx);
    }
    petalas.instanceMatrix.needsUpdate = true;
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

  const V = (x, y, z) => () => new THREE.Vector3(x, y, z);
  return {
    root,
    atualizar,
    ancoras: {
      assento: V(0, 0.62, -0.4),
      ceu: V(-3.2, 8.5, 3.2),
      centro: V(0, 0.4, 0),
      estrela: V(1.85, 1.6, -0.55), // a luneta
      lanterna: V(POSTE[0] - 0.45, 2.2, POSTE[1]),
      fogueira: V(FX, 0.4, FZ),
    },
    lugares: { principal: { pos: [0, 0.62, -0.42], rotY: 0 } },
    nevoa: { cor: 0x0a2230, densidade: 0.012 },
  };
}
