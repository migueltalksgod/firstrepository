// Cenário de AÇÃO (flashback): rua do bairro, de dia.
// Coreografia: Miguel pedalando -> carro vem por trás e buzina -> ele se
// desequilibra e cai perto da calçada -> o carro passa raspando (câmera lenta).
//
// Uma cena de ação controla sozinha os atores, as câmeras e os sons, tudo
// sincronizado com "marcos" que vêm do roteiro:
//   [cena: rua-bicicleta]   -> marcos.inicio  (início da cena)
//   [acao: queda]           -> marcos.queda   (início da fala em que ele cai)
//   [acao: carro-passa]     -> marcos["carro-passa"]
import * as Bike from "../props/bicicleta.js";
import * as Carro from "../props/carro.js";

export const perfil = { id: "rua-bicicleta", nome: "Rua (flashback da bicicleta)", tipo: "acao" };

// ---------- tempo da coreografia (compartilhado por atores, câmeras e sons) ----------
const V = 3.0; // velocidade da bicicleta
const Z_BIKE = 1.6, Z_CARRO = 0.3, Z_CHAO = 2.95, CALCADA = 0.18;
export function tempos(m) {
  const t0 = m.inicio;
  const tq = m.queda ?? t0 + 4;
  const tc = m["carro-passa"] ?? tq + 3;
  return {
    t0, tq, tc,
    buzina: tq + 0.75,
    oscila: tq + 0.95, // começa a se desequilibrar
    tf: tq + 1.45, // começa a cair
    chao: tq + 1.95, // encosta no chão
    senta: tq + 2.5, // terminou de sentar
    lentoIni: tc - 0.05,
    lentoFim: tc + 1.75,
    tpass: tc + 0.85, // carro alinhado com o Miguel
  };
}
function distCarro(t, T) {
  // posição do carro relativa ao ponto de passagem (integral da velocidade, com câmera lenta)
  const vel = (a, b, v) => (b - a) * v;
  const F = 10, L = 1.6;
  const seg = (a, b) => {
    // ∫ de a até b
    let s = 0;
    const pts = [a, b].sort((x, y) => x - y);
    const [lo, hi] = pts;
    const clip = (x0, x1, v) => Math.max(0, Math.min(hi, x1) - Math.max(lo, x0)) * v;
    s += clip(-1e9, T.lentoIni, F) + clip(T.lentoIni, T.lentoFim, L) + clip(T.lentoFim, 1e9, F);
    return a <= b ? s : -s;
  };
  void vel;
  return seg(T.tpass, t);
}

export function sons(m) {
  const T = tempos(m);
  return [
    { som: "passaro", t: T.t0 + 0.2, vol: 0.35 },
    { som: "pedal", t: T.t0, vol: 0.35, dur: T.tf - T.t0 },
    { som: "motor-aproxima", t: T.tq - 0.2, vol: 0.55, dur: T.tc - T.tq + 0.2 },
    { som: "buzina", t: T.buzina, vol: 0.55 },
    { som: "queda", t: T.chao - 0.05, vol: 0.85 },
    { som: "passagem-lenta", t: T.tpass - 1.0, vol: 0.9 },
  ];
}

// expressões do Miguel durante o flashback
export function expressoes(m) {
  const T = tempos(m);
  return [
    { t: T.t0, expr: "alegria" },
    { t: T.tq + 0.2, expr: "sorriso" },
    { t: T.buzina + 0.1, expr: "espanto" },
    { t: T.tf, expr: "assustado" },
    { t: T.senta, expr: "medo" },
    { t: T.tpass - 0.35, expr: "espanto" },
    { t: T.lentoFim + 0.1, expr: "assustado" },
  ];
}

export function construir(THREE, kit) {
  const { Batch, rng, jitter, box, mat, ease, smooth, clamp01, lerp } = kit;
  const root = new THREE.Group();
  const r = rng(777);
  const pick = (a) => a[Math.floor(r() * a.length)];

  // ---------- rua, calçadas, grama ----------
  const chao = new Batch({ radius: 0.02, roughness: 0.95 });
  for (let x = -70; x <= 50; x += 1) {
    for (let z = -2.5; z <= 2.5; z += 1) chao.add(x, -0.1, z, 1, 0.2, 1, jitter(0x55545e, r, 0.04));
    if (x % 3 === 0) chao.add(x + 0.3, 0.005, 0, 1.4, 0.02, 0.14, 0xf4e9b8); // faixa central
    for (const s of [1, -1]) {
      chao.add(x, CALCADA / 2 - 0.1 + 0.05, s * 3.7, 1, CALCADA + 0.1, 2.0, jitter(0xc9c4c7, r, 0.03));
      chao.add(x, CALCADA / 2, s * 2.68, 1, CALCADA + 0.02, 0.24, 0xa8a3a8); // meio-fio
      chao.add(x, -0.05, s * 6.2, 1, 0.2, 3, jitter(0x6cbf3f, r, 0.08)); // grama
    }
  }
  root.add(chao.build());

  // ---------- casas ----------
  const casas = new Batch({ radius: 0.05 });
  const vidros = new Batch({ radius: 0.02, roughness: 0.2 });
  const paredes = [0xf3e3c3, 0xbfdcef, 0xf4b9a4, 0xc6e6c8, 0xf6d98b, 0xe7c7e8];
  for (const s of [1, -1])
    for (let x = -66; x < 46; x += 6.4) {
      const w = 5.2, h = 3.2 + Math.floor(r() * 2) * 1.4, d = 4;
      const zc = s * (8.2 + d / 2);
      const cor = pick(paredes);
      casas.add(x, h / 2, zc, w, h, d, cor);
      // telhado em degraus
      for (let k = 0; k < 3; k++) casas.add(x, h + 0.25 + k * 0.4, zc, w + 0.4 - k * 1.1, 0.4, d + 0.4 - k * 1.1, jitter(0xa4483a, r, 0.05));
      // porta e janelas na fachada voltada para a rua
      const fz = zc - s * (d / 2 + 0.03);
      casas.add(x - 1.4, 0.9, fz, 0.9, 1.8, 0.06, 0x7a4b2a);
      for (const wx of [0.4, 1.7]) {
        casas.add(x + wx, 1.6, fz, 1.0, 0.9, 0.08, 0xffffff);
        vidros.add(x + wx, 1.6, fz - s * 0.03, 0.8, 0.7, 0.06, 0x6fa8dc);
        if (h > 4) {
          casas.add(x + wx, 3.4, fz, 1.0, 0.9, 0.08, 0xffffff);
          vidros.add(x + wx, 3.4, fz - s * 0.03, 0.8, 0.7, 0.06, 0x6fa8dc);
        }
      }
      casas.add(x - 1.4, 2.6, fz, 0.9, 0.7, 0.08, 0xffffff);
      vidros.add(x - 1.4, 2.6, fz - s * 0.03, 0.7, 0.5, 0.06, 0x6fa8dc);
      // cerca baixa
      for (let fx = x - 2.6; fx <= x + 2.6; fx += 0.65) casas.add(fx, 0.35, s * 5.05, 0.12, 0.7, 0.12, 0xf7f3ea);
      casas.add(x, 0.55, s * 5.05, 5.2, 0.1, 0.08, 0xf7f3ea);
    }
  root.add(casas.build(), vidros.build());

  // ---------- árvores e postes ----------
  const arv = new Batch({ radius: 0.05 });
  for (const s of [1, -1])
    for (let x = -64 + (s > 0 ? 0 : 3); x < 46; x += 7.2) {
      const z = s * 4.15;
      arv.add(x, 1.0, z, 0.35, 2.0, 0.35, 0x7a4b2a);
      for (let k = 0; k < 10; k++) arv.cube(x + (r() - 0.5) * 1.6, 2.3 + r() * 1.4, z + (r() - 0.5) * 1.6, 0.7 + r() * 0.3, jitter(pick([0x4f9a33, 0x5aa83a, 0x3f8f35]), r, 0.08));
      arv.add(x + 3.6, 1.6, s * 2.95, 0.14, 3.2, 0.14, 0x55555f);
      arv.add(x + 3.6, 3.2, s * 2.6, 0.12, 0.12, 0.8, 0x55555f);
      arv.add(x + 3.6, 3.12, s * 2.25, 0.3, 0.12, 0.3, 0xfff2c4);
    }
  root.add(arv.build());

  // ---------- céu de dia + nuvens ----------
  const ceu = new THREE.Mesh(
    new THREE.SphereGeometry(300, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: `varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vD; void main(){ float y=vD.y; vec3 c=mix(vec3(0.86,0.93,1.0), vec3(0.36,0.62,0.95), smoothstep(0.0,0.6,y)); gl_FragColor=vec4(c,1.); }`,
    })
  );
  root.add(ceu);
  const nuvens = new Batch({ radius: 0.2, roughness: 1 });
  for (let n = 0; n < 16; n++) {
    const cx = -80 + r() * 140, cy = 18 + r() * 10, cz = -40 - r() * 30;
    for (let k = 0; k < 7; k++) nuvens.add(cx + (r() - 0.5) * 7, cy + r() * 1.5, cz + (r() - 0.5) * 3, 2.5 + r() * 2, 1.5 + r(), 2 + r() * 2, 0xffffff);
  }
  const nm = nuvens.build();
  nm.castShadow = nm.receiveShadow = false;
  root.add(nm);

  // ---------- luzes ----------
  root.add(new THREE.HemisphereLight(0xcfe6ff, 0x7a8a5a, 1.3));
  const sol = new THREE.DirectionalLight(0xfff1d6, 2.4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 60 });
  sol.shadow.bias = -0.0006;
  sol.shadow.normalBias = 0.02;
  root.add(sol, sol.target);

  // ---------- objetos animados ----------
  const bike = Bike.construir(THREE, kit, { cor: 0x2f9be0 });
  const carro = Carro.construir(THREE, kit, { cor: 0xc8322d });
  root.add(bike.root, carro.root);
  // grupo "piloto": gira junto na queda (bike + Miguel)
  const piloto = new THREE.Group();
  root.add(piloto);
  piloto.add(bike.root);

  let T = null;
  let xF = 0; // onde ele cai
  const xBike = (t) => V * (Math.min(t, T.tf) - T.tf) + (t > T.tf ? 0.55 * ease.out(clamp01((t - T.tf) / 0.6)) : 0);

  // IK simples de 2 ossos (plano z-y local do Miguel): devolve [coxa, joelho]
  function ik(tz, ty) {
    const L1 = 0.6, L2 = 0.7;
    let d = Math.hypot(tz, ty);
    d = Math.min(d, L1 + L2 - 0.02);
    const g = Math.atan2(ty, tz);
    const a1 = Math.acos(clamp01((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));
    const coxaAng = g + a1;
    const kz = L1 * Math.cos(coxaAng), ky = L1 * Math.sin(coxaAng);
    const canelaAng = Math.atan2(ty - ky, tz - kz);
    const theta = -coxaAng;
    const beta = -canelaAng - Math.PI / 2;
    return [theta, beta - theta];
  }

  const P = new THREE.Vector3();
  function preparar(marcos) {
    T = tempos(marcos);
    xF = xBike(T.chao + 1);
  }

  // Atualiza o cenário e devolve a pose dos atores para o instante t
  function atualizar(t, { marcos }) {
    if (!T) preparar(marcos);
    // ---- bicicleta + piloto
    const xb = xBike(t);
    const osc = t > T.oscila && t < T.tf ? Math.sin((t - T.oscila) * 22) * 0.12 * smooth(T.oscila, T.tf, t) : 0;
    const desvio = smooth(T.oscila - 0.2, T.tf, t) * 0.35;
    const cai = t > T.tf ? ease.in(clamp01((t - T.tf) / (T.chao - T.tf))) : 0;
    piloto.position.set(xb, 0, Z_BIKE + desvio);
    piloto.rotation.set(osc + cai * 1.42, -desvio * 0.5, 0);
    const pedalAng = bike.girar(Math.min(t, T.tf) * V + (t > T.tf ? 0.4 : 0));
    // ---- carro
    const xc = xF + 0.2 + distCarro(t, T);
    carro.root.position.set(xc, 0, Z_CARRO);
    carro.girar(xc);
    carro.farol.intensity = 6;
    // ---- sol segue a ação
    P.set(Math.max(xb, -60), 0, 1.5);
    sol.position.set(P.x + 5, 12, P.z - 6);
    sol.target.position.copy(P);

    // ---- pose do Miguel
    const sentado = smooth(T.chao + 0.05, T.senta, t);
    let pose, pos, rot, olhar;
    // pedalando (no grupo do piloto)
    const pernas = [0, 1].map((i) => {
      const a = pedalAng + i * Math.PI;
      // pedal relativo ao quadril do Miguel (local: z frente, y cima)
      const tz = 0.33 + Math.sin(-a) * 0.21, ty = -0.81 + Math.cos(a) * 0.21;
      const [coxa, joelho] = ik(tz, ty);
      return { coxa, joelho };
    });
    const pernasChao = [{ coxa: 0.05, joelho: -1.45 }, { coxa: -0.05, joelho: -1.35 }];
    pose = {
      pernas: pernas.map((p, i) => ({ coxa: lerp(p.coxa, pernasChao[i].coxa, sentado), joelho: lerp(p.joelho, pernasChao[i].joelho, sentado) })),
      bracos: sentado > 0.5
        ? { lx: -0.2, lz: 0.5, le: 0.3, rx: -0.2, rz: -0.5, re: 0.3 }
        : t > T.tf ? { lx: -2.2, lz: 0.6, le: 0.6, rx: -2.2, rz: -0.6, re: 0.6 }
        : { lx: -1.05, lz: 0.22, le: 0.2, rx: -1.05, rz: -0.22, re: 0.2 },
      lean: lerp(0.32, -0.12, sentado),
    };
    // posição: no banco da bike (mundo) -> no chão (sentado na calçada)
    const banco = new THREE.Vector3(bike.banco[0], bike.banco[1] + 0.05, 0);
    piloto.updateMatrixWorld(true);
    const noBanco = banco.applyMatrix4(piloto.matrixWorld);
    const noChao = new THREE.Vector3(xF + 0.25, CALCADA + 0.02, Z_CHAO);
    pos = noBanco.lerp(noChao, sentado);
    // rolar junto com o piloto (eixo x do mundo)
    rot = [lerp(piloto.rotation.x, 0, sentado), Math.PI / 2, 0];
    // olhar
    if (t < T.buzina) olhar = { yaw: Math.sin(t * 0.8) * 0.15, pitch: 0.05 };
    else if (t < T.chao) olhar = { yaw: 0.95 * smooth(T.buzina, T.buzina + 0.25, t), pitch: -0.05 };
    else {
      const dx = xc - noChao.x;
      const yaw = Math.atan2(Z_CHAO - Z_CARRO, dx);
      olhar = { yaw: Math.max(-0.3, Math.min(1.25, yaw)) , pitch: 0.05 };
    }
    return { miguel: { pos, rot, pose, olhar } };
  }

  // ---------- câmeras (planos da cena de ação) ----------
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  function planos(marcos, fimCena) {
    if (!T) preparar(marcos);
    return [
      // 1. acompanhando de lado/frente: Miguel feliz pedalando
      { inicio: T.t0, fn: (t, u) => { const x = xBike(t); return { pos: v3(x + 5.0 - u * 0.8, 2.2, -2.1), alvo: v3(x + 0.3, 1.55, Z_BIKE), fov: 46 }; } },
      // 2. de frente, o carro aparece lá atrás e cresce
      { inicio: T.tq - 0.15, fn: (t, u) => { const x = xBike(Math.min(t, T.tf)); return { pos: v3(x + 6.8, 1.6, Z_BIKE - 1.1), alvo: v3(x - 3, 1.75, Z_BIKE + 0.2), fov: 40 }; } },
      // 3. do meio da rua: o desequilíbrio e a queda na calçada
      { inicio: T.tf + 0.02, fn: (t, u) => ({ pos: v3(xF + 3.0 - u * 0.4, 1.9, -2.6 + u * 0.3), alvo: v3(xF - 0.2, 0.9, 2.5), fov: 46 }) },
      // 4. câmera baixa na calçada, à frente dele: o carro passa raspando (câmera lenta)
      { inicio: T.lentoIni, fn: (t, u) => ({ pos: v3(xF + 5.2 - u * 0.5, 0.7, 2.05), alvo: v3(xF - 1.0, 1.15, 2.4), fov: 44 }) },
      // 5. close no rosto assustado
      { inicio: T.lentoFim, fn: (t, u) => ({ pos: v3(xF + 0.25 + 4.8 - u * 0.9, 2.0, Z_CHAO + 1.2), alvo: v3(xF + 0.25, 1.15, Z_CHAO - 0.1), fov: 38 }) },
    ].map((p, i, a) => ({ ...p, fim: i + 1 < a.length ? a[i + 1].inicio : fimCena }));
  }

  return {
    root,
    atualizar,
    planos,
    ancoras: { centro: () => v3(0, 1, 2) },
    lugares: { principal: { pos: [0, 1, Z_BIKE], rotY: Math.PI / 2 } },
    nevoa: { cor: 0xcfe3f7, densidade: 0.011 },
    exposicao: 1.0,
  };
}
