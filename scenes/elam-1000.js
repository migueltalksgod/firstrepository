// STORY DOS 1.000 SEGUIDORES (30/dez/2026): o QUINTAL da casa do Elam, de dia. Todos os personagens do universo do Elam
// olhando pra câmera; a barra de seguidores enche com tensão (998… 999… a tela treme, todos tremem), bate 1.000: canhões de
// confete estouram, todo mundo pula. No "Thank you" mão no peito; no "See you" todos acenam; no fim, visão de DRONE de cima
// e a câmera sobe rápido até o céu de dia.
// Marcos: mil (@ONE), obrigado (@Thank), tchau (@See), drone (@grace).
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/elenco.js";
import { matTex, ceuSol, luzCinema, passaros, nuvens, andarNuvens, arvoreLisa, arbustos, florzinhas, borboletas, ESTILO_DIA } from "./_elam-mundos.js";

export const perfil = { id: "elam-1000", nome: "1.000 seguidores no quintal", tipo: "acao" };
export function sons(m, c) {
  if (!c) return [];
  const mil = m?.mil ?? c.inicio + 5;
  return [
    { som: "rufar1", t: mil - 1.7, vol: 0.55 },
    { som: "linguasogra2", t: mil - 0.05, vol: 0.45, dur: 2.6 },
    { som: "festa2", t: mil + 0.1, vol: 0.3, dur: 3.2 },
    { som: "passaro", t: c.inicio + 0.5, vol: 0.18 },
  ];
}
export function expressoes(m, c) {
  const i = c?.inicio ?? 0, mil = m?.mil ?? i + 8, obg = m?.obrigado ?? mil + 8, tch = m?.tchau ?? obg + 6;
  const dr = m?.drone ?? tch + 2.6, f = 0.15;   // modo expressivo: troca rápida, uma expressão por frase
  return [
    { t: 0, expr: "el_pedindo", transicao: f },            // 998…: ansioso, mãos juntinhas
    { t: mil - 2.9, expr: "surpresa", transicao: f },      // 999!
    { t: mil - 1.0, expr: "admirado", transicao: f },      // tremor: quase lá
    { t: mil, expr: "el_vitoria", transicao: f },          // ONE THOUSAND!
    { t: mil + 1.5, expr: "risada", transicao: f },        // pulando
    { t: obg - 7.6, expr: "alegria", transicao: f },       // "We just hit…"
    { t: obg - 3.7, expr: "comovido", transicao: f },      // "a thousand people who paused…"
    { t: obg, expr: "el_coracao", transicao: f },          // "Thank you…"
    { t: obg + 3.3, expr: "el_fechados_sorri", transicao: f }, // "…every video you sent"
    { t: tch, expr: "alegria", transicao: f },             // "See you…"
    { t: tch + 0.9, expr: "el_piscadinha", transicao: f }, // "…next video" (piscadinha)
    { t: tch + 2.3, expr: "comovido", transicao: f },      // "grace of the Lord Jesus"
    { t: dr, expr: "el_vitoria", transicao: f },           // drone: olhando pra cima, acenando
  ];
}

const EM_PE = [{ coxa: Math.PI / 2, joelho: -Math.PI / 2 }, { coxa: Math.PI / 2, joelho: -Math.PI / 2 }];
const sm = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

// casa bonita de subúrbio (vista dos fundos, com varanda), ~ proporcional aos personagens (adulto ~3,5)
function casa(THREE, kit, root, x, z, { parede = 0xf3e6cf, telhado = 0x5a6e8a, porta = 0x2f5f8a, esc = 1, ry = 0 } = {}) {
  const { rb, em, cil } = pecas(THREE, kit);
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(esc); root.add(g);
  const W = 15, H = 6.4, D = 9;
  const mp = matTex(THREE, "reboco", [4, 2], { corTex: "#" + new THREE.Color(parede).getHexString() });
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), mp); corpo.position.y = H / 2; corpo.castShadow = corpo.receiveShadow = true; g.add(corpo);
  // segundo andar menor
  const c2 = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 7.5), mp); c2.position.set(-2.8, H + 2, -0.4); c2.castShadow = true; g.add(c2);
  // telhados (prismas)
  const prisma = (w, h, d) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), matTex(THREE, "telha", [3, 2], { corTex: "#" + new THREE.Color(telhado).getHexString() })); m.castShadow = true; return m; };
  const t1 = prisma(W + 1.2, 2.6, D + 1.2); t1.position.set(0, H, -(D + 1.2) / 2); g.add(t1);
  const t2 = prisma(9.2, 2.8, 8.4); t2.position.set(-2.8, H + 4, -4.6); g.add(t2);
  // chaminé
  g.add(em(rb(1.0, 3.2, 1.0, 0xa8583a, 0.06), 3.8, H + 2.6, -1.2));
  // rodapé e beiral
  g.add(em(rb(W + 0.2, 0.5, D + 0.2, 0xd8c8b0, 0.05), 0, 0.25, 0));
  // varanda dos fundos (deque, colunas, guarda-corpo, degraus)
  const zf = D / 2;
  g.add(em(rb(9.5, 0.45, 3.2, 0xb8875a, 0.05), 1.5, 0.45, zf + 1.6));
  for (let i = 0; i < 3; i++) g.add(em(rb(2.6, 0.22, 0.6, 0xc8986a, 0.04), 1.5, 0.12 + i * 0.0, zf + 3.4 + i * 0.0 - 0.2));
  for (const cx of [-3.0, 1.5, 6.0]) g.add(em(cil(0.16, 0.16, 3.8, 0xffffff), cx, 2.55, zf + 3.0));
  g.add(em(rb(9.8, 0.3, 3.6, 0xf2efe8, 0.05), 1.5, 4.5, zf + 1.6));
  for (const cx of [-3.0, 6.0]) for (let k = 0; k < 6; k++) g.add(em(rb(0.08, 0.9, 0.08, 0xffffff, 0.02), cx + (cx < 0 ? 0.4 : -0.4) * (k + 1) * 0.55, 1.1, zf + 3.0));
  g.add(em(rb(3.2, 0.1, 0.1, 0xffffff, 0.02), -1.6, 1.55, zf + 3.0)); g.add(em(rb(3.2, 0.1, 0.1, 0xffffff, 0.02), 4.6, 1.55, zf + 3.0));
  // porta de trás com batente e maçaneta
  g.add(em(rb(1.9, 3.4, 0.2, 0xffffff, 0.04), 1.5, 2.4, zf + 0.06));
  g.add(em(rb(1.6, 3.1, 0.14, porta, 0.04), 1.5, 2.3, zf + 0.12));
  g.add(em(new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), kit.mat(0xe8c860, { metalness: 0.6, roughness: 0.3 })), 2.05, 2.2, zf + 0.22));
  // janelas com moldura branca, vidro azulado e cortinas
  const janela = (jx, jy, w = 2.0, h = 2.0) => {
    g.add(em(rb(w + 0.3, h + 0.3, 0.12, 0xffffff, 0.04), jx, jy, zf + 0.05));
    g.add(em(rb(w, h, 0.1, 0xbcd8ee, 0.02, { emissive: 0x9ab8d8, emissiveIntensity: 0.15 }), jx, jy, zf + 0.08));
    g.add(em(rb(0.08, h, 0.12, 0xffffff, 0.01), jx, jy, zf + 0.12)); g.add(em(rb(w, 0.08, 0.12, 0xffffff, 0.01), jx, jy, zf + 0.12));
    g.add(em(rb(w * 0.28, h * 0.95, 0.06, 0xf6e6f0, 0.02), jx - w * 0.36, jy, zf + 0.1)); g.add(em(rb(w * 0.28, h * 0.95, 0.06, 0xf6e6f0, 0.02), jx + w * 0.36, jy, zf + 0.1));
    for (const s of [-1, 1]) g.add(em(rb(0.5, h + 0.2, 0.08, porta, 0.02), jx + s * (w / 2 + 0.45), jy, zf + 0.06));
    g.add(em(rb(w + 0.5, 0.35, 0.5, 0xffffff, 0.04), jx, jy - h / 2 - 0.25, zf + 0.25));                               // floreira
    for (let k = 0; k < 5; k++) g.add(em(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), kit.mat([0xff6a8a, 0xffd24a, 0xffffff, 0xc86ae8, 0xff9a4a][k])), jx - w / 2 + 0.2 + k * (w / 4.5), jy - h / 2 - 0.02, zf + 0.35));
  };
  janela(-4.5, 3.4); janela(-2.0, 3.4, 1.4, 2.0); janela(5.2, 3.4, 1.6, 2.0); janela(-4.8, H + 2.2, 1.8, 1.6); janela(-1.0, H + 2.2, 1.8, 1.6);
  return g;
}

// cerquinha branca de madeira
function cerca(THREE, kit, root, x0, z0, x1, z1) {
  const { rb, em } = pecas(THREE, kit);
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.55)), ang = Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i <= n; i++) { const k = i / n; root.add(em(rb(0.22, 1.5, 0.1, 0xfafaf6, 0.04), x0 + (x1 - x0) * k, 0.75, z0 + (z1 - z0) * k, 0, -ang, 0)); }
  for (const y of [0.5, 1.15]) root.add(em(rb(Math.hypot(x1 - x0, z1 - z0), 0.12, 0.08, 0xf0efe8, 0.02), (x0 + x1) / 2, y, (z0 + z1) / 2 - 0.08, 0, -ang, 0));
}

// painel da contagem de seguidores (canvas que muda: número + barra)
function painel(THREE) {
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 360; const g = cv.getContext("2d");
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  let ultimo = "";
  function desenhar(n, k, festa) {
    const chave = n + "|" + Math.round(k * 200) + "|" + (festa ? 1 : 0); if (chave === ultimo) return; ultimo = chave;
    g.clearRect(0, 0, 1024, 360);
    const r = 60; g.fillStyle = "rgba(255,255,255,0.96)"; g.beginPath(); g.roundRect(8, 8, 1008, 344, r); g.fill();
    g.lineWidth = 10; g.strokeStyle = festa ? "#f2c230" : "#7b5cd6"; g.stroke();
    g.fillStyle = "#3a2a6a"; g.font = "bold 62px Arial, sans-serif"; g.textAlign = "center"; g.fillText("FOLLOWERS", 512, 92);
    g.fillStyle = festa ? "#e0302a" : "#2a1f4a"; g.font = "bold 132px Arial, sans-serif"; g.fillText(n >= 1000 ? "1,000!" : String(n), 512, 222);
    // barra
    g.fillStyle = "#e6e0f4"; g.beginPath(); g.roundRect(80, 262, 864, 56, 28); g.fill();
    const gr = g.createLinearGradient(80, 0, 944, 0); gr.addColorStop(0, "#9a6ae8"); gr.addColorStop(1, festa ? "#f2c230" : "#e86ab8");
    g.fillStyle = gr; g.beginPath(); g.roundRect(80, 262, Math.max(56, 864 * k), 56, 28); g.fill();
    tx.needsUpdate = true;
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2.25), new THREE.MeshBasicMaterial({ map: tx, transparent: true, color: 0xc8c8c8 }));
  return { m, desenhar };
}

export function construir(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  ceuSol(THREE, root, { baixo: [0.74, 0.86, 0.98], alto: [0.22, 0.5, 0.92], sol: [-0.5, 0.55, -0.66], corSol: [1.0, 0.95, 0.82] });
  const grama = new THREE.Mesh(new THREE.CircleGeometry(150, 96), matTex(THREE, "grama", [70, 70])); grama.rotation.x = -Math.PI / 2; grama.receiveShadow = true; root.add(grama);
  // caminho de pedras da varanda até o gramado
  for (let i = 0; i < 6; i++) root.add(em(bola(0.55, 0.06, 0.4, 0xcfc6b4), 1.5 + Math.sin(i * 1.7) * 0.3, 0.03, -6.0 + i * 1.1));
  casa(THREE, kit, root, 0, -15.5);
  // vizinhos
  casa(THREE, kit, root, -26, -20, { parede: 0xdfe9f2, telhado: 0x8a4a3a, porta: 0x8a3a3a, esc: 0.9, ry: 0.15 });
  casa(THREE, kit, root, 26, -21, { parede: 0xf4e1d8, telhado: 0x4a6a4a, porta: 0x3a6a4a, esc: 0.9, ry: -0.15 });
  casa(THREE, kit, root, -8, -46, { parede: 0xeae2f4, telhado: 0x6a5a8a, esc: 0.8 });
  casa(THREE, kit, root, 14, -48, { parede: 0xf2ecd2, telhado: 0x8a6a3a, esc: 0.8 });
  // cerca do quintal
  cerca(THREE, kit, root, -12, -10, -12, 12); cerca(THREE, kit, root, 12, -10, 12, 12);
  // árvores, arbustos, flores, balanço
  for (const [x, z, s] of [[-9.5, -4, 1.25], [10, -6, 1.1], [-17, -12, 1.4], [18, -10, 1.3], [-30, -36, 1.6], [32, -34, 1.6], [0, -40, 1.5]]) arvoreLisa(THREE, kit, root, x, z, s);
  arbustos(THREE, kit, root, [[-6.5, -9.2, 1.2], [6.8, -9.4, 1.3], [-10.8, 3, 1.0], [10.8, 4, 1.0]]);
  florzinhas(THREE, kit, root, 70, { x0: -11.5, x1: 11.5, z0: -9.5, z1: -7.8, semente: 4 });
  florzinhas(THREE, kit, root, 40, { x0: -11.5, x1: -9, z0: -7, z1: 10, semente: 8 });
  florzinhas(THREE, kit, root, 40, { x0: 9, x1: 11.5, z0: -7, z1: 10, semente: 9 });
  { const bx = -8.8, bz = -6.5; for (const s of [-1, 1]) { root.add(em(cil(0.09, 0.09, 4.6, 0xe86a4a), bx + s * 1.6, 2.2, bz - 0.9, 0.25, 0, 0)); root.add(em(cil(0.09, 0.09, 4.6, 0xe86a4a), bx + s * 1.6, 2.2, bz + 0.9, -0.25, 0, 0)); }
    root.add(em(cil(0.1, 0.1, 3.6, 0xe86a4a), bx, 4.4, bz, 0, 0, Math.PI / 2)); }
  const balanco = new THREE.Group(); balanco.position.set(-8.8, 4.35, -6.5); root.add(balanco);
  for (const s of [-1, 1]) balanco.add(em(cil(0.025, 0.025, 2.9, 0x8a8a8a), s * 0.55, -1.45, 0)); balanco.add(em(rb(1.4, 0.12, 0.5, 0x3a8ee8, 0.04), 0, -2.9, 0));
  const nv = nuvens(THREE, kit, root, [[-30, 38, -70, 6], [10, 46, -80, 7], [40, 40, -60, 5], [-12, 56, -40, 8], [24, 64, -30, 7], [-36, 70, -10, 9], [6, 80, 0, 10], [34, 76, 10, 8], [-20, 88, 20, 9]]);
  const ps = passaros(THREE, kit, root, { n: 5, y: 16, z: -40, dur: 16, cor: 0x3a3440 });
  const bb = borboletas(THREE, kit, root, { n: 3, centro: [-6, 1.2, 3], raio: 2.2 });
  root.add(new THREE.HemisphereLight(0xdfe8ff, 0x6a7a50, 0.9));
  luzCinema(THREE, root, { sol: 2.4, pos: [-8, 14, 12], hemi: 0.4, contra: 0.7, corSol: 0xfff0d8 });
  const frente = new THREE.DirectionalLight(0xfff4e8, 0.9); frente.position.set(2, 6, 16); root.add(frente);

  // ---------- a turma ----------
  const turma = [
    ["ava", -2.6, 0.5, 0.0], ["kai", 2.6, 0.5, 1.1], ["lilyElam", -5.0, -0.4, 2.2], ["theoElam", 5.0, -0.4, 0.6],
    ["mamaeElam", -3.7, -3.4, 1.7], ["papaiElam", -1.25, -3.6, 0.3], ["vovoElam", 1.25, -3.6, 2.6], ["maeTheo", 3.7, -3.4, 1.3],
  ].map(([n, x, z, f]) => { const c = criar(THREE, kit, n); c.root.position.set(x, 0, z); c.root.rotation.y = -x * 0.03; root.add(c.root); return { c, x, z, f, adulto: z < -2 }; });

  // ---------- canhões de confete (no chão, dos dois lados, apontando pra cima e pra dentro) ----------
  const canhoes = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 4.0, 0, 2.6); g.rotation.z = s * 0.35; root.add(g);
    g.add(em(cil(0.32, 0.26, 1.5, s < 0 ? 0xe8433a : 0x3a8ee8), 0, 0.75, 0)); g.add(em(cil(0.36, 0.36, 0.16, 0xf2c230), 0, 1.5, 0));
    for (let k = 0; k < 3; k++) g.add(em(cil(0.335, 0.335, 0.1, 0xffffff), 0, 0.35 + k * 0.4, 0)); return g; });
  // confete: retângulos coloridos (instanced) que sobem, rodopiam e caem
  const NC = 520, geo = new THREE.PlaneGeometry(0.16, 0.26), mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.7 });
  const conf = new THREE.InstancedMesh(geo, mat, NC); conf.frustumCulled = false; root.add(conf);
  const cores = [0xff4a5a, 0xffd24a, 0x4aa8ff, 0x6ae86a, 0xff7ad8, 0xffffff, 0xff9a3a, 0xa07aff]; const r = kit.rng(31); const cs = [];
  for (let i = 0; i < NC; i++) { const s = i % 2 ? 1 : -1, onda = i < NC * 0.62 ? 0 : 1; conf.setColorAt(i, new THREE.Color(cores[i % cores.length]));
    cs.push({ s, onda, vx: -s * (0.5 + r() * 6.5), vy: 9 + r() * 7, vz: -3 + r() * 7, w: r() * 9, a: r() * 6, d: r() * 0.12, dx: (r() - 0.5) * 7, dz: (r() - 0.5) * 6 }); }
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), Sc = new THREE.Vector3(1, 1, 1);
  const pain = painel(THREE); pain.m.position.set(0, 6.6, -1.2); root.add(pain.m);

  let C0 = { inicio: 0, fim: 30 }, Mk = {};
  const marco = (n, d) => Mk[n] ?? d;
  // DRONE: começa perto (na frente e um pouco acima da turma) e vai se afastando pra trás e subindo; no finzinho inclina pro céu
  function droneCam(t, dr) { const u = Math.min(1, Math.max(0, (t - dr) / Math.max(1, C0.fim - dr))), b = sm(0, 0.8, u), s = sm(0.78, 1, u);
    const pos = v3(0, 4.8 + 34 * b, 7.5 + 26 * b), alvo = v3(0, 2.2, 0).lerp(v3(0, pos.y + 18, pos.z - 60), s); return { pos, alvo, fov: 48 + 4 * b }; }
  const olhaDrone = (t, dr, x, yCab, z) => { const c = droneCam(t, dr).pos; return -Math.min(1.0, Math.atan2(c.y - yCab, Math.max(0.5, c.z - z))); };
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) Mk = { ...Mk, ...marcos };
    const mil = marco("mil", C0.inicio + 5.5), obg = marco("obrigado", mil + 7), tch = marco("tchau", obg + 6), dr = marco("drone", tch + 1.6);
    const tens = sm(mil - 1.0, mil - 0.6, t) * (t < mil ? 1 : 0);                 // tensão (a tela treme)
    const pul = t >= mil ? Math.max(0, 1 - Math.max(0, t - mil - 3.0) / 0.8) : 0;    // o Elam pula ~3 s (depois fala)
    const festa = t >= mil ? 1 : 0;                                                 // a turma pula o tempo todo depois da meta
    const acena = sm(tch - 0.2, tch + 0.3, t);
    andarNuvens(nv, t, 0.25);
    { const sc = root.parent; if (sc && sc.fog) { const kd = sm(dr + 0.8, dr + 3.0, t); sc.fog.density = 0.004 * (1 - kd); } }   // no drone a névoa some: céu azul ps.atualizar(t); bb.atualizar(t); balanco.rotation.x = 0.18 * Math.sin(t * 1.3);
    // contagem
    const n = t < mil - 2.9 ? 998 : t < mil ? 999 : 1000;
    const k = t < mil - 2.9 ? 0.955 : t < mil ? 0.96 + 0.04 * sm(mil - 1.7, mil - 0.05, t) : 1;
    pain.desenhar(n, k, t >= mil);
    pain.m.visible = !(t > mil + 4.2 && t < tch - 0.25) && !(t > dr && t < dr + 2.0);   // no começo do drone ele ficaria cortado no topo
    pain.m.scale.setScalar(1 + (t >= mil ? 0.12 * Math.max(0, 1 - (t - mil) / 0.5) : 0) + 0.02 * tens * Math.sin(t * 40));
    pain.m.position.x = 0.05 * tens * Math.sin(t * 47);
    // canhões: tranco no estouro
    canhoes.forEach((g, i) => { const tr = t >= mil ? Math.max(0, 1 - (t - mil) / 0.25) : 0; g.scale.set(1 + 0.1 * tr, 1 - 0.18 * tr, 1 + 0.1 * tr); });
    // confete (1ª onda no 1.000, 2ª onda no "See you")
    for (let i = 0; i < NC; i++) { const c = cs[i], t0 = (c.onda ? tch : mil) + c.d, d = t - t0;
      if (d < 0) { M4.makeScale(0, 0, 0); conf.setMatrixAt(i, M4); continue; }
      const dd = Math.min(d, 0.9), drag = 1 - Math.exp(-2.2 * dd);
      const queda = Math.max(0, d - 0.9), espalha = Math.min(1, queda / 4);
      const x = c.s * 4.0 + c.vx * drag / 2.2 * 1.8 + c.dx * espalha + Math.sin(d * 2 + c.w) * 0.5 * Math.min(1, d);
      let y = 1.6 + c.vy * drag / 2.2 - Math.max(0, d - 0.9) * (1.1 + 0.3 * Math.sin(c.w));
      const z = 2.6 + c.vz * drag / 2.2 * 1.2 + c.dz * espalha + Math.cos(d * 1.6 + c.w) * 0.4 * Math.min(1, d);
      if (y < 0.03) y = 0.03;
      P.set(x, y, z); E.set(d * 6 + c.a, d * 4 + c.w, d * 3); Q.setFromEuler(y <= 0.03 ? E.set(-Math.PI / 2, 0, c.a) : E); M4.compose(P, Q, Sc); conf.setMatrixAt(i, M4); }
    conf.instanceMatrix.needsUpdate = true; if (conf.instanceColor) conf.instanceColor.needsUpdate = true;
    // turma
    turma.forEach(({ c, x, z, f, adulto }, i) => {
      const tremo = tens * 0.05, anima = t < mil && tens < 0.05 ? 1 : 0;
      const jy = festa * Math.abs(Math.sin(t * 5.6 + f)) * (adulto ? 0.5 : 0.7) + anima * Math.abs(Math.sin(t * (6.5 + 0.9 * (i % 3)) + f * 2.3)) * (adulto ? 0.06 : 0.1);
      c.root.position.set(x + tremo * Math.sin(t * 43 + i), jy, z + tremo * Math.cos(t * 39 + i));
      const olhaPainel = t < mil + 0.6;
      const pitchCam = adulto ? 0.06 : -0.02;
      const braEq = { lx: -0.4, lz: 0.95, le: 0.2, rx: -0.4, rz: -0.95, re: 0.2 };                            // braços abertos se equilibrando
      const braCima = { lx: -2.75, lz: 0.4 + 0.1 * Math.sin(t * 8 + f), le: 0.15, rx: -2.75, rz: -0.4 - 0.1 * Math.sin(t * 8 + f), re: 0.15 };
      const braAcena = { lx: -0.2, lz: 0.12, le: 0.3, rx: -2.5, rz: -0.3 - 0.35 * Math.sin(t * 8 + f), re: 0.2 };
      const braPalma = { lx: -1.25, lz: 0.25 + 0.2 * Math.max(0, Math.sin(t * 9 + f)), le: 0.9, rx: -1.25, rz: -0.25 - 0.2 * Math.max(0, Math.sin(t * 9 + f)), re: 0.9 };
      const braNeutro = { lx: -0.2, lz: 0.14, le: 0.25, rx: -0.2, rz: -0.14, re: 0.25 };
      let bracos = braNeutro;
      const sac = 0.12 * Math.sin(t * (9 + i) + f);                                                        // punhos sacudindo de empolgação
      const braTorce = { lx: -1.05 + sac, lz: 0.32, le: 1.55, rx: -1.05 - sac, rz: -0.32, re: 1.55 };
      if (tens > 0.05) bracos = braEq; else if (acena > 0.5) bracos = braAcena; else if (festa) bracos = braCima; else if (anima) bracos = braTorce;
      c.pose(t, { lean: 0.02 * Math.sin(t * 1.3 + f) - 0.05 * festa, bracos,
        cabeca: { yaw: olhaPainel ? 0.15 * Math.sin(f) : t > dr ? -x * 0.02 : 0.06 * Math.sin(t * 0.7 + f), pitch: olhaPainel ? -0.85 : t > dr ? olhaDrone(t, dr, x, adulto ? 3.3 : 2.5, z) : pitchCam + 0.03 * Math.sin(t * 0.9 + f) },
        expr: { smile: tens > 0.05 ? 0.1 : 0.9, surpresa: tens * 0.8, aberta: tens * 0.3 + (festa && t < mil + 1.2 ? 0.6 : 0), fechados: festa && t > mil + 1.2 && t < dr ? 1 : 0 } });
    });
    // Elam (no meio, olhando pra câmera)
    const animaE = t < mil && tens < 0.05 ? 1 : 0;
    const jyE = pul * Math.abs(Math.sin(t * 6.2 + 0.4)) * 0.8 + animaE * Math.abs(Math.sin(t * 7.2 + 0.4)) * 0.09;
    const ob = sm(obg - 0.1, obg + 0.3, t) * (1 - sm(tch - 0.6, tch - 0.2, t));
    let bE = { lx: -0.15, lz: 0.12, le: 0.15, rx: -0.15, rz: -0.12, re: 0.15 };
    if (tens > 0.05) bE = { lx: -0.45, lz: 0.95, le: 0.15, rx: -0.45, rz: -0.95, re: 0.15 };
    else if (pul > 0.05) bE = { lx: -2.75, lz: 0.4, le: 0.12, rx: -2.75, rz: -0.4, re: 0.12 };
    else if (acena > 0.5) bE = { lx: -0.15, lz: 0.12, le: 0.15, rx: -2.55, rz: -0.3 - 0.35 * Math.sin(t * 8), re: 0.15, soUm: 1 };
    else if (ob > 0.5) bE = undefined;                                                                                   // mão no peito: gesto do roteiro (el_coracao)
    else if (t < mil - 1.0) { const sE = 0.12 * Math.sin(t * 9.5); bE = { lx: -1.05 + sE, lz: 0.32, le: 1.55, rx: -1.05 - sE, rz: -0.32, re: 1.55 }; }   // torcendo, punhos no peito                               // mãos juntinhas, ansioso
    const olhaPainelE = t < mil + 0.4;
    return { miguel: { visivel: true, pos: v3(0.05 * tens * Math.sin(t * 41), 0.98 + jyE, 0.2), rot: [0, 0, 0],
      pose: bE ? { pernas: EM_PE, lean: 0.02 * Math.sin(t * 1.1) - 0.05 * pul, bracos: bE } : { pernas: EM_PE },
      olhar: olhaPainelE ? { yaw: 0.0, pitch: -0.75 } : t > dr ? { yaw: 0, pitch: olhaDrone(t, dr, 0, 2.8, 0.2) } : { yaw: 0.04 * Math.sin(t * 0.6), pitch: -0.06 } } };
  }
  atualizar(0);

  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; Mk = { ...(m || {}) };
    const mil = marco("mil", inicio + 5.5), obg = marco("obrigado", mil + 7), tch = marco("tchau", obg + 6), dr = marco("drone", tch + 1.6);
    const treme = (t, a) => v3(Math.sin(t * 47) * a, Math.sin(t * 53 + 1) * a, 0);
    return [
      // 998… 999…: todos olhando o painel; a câmera chegando devagar
      { inicio, fim: mil - 1.0, fn: (tt, u) => ({ pos: v3(0, 3.4, 17 - 2.8 * u), alvo: v3(0, 4.0, -0.8), fov: 52 }) },
      // ~1 s de tremor bem no 999 → 1.000
      { inicio: mil - 1.0, fim: mil, fn: (tt, u) => { const a = 0.06 + 0.14 * u; return { pos: v3(0, 3.4, 13.8 - 0.8 * u).add(treme(tt, a)), alvo: v3(0, 4.1, -0.8).add(treme(tt + 0.3, a * 0.6)), fov: 50 }; } },
      // 1.000!: confete e todo mundo pulando
      { inicio: mil, fim: mil + 3.4, fn: (tt, u) => ({ pos: v3(0, 3.0 + 0.6 * u, 16 - 2 * u), alvo: v3(0, 3.6, 0), fov: 52 }) },
      // falas do Elam: perto dele, a turma pulando ao fundo; o ângulo muda a cada ~2,5 s e a câmera sempre se mexe
      ...(() => { const ini = mil + 3.4, fimE = tch - 0.2, ang = [
          (u) => ({ pos: v3(0.3 - 0.4 * u, 2.9, 8.6 - 1.0 * u), alvo: v3(0, 2.7, 0), fov: 46 }),            // de frente, chegando
          (u) => ({ pos: v3(-1.4 + 0.5 * u, 1.7, 8.0 - 0.6 * u), alvo: v3(0, 3.1, 0), fov: 46 }),            // de baixo, um pouco à esquerda
          (u) => ({ pos: v3(1.8 - 0.6 * u, 3.3, 8.4 - 0.5 * u), alvo: v3(0, 2.7, 0), fov: 45 }),             // à direita, deslizando
          (u) => ({ pos: v3(-0.9 + 0.6 * u, 4.4, 10.2 - 1.0 * u), alvo: v3(0, 2.5, -0.5), fov: 47 }),        // um pouco de cima, mostrando a turma
        ]; const n = Math.max(1, Math.round((fimE - ini) / 2.6)), d = (fimE - ini) / n;
        return Array.from({ length: n }, (_, k) => ({ inicio: ini + k * d, fim: ini + (k + 1) * d, fn: (tt, u) => ang[k % 4](u) })); })(),
      // "See you…": todos acenando
      { inicio: tch - 0.2, fim: dr, fn: (tt, u) => ({ pos: v3(0, 3.6, 15 - 1.5 * u), alvo: v3(0, 3.2, -0.5), fov: 50 }) },
      // DRONE: de cima, e sobe rápido até o céu de dia
      { inicio: dr, fim, fn: (tt) => droneCam(tt, dr) },
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xdbe8f4, densidade: 0.004 },
    lugares: { principal: { pos: [0, 0.98, 0.2], rotY: 0 } }, ancoras: { assento: () => v3(0, 0.98, 0), ceu: () => v3(0, 6, 6), centro: () => v3(0, 1, 0), estrela: () => v3(0, 3, -3), lanterna: () => v3(0, 3, -3) } };
}
