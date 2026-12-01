// Cena de AÇÃO (imaginação): "como uma lâmpada mágica que você esfrega,
// faz 3 pedidos e depois deixa de lado".
// Miguel sentado num banquinho flutuando num espaço de sonho; esfrega a
// lâmpada, saem 3 brilhos (os pedidos) e depois ele empurra a lâmpada de
// lado, que apaga. Tudo é proporcional à duração da cena (cabe em qualquer fala).

export const perfil = { id: "lampada-magica", nome: "Lâmpada mágica (imaginação)", tipo: "acao" };

const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;

export function sons(m, c) {
  return [
    { som: "brilho", t: fr(c, 0.05), vol: 0.35 },
    { som: "brilho", t: fr(c, 0.33), vol: 0.6 },
    { som: "brilho", t: fr(c, 0.48), vol: 0.6 },
    { som: "brilho", t: fr(c, 0.63), vol: 0.6 },
    { som: "queda", t: fr(c, 0.8), vol: 0.25 },
  ];
}

export function expressoes(m, c) {
  return [
    { t: c.inicio, expr: "curioso" },
    { t: fr(c, 0.3), expr: "alegria" },
    { t: fr(c, 0.72), expr: "esperto" },
    { t: fr(c, 0.82), expr: "neutro", transicao: 0.5 },
  ];
}

export function construir(THREE, kit) {
  const { Batch, rng, jitter, box, mat, ease, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(99);

  // céu de sonho
  root.add(new THREE.Mesh(
    new THREE.SphereGeometry(200, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vD; void main(){ float y=vD.y; vec3 c=mix(vec3(0.32,0.16,0.42), vec3(0.08,0.06,0.24), smoothstep(-0.2,0.7,y)); c+=vec3(0.35,0.22,0.08)*exp(-pow((y+0.05)/0.25,2.)); gl_FragColor=vec4(c,1.); }`,
    })
  ));
  // estrelinhas douradas paradas no ar
  const pts = new Batch({ radius: 0.01 });
  for (let i = 0; i < 90; i++) {
    const a = r() * 6.28, d = 6 + r() * 14;
    pts.cube(Math.cos(a) * d, r() * 9 - 1, Math.sin(a) * d - 4, 0.05 + r() * 0.07, r() < 0.5 ? 0xffe2a0 : 0xffffff);
  }
  const pm = pts.build();
  pm.material = new THREE.MeshBasicMaterial({ vertexColors: false, color: 0xffe9b8 });
  root.add(pm);

  // plataforma flutuante com banco
  const chao = new Batch({ radius: 0.05 });
  for (let i = -5; i <= 5; i++)
    for (let k = -4; k <= 4; k++) {
      const d = Math.hypot(i / 5.2, k / 4.2);
      if (d > 1) continue;
      chao.add(i * 0.5, -0.25, k * 0.5, 0.5, 0.5, 0.5, jitter(0x7d5fc0, r, 0.06));
      const prof = Math.max(1, Math.round((1 - d) * 4));
      for (let y = 1; y <= prof; y++) chao.add(i * 0.5, -0.25 - y * 0.5, k * 0.5, 0.48, 0.5, 0.48, jitter(0x4a3878, r, 0.06));
    }
  for (let i = -3; i <= 2; i++) for (let k = -1; k <= 1; k++) for (let y = 0; y < 2; y++) chao.add(i * 0.31, 0.155 + y * 0.31, -0.42 + k * 0.31, 0.31, 0.31, 0.31, jitter(0xb7a6d8, r, 0.05));
  root.add(chao.build());

  // a lâmpada mágica (voxel dourado)
  const lamp = new THREE.Group();
  const ouro = mat(0xf2c14e, { roughness: 0.35, emissive: 0x6b4a00, emissiveIntensity: 0.4 });
  const corpo = box(0.42, 0.2, 0.28, 0, { material: ouro, radius: 0.06 });
  corpo.position.y = 0.1;
  const tampa = box(0.2, 0.08, 0.18, 0, { material: ouro, radius: 0.03 });
  tampa.position.set(-0.02, 0.24, 0);
  const pomo = box(0.06, 0.06, 0.06, 0, { material: ouro, radius: 0.01 });
  pomo.position.set(-0.02, 0.31, 0);
  const bico = box(0.28, 0.07, 0.07, 0, { material: ouro, radius: 0.02 });
  bico.position.set(0.3, 0.17, 0);
  bico.rotation.z = 0.4;
  const alca = box(0.08, 0.16, 0.05, 0, { material: ouro, radius: 0.02 });
  alca.position.set(-0.27, 0.15, 0);
  lamp.add(corpo, tampa, pomo, bico, alca);
  lamp.traverse((o) => o.isMesh && (o.castShadow = true));
  root.add(lamp);
  const luzLamp = new THREE.PointLight(0xffc860, 0, 5, 1.5);
  root.add(luzLamp);

  // os 3 pedidos: estrelas que sobem do bico
  const matEstrela = new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true });
  const pedidos = [0, 1, 2].map(() => {
    const g = new THREE.Group();
    const forma = ["..X..", ".XXX.", "XXXXX", ".XXX.", "..X.."];
    forma.forEach((l, j) => [...l].forEach((ch, i) => {
      if (ch !== "X") return;
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), matEstrela);
      c.position.set((i - 2) * 0.07, (2 - j) * 0.07, 0);
      g.add(c);
    }));
    g.visible = false;
    root.add(g);
    return g;
  });

  // luzes
  root.add(new THREE.HemisphereLight(0xc8b8ff, 0x3a2a50, 1.1));
  const key = new THREE.DirectionalLight(0xffe2c0, 1.6);
  key.position.set(-4, 7, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  root.add(key);

  let C = { inicio: 0, fim: 5 };
  const LAMP0 = new THREE.Vector3(-0.85, 0.62, -0.25); // no banco, ao lado da mão direita dele
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    // esfregando: brilho cresce
    const esfrega = u < 0.3 ? 1 : 0;
    const brilhoLamp = smooth(0.05, 0.3, u) * (1 - smooth(0.78, 0.9, u));
    luzLamp.intensity = brilhoLamp * 6;
    ouro.emissiveIntensity = 0.3 + brilhoLamp * 1.6;
    // empurrada para o lado: escorrega e tomba
    const emp = ease.out(smooth(0.76, 0.9, u));
    lamp.position.copy(LAMP0).add(v3(-emp * 0.55, 0, emp * 0.15));
    lamp.rotation.set(0, 0.3, emp * 1.3);
    lamp.position.y = LAMP0.y + Math.sin(emp * Math.PI) * 0.08;
    luzLamp.position.copy(lamp.position).add(v3(0, 0.4, 0.2));
    // pedidos
    [0.33, 0.48, 0.63].forEach((f0, i) => {
      const k = (u - f0) / 0.2;
      const g = pedidos[i];
      g.visible = k > 0 && k < 1;
      if (!g.visible) return;
      g.position.copy(LAMP0).add(v3(0.35 + Math.sin(k * 3 + i) * 0.15, 0.25 + k * 1.8, 0.1 + i * 0.05));
      g.rotation.z = k * 3;
      g.scale.setScalar(0.6 + Math.sin(k * Math.PI) * 0.8);
      matEstrela.opacity = 1;
    });
    // pose do Miguel: braço direito esfrega a lâmpada, depois empurra
    const rub = Math.sin((t - C.inicio) * 11) * 0.18 * esfrega;
    const empurra = smooth(0.72, 0.8, u) * (1 - smooth(0.86, 0.95, u));
    const bracos = { lx: -0.35, lz: 0.12, le: 0.5, rx: -0.55 + rub - empurra * 0.4, rz: -0.55 - empurra * 0.25, re: 0.5 + rub * 0.5 };
    const olhar = u < 0.72 ? { yaw: -0.45, pitch: 0.35 - (u > 0.3 ? 0.4 : 0) } : { yaw: 0.25 * smooth(0.8, 0.9, u), pitch: 0.05 };
    return { miguel: { pos: v3(0, 0.62, -0.42), rot: [0, 0, 0], pose: { bracos, lean: 0.05 }, olhar } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return [{
      inicio, fim,
      fn: (t, u) => ({ pos: v3(-2.6 + u * 0.6, 2.0, 5.0 - u * 0.9), alvo: v3(-0.4, 1.15, -0.3), fov: 42 }),
    }];
  }

  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 0.5, 0) }, lugares: { principal: { pos: [0, 0.62, -0.42], rotY: 0 } }, exposicao: 0.95 };
}
