// ELAM 13 "Can people in heaven see us down here?" (24/dez/2026): a varanda de casa ao anoitecer, o BINÓCULO do vovô,
// a janela de cima de onde ele gritava "I've got my eye on you, grandson!", o monte da transfiguração (Moisés e Elias),
// a janela vazia, o pastor que deixa as 99, a esquina da escola com a janela acesa (Deus esperando) e o vovô orando.
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ceuSol, luzCinema, arvoreLisa, arbustos, florzinhas, passaros, vagalumes, poste, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";
import { textoGlow } from "./_luz.js";

const sm = (kit, a, b, t) => kit.smooth(a, b, t);

// ---------- binóculo ----------
export function binoculo(THREE, kit, esc = 1) {
  const { cil, rb, em } = pecas(THREE, kit); const g = new THREE.Group();
  for (const x of [-0.13, 0.13]) { const c = em(cil(0.085 * esc, 0.1 * esc, 0.36 * esc, 0x2a2a30), x * esc, 0, 0); c.rotation.x = Math.PI / 2; g.add(c);
    const l = em(cil(0.07 * esc, 0.07 * esc, 0.02 * esc, 0x9ab8d8, { metalness: 0.6, roughness: 0.15 }), x * esc, 0, 0.19 * esc); l.rotation.x = Math.PI / 2; g.add(l); }
  g.add(em(rb(0.16 * esc, 0.06 * esc, 0.14 * esc, 0x3a3a42, 0.02), 0, 0.02, 0));
  return g;
}

// ---------- a casa de dois andares (a janela do vovô no andar de cima) ----------
function casa(THREE, kit, root, { acesa = 0.2 } = {}) {
  const { rb, cil, em } = pecas(THREE, kit); const g = new THREE.Group(); g.position.set(0, 0, -6.5); root.add(g);
  g.add(em(rb(11, 8.2, 6, 0xe6d6bc, 0.12), 0, 4.1, 0));                                  // paredes (frente em z = -3.5 no mundo)
  const tel = new THREE.Mesh(new THREE.ConeGeometry(8.4, 3.2, 4), matTex(THREE, "telha", [3, 2], { corTex: "#7a3e34" })); tel.rotation.y = Math.PI / 4; tel.scale.set(1, 1, 0.55); tel.position.set(0, 9.8, 0); g.add(tel);
  // varanda: piso, colunas, telhadinho, porta e janelas de baixo acesas
  g.add(em(rb(11.4, 0.4, 2.4, 0xb8a080, 0.05), 0, 0.92, 4.2)); for (const x of [-5.2, 5.2]) g.add(em(cil(0.12, 0.12, 2.9, 0xf2efe8), x, 2.5, 5.2));
  g.add(em(rb(11.6, 0.18, 2.7, 0x8a4a3a, 0.04), 0, 3.95, 4.3));
  g.add(em(rb(1.3, 2.4, 0.12, 0x7a4a2e, 0.05), 0, 2.3, 3.06)); g.add(em(rb(0.12, 0.12, 0.1, 0xe8c050, 0.02), 0.45, 2.2, 3.14));
  for (const x of [-3.2, 3.2]) { g.add(em(rb(1.8, 1.5, 0.08, 0xffe2a0, 0.04, { emissive: 0xffc070, emissiveIntensity: 0.9 }), x, 2.4, 3.05)); g.add(em(rb(2.0, 1.7, 0.05, 0xffffff, 0.03), x, 2.4, 3.03)); }
  // degraus (o Elam senta no de cima, topo ≈ 0.72)
  g.add(em(rb(3.4, 0.36, 0.9, 0xcbb894, 0.04), 0, 0.18, 6.85)); g.add(em(rb(3.4, 0.72, 0.9, 0xd4c29e, 0.04), 0, 0.36, 6.05));
  // lâmpada da varanda
  const lamp = em(rb(0.28, 0.4, 0.28, 0xfff0c0, 0.08, { emissive: 0xffd890, emissiveIntensity: 1.6 }), -1.4, 3.2, 3.2); g.add(lamp);
  const luzV = new THREE.PointLight(0xffc880, 2.4, 9, 1.5); luzV.position.set(-1.4, 3.0, 3.8); g.add(luzV);
  // a JANELA DO VOVÔ (andar de cima): moldura, interior escuro, cortinas, parapeito
  const jan = new THREE.Group(); jan.position.set(2.6, 6.0, 3.0); g.add(jan);
  jan.add(em(rb(2.2, 2.0, 0.12, 0xf6f2ea, 0.03), 0, 0, 0.02));
  const interior = em(rb(1.9, 1.7, 0.06, 0x2a2a3a, 0.02, { emissive: 0xffc070, emissiveIntensity: acesa }), 0, 0, 0.06); jan.add(interior);
  const cortE = em(rb(0.5, 1.7, 0.05, 0xd8c8e0, 0.02), -0.7, 0, 0.12), cortD = em(rb(0.5, 1.7, 0.05, 0xd8c8e0, 0.02), 0.7, 0, 0.12); jan.add(cortE); jan.add(cortD);
  jan.add(em(rb(2.5, 0.14, 0.4, 0xf6f2ea, 0.03), 0, -1.05, 0.2));
  // outra janela de cima (apagada)
  g.add(em(rb(2.2, 2.0, 0.1, 0xf6f2ea, 0.03), -2.8, 6.0, 3.03)); g.add(em(rb(1.9, 1.7, 0.06, 0x3a3a4c, 0.02), -2.8, 6.0, 3.08));
  const JAN = new THREE.Vector3(2.6, 6.0, -3.4);   // centro da janela do vovô no mundo
  return { g, jan, interior, cortE, cortD, JAN, luzV };
}
function quintalRua(THREE, kit, root) {
  const { rb, em } = pecas(THREE, kit);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), matTex(THREE, "grama", [36, 36], { corTex: "#5e8a44" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const calc = new THREE.Mesh(new THREE.PlaneGeometry(140, 2.6), matTex(THREE, "pedra", [40, 1], { corTex: "#c8c4bc" })); calc.rotation.x = -Math.PI / 2; calc.position.set(0, 0.02, 6.2); root.add(calc);
  const rua = new THREE.Mesh(new THREE.PlaneGeometry(140, 7), new THREE.MeshStandardMaterial({ color: 0x4a4a52, roughness: 0.9 })); rua.rotation.x = -Math.PI / 2; rua.position.set(0, 0.015, 11); root.add(rua);
  for (let i = -8; i <= 8; i++) root.add(em(rb(1.6, 0.02, 0.18, 0xf2e6a0, 0.01), i * 4, 0.03, 11));
  const cam = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 6.2), matTex(THREE, "pedra", [1, 4], { corTex: "#d0ccc2" })); cam.rotation.x = -Math.PI / 2; cam.position.set(0, 0.025, 2.0); root.add(cam);
  arvoreLisa(THREE, kit, root, -9, -2.5, 1.3); arvoreLisa(THREE, kit, root, 10, -1.5, 1.2);
  arbustos(THREE, kit, root, [[-5, -3, 1], [5, -3, 1], [-7.5, 1, 0.9], [7.5, 1.5, 0.9]]);
  florzinhas(THREE, kit, root, 30, { x0: -8, x1: 8, z0: -2.5, z1: 4.5, evitar: (x, z) => Math.abs(x) < 1.4, semente: 31 });
  poste(THREE, kit, root, -6, 9.6, true); poste(THREE, kit, root, 18, 9.6, true);
  // casas vizinhas ao fundo da rua
  for (const [x, c] of [[-16, 0xc8d4e0], [16, 0xe0c8b8]]) { root.add(em(rb(8, 6, 5, c, 0.1), x, 3, -6)); root.add(em(rb(1.6, 1.3, 0.08, 0xffe2a0, 0.04, { emissive: 0xffc070, emissiveIntensity: 0.8 }), x - 1.5, 3.2, -3.45)); }
}
// (24/dez) Elam EM PÉ: coxa e canela retas pra baixo; andando, as pernas alternam (passo completo, nada de tremida)
const PE = (andar, t) => { const a = andar ? Math.sin(t * 4.2) * 0.45 : 0;
  return [{ coxa: Math.PI / 2 + a, joelho: -Math.PI / 2 - Math.max(0, -a) * 0.6 }, { coxa: Math.PI / 2 - a, joelho: -Math.PI / 2 - Math.max(0, a) * 0.6 }]; };
const ALT_PE = 1.25;   // altura do quadril do Elam em pé (pés no chão)
function sebe(THREE, kit, root, z = 7.8) {
  const { bola, em } = pecas(THREE, kit);
  for (let i = -16; i <= 16; i++) root.add(em(bola(0.6, 0.32, 0.45, i % 2 ? 0x4f8a3c : 0x5a9a44), i * 1.0, 0.25, z + (i % 3) * 0.05));   // (24/dez) bordinha baixa: as pernas e os pés do Elam aparecem
}
function ceuAnoitecer(THREE, root) { ceuSol(THREE, root, { baixo: [0.98, 0.66, 0.52], alto: [0.2, 0.24, 0.5], sol: [0.6, 0.06, -0.8], corSol: [1.0, 0.7, 0.5] }); }
function estrelas(THREE, kit, root, n = 90) {
  const r = kit.rng(77); const pos = []; for (let i = 0; i < n; i++) { const a = r() * Math.PI - Math.PI / 2, h = 0.35 + r() * 0.6; pos.push(Math.sin(a) * 70, 25 + h * 40, -60 + Math.cos(a) * 10); }
  const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  root.add(new THREE.Points(gg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.8 })));
}

// ---------- VARANDA (diálogo) e o binóculo apontado pro céu ----------
export function varanda(THREE, kit, modo = "dialogo") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuAnoitecer(THREE, root); estrelas(THREE, kit, root);
  quintalRua(THREE, kit, root); const C = casa(THREE, kit, root, { acesa: 0.15 });
  // a CADEIRA DE BALANÇO do vovô, na frente da varanda (o Elam senta nela)
  const cad = new THREE.Group(); cad.position.set(0, 0, 1.2); root.add(cad);
  { const { rb, cil, em } = pecas(THREE, kit); const mad = 0x8a5a36;
    cad.add(em(rb(1.9, 0.14, 1.3, mad, 0.05), 0, 0.64, 0.05));                                  // assento (topo ≈ 0.71)
    cad.add(em(rb(1.9, 1.9, 0.14, mad, 0.05), 0, 1.6, -0.62)); for (let i = 0; i < 4; i++) cad.add(em(rb(0.12, 1.6, 0.05, 0x9a6a42, 0.02), -0.6 + i * 0.4, 1.55, -0.54));
    for (const x of [-1.0, 1.0]) { cad.add(em(rb(0.14, 0.1, 1.2, mad, 0.04), x, 1.25, 0.05)); cad.add(em(cil(0.06, 0.06, 0.6, mad), x, 0.95, 0.55));
      for (const z of [-0.5, 0.55]) cad.add(em(cil(0.06, 0.06, 0.62, mad), x, 0.31, z));
      const bal = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.06, 6, 24, 0.75), new THREE.MeshStandardMaterial({ color: 0x7a4a2a })); bal.rotation.y = Math.PI / 2; bal.rotation.z = -Math.PI / 2 - 0.375; bal.position.set(x, 2.22, 0.05); cad.add(bal); }
    cad.add(em(rb(1.7, 0.08, 1.1, 0xc8a070, 0.04), 0, 0.73, 0.05)); }                           // almofada
  const bino = binoculo(THREE, kit, 1.15); root.add(bino);
  const vg = vagalumes(THREE, kit, root, { n: 22, centro: [0, 1.6, 1.5], raio: [6, 1.2, 3], semente: 13 });
  const ps = passaros(THREE, kit, root, { n: 3, y: 12, z: -26, dur: 18, cor: 0x2a2836 });
  luzCinema(THREE, root, { sol: 1.6, pos: [8, 6, 9], hemi: 0.85, contra: 1.1, corSol: 0xffb888 });
  const rosto = new THREE.PointLight(0xffd8b0, 2.0, 10, 1.4); rosto.position.set(-1.2, 3.2, 4.5); root.add(rosto);
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    vg.atualizar && vg.atualizar(t); ps.atualizar(t);
    C.cortE.position.x = -0.7 + Math.sin(t * 0.9) * 0.03; C.cortD.position.x = 0.7 - Math.sin(t * 0.8 + 1) * 0.03;
    if (modo === "bino") {
      // o Elam segura o binóculo nos olhos, apontado pro céu
      const tt = t - C0.inicio, mexe = Math.sin(tt * 1.3) * 0.05;
      bino.position.set(0 + mexe * 0.3, 2.62, 2.2); bino.rotation.set(-0.5 + mexe * 0.2, mexe, 0);
      return { miguel: { visivel: true, pos: v3(0, 0.8, 1.15), rot: [0, 0, 0], pose: { lean: -0.08, bracos: { lx: -1.8, lz: -0.05, le: 1.7, rx: -1.8, rz: 0.05, re: 1.7 } }, olhar: { yaw: mexe, pitch: -0.45 } } };
    }
    // (24/dez) na conversa o Elam SEGURA o binóculo do vovô no colo, com as duas mãos (Deus fala do binóculo e ele está ali)
    return { miguel: { pose: { bracos: { lx: -0.75, lz: -0.32, le: 0.85, rx: -0.75, rz: 0.32, re: 0.85 } } } };
  }
  atualizar(0);
  const V = (x, y, z) => () => v3(x, y, z);
  const ret = { root, atualizar, nevoa: { cor: 0xd8a890, densidade: 0.007 }, estilo: ESTILO_DIA };
  // (24/dez) as DUAS mãos do Elam encostam no binóculo: ele fica entre as mãos, do tamanho da distância entre elas
  if (modo !== "bino") ret.depois = (t, atores) => {
    const an = atores?.miguel?.ancoras; if (!an?.mao) return;
    const a = root.worldToLocal(an.mao(1).clone()), b = root.worldToLocal(an.mao(-1).clone());
    const meio = a.clone().add(b).multiplyScalar(0.5);
    bino.position.copy(meio).add(new THREE.Vector3(0, 0.02, 0.02));
    bino.scale.setScalar(Math.min(1.5, Math.max(1.1, a.distanceTo(b) / 0.5)));
    bino.rotation.set(0.15, Math.atan2(b.z - a.z, a.x - b.x), 0);
  };
  if (modo === "bino") ret.depois = (t, atores) => {
    const an = atores?.miguel?.ancoras; if (!an?.mao) return;
    const a = root.worldToLocal(an.mao(1).clone()), b = root.worldToLocal(an.mao(-1).clone());
    const meio = a.clone().add(b).multiplyScalar(0.5), d = a.distanceTo(b);
    bino.position.copy(meio).add(new THREE.Vector3(0, 0.05, 0.05));
    bino.scale.setScalar(Math.min(1.8, Math.max(1.3, d / 0.5)));
    bino.rotation.set(-0.5, Math.atan2(b.z - a.z, a.x - b.x), 0);
  };
  if (modo === "bino") {
    ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.5 - 0.3 * u, 1.9 + 0.3 * u, 10.4 - 2.4 * u), alvo: v3(0, 2.9, 1.2), fov: 46 }) }]; };
    ret.lugares = { principal: { pos: [0, -50, 0], rotY: 0 } };
  } else {
    ret.ancoras = { assento: V(0, 0.8, 1.2), ceu: V(-3.2, 6.5, 3.7), centro: V(0, 0.7, 1.2), estrela: V(-3, 3, -3), lanterna: V(-3, 3, -3) };
    ret.lugares = { principal: { pos: [0, 0.8, 1.15], rotY: 0 } };
  }
  return ret;
}

// ---------- A JANELA DO VOVÔ (lembrança): ele de binóculo, grita; o Elam passa na calçada e acena escondido ----------
export function janelaVovo(THREE, kit, modo = "lembranca") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [0.98, 0.86, 0.7], alto: [0.42, 0.62, 0.92], sol: [0.5, 0.35, -0.8], corSol: [1.0, 0.9, 0.72] });
  quintalRua(THREE, kit, root); const C = casa(THREE, kit, root, { acesa: 0.05 });
  const vovo = criar(THREE, kit, "vovoElam"); root.add(vovo.root);
  const bino = binoculo(THREE, kit, 1.1); root.add(bino);
  { const { rb, em } = pecas(THREE, kit); root.add(em(rb(2.5, 0.5, 0.55, 0x8a5a36, 0.06), 2.6, 4.75, -2.6)); root.add(em(rb(2.7, 0.66, 0.24, 0xe6d6bc, 0.03), 2.6, 4.26, -2.5)); for (let i = 0; i < 6; i++) root.add(em(pecas(THREE, kit).bola(0.18, 0.16, 0.16, [0xe85a8a, 0xf2c040, 0xffffff][i % 3]), 1.65 + i * 0.38, 5.08, -2.55)); /* (24/dez) floreira e parapeito NA FRENTE da janela: o vovô se debruça pra fora */ }
  sebe(THREE, kit, root);   // parapeito sob a janela (esconde as pernas do vovô)
  const ps = passaros(THREE, kit, root, { n: 4, y: 12, z: -24, dur: 14, cor: 0x3a3440 });
  luzCinema(THREE, root, { sol: 2.2, pos: [-6, 10, 10], hemi: 1.0, contra: 0.8, corSol: 0xfff0d8 });
  const lv = new THREE.PointLight(0xfff0e0, 1.1, 7, 1.4); lv.position.set(2.6, 5.6, -0.6); root.add(lv);
  // a ESCOLA no fim da rua, do outro lado, com o ônibus escolar parado (o que o vovô procura pelo binóculo)
  { const { rb, em } = pecas(THREE, kit); const E = new THREE.Group(); E.position.set(-16, 0, 16.5); root.add(E);
    E.add(em(rb(9, 4.2, 4, 0xb8573e, 0.08), 0, 2.1, 0)); E.add(em(rb(9.4, 0.4, 4.4, 0xe8e0d0, 0.05), 0, 4.4, 0));
    E.add(em(rb(2.2, 1.2, 0.2, 0xf6f2ea, 0.05), 0, 3.4, -2.05)); E.add(em(rb(1.4, 2.0, 0.2, 0x6a4a2a, 0.04), 0, 1.0, -2.05));
    for (const x of [-3.2, -1.8, 1.8, 3.2]) E.add(em(rb(1.0, 1.0, 0.15, 0xffe8a8, 0.03, { emissive: 0xffc870, emissiveIntensity: 0.3 }), x, 2.6, -2.05));
    E.add(em(rb(0.12, 5.5, 0.12, 0xd8d8d8, 0.02), 5.6, 2.75, -1.5)); E.add(em(rb(1.1, 0.7, 0.05, 0x3a6ad8, 0.02), 6.15, 5.0, -1.5));
    const lz = new THREE.PointLight(0xfff0d8, 6, 26, 1.0); lz.position.set(-14, 6, 10); root.add(lz);
    const bus = new THREE.Group(); bus.position.set(-9.5, 0, 13.6); root.add(bus);
    bus.add(em(rb(5.2, 2.0, 2.0, 0xf2b81e, 0.25), 0, 1.4, 0)); bus.add(em(rb(4.6, 0.6, 2.05, 0x2a2a2a, 0.1), -0.2, 1.75, 0));
    for (const x of [-1.6, 1.6]) for (const z of [-1, 1]) bus.add(em(rb(0.7, 0.7, 0.3, 0x1a1a1a, 0.3), x, 0.4, z)); }
  // (24/dez) VISÃO PELO BINÓCULO: máscara preta com duas lentes redondas presa na frente da câmera
  const mascara = (() => {
    const sh = new THREE.Shape(); sh.moveTo(-6, -6); sh.lineTo(6, -6); sh.lineTo(6, 6); sh.lineTo(-6, 6); sh.lineTo(-6, -6);
    { const h = new THREE.Path(); h.absarc(-0.12, 0, 0.165, Math.PI / 2, -Math.PI / 2, false); h.absarc(0.12, 0, 0.165, -Math.PI / 2, Math.PI / 2, false); sh.holes.push(h); }   // as duas lentes emendadas (um só contorno)
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 48), new THREE.MeshBasicMaterial({ color: 0x050505, depthTest: false, depthWrite: false, fog: false }));
    m.renderOrder = 999; m.visible = false; root.add(m); return m;
  })();
  const POV = (t) => { const u = Math.max(0, Math.min(1, (t - M.olha) / Math.max(0.5, M.volta - M.olha))), e = u * u * (3 - 2 * u);
    return { pos: v3(2.6, 5.9, -2.2), alvo: v3(-15 + 9 * e, 2.0 - 0.5 * e, 15.5 - 6.5 * e), fov: 36 }; };   // da escola e do ônibus até a calçada de casa
  let C0 = { inicio: 0, fim: 10 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    ps.atualizar(t);
    const emPov = modo !== "grito" && M.olha != null && t >= M.olha && t < M.volta;
    mascara.visible = emPov;
    if (emPov) { const c = POV(t), dir = c.alvo.clone().sub(c.pos).normalize(); mascara.position.copy(c.pos).addScaledVector(dir, 2.0); mascara.lookAt(c.pos); mascara.scale.set(1.55, 2.1, 1); }
    vovo.root.visible = !emPov; bino.visible = !emPov;
    const tg = modo === "grito" ? C0.inicio + 0.1 : (M.grita ?? C0.inicio + 3), ta = modo === "grito" ? C0.fim + 99 : (M.acena ?? C0.fim - 2.5);
    const g = sm(kit, tg - 0.3, tg + 0.1, t) * (1 - sm(kit, tg + 2.6, tg + 3.2, t));
    // vovô debruçado na janela (andar de cima); binóculo nos olhos, e no grito ele baixa o binóculo e acena
    vovo.root.position.set(2.6, 3.98, -2.98); vovo.root.scale.setScalar(0.78); vovo.root.rotation.y = 0;
    const ac = Math.sin(t * 9) * 0.35 * g;
    if (modo === "grito") { // (24/dez) braços ABAIXADOS, apoiados no parapeito da janela, corpo debruçado
      vovo.pose(t, { lean: 0.38, bracos: { lx: -0.8, lz: 0.22, le: 0.3, rx: -0.8, rz: -0.22, re: 0.3 }, cabeca: { pitch: 0.18, yaw: 0 }, expr: { smile: 1, surpresa: 0.3 } });
    } else {
      // antes do grito: binóculo nos olhos com as DUAS mãos, olhando pra cima; no grito baixa as mãos, o binóculo fica na
      // mão esquerda (apoiada) e a direita acena
      vovo.pose(t, { lean: 0.22 + 0.1 * g, bracos: { lx: -1.85 + 1.05 * g, lz: -0.12 + 0.34 * g, le: 1.65 - 1.35 * g, rx: -1.85 - 0.55 * g, rz: 0.12 - 0.62 * g + ac, re: 1.65 - 1.45 * g }, cabeca: { pitch: -0.2 + 0.35 * g, yaw: 0 }, expr: { smile: 0.4 + 0.6 * g, surpresa: 0.3 * g } });
      vovo.root.updateMatrixWorld(true);
      const bE = vovo.bracos.find((b) => b.lado === 1), bD = vovo.bracos.find((b) => b.lado === -1);
      const pE = root.worldToLocal(bE.segura.getWorldPosition(new THREE.Vector3())), pD = root.worldToLocal(bD.segura.getWorldPosition(new THREE.Vector3()));
      if (g < 0.5) { bino.position.copy(pE).add(pD).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.04, 0.06)); bino.rotation.set(-0.35, 0, 0); }
      else { bino.position.copy(pE).add(new THREE.Vector3(0, -0.02, 0.05)); bino.rotation.set(0.2, 0.3, 0.2); }
    }
    // o Elam vem andando pela calçada, olha pra baixo sorrindo e acena com a mão baixa, escondido
    const tE = Math.max((M.grita ?? C0.inicio + 3) + 2.4, C0.inicio + 5), tt = Math.max(0, t - tE), x = -4 + 1.25 * tt, passo = Math.abs(Math.sin(tt * 4.2)) * 0.05, ba = Math.sin(tt * 4.2) * 0.5;
    const ace = sm(kit, ta - 0.2, ta + 0.2, t), aw = Math.sin(t * 10) * 0.3 * ace;
    if (emPov) return { miguel: { visivel: false } };
    if (modo === "grito") { const vazia = false; vovo.root.visible = !vazia; bino.visible = !vazia; if (vazia) { const k = t - (C0.fim - 0.62); vovo.root.visible = false; } return { miguel: { visivel: false } }; }
    vovo.root.visible = true; bino.visible = true;
    return { miguel: { visivel: true, pos: v3(x, ALT_PE + passo, 6.2), rot: [0, Math.PI / 2 - 0.25, 0], pose: { pernas: PE(true, tt), lean: 0.03, bracos: { lx: ba * (1 - ace), lz: 0.08, le: 0.25, rx: -ba * (1 - ace) - 0.5 * ace, rz: -0.08 - 0.25 * ace + aw, re: 0.25 + 0.4 * ace } }, olhar: { yaw: -0.2, pitch: 0.25 + 0.15 * ace } } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) };
    // (24/dez) ZOOM BRUSCO no grito (≈0,2 s) e, depois do grito, corte seco: a MESMA janela, vazia
    if (modo === "grito") return [
      { inicio, fim, fn: (tt) => { const d = tt - inicio, z = 1 - Math.pow(1 - Math.min(1, d / 0.2), 4);
        // TREMOR brusco e rápido junto com o grito (sacode a tela ~0,55 s e para)
        const tr = d > 0.12 ? 0.13 : 0;   // (24/dez) treme até o corte, sem parar
        const sx = tr * Math.sin(d * 71), sy = tr * Math.sin(d * 53 + 1.3);
        return { pos: v3(1.9 + 0.4 * z + sx, 4.6 + 1.0 * z + sy, 12.5 - 8.6 * z - 0.25 * d), alvo: v3(2.6 + sx * 0.6, 5.75 + sy * 0.6, -3.3), fov: 40 }; } },
    ];
    const tg = M.grita ?? inicio + 3, tE = Math.max(tg + 2.4, inicio + 5);
    return [
      // (24/dez) zoom MAIS RÁPIDO e contínuo da rua até o vovô de binóculo (sem plano parado)
      { inicio, fim: tg - 0.1, fn: (tt, u) => { const e = 1 - Math.pow(1 - u, 2.2); return { pos: v3(-1.5 + 3.4 * e, 2.4 + 2.9 * e, 11.5 - 6.9 * e), alvo: v3(2.6, 5.6 + 0.2 * e, -3.2), fov: 42 - 2 * e }; } },
      { inicio: tg - 0.1, fim: tE, fn: (tt, u) => ({ pos: v3(1.2 + 0.4 * u, 5.0, 4.2 - 0.6 * u), alvo: v3(2.6, 6.0, -3.2), fov: 40 }) },  // o vovô grita e acena
      { inicio: tE, fim, fn: (tt, u) => { const x = -4 + 1.25 * Math.max(0, tt - tE); return { pos: v3(x + 2.5, 4.4, 16.5), alvo: v3(x + 0.6, 2.8, 6.2), fov: 40 }; } },  // o Elam na calçada, acenando escondido
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8e0d0, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- JANELA VAZIA: o Elam parado na calçada olhando pra janela de cima ----------
export function janelaVazia(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuAnoitecer(THREE, root); estrelas(THREE, kit, root, 60);
  quintalRua(THREE, kit, root); const C = casa(THREE, kit, root, { acesa: 0.0 }); sebe(THREE, kit, root);
  luzCinema(THREE, root, { sol: 1.4, pos: [8, 6, 9], hemi: 0.8, contra: 1.0, corSol: 0xffb888 });
  const rosto = new THREE.PointLight(0xffd8b0, 1.6, 8, 1.4); rosto.position.set(-0.5, 3.0, 9.5); root.add(rosto);
  const rosto2 = new THREE.PointLight(0xffe0c0, 2.4, 8, 1.3); rosto2.position.set(-3.0, 3.6, 2.4); root.add(rosto2);
  let C0 = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    C.cortE.position.x = -0.7 + Math.sin(t * 0.9) * 0.05; C.cortD.position.x = 0.7 - Math.sin(t * 0.7 + 1) * 0.05;
    return { miguel: { visivel: true, pos: v3(-1.0, ALT_PE, 5.6), rot: [0, Math.PI - 0.25, 0], pose: { pernas: PE(false, t), lean: -0.04, bracos: { lx: -0.2, lz: 0.1, le: 0.3, rx: -0.2, rz: -0.1, re: 0.3 } }, olhar: { yaw: 0.1, pitch: -0.5 } } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; const a = inicio + (fim - inicio) * 0.55;
    return [
      { inicio, fim: a, fn: (tt, u) => ({ pos: v3(0.6 + 0.3 * u, 2.8, 17 - 1.2 * u), alvo: v3(1.6, 4.4, -3.4), fov: 46 }) },     // de trás: o Elam pequeno e a janela vazia lá em cima
      { inicio: a, fim, fn: (tt, u) => ({ pos: v3(-3.6 + 0.4 * u, 3.4, 1.2 + 0.4 * u), alvo: v3(-1.0, 3.0, 5.6), fov: 42 }) },      // de frente: o rosto dele olhando pra cima
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xd8a890, densidade: 0.007 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- ESQUINA: o Elam vira a esquina da escola e a janela de cima está acesa, dourada (Deus esperando) ----------
export function esquina(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [1.0, 0.78, 0.56], alto: [0.46, 0.55, 0.85], sol: [0.6, 0.18, -0.78], corSol: [1.0, 0.82, 0.55] });
  quintalRua(THREE, kit, root); const C = casa(THREE, kit, root, { acesa: 1.4 }); sebe(THREE, kit, root);
  const ouro = new THREE.PointLight(0xffd890, 6, 10, 1.4); ouro.position.set(2.6, 6.0, -2.2); root.add(ouro);
  const tg = textoGlow(THREE, "rgba(255,240,200,1)", "rgba(255,210,120,0.5)"); const fx = [];
  for (let i = 0; i < 30; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tg, transparent: true, depthWrite: false, toneMapped: false })); s.userData = { a: Math.random() * 6.28, r: 0.6 + Math.random() * 1.4, y: Math.random() * 2, v: 0.2 + Math.random() * 0.4 }; s.scale.setScalar(0.08 + Math.random() * 0.08); root.add(s); fx.push(s); }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tg, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.6 })); halo.scale.set(4.5, 4.5, 1); halo.position.set(2.6, 6.0, -3.0); root.add(halo);
  luzCinema(THREE, root, { sol: 2.0, pos: [9, 6, 9], hemi: 0.95, contra: 1.0, corSol: 0xffc890 });
  let C0 = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    fx.forEach((s) => { const u = s.userData, y = (u.y + t * u.v) % 2; s.position.set(2.6 + Math.cos(u.a + t * 0.3) * u.r, 5.0 + y, -2.9 + Math.sin(u.a + t * 0.3) * 0.4); s.material.opacity = 1 - y / 2; });
    halo.material.opacity = 0.5 + Math.sin(t * 2) * 0.1;
    // o Elam vira a esquina (vem pela calçada, da direita), de mochila, e olha pra janela
    const tt = t - C0.inicio, x = 12 - 1.2 * tt, passo = Math.abs(Math.sin(tt * 4.2)) * 0.05, ba = Math.sin(tt * 4.2) * 0.5, olha = sm(kit, 2.0, 3.0, tt);
    return { miguel: { visivel: true, pos: v3(x, ALT_PE + passo, 6.2), rot: [0, -Math.PI / 2 + 0.7 * olha, 0], pose: { pernas: PE(olha < 0.5, tt), lean: 0.03, bracos: { lx: ba, lz: 0.08, le: 0.25, rx: -ba, rz: -0.08, re: 0.25 } }, olhar: { yaw: 0.3 * olha, pitch: -0.4 * olha } } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; const a = inicio + (fim - inicio) * 0.5;
    return [
      { inicio, fim: a, fn: (tt, u) => { const x = 12 - 1.2 * (tt - inicio); return { pos: v3(x + 1.5, 4.6, 17.5), alvo: v3(x - 1.0, 2.8, 6.2), fov: 42 }; } },    // o Elam virando a esquina
      { inicio: a, fim, fn: (tt, u) => ({ pos: v3(5.5 - 1.0 * u, 3.2, 14 - 1.5 * u), alvo: v3(2.6, 5.0, -3.2), fov: 44 }) },                          // a janela acesa, dourada
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf0c8a0, densidade: 0.006 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- TRANSFIGURAÇÃO: Jesus brilhando no monte, com Moisés e Elias; três discípulos sentados, assombrados ----------
export function transfig(THREE, kit) {
  const { rb, bola, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [0.95, 0.9, 0.82], alto: [0.5, 0.66, 0.92], sol: [-0.3, 0.5, -0.8], corSol: [1.0, 0.97, 0.9] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), matTex(THREE, "pedra", [30, 30], { corTex: "#a89a84" })); chao.rotation.x = -Math.PI / 2; root.add(chao);
  for (const [x, z, s] of [[-28, -40, 14], [10, -50, 18], [36, -44, 12], [-50, -30, 10]]) { const m = new THREE.Mesh(new THREE.ConeGeometry(s, s * 1.1, 7), new THREE.MeshStandardMaterial({ color: 0x8a9aa8, roughness: 1 })); m.position.set(x, s * 0.5, z); root.add(m); }
  for (const [x, z, s] of [[-3, -1.5, 1], [3.4, -1, 0.8], [-5, 3, 0.7], [5.5, 3.5, 0.9]]) root.add(em(bola(s, s * 0.6, s * 0.8, 0x9a8c78), x, s * 0.3, z));
  root.add(em(rb(2.6, 0.6, 2.0, 0xa89a84, 0.3), 0, 0.3, -2));    // a pedra onde Jesus está
  const jesus = criar(THREE, kit, "jesusElam"), moises = criar(THREE, kit, "moisesElam"), elias = criar(THREE, kit, "eliasElam");
  [jesus, moises, elias].forEach((c) => root.add(c.root));
  // Jesus com a roupa branca brilhando
  const luzF = new THREE.PointLight(0xffffff, 6, 7, 1.2); luzF.position.set(0, 3.0, 0.6); root.add(luzF);   // Jesus bem iluminado de frente (roupa brilhando)
  const tg = textoGlow(THREE, "rgba(255,255,255,1)", "rgba(255,250,220,0.5)");
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tg, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.8 })); halo.scale.set(7, 7, 1); halo.position.set(0, 2.8, -2.4); root.add(halo);
  const luzJ = new THREE.PointLight(0xffffff, 8, 14, 1.3); luzJ.position.set(0, 3.2, -1.0); root.add(luzJ);
  const disc = ["discipuloA", "discipuloB", "discipuloC"].map((n) => { const d = criar(THREE, kit, n); root.add(d.root); return d; });
  const fx = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tg, transparent: true, depthWrite: false, toneMapped: false })); s.userData = { a: Math.random() * 6.28, r: 0.8 + Math.random() * 1.6, y: Math.random() * 3, v: 0.2 + Math.random() * 0.4 }; s.scale.setScalar(0.07 + Math.random() * 0.07); root.add(s); fx.push(s); }
  root.add(new THREE.HemisphereLight(0xffffff, 0x9a8c78, 1.1)); const sol = new THREE.DirectionalLight(0xfff6e8, 1.4); sol.position.set(-6, 10, 8); root.add(sol);
  let C0 = { inicio: 0, fim: 8 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tm = M.aparece ?? C0.inicio + 2.5, ap = sm(kit, tm - 0.4, tm + 0.6, t);
    jesus.root.position.set(0, 0.6, -2); jesus.root.rotation.y = 0;
    jesus.pose(t, { bracos: { lx: -0.5, lz: 0.35, le: 0.2, rx: -0.5, rz: -0.35, re: 0.2 }, cabeca: { pitch: -0.05, yaw: Math.sin(t * 0.6) * 0.15 }, expr: { smile: 0.5 } });
    // Moisés e Elias aparecem (surgem do brilho) e conversam com Jesus
    moises.root.position.set(-2.4, 0, -1.6); moises.root.lookAt(0, 0, -2); elias.root.position.set(2.4, 0, -1.6); elias.root.lookAt(0, 0, -2);
    [moises, elias].forEach((c, i) => { c.root.scale.setScalar(Math.max(0.001, ap)); const fala = Math.sin(t * 2.2 + i * 2) > 0.3 ? 1 : 0;
      c.pose(t + i, { bracos: { lx: -0.6 - 0.6 * fala, lz: 0.15, le: 0.4, rx: -0.3, rz: -0.1, re: 0.3 }, cabeca: { pitch: 0, yaw: 0 }, expr: { smile: 0.4 } }); });
    halo.material.opacity = 0.65 + Math.sin(t * 2.4) * 0.1;
    fx.forEach((s) => { const u = s.userData, y = (u.y + t * u.v) % 3; s.position.set(Math.cos(u.a + t * 0.3) * u.r, 1.0 + y, -2 + Math.sin(u.a + t * 0.3) * u.r * 0.6); s.material.opacity = 1 - y / 3; });
    // três discípulos sentados no chão, assombrados, protegendo os olhos do brilho
    [[-3.6, 4.0, 0.35], [-2.0, 5.4, 0.2], [3.6, 4.2, -0.35]].forEach(([x, z, ry], i) => { const d = disc[i]; d.root.position.set(x, 0, z); d.root.rotation.y = Math.PI + ry;
      d.pose(t + i, { sentado: true, lean: -0.1, bracos: { lx: -2.2 + 0.2 * i, lz: 0.2, le: 1.3, rx: -0.4, rz: -0.15, re: 0.3 }, cabeca: { pitch: -0.25, yaw: 0 }, expr: { surpresa: 0.8, smile: 0.1 } }); });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const tm = M.aparece ?? inicio + 2.5, tj = M.jerusalem ?? fim - 1.5;
    return [
      { inicio, fim: tm - 0.2, fn: (tt, u) => ({ pos: v3(1.5 - 1.0 * u, 3.4, 12.5 - 1.5 * u), alvo: v3(0, 2.6, -1.5), fov: 44 }) },          // de trás dos discípulos: Jesus brilhando no monte
      { inicio: tm - 0.2, fim: Math.max(tm + 1.2, tj - 0.2), fn: (tt, u) => ({ pos: v3(-6.0 + 1.0 * u, 3.0, 5.5 - 0.5 * u), alvo: v3(0, 2.4, -1.8), fov: 46 }) },   // Moisés e Elias surgem e conversam com Ele
      { inicio: Math.max(tm + 1.2, tj - 0.2), fim, fn: (tt, u) => ({ pos: v3(0.8, 1.5 + 0.4 * u, 6.5 - 0.6 * u), alvo: v3(0, 3.0, -2), fov: 44 }) },  // de baixo, Jesus no centro
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8ecf0, densidade: 0.006 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- PASTOR: deixa as 99 ovelhas e vai atrás da que se perdeu; volta com ela nos ombros ----------
function ovelha(THREE, kit) {
  const { bola, cil, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(bola(0.55, 0.42, 0.4, 0xf4f0e8), 0, 0.7, 0));
  for (let i = 0; i < 5; i++) g.add(em(bola(0.22, 0.2, 0.2, 0xfaf6ee), -0.35 + i * 0.18, 0.95, (i % 2 ? 0.15 : -0.15)));
  const cab = new THREE.Group(); cab.position.set(0.55, 0.85, 0); g.add(cab); cab.add(em(bola(0.2, 0.18, 0.16, 0x3a3030), 0.08, 0, 0));
  for (const z of [-0.12, 0.12]) cab.add(em(bola(0.09, 0.04, 0.05, 0x3a3030), 0, 0.08, z * 1.4));
  for (const [x, z] of [[-0.3, -0.18], [-0.3, 0.18], [0.3, -0.18], [0.3, 0.18]]) g.add(em(cil(0.05, 0.05, 0.5, 0x3a3030), x, 0.25, z));
  g.userData.cab = cab; return g;
}
export function pastor(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [0.98, 0.9, 0.74], alto: [0.42, 0.64, 0.94], sol: [-0.4, 0.4, -0.82], corSol: [1.0, 0.94, 0.8] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), matTex(THREE, "grama", [40, 40], { corTex: "#7ab05a" })); chao.rotation.x = -Math.PI / 2; root.add(chao);
  for (const [x, z, r] of [[-30, -45, 22], [20, -55, 28], [55, -35, 18]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), new THREE.MeshStandardMaterial({ color: 0x6aa04a, roughness: 1 })); m.scale.y = 0.35; m.position.set(x, 0, z); root.add(m); }
  const { bola, em } = pecas(THREE, kit);
  for (const [x, z, s] of [[8, -7, 0.9], [9.5, -6, 0.6], [7, -8.5, 0.7], [10.5, -8, 0.8]]) root.add(em(bola(s, s * 0.7, s * 0.8, 0x9a9488), x, s * 0.35, z));
  const r = kit.rng(5); const reb = [];
  for (let i = 0; i < 22; i++) { const o = ovelha(THREE, kit); o.position.set(-6 + r() * 7, 0, -2 + r() * 6); o.rotation.y = r() * 6.28; o.userData.f = r() * 6; root.add(o); reb.push(o); }
  const perdida = ovelha(THREE, kit); root.add(perdida);
  const past = criar(THREE, kit, "pastorElam"); root.add(past.root);
  const { cil } = pecas(THREE, kit); const cajado = em(cil(0.04, 0.04, 3.2, 0x7a5030), 0, 0, 0); root.add(cajado);
  luzCinema(THREE, root, { sol: 2.2, pos: [-8, 10, 8], hemi: 1.0, contra: 0.8, corSol: 0xfff0d0 });
  const ps = passaros(THREE, kit, root, { n: 4, y: 12, z: -26, dur: 15, cor: 0x3a3440 });
  let C0 = { inicio: 0, fim: 10 }, M = {};
  const P0 = v3(3.0, 0, -0.8), P1 = v3(7.6, 0, -5.6);
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    ps.atualizar(t);
    reb.forEach((o) => { o.userData.cab.rotation.z = -0.35 + Math.sin(t * 1.5 + o.userData.f) * 0.3; });
    const tv = M.vai ?? C0.inicio + 2.0, tp = M.pega ?? C0.fim - 2.6;
    const ida = kit.clamp01((t - tv) / Math.max(1, tp - tv - 0.4)), idaE = ida * ida * (3 - 2 * ida), pega = sm(kit, tp - 0.3, tp + 0.5, t);
    const p = P0.clone().lerp(P1, idaE); past.root.position.copy(p);
    if (ida < 1) past.root.lookAt(P1.x, 0, P1.z); else past.root.lookAt(0, 0, 10);
    const andando = ida > 0 && ida < 1;
    past.pose(t, { andar: andando ? 1 : 0, fase: t * 2, lean: 0.05 + 0.15 * pega, bracos: { lx: -0.4 - 0.55 * pega, lz: 0.15 + 0.15 * pega, le: 0.3 + 0.8 * pega, rx: -0.5 - 0.45 * pega, rz: -0.15 - 0.15 * pega, re: 0.5 + 0.6 * pega }, cabeca: { pitch: 0.25 * pega, yaw: 0 }, expr: { smile: 0.4 + 0.5 * pega } });
    // a ovelha perdida entre as pedras; depois vai nos ombros do pastor
    if (pega < 0.5) { perdida.position.set(P1.x + 0.6, 0, P1.z - 0.6); perdida.rotation.y = 2.4; perdida.userData.cab.rotation.z = Math.sin(t * 3) * 0.2; }
    else { // (24/dez) nos OMBROS, atrás da cabeça (atravessada, cabeça e patas pros lados), as mãos segurando as patas
      const H = past.altura || 3.2, fr = new THREE.Vector3(0, H * 0.4, 0.75).applyQuaternion(past.root.quaternion);   // no COLO, abraçada na altura do peito (abaixo do rosto)
      perdida.position.copy(past.root.position).add(fr); perdida.quaternion.copy(past.root.quaternion); perdida.rotateY(Math.PI / 2); perdida.scale.setScalar(0.95); }
    // CAJADO: preso na mão direita enquanto anda; quando pega a ovelha, fica apoiado nas pedras
    past.root.updateMatrixWorld(true);
    if (pega < 0.5) { const bD = past.bracos.find((b) => b.lado === -1), m = bD.segura.getWorldPosition(new THREE.Vector3());
      cajado.position.copy(root.worldToLocal(m)).add(new THREE.Vector3(0, -0.35, 0)); cajado.rotation.set(0, 0, 0); }
    else { cajado.position.set(8.9, 1.35, -6.4); cajado.rotation.set(0.15, 0, 0.35); }
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const tv = M.vai ?? inicio + 2.0, tp = M.pega ?? fim - 2.6;
    return [
      { inicio, fim: tv + 0.4, fn: (tt, u) => ({ pos: v3(-6.5 + 1.2 * u, 4.2, 14 - 1.6 * u), alvo: v3(-2, 1.4, 1.5), fov: 44 }) },                 // o rebanho e o pastor
      { inicio: tv + 0.4, fim: tp - 0.3, fn: (tt, u) => ({ pos: v3(-1.5 + 2.5 * u, 4.0, 6.5 - 2.5 * u), alvo: v3(5.0 + 2.6 * u, 1.6, -2.8 - 2.8 * u), fov: 44 }) },   // ele vai atrás da que se perdeu
      { inicio: tp - 0.3, fim, fn: (tt, u) => ({ pos: v3(10.0 - 0.4 * u, 3.6, 4.0 - 0.6 * u), alvo: v3(7.6, 2.3, -5.6), fov: 44 }) },               // pega a ovelha nos ombros
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8f0e0, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- O VOVÔ ORANDO (última noite): sentado na cama, mãos juntas, abajur; o binóculo no criado-mudo ----------
export function vovoOra(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "madeira", [8, 8], { corTex: "#8a6a4a" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  const parede = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), matTex(THREE, "reboco", [6, 2], { corTex: "#6a6a8a" })); parede.position.set(0, 5, -3); root.add(parede);
  // cama
  root.add(em(rb(3.6, 0.9, 5.2, 0x7a5030, 0.1), 0, 0.45, 0)); root.add(em(rb(3.4, 0.4, 5.0, 0xf2efe8, 0.15), 0, 1.1, 0));
  root.add(em(rb(3.8, 2.4, 0.3, 0x6a4428, 0.1), 0, 1.2, -2.6)); root.add(em(rb(2.6, 0.7, 1.0, 0xffffff, 0.3), 0, 1.6, -1.9));
  const cob = em(rb(3.5, 0.5, 3.0, 0x6a7ab0, 0.2), 0, 1.4, 0.9); root.add(cob);
  // criado-mudo, abajur e o binóculo
  root.add(em(rb(1.2, 1.4, 1.2, 0x7a5030, 0.08), 2.7, 0.7, -1.8)); root.add(em(cil(0.12, 0.2, 0.7, 0xd8c8a0), 2.7, 1.75, -1.9));
  const cupula = em(cil(0.35, 0.5, 0.55, 0xffe8b0, { emissive: 0xffd080, emissiveIntensity: 1.2 }), 2.7, 2.35, -1.9); root.add(cupula);
  const lamp = new THREE.PointLight(0xffc880, 3.2, 9, 1.4); lamp.position.set(2.5, 2.5, -1.4); root.add(lamp);
  const bino = binoculo(THREE, kit, 1.1); bino.position.set(2.5, 1.48, -1.4); bino.rotation.y = 0.6; root.add(bino);
  // janela com a lua
  root.add(em(rb(2.2, 2.0, 0.1, 0xf2efe8, 0.03), -3.4, 3.8, -2.95)); root.add(em(rb(1.9, 1.7, 0.06, 0x1a2a4a, 0.02), -3.4, 3.8, -2.9));
  root.add(em(bola(0.25, 0.25, 0.05, 0xfff6d8, { emissive: 0xfff2c0, emissiveIntensity: 1.2 }), -3.0, 4.2, -2.85));
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x3a2a20, 0.6)); const lua = new THREE.DirectionalLight(0x9ab0f0, 0.6); lua.position.set(-6, 8, 4); root.add(lua);
  const fill = new THREE.PointLight(0xffd8b0, 3.0, 12, 1.3); fill.position.set(0.5, 3.6, 3.5); root.add(fill);
  const vovo = criar(THREE, kit, "vovoElam"); root.add(vovo.root);
  function atualizar(t) {
    const resp = Math.sin(t * 1.4) * 0.02;
    vovo.root.position.set(0, 1.05, -1.1); vovo.root.rotation.y = 0;
    vovo.pose(t, { sentado: true, lean: 0.12 + resp, bracos: { lx: -1.25, lz: -0.32, le: 1.25, rx: -1.25, rz: 0.32, re: 1.25 }, cabeca: { pitch: 0.22, yaw: 0 }, expr: { fechados: 1, smile: 0.35 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    const a = inicio + (fim - inicio) * 0.55;
    return [
      { inicio, fim: a, fn: (tt, u) => ({ pos: v3(-1.8 + 0.6 * u, 3.6, 8.0 - 1.0 * u), alvo: v3(0.4, 2.6, -1.2), fov: 44 }) },
      { inicio: a, fim, fn: (tt, u) => ({ pos: v3(3.6 - 0.4 * u, 3.2, 5.4 - 0.6 * u), alvo: v3(0, 3.0, -1.1), fov: 40 }) },
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x2a2a40, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
