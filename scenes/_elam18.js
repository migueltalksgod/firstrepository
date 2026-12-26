// ELAM 18 "Why can't I feel God?" (25/dez/2026): o LOUVOR na igreja (todo mundo de mãos levantadas, a moça do lado chorando),
// a visão do Elam fechando os olhos (o pastor chorando lá na frente → escuro), o TEMPLO (o fariseu na frente, o publicano no fundo
// batendo no peito), o CENTURIÃO pedindo só uma palavra a Jesus, o Elam BEBÊ sendo formado no ventre e o final no louvor.
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/elenco.js";
import { matTex, ceuSol, luzCinema, passaros, coracaoGeo, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";

const sm = (kit, a, b, t) => kit.smooth(a, b, t);
const MAOS_ALTO = (k, t, s = 0) => ({ lx: -2.55 * k - 0.1, lz: 0.32 * k + 0.05 * Math.sin(t * 1.3 + s) * k, le: 0.15, rx: -2.55 * k - 0.1, rz: -0.32 * k - 0.05 * Math.sin(t * 1.3 + s) * k, re: 0.15 });

// ---------- a IGREJA por dentro ----------
// o Elam no 1º banco (de frente pra câmera = de frente pro palco, que fica atrás da câmera, em +z)
function igrejaInterior(THREE, kit, root) {
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 60), matTex(THREE, "madeira", [10, 20], { corTex: "#9a6a44" })); piso.rotation.x = -Math.PI / 2; piso.position.z = 0; piso.receiveShadow = true; root.add(piso);
  root.add(em(rb(2.6, 0.02, 40, 0x8a2a2a, 0.01), 5.4, 0.015, 0));                                              // tapete vermelho do corredor
  const parede = 0xf4e8d4;
  for (const sx of [-1, 1]) {
    root.add(em(rb(0.4, 13, 60, parede, 0.05), sx * 12, 6.5, 0));
    for (let i = 0; i < 6; i++) { const z = 14 - i * 6;                                                              // janelas altas com luz de fim de tarde
      root.add(em(rb(0.1, 4.2, 2.2, 0xffe0a8, 0.4, { emissive: 0xffc878, emissiveIntensity: 0.9 }), sx * 11.78, 6.6, z));
      root.add(em(rb(0.16, 0.15, 2.4, 0xb08a5a, 0.04), sx * 11.75, 6.6, z)); root.add(em(rb(0.16, 4.4, 0.15, 0xb08a5a, 0.04), sx * 11.75, 6.6, z)); }
  }
  root.add(em(rb(24, 13, 0.4, parede, 0.05), 0, 6.5, -24));                                                        // parede do fundo
  root.add(em(rb(24, 0.4, 60, 0xe8dcc6, 0.05), 0, 13, 0));                                                         // teto
  for (let i = 0; i < 9; i++) root.add(em(rb(24, 0.5, 0.5, 0x7a5236, 0.06), 0, 12.6, 18 - i * 5));               // vigas de madeira
  // lustres quentes pendurados
  const lustres = [];
  for (const [x, z] of [[-4, 8], [4, 8], [-4, -2], [4, -2], [-4, -12], [4, -12]]) {
    root.add(em(cil(0.02, 0.02, 2.4, 0x3a2a1a), x, 11.4, z));
    const l = em(bola(0.5, 0.36, 0.5, 0xfff0c8, { emissive: 0xffd890, emissiveIntensity: 1.4 }), x, 10.1, z); root.add(l); lustres.push(l);
    const p = new THREE.PointLight(0xffd8a0, 1.1, 14, 1.4); p.position.set(x, 9.6, z); root.add(p);
  }
  // bancos (fileiras), o 1º é o do Elam
  const banco = (x, z, w = 9.8) => { const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
    g.add(em(rb(w, 0.32, 1.2, 0x8a5634, 0.12), 0, 0.8, 0)); g.add(em(rb(w, 1.5, 0.28, 0x7a4a2c, 0.12), 0, 1.65, -0.62));
    for (const sx of [-1, 1]) g.add(em(rb(0.3, 1.4, 1.3, 0x6a3e24, 0.08), sx * (w / 2 - 0.15), 0.7, -0.05)); return g; };
  for (let i = 0; i < 6; i++) { banco(-0.6, -i * 3.4); banco(9.4, -i * 3.4, 4.4); }
  // o PALCO lá na frente (em +z), com o púlpito, a cruz de madeira e a luz quente atrás
  root.add(em(rb(24, 1.1, 9, 0x6a4430, 0.08), 0, 0.55, 20));
  root.add(em(rb(24, 13, 0.4, 0xefe0c8, 0.05), 0, 6.5, 24.5));
  root.add(em(rb(0.6, 6.5, 0.4, 0x7a4a2c, 0.06), 0, 6.8, 24.1)); root.add(em(rb(3.6, 0.6, 0.4, 0x7a4a2c, 0.06), 0, 8.3, 24.1));   // cruz
  root.add(em(rb(8, 8, 0.1, 0xffe8c0, 0.04, { emissive: 0xffd8a0, emissiveIntensity: 0.35 }), 0, 6.6, 24.25));                       // brilho atrás da cruz
  root.add(em(rb(1.6, 2.0, 1.0, 0x8a5634, 0.12), 0, 2.1, 17.6));                                                                   // púlpito
  root.add(em(rb(2.4, 1.0, 0.9, 0x1e1e22, 0.08), -6.0, 1.6, 21));                                                                  // teclado
  const palco = new THREE.SpotLight(0xffe0b0, 30, 30, 0.6, 0.6, 1.2); palco.position.set(0, 11, 12); palco.target.position.set(0, 2.6, 18.5); root.add(palco); root.add(palco.target);
  // luz geral quente
  root.add(new THREE.HemisphereLight(0xfff0dc, 0x6a4a3a, 1.25));
  const sol = new THREE.DirectionalLight(0xffd0a0, 1.5); sol.position.set(-9, 11, 6); sol.castShadow = true; root.add(sol); root.add(sol.target);
  const rosto = new THREE.PointLight(0xffe2c0, 2.2, 12, 1.3); rosto.position.set(0.2, 3.8, 5.6); root.add(rosto);
  // poeira de luz flutuando
  const pts = []; const r = kit.rng(18);
  for (let i = 0; i < 40; i++) { const p = em(bola(0.035, 0.035, 0.035, 0xfff2c8, { emissive: 0xffe0a0, emissiveIntensity: 1.2 }), 0, 0, 0); p.userData = { x: -10 + r() * 20, y: 2 + r() * 9, z: -18 + r() * 34, s: r() * 9 }; root.add(p); pts.push(p); }
  const poeira = (t) => pts.forEach((p) => { const u = p.userData; p.position.set(u.x + Math.sin(t * 0.2 + u.s) * 0.6, u.y + Math.sin(t * 0.3 + u.s) * 0.4, u.z + Math.cos(t * 0.17 + u.s) * 0.5); });
  return { poeira, lustres };
}

// fiéis de pé, de mãos levantadas, balançando no ritmo do louvor
function fieis(THREE, kit, root) {
  const lista = [
    ["fielA", -3.4, -3.2, 1, 0.0], ["fielB", 1.2, -3.2, 1, 1.1], ["fielC", -1.4, -6.6, 0.6, 2.2], ["fielD", 2.6, -6.6, 0, 0.6], ["fielE", -4.6, -10.0, 1, 1.8],
    ["fielF", 0.6, -10.0, 1, 2.9], ["fielB", 3.2, -13.4, 0.5, 0.3], ["fielA", -2.6, -13.4, 1, 1.5], ["fielC", 9.2, -3.2, 1, 0.9], ["fielE", 9.6, -10.0, 0.4, 2.5],
    ["fielD", -4.2, 0.0, 0.3, 1.2],
  ];
  const gs = lista.map(([n, x, z, maos, s]) => { const c = criar(THREE, kit, n); c.root.position.set(x, 0, z + 0.35); root.add(c.root); return { c, maos, s }; });
  return (t) => gs.forEach(({ c, maos, s }) => {
    const bal = Math.sin(t * 1.4 + s);
    c.root.rotation.y = 0.08 * Math.sin(t * 0.5 + s);
    c.pose(t, { lean: -0.04 + 0.03 * bal, bracos: maos > 0.5 ? MAOS_ALTO(maos, t, s) : maos > 0.2 ? { lx: -1.3, lz: 0.2, le: 0.3, rx: 0.05, rz: -0.1, re: 0.1 } : { lx: -0.9, lz: -0.3, le: 1.2, rx: -0.9, rz: 0.3, re: 1.2 },
      cabeca: { yaw: 0.1 * bal, pitch: -0.25 }, expr: { smile: 0.55, fechados: 1 } });
  });
}

// ---------- IGREJA: "dialogo" (a conversa), "olhos" (visão do Elam fechando os olhos), "final" ----------
export function igreja(THREE, kit, modo = "dialogo") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const I = igrejaInterior(THREE, kit, root);
  const animaFieis = fieis(THREE, kit, root);
  // a moça do lado do Elam, de pé, de olhos fechados, chorando, mãos levantadas
  const moca = criar(THREE, kit, "mocaIgreja"); moca.root.position.set(1.9, 0.96, 0.05); root.add(moca.root);
  // o pastor no púlpito (chorando) e a cantora
  const pastor = criar(THREE, kit, "pastorIgreja"); pastor.root.position.set(0, 1.1, 18.4); pastor.root.rotation.y = Math.PI; root.add(pastor.root);
  const cantora = criar(THREE, kit, "cantoraIgreja"); cantora.root.position.set(-3.2, 1.1, 19.4); cantora.root.rotation.y = Math.PI; root.add(cantora.root);
  // (26/dez) a PORTA do fundo aberta (luz de fora) e gente entrando pelo corredor — "é assim que a maioria dos Meus filhos chega"
  { const { rb, em } = pecas(THREE, kit);
    root.add(em(rb(3.8, 5.8, 0.1, 0xfff2d0, 0.04, { emissive: 0xffe0a8, emissiveIntensity: 1.4 }), 5.4, 2.9, -23.75));
    for (const sx of [-1, 1]) root.add(em(rb(0.16, 5.8, 1.9, 0x7a4a2c, 0.05), 5.4 + sx * 2.0, 2.9, -22.9, 0, sx * 0.25, 0)); }
  const entrando = modo === "porta" ? [["fielE", 372, 0], ["fielC", 373, 1.6], ["fielD", 374, 3.0]].map(([n, sd, atraso]) => { const c = criar(THREE, kit, n, { semente: sd }); root.add(c.root); return { c, atraso }; }) : [];
  // um homem de pé, quieto, de olhos abertos, sem lágrima nenhuma (mas está ali porque quer)
  const quieto = criar(THREE, kit, "fielF", { semente: 371 }); quieto.root.position.set(3.7, 0, -2.85); root.add(quieto.root);
  const luzAlto = new THREE.SpotLight(0xffe2a8, 0, 22, 0.32, 0.7, 1.2); luzAlto.position.set(0, 12.5, 1); luzAlto.target.position.set(0, 1.5, 0); root.add(luzAlto); root.add(luzAlto.target);
  // PÁLPEBRAS (modo "olhos"): duas placas pretas presas na câmera que descem/sobem até fechar a tela
  let pal = null, fechaK = 0;
  if (modo === "olhos") {
    const mat = new THREE.MeshBasicMaterial({ color: 0x050302, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
    pal = { cima: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat), baixo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat) };
    for (const m of Object.values(pal)) { m.renderOrder = 999; m.frustumCulled = false; root.add(m); }
  }
  let C0 = { inicio: 0, fim: 6 }, M = {};
  function atualizar(t, ctx = {}) {
    const { inicio, marcos } = ctx; if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    I.poeira(t); animaFieis(t);
    I.lustres.forEach((l, i) => { l.material.emissiveIntensity = 1.3 + 0.15 * Math.sin(t * 2 + i); });
    const bal = Math.sin(t * 1.4);
    moca.root.rotation.y = -0.1 + 0.06 * Math.sin(t * 0.5);
    moca.pose(t, { sentado: true, lean: -0.05 + 0.03 * bal, bracos: MAOS_ALTO(1, t, 0.4), cabeca: { yaw: 0.08 * bal, pitch: -0.2 }, expr: { smile: 0.25, fechados: 1, triste: 0.25, lagrima: 1 } });
    pastor.pose(t, { lean: 0.05, bracos: { lx: -2.4, lz: 0.3, le: 0.2, rx: -0.6, rz: -0.25, re: 0.9 }, cabeca: { yaw: 0.05 * bal, pitch: -0.2 }, expr: { smile: 0.3, fechados: 0.6 + 0.4 * Math.max(0, Math.sin(t * 0.7)), triste: 0.3, lagrima: 1 } });
    cantora.pose(t, { lean: -0.03 * bal, bracos: { lx: -2.5, lz: 0.4, le: 0.2, rx: -0.9, rz: -0.2, re: 1.3 }, cabeca: { yaw: 0.1 * bal, pitch: -0.25 }, expr: { smile: 0.7, fechados: 1, aberta: 0.4 } });
    quieto.pose(t, { lean: 0.02, bracos: { lx: 0.05, lz: 0.08, le: 0.15, rx: 0.05, rz: -0.08, re: 0.15 }, cabeca: { yaw: 0.05 * Math.sin(t * 0.4), pitch: -0.12 }, expr: { smile: 0.15 } });
    entrando.forEach(({ c, atraso }, i) => { const k = Math.max(0, t - C0.inicio - atraso); const z = -23.2 + Math.min(10, k * 1.4);
      c.root.position.set(5.4 + (i - 1) * 0.5, 0, z); c.root.rotation.y = 0; c.pose(t, { andar: k > 0 && k * 1.4 < 10 ? 1 : 0, fase: t * 1.6 + i, cabeca: { yaw: 0.2 * Math.sin(t * 0.5 + i), pitch: -0.05 }, expr: { smile: 0.5 } }); c.root.visible = k > 0; });
    luzAlto.intensity = modo === "alto" ? 40 * sm(kit, C0.inicio, C0.inicio + 1.0, t) : 0;
    if (modo === "quieto") { luzAlto.position.set(3.7, 12.5, -1.5); luzAlto.target.position.set(3.7, 2.5, -2.85); luzAlto.intensity = 26 * sm(kit, C0.inicio + 1.2, C0.inicio + 2.6, t); }
    const sentadoTranquilo = { visivel: true, pos: v3(0, 1.02, 0.05), rot: [0, 0, 0], pose: { lean: 0.02, bracos: { lx: -0.3, lz: -0.25, le: 0.5, rx: -0.3, rz: 0.25, re: 0.5 } }, olhar: { yaw: 0.12 * Math.sin(t * 0.4), pitch: modo === "alto" ? -0.45 : -0.12 } };
    if (["povo", "porta", "alto", "moca", "quieto", "sim"].includes(modo)) return { miguel: sentadoTranquilo };
    if (modo === "olhos") {
      const tf = M.fecha ?? C0.inicio + 2.2; fechaK = sm(kit, tf, tf + 0.55, t);
      return { miguel: { visivel: false } };
    }
    if (modo === "final") return { miguel: { visivel: true, pos: v3(0, 1.02, 0.05), rot: [0, 0, 0], pose: { lean: 0.02, bracos: { lx: -0.3, lz: -0.25, le: 0.5, rx: -0.3, rz: 0.25, re: 0.5 } }, olhar: { yaw: 0.15 * Math.sin(t * 0.4), pitch: -0.12 } } };   // tranquilo, de olhos abertos, olhando o louvor
    return undefined;
  }
  atualizar(0);
  const ret = { root, atualizar, nevoa: { cor: 0xf0dcc0, densidade: 0.006 }, estilo: ESTILO_DIA };
  if (pal) ret.aposCamera = (t, camera) => {
    // as pálpebras ficam coladas na frente da câmera e fecham de cima e de baixo
    const d = 0.3, hh = Math.tan((camera.fov * Math.PI) / 360) * d, hw = hh * camera.aspect;
    const k = fechaK, curva = 1 + 0.15 * Math.sin(k * Math.PI);
    for (const [m, s] of [[pal.cima, 1], [pal.baixo, -1]]) {
      m.scale.set(hw * 2.4, hh * 2.2, 1);
      const y = s * (hh * 1.1 + hh * Math.max(0, 1 - k * curva));
      const p = new THREE.Vector3(0, y, -d).applyMatrix4(camera.matrixWorld);
      m.position.copy(root.worldToLocal(p)); m.quaternion.copy(camera.quaternion);
    }
  };
  ret.ancoras = { assento: () => v3(0, 1.0, 0), ceu: () => v3(0, 5, 6), centro: () => v3(0, 1.0, 0), estrela: () => v3(0, 3, -3), lanterna: () => v3(0, 3, -3) };
  ret.lugares = { principal: { pos: [0, 1.0, 0.05], rotY: 0 } };
  if (modo === "olhos") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; M = { ...M, ...(m || {}) }; return [
    // visão do Elam: o pastor chorando lá na frente; a câmera respira de leve e os olhos fecham
    { inicio, fim, fn: (tt, u) => ({ pos: v3(0.05 * Math.sin(tt * 0.9), 3.05, 0.55 + 0.4 * u), alvo: v3(0.2 + 0.3 * Math.sin(tt * 0.5), 3.4 - 0.2 * u, 18), fov: 40 - 6 * u }) } ]; };
  if (modo === "moca") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(3.2 - 0.6 * u, 3.3, 6.0 - 1.0 * u), alvo: v3(1.9, 3.0, 0), fov: 40 }) } ]; };                 // a moça do lado chorando, de mãos levantadas
  if (modo === "quieto") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(5.2 - 0.6 * u, 4.0, 3.6 - 1.0 * u), alvo: v3(3.7, 3.5, -2.85), fov: 40 }) } ]; };             // o homem quieto, sem lágrima (e a luz chega nele)
  if (modo === "sim") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(-7.6 + 0.8 * u, 5.6 - 0.4 * u, -1.2 - 0.8 * u), alvo: v3(2.0, 2.8, -9.5), fov: 50 }) } ]; };     // toda a igreja: corações que dizem sim, com ou sem lágrima
  if (modo === "povo") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; const d = fim - inicio, A = inicio + d * 0.34, B = inicio + d * 0.68; return [
    { inicio, fim: A, fn: (tt, u) => ({ pos: v3(2.9 - 0.4 * u, 3.2, 5.6 - 0.8 * u), alvo: v3(1.9, 3.0, 0), fov: 40 }) },                // a moça chorando (lágrima não é prova)
    { inicio: A, fim: B, fn: (tt, u) => ({ pos: v3(4.9 - 0.4 * u, 3.9, 3.2 - 0.6 * u), alvo: v3(3.7, 3.5, -2.85), fov: 40 }) },        // o homem quieto, sem lágrima, que está ali porque quer
    { inicio: B, fim, fn: (tt, u) => ({ pos: v3(0.6, 6.8 - 0.8 * u, 7.0 - 1.2 * u), alvo: v3(0.6, 2.6, -8), fov: 50 }) } ]; };        // todos: Eu nunca rejeito um coração que diz sim
  if (modo === "porta") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; const d = fim - inicio, A = inicio + d * 0.5; return [
    { inicio, fim: A, fn: (tt, u) => ({ pos: v3(3.0, 4.2, -12.5 - 0.6 * u), alvo: v3(5.4, 3.0, -23), fov: 46 }) },                     // a porta aberta, gente entrando
    { inicio: A, fim, fn: (tt, u) => ({ pos: v3(6.4, 4.2, -6.8 - 0.8 * u), alvo: v3(5.4, 2.9, -16 + 2 * u), fov: 46 }) } ]; };       // vindo pelo corredor
  if (modo === "alto") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(0.8, 11.5 - 1.5 * u, 4.6 - 0.6 * u), alvo: v3(0, 1.6, 0), fov: 44 }) } ]; };            // de cima: Eu já estava lá (a luz em cima dele)
  if (modo === "final") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; const d = fim - inicio, T = inicio + Math.min(3.2, d * 0.45); return [
    { inicio, fim: T, fn: (tt, u) => ({ pos: v3(0.3 - 0.4 * u, 3.0, 6.4 - 0.8 * u), alvo: v3(0, 2.7, 0), fov: 40 }) },
    // sobe devagar por cima dos fiéis até a luz do lustre
    { inicio: T, fim, fn: (tt, u) => { const k = u * u * (3 - 2 * u); return { pos: v3(0.2, 3.2 + 6.5 * k, 6.8 + 2.0 * k), alvo: v3(0, 2.6 + 7.2 * k, 0 - 2.0 * k), fov: 42 + 6 * k }; } } ]; };
  return ret;
}

// ---------- O TEMPLO (bíblica): o fariseu na frente, o publicano no fundo batendo no peito, depois sai perdoado ----------
export function templo(THREE, kit, modo = "historia") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(40, 50), matTex(THREE, "pedra", [10, 12], { corTex: "#e2d2b0" })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; root.add(piso);
  const pedra = 0xeadcbc;
  root.add(em(rb(30, 16, 1, pedra, 0.05), 0, 8, -14));                                                      // parede da frente (altar)
  root.add(em(rb(9, 9, 0.6, 0xe8c860, 0.05, { emissive: 0xc89a30, emissiveIntensity: 0.15 }), 0, 5.5, -13.4));   // portão dourado do santuário
  for (const s of [0, 1, 2]) root.add(em(rb(14 - s * 2, 0.5, 2, 0xd8c8a4, 0.05), 0, 0.25 + s * 0.5, -11.5 + s * 0.7));   // degraus
  for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { const z = -9 + i * 4.2;                            // colunas
    root.add(em(cil(0.7, 0.75, 12, pedra), sx * 8, 6, z)); root.add(em(rb(2, 0.6, 2, 0xd8c8a4, 0.06), sx * 8, 12.2, z)); }
  for (const sx of [-1, 1]) root.add(em(rb(1, 16, 40, 0xe0d0ae, 0.05), sx * 13, 8, 0));
  // parede do fundo (entrada) com a PORTA aberta: luz de fim de tarde entrando
  root.add(em(rb(11, 16, 1, pedra, 0.05), -8.5, 8, 10)); root.add(em(rb(11, 16, 1, pedra, 0.05), 8.5, 8, 10)); root.add(em(rb(6, 7, 1, pedra, 0.05), 0, 12.5, 10));
  root.add(em(rb(6, 9, 0.2, 0xfff0c8, 0.04, { emissive: 0xffd890, emissiveIntensity: 1.3 }), 0, 4.5, 11.2));
  const porta = new THREE.SpotLight(0xffd8a0, 26, 30, 0.5, 0.7, 1.2); porta.position.set(0, 6, 13); porta.target.position.set(0, 0, 2); root.add(porta); root.add(porta.target);
  // feixes de luz das janelas altas
  const cv = document.createElement("canvas"); cv.width = 32; cv.height = 256; { const g = cv.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,236,190,0.55)"); gr.addColorStop(1, "rgba(255,236,190,0)"); g.fillStyle = gr; g.fillRect(0, 0, 32, 256); }
  const txF = new THREE.CanvasTexture(cv);
  for (const [x, z] of [[-5, -6], [5, -2], [-4, 3]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 16), new THREE.MeshBasicMaterial({ map: txF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
    f.position.set(x, 8, z); f.rotation.set(0, 0.5, 0.35); root.add(f); }
  // incenso subindo perto do altar
  const fumaca = []; for (let i = 0; i < 14; i++) { const b = em(bola(0.25, 0.25, 0.25, 0xffffff, { transparent: true, opacity: 0.25 }), 0, 0, 0); root.add(b); fumaca.push(b); }
  root.add(em(cil(0.4, 0.5, 1.4, 0xc8a050), 3.5, 1.9, -10.6));
  root.add(new THREE.HemisphereLight(0xfff2dc, 0x8a7a5a, 1.2));
  luzCinema(THREE, root, { sol: 1.8, pos: [6, 12, 4], hemi: 0.6, contra: 0.9, corSol: 0xffdcb0 });
  // o FARISEU na frente (de pé, braços abertos, falando bonito), gente olhando, e o PUBLICANO no fundo
  const far = criar(THREE, kit, "fariseuElam"); far.root.position.set(-1.0, 0, -5.0); root.add(far.root);
  const pub = criar(THREE, kit, "publicanoElam"); root.add(pub.root);
  // (26/dez) o cobrador de impostos: bolsinha de moedas de couro presa no cinto (do lado)
  { pub.root.updateMatrixWorld(true); const b = new THREE.Box3(), inv = new THREE.Matrix4().copy(pub.tronco.matrixWorld).invert();
    for (const ch of pub.tronco.children) if (ch.isMesh) { ch.geometry.computeBoundingBox(); b.union(ch.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, ch.matrixWorld))); }
    const tw = b.max.x - b.min.x, th = b.max.y - b.min.y;
    const bolsa = em(bola(tw * 0.13, th * 0.13, tw * 0.11, 0x6a4020), b.max.x + tw * 0.04, b.min.y + th * 0.12, (b.max.z + b.min.z) / 2 + tw * 0.08); pub.tronco.add(bolsa);
    pub.tronco.add(em(bola(tw * 0.06, th * 0.03, tw * 0.06, 0x3a2410), b.max.x + tw * 0.04, b.min.y + th * 0.24, (b.max.z + b.min.z) / 2 + tw * 0.08)); }
  const gente = [["judeuTemplo", -6.0, -9.0, 0.6], ["fielD", 5.4, -8.0, -0.7]].map(([n, x, z, ry]) => { const c = criar(THREE, kit, n === "fielD" ? "judeuTemplo" : n, n === "fielD" ? { semente: 366, veu: 0x8a9ab0 } : {}); c.root.position.set(x, 0, z); c.root.rotation.y = ry; root.add(c.root); return c; });
  let C0 = { inicio: 0, fim: 14 }, M = {};
  const pubPos = (t) => { const ts = ["comparar", "fariseu2", "olhacima", "geral", "fariseu", "publicano", "peito", "ambos"].includes(modo) ? 1e9 : (M.sai ?? C0.fim - 3), k = Math.max(0, t - ts - 0.6); const z = 6.2 + Math.min(4.8, k * 1.6); return { z, anda: k > 0 && z < 11 ? 1 : 0, vira: sm(kit, ts + 0.1, ts + 0.7, t) }; };
  function atualizar(t, ctx = {}) {
    const { inicio, marcos } = ctx; if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const fala = Math.sin(t * 5) * 0.5 + 0.5;
    far.root.rotation.y = Math.PI + 0.35 * Math.sin(t * 0.6);   // virado pra gente/câmera do altar, olhando em volta
    if (modo === "fariseu2") far.pose(t, { lean: -0.16, bracos: { lx: -1.3, lz: 0.9, le: 1.9, rx: -1.3, rz: -0.9, re: 1.9 }, cabeca: { yaw: 0.35 * Math.sin(t * 0.7), pitch: -0.35 }, expr: { smile: 0.8 } }); else far.pose(t, { lean: -0.12, bracos: { lx: -1.6 - 0.25 * fala, lz: 0.7, le: 0.2, rx: -1.6 - 0.25 * (1 - fala), rz: -0.7, re: 0.2 }, cabeca: { yaw: 0.4 * Math.sin(t * 0.8), pitch: -0.25 }, expr: { smile: 0.7, aberta: 0.5 * fala } });
    gente.forEach((c, i) => c.pose(t, { cabeca: { yaw: 0.2 * Math.sin(t * 0.4 + i), pitch: 0.05 }, expr: { smile: 0.2 } }));
    // o publicano: cabeça baixa, olhando pro chão, batendo no peito; no fim vira e sai pela porta, aliviado
    const p = pubPos(t), tp = modo === "comparar" ? C0.inicio + (C0.fim - C0.inicio) * 0.5 : (M.peito ?? C0.inicio + 7), bate = t > tp - 0.3 && t < tp + 2.3 && p.vira < 0.2 ? Math.max(0, Math.sin((t - tp) * 8)) : 0;   // (26/dez) só 3 batidas, depois a mão fica no peito
    pub.root.position.set(2.6, 0, p.z); pub.root.rotation.y = Math.PI * (1 - p.vira);
    pub.pose(t, { andar: p.anda, fase: t * 1.8, lean: 0.25 * (1 - p.vira),
      bracos: p.vira > 0.2 ? { lx: 0.05, lz: 0.1, le: 0.1, rx: 0.05, rz: -0.1, re: 0.1 } : { lx: -0.4, lz: -0.15, le: 1.2, rx: -0.75 - 0.35 * bate, rz: 0.55, re: 1.75 - 0.3 * bate },
      cabeca: { yaw: 0, pitch: 0.55 * (1 - p.vira) }, expr: p.vira > 0.2 ? { smile: 0.8 } : { smile: -0.1, triste: 0.7, fechados: 0.5 } });
    if (modo === "olhacima") pub.pose(t, { lean: -0.04, bracos: { lx: -0.7, lz: 0.35, le: 0.4, rx: -0.7, rz: -0.35, re: 0.4 }, cabeca: { yaw: 0, pitch: -0.45 }, expr: { smile: 0.6, fechados: 0.2 } });   // olha pra cima: "eu preciso de Ti"
    fumaca.forEach((b, i) => { const k = ((t * 0.12 + i / 14) % 1); b.position.set(3.5 + Math.sin(k * 6 + i) * 0.35, 2.6 + k * 6, -10.6 + Math.cos(k * 5) * 0.2); b.scale.setScalar(0.6 + k * 2.2); b.material.opacity = 0.22 * (1 - k); });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    { C0 = { inicio, fim }; M = { ...(m || {}) }; const d = fim - inicio, T = inicio + Math.min(3.6, d * 0.55);
      const P = {
        geral: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(3.3 - 0.2 * u, 5.4 - 0.3 * u, 9.6 - 0.3 * u), alvo: v3(-1.0, 2.2, -5.0), fov: 50 }) }],                 // o templo: o da frente e o do fundo
        fariseu: [{ inicio, fim: T, fn: (tt, u) => ({ pos: v3(-2.6 + 0.8 * u, 4.0, -12.2 + 1.0 * u), alvo: v3(-0.6, 2.8, -4.0), fov: 46 }) },
                  { inicio: T, fim, fn: (tt, u) => ({ pos: v3(-10.5 + 1.0 * u, 3.6, -2.4 - 0.6 * u), alvo: v3(-1.0, 3.0, -5.0), fov: 44 }) }],
        publicano: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(5.6 - 0.6 * u, 3.6, -2.4 + 0.8 * u), alvo: v3(2.6, 2.6, 6.2), fov: 44 }) }],                   // lá no fundo, de cabeça baixa
        peito: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(3.3 - 0.4 * u, 2.0, 1.0 + 0.6 * u), alvo: v3(2.6, 2.9, 6.2), fov: 44 }) }],                        // batendo no peito
        ambos: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-0.4 + 0.4 * u, 5.6 - 0.4 * u, -12.4 + 0.8 * u), alvo: v3(1.0, 2.4, 2.0), fov: 50 }) }],          // os dois: na frente e lá no fundo
        fariseu2: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-3.0 + 0.6 * u, 2.2, -12.0 + 0.6 * u), alvo: v3(-1.0, 3.6, -5.0), fov: 44 }) }],                 // o que olha pra si mesmo
        olhacima: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(3.0 - 0.3 * u, 1.8, 1.4 + 0.6 * u), alvo: v3(2.6, 3.4, 6.2), fov: 44 }) }],                     // o que olha pra Deus
      };
      if (P[modo]) return P[modo];
      if (modo === "sai") return [{ inicio, fim, fn: (tt, u) => { const p = pubPos(tt); return { pos: v3(1.6, 3.2, p.z - 5.5), alvo: v3(2.4, 2.6, p.z + 2), fov: 44 }; } }];
    }
    if (modo === "comparar") { C0 = { inicio, fim }; M = {}; const T = inicio + (fim - inicio) * 0.5; return [
      { inicio, fim: T, fn: (tt, u) => ({ pos: v3(-2.6 + 0.8 * u, 4.0, -12.2 + 1.0 * u), alvo: v3(-0.6, 2.8, -4.0), fov: 46 }) },        // quem olha pra si (o da frente, se exibindo)
      { inicio: T, fim, fn: (tt, u) => ({ pos: v3(3.3 - 0.4 * u, 2.0, 1.0 + 0.6 * u), alvo: v3(2.6, 2.9, 6.2), fov: 44 }) } ]; }      // quem diz "eu preciso de Ti" (o do fundo)
    C0 = { inicio, fim }; M = { ...(m || {}) }; const d = fim - inicio;
    const tF = Math.min(fim - 4, M.fundo ?? inicio + d * 0.4), tS = Math.min(fim - 1.5, M.sai ?? fim - 3);
    return [
      { inicio, fim: inicio + (tF - inicio) * 0.5, fn: (tt, u) => ({ pos: v3(-2.6 + 0.8 * u, 4.0, -12.2 + 1.0 * u), alvo: v3(-0.6, 2.8, -4.0), fov: 46 }) },          // o fariseu falando bonito (do altar)
      { inicio: inicio + (tF - inicio) * 0.5, fim: tF, fn: (tt, u) => ({ pos: v3(-10.5 + 1.0 * u, 3.6, -2.4 - 0.6 * u), alvo: v3(-1.0, 3.0, -5.0), fov: 44 }) },  // de lado, braços abertos, gente olhando
      { inicio: tF, fim: tF + 1.5, fn: (tt, u) => { const k = u * u * (3 - 2 * u); return { pos: v3(1.6 + 1.3 * k, 4.4 + 1.0 * Math.sin(Math.PI * k) - 1.6 * k, -11.0 + 12.0 * k), alvo: v3(-1.0 + 3.6 * k, 2.8 - 0.4 * k, -5.0 + 11.2 * k), fov: 46 }; } },   // passa pelo fariseu até o fundo
      { inicio: tF + 1.5, fim: tS, fn: (tt, u) => ({ pos: v3(3.3 - 0.4 * u, 2.0, 1.0 + 0.6 * u), alvo: v3(2.6, 2.9, 6.2), fov: 44 }) },                             // o publicano batendo no peito
      { inicio: tS, fim, fn: (tt, u) => { const p = pubPos(tt); return { pos: v3(1.6, 3.2, p.z - 5.5), alvo: v3(2.4, 2.6, p.z + 2), fov: 44 }; } },             // vai pra casa perdoado, na luz da porta
    ];
  }
  function sons(mm) { return mm?.peito ? [{ som: "peito", t: mm.peito - 0.1, vol: 0.7 }] : []; }
  return { root, atualizar, planos, sons, estilo: ESTILO_DIA, nevoa: { cor: 0xf0e0c0, densidade: 0.008 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}


// (26/dez, usuário) CENTURIÃO de verdade: capacete prateado com o penacho vermelho atravessado (de orelha a orelha, "como um tapete"),
// peitoral de armadura e capa vermelha nas costas — tudo preso na cabeça/tronco do boneco (acompanha os movimentos)
export function vestirCenturiao(THREE, kit, c) {
  const { rb, em } = pecas(THREE, kit);
  c.root.updateMatrixWorld(true);
  // caixa só das malhas DIRETAS do grupo (sem braços/cabeça/cabelo pendurados nele), no espaço local do grupo
  const caixaLocal = (obj) => { const b = new THREE.Box3(), inv = new THREE.Matrix4().copy(obj.matrixWorld).invert();
    for (const ch of obj.children) if (ch.isMesh) { ch.geometry.computeBoundingBox(); b.union(ch.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, ch.matrixWorld))); }
    if (b.isEmpty()) b.setFromObject(obj).applyMatrix4(inv); return b; };
  const ca = caixaLocal(c.cabeca), cw = ca.max.x - ca.min.x, cd = ca.max.z - ca.min.z, cy = ca.max.y;
  const prata = 0xc8ccd4, verm = 0xb81e1e;
  const capacete = new THREE.Group(); c.cabeca.add(capacete);
  capacete.add(em(rb(cw * 1.08, (ca.max.y - ca.min.y) * 0.4, cd * 1.08, prata, 0.1, { metalness: 0.6, roughness: 0.35 }), (ca.max.x + ca.min.x) / 2, cy - (ca.max.y - ca.min.y) * 0.12, (ca.max.z + ca.min.z) / 2));
  capacete.add(em(rb(cw * 1.14, cw * 0.06, cd * 1.14, 0xa8acb4, 0.02, { metalness: 0.6, roughness: 0.4 }), (ca.max.x + ca.min.x) / 2, cy - (ca.max.y - ca.min.y) * 0.37, (ca.max.z + ca.min.z) / 2));
  // penacho TRANSVERSAL (de um lado ao outro), vermelho, como uma escova
  capacete.add(em(rb(cw * 1.25, cw * 0.34, cd * 0.22, verm, 0.05), (ca.max.x + ca.min.x) / 2, cy + cw * 0.15, (ca.max.z + ca.min.z) / 2));
  const tr = caixaLocal(c.tronco), tw = tr.max.x - tr.min.x, th = tr.max.y - tr.min.y, td = tr.max.z - tr.min.z;
  // peitoral prateado (frente) e ombreiras
  c.tronco.add(em(rb(tw * 1.04, th * 0.6, td * 0.2, prata, 0.05, { metalness: 0.55, roughness: 0.35 }), (tr.max.x + tr.min.x) / 2, tr.min.y + th * 0.62, tr.max.z + td * 0.02));
  for (const sx of [-1, 1]) c.tronco.add(em(rb(tw * 0.32, th * 0.12, td * 1.1, prata, 0.04, { metalness: 0.55, roughness: 0.35 }), (tr.max.x + tr.min.x) / 2 + sx * tw * 0.4, tr.max.y - th * 0.04, (tr.max.z + tr.min.z) / 2));
  // capa vermelha nas costas, do ombro até perto do chão, um pouco solta
  const capa = em(rb(tw * 1.1, th * 1.75, td * 0.12, verm, 0.04), (tr.max.x + tr.min.x) / 2, tr.max.y - th * 0.9, tr.min.z - td * 0.08, 0.06, 0, 0); c.tronco.add(capa);
  return { capa };
}

// ---------- O CENTURIÃO (bíblica): Jesus indo pra casa dele; ele sai, para Jesus e diz que não é digno; o servo aparece curado ----------
export function centuriao(THREE, kit, modo = "historia") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  ceuSol(THREE, root, { baixo: [0.98, 0.88, 0.7], alto: [0.42, 0.62, 0.92], sol: [0.4, 0.35, -0.8], corSol: [1.0, 0.9, 0.7] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "areia", [40, 40], { corTex: "#d8c08a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const rua = new THREE.Mesh(new THREE.PlaneGeometry(5, 80), matTex(THREE, "pedra", [2, 30], { corTex: "#cdbb98" })); rua.rotation.x = -Math.PI / 2; rua.position.set(0, 0.02, -10); root.add(rua);
  // a CASA do centurião (à direita): pedra clara, porta de madeira, uma oliveira
  const casa = new THREE.Group(); casa.position.set(6.5, 0, -2); root.add(casa);
  casa.add(em(rb(7, 4.6, 6, 0xf0e2c4, 0.1), 0, 2.3, 0)); casa.add(em(rb(7.4, 0.4, 6.4, 0xc8a878, 0.06), 0, 4.7, 0));
  casa.add(em(rb(0.1, 2.8, 1.6, 0x2a1a10, 0.03), -3.52, 1.4, 1.2));   // vão da porta (escuro)
  const porta = em(rb(0.14, 2.8, 1.6, 0x8a5a34, 0.04), -3.56, 1.4, 1.2); casa.add(porta);
  casa.add(em(rb(0.1, 1.0, 1.0, 0x3a2a20, 0.03), -3.52, 2.9, -1.4));
  for (let i = 0; i < 8; i++) { const x = -16 + (i % 4) * 5, z = -18 - Math.floor(i / 4) * 7; root.add(em(rb(3.5, 3 + (i % 3), 3.5, [0xf0e2c4, 0xe8d4b0, 0xf4e8d0][i % 3], 0.1), (i % 2 ? 1 : -1) * (8 + (i % 4) * 3), 1.6, z)); }
  { const g = new THREE.Group(); g.position.set(-8, 0, -12); root.add(g); g.add(em(rb(0.5, 2.6, 0.5, 0x7a5a3a, 0.1), 0, 1.3, 0)); g.add(em(bola(2.0, 1.4, 2.0, 0x8aa060), 0, 3.0, 0)); }
  const aves = passaros(THREE, kit, root, { n: 4, y: 11, z: -24, dur: 18 });
  luzCinema(THREE, root, { sol: 2.2, pos: [6, 10, 8], hemi: 1.0, contra: 0.9, corSol: 0xffe0b0 });
  const fill = new THREE.PointLight(0xffe8c8, 2.0, 12, 1.3); fill.position.set(0, 4, 6); root.add(fill);
  // Jesus e os discípulos vindo pela rua; o centurião sai da casa e para na frente dEle
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const dA = criar(THREE, kit, "discipuloA"); root.add(dA.root); const dB = criar(THREE, kit, "discipuloB"); root.add(dB.root);
  const cent = criar(THREE, kit, "centuriaoElam"); root.add(cent.root); const roupa = vestirCenturiao(THREE, kit, cent);
  const servo = criar(THREE, kit, "servoElam"); root.add(servo.root);
  let C0 = { inicio: 0, fim: 12 }, M = {};
  const caixa = new THREE.Box3();
  const base = () => (M.fala ?? C0.inicio + 6.3) - 6.3;
  const jz = (t) => { const tt = t - base(); return -9 + Math.min(tt, 3.2) * 1.5; };   // Jesus anda até parar (z ≈ -4.2)
  function atualizar(t, ctx = {}) {
    const { inicio, marcos } = ctx; if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    aves.atualizar(t);
    const B = base(), tt = t - B, d = 17, tf = B + 6.3;
    const z = jz(t), anda = tt < 3.2 ? 1 : 0;
    const espanto = sm(kit, B + 14.0, B + 14.8, t);
    jesus.root.position.set(-0.4, 0, z); jesus.root.rotation.y = 0.35 * espanto * 0 + (espanto > 0.5 ? -0.5 * espanto : 0);
    jesus.pose(t, { andar: anda, fase: tt * 1.6, cabeca: { yaw: 0.35 * (1 - espanto) * (tt > 3 ? 1 : 0), pitch: 0.05 }, bracos: espanto > 0.1 ? { lx: -0.9 * espanto, lz: 0.4, le: 0.3, rx: 0.05, rz: -0.1, re: 0.1 } : {}, expr: { smile: 0.6 + 0.3 * espanto } });
    dA.root.position.set(-2.0, 0, z - 1.6); dA.pose(t, { andar: anda, fase: tt * 1.6 + 0.3, expr: { smile: 0.3, susto: 0.5 * espanto } });
    dB.root.position.set(1.0, 0, z - 2.0); dB.pose(t, { andar: anda, fase: tt * 1.6 + 0.6, expr: { smile: 0.3, susto: 0.5 * espanto } });
    if (modo === "olha") {
      // (fala 14) "Ele não olhou pra si, olhou pra Jesus": o centurião de joelhos na rua, olhando pra cima, pro rosto de Jesus
      jesus.root.position.set(-0.4, 0, -4.2); jesus.root.rotation.y = 0.35;
      jesus.pose(t, { cabeca: { yaw: 0.2, pitch: 0.25 }, bracos: { lx: -0.7, lz: 0.3, le: 0.3, rx: 0.05, rz: -0.1, re: 0.1 }, expr: { smile: 0.8 } });
      dA.root.position.set(-2.4, 0, -6.0); dA.pose(t, { expr: { smile: 0.3 } }); dB.root.position.set(1.4, 0, -6.6); dB.pose(t, { expr: { smile: 0.3 } });
      cent.root.position.set(0.9, -0.55, -2.2); cent.root.rotation.y = Math.PI + 0.45;
      cent.pose(t, { lean: 0.08, bracos: { lx: -0.9, lz: -0.35, le: 1.5, rx: 0.05, rz: 0.1, re: 0.2 }, cabeca: { yaw: 0.05 * Math.sin(t * 0.5), pitch: -0.35 }, expr: { smile: 0.35 } });
      roupa.capa.rotation.x = 0.06 + 0.03 * Math.sin(t * 1.3);
      servo.root.visible = false;
      return { miguel: { visivel: false } };
    }
    // o centurião: sai da porta (vai até a rua), para na frente de Jesus, mão no peito; em "Lord," se curva de cabeça baixa
    const sai = sm(kit, B + 0.6, B + 2.8, t), curva = sm(kit, tf - 0.3, tf + 0.4, t) * (1 - 0.6 * sm(kit, tf + 6, tf + 7, t));
    const cx = 2.9 - 1.7 * sai, cz = -0.8 - 1.8 * sai;
    cent.root.position.set(cx, 0, cz); cent.root.rotation.y = -Math.PI / 2 * (1 - sai) + (Math.PI + 0.35) * sai;
    cent.pose(t, { andar: sai > 0.02 && sai < 0.98 ? 1 : 0, fase: tt * 1.6, lean: 0.35 * curva,
      bracos: { lx: -0.9 * (0.4 + 0.6 * curva), lz: -0.35, le: 1.5, rx: -0.25 - 0.6 * (1 - curva) * sm(kit, tf - 2, tf - 1.5, t), rz: 0.15, re: 0.3 }, cabeca: { yaw: 0, pitch: 0.35 * curva - 0.05 }, expr: { smile: 0.1, triste: 0.2 * curva } });
    roupa.capa.rotation.x = 0.06 + 0.25 * (sai > 0.02 && sai < 0.98 ? 1 : 0) + 0.04 * Math.sin(t * 1.3);
    // o servo aparece curado na porta, sorrindo e acenando
    const cura = sm(kit, B + 14.3, B + 15.3, t);
    porta.rotation.y = -1.3 * cura; servo.root.visible = cura > 0.02;
    servo.root.position.set(6.5 - 3.9 - 0.6 * cura, 0, -2 + 1.2); servo.root.rotation.y = -Math.PI / 2;
    servo.pose(t, { bracos: { lx: 0.05, lz: 0.1, le: 0.1, rx: -2.4 * cura, rz: -0.3 + 0.25 * Math.sin(t * 7), re: 0.3 }, expr: { smile: 1, aberta: 0.4 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    if (modo !== "historia" && modo !== "olha") { C0 = { inicio, fim }; M = { ...M, ...(m || {}) }; const P = {
      chega: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-4.2 + 1.2 * u, 3.6, 6.5 - 1.0 * u), alvo: v3(0.6, 2.4, -3.5), fov: 46 }) }],          // Jesus indo pra casa dele; o centurião sai e vai até Ele
      curva: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-6.2 + 0.5 * u, 3.3, -1.6 - 0.3 * u), alvo: v3(0.5, 2.7, -3.3), fov: 44 }) }],        // "Senhor, eu não sou digno…" (se curva)
      cura: [{ inicio, fim, fn: (tt, u) => ({ pos: v3(-3.5 + 1.0 * u, 3.4, 7.0 - 0.8 * u), alvo: v3(1.2, 2.4, -2.4), fov: 50 }) }] };         // Jesus admirado; o servo curado na porta
      return P[modo] || P.chega; }
    if (modo === "olha") { C0 = { inicio, fim }; return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(-5.6 + 0.5 * u, 2.9, -0.4 - 0.4 * u), alvo: v3(0.3, 2.4, -3.3), fov: 46 }) } ]; }   // o centurião ajoelhado olhando pro rosto de Jesus
    C0 = { inicio, fim }; M = { ...(m || {}) }; const d = fim - inicio, tf = M.fala ?? inicio + d * 0.35, tc = inicio + d * 0.82;
    return [
      { inicio, fim: Math.min(tf - 0.2, inicio + 3.4), fn: (tt, u) => ({ pos: v3(-4.2 + 1.2 * u, 3.6, 6.5 - 1.0 * u), alvo: v3(0.6, 2.4, -3.5), fov: 46 }) },                 // Jesus vindo, o centurião saindo da casa
      { inicio: Math.min(tf - 0.2, inicio + 3.4), fim: tf + 3.8, fn: (tt, u) => ({ pos: v3(-6.2 + 0.5 * u, 3.3, -1.6 - 0.3 * u), alvo: v3(0.5, 2.7, -3.3), fov: 44 }) },       // por trás de Jesus: o centurião se curva, "não sou digno"
      { inicio: tf + 3.8, fim: tc, fn: (tt, u) => ({ pos: v3(-1.4 + 0.4 * u, 3.2, 3.4 - 0.6 * u), alvo: v3(-0.2, 2.9, -3.6), fov: 46 }) },                                       // o rosto de Jesus ouvindo
      { inicio: tc, fim, fn: (tt, u) => ({ pos: v3(-3.5 + 1.0 * u, 3.4, 7.0 - 0.8 * u), alvo: v3(1.2, 2.4, -2.4), fov: 50 }) },                                                 // Jesus admirado; o servo curado na porta
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf0e0c0, densidade: 0.005 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- O ELAM BEBÊ sendo formado no ventre (coração → mãos → vida) ----------
export function ventre(THREE, kit, modo = "1") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { em, bola } = pecas(THREE, kit);
  // a "bolha" quente em volta: degradê vermelho-rosado com luz vinda de fora
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform float t; varying vec3 d; void main(){ float k = smoothstep(-0.6, 0.9, d.y + 0.15*sin(d.x*3.0 + t*0.4)); vec3 a = vec3(0.32,0.05,0.07); vec3 b = vec3(0.98,0.52,0.38); gl_FragColor = vec4(mix(a, b, k*0.85), 1.); }" });
  const bolha = new THREE.Mesh(new THREE.SphereGeometry(30, 48, 24), m); root.add(bolha);
  root.add(new THREE.HemisphereLight(0xffc8a8, 0x6a1a1a, 1.4));
  const luzFora = new THREE.PointLight(0xffd0a0, 3.2, 20, 1.2); luzFora.position.set(2.5, 6, 4); root.add(luzFora);
  const bebe = criar(THREE, kit, "bebeElam"); bebe.root.position.set(0, 1.0, 0); root.add(bebe.root);
  // (26/dez, usuário) cabelinho de bebê: um topetinho enroladinho bem no meio da cabeça, cor de mel como o do Elam
  { bebe.root.updateMatrixWorld(true); const topo = bebe.cabeca.worldToLocal(bebe.ancoras.cabeca());
    const mel = 0xd9a45a, tufo = new THREE.Group(); const bb = new THREE.Box3().setFromObject(bebe.cabeca), hw = bebe.cabeca.worldToLocal(new THREE.Vector3(0, bb.max.y, 0)).y; tufo.position.set(0, hw - 0.04, 0); tufo.scale.setScalar(1.9); bebe.cabeca.add(tufo);
    const { anel: anelT } = pecas(THREE, kit);
    const cachinho = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.03, 12, 28, Math.PI * 1.55), new THREE.MeshStandardMaterial({ color: mel, roughness: 0.7 })); cachinho.position.set(0, 0.07, 0.02); cachinho.rotation.set(0.25, Math.PI / 2, 0.6); tufo.add(cachinho);
    tufo.add(em(bola(0.06, 0.05, 0.06, mel), 0, 0.03, 0)); tufo.add(em(bola(0.045, 0.04, 0.045, mel), 0.07, 0.02, 0.03)); tufo.add(em(bola(0.045, 0.04, 0.045, mel), -0.06, 0.02, -0.03)); }
  const coracao = em(new THREE.Mesh(coracaoGeo(THREE, 0.22, 0.12).geo, new THREE.MeshStandardMaterial({ color: 0xff4a5a, emissive: 0xff3040, emissiveIntensity: 1.2, transparent: true, opacity: 0.9 })), 0, 0, 0); root.add(coracao);
  const brilho = new THREE.PointLight(0xffe0a0, 0, 6, 1.4); root.add(brilho);
  const parts = []; const r = kit.rng(21);
  for (let i = 0; i < 46; i++) { const p = em(bola(0.04 + r() * 0.05, 0.04 + r() * 0.05, 0.04 + r() * 0.05, 0xffe8c8, { emissive: 0xffd0a0, emissiveIntensity: 1.0, transparent: true, opacity: 0.7 }), 0, 0, 0); p.userData = { a: r() * 6.28, rr: 1.2 + r() * 3.5, y: -1 + r() * 4, s: r() * 9 }; root.add(p); parts.push(p); }
  let C0 = { inicio: 0, fim: 9 }, M = {};
  const caixa = new THREE.Box3(), peito = v3(0, 0, 0);
  function atualizar(t, ctx = {}) {
    const { inicio, marcos } = ctx; if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    m.uniforms.t.value = t;
    const d = Math.max(4, C0.fim - C0.inicio), tm = M.maos ?? C0.inicio + d * 0.3, tv = M.vida ?? C0.inicio + d * 0.45;
    const maos = modo === "2" ? 1 : sm(kit, tm - 0.2, tm + 0.6, t), vida = modo === "2" ? 1 : sm(kit, tv - 0.1, tv + 0.9, t);
    const bat = Math.pow(Math.max(0, Math.sin(t * 7.5)), 8);   // batida do coração
    // encolhido, flutuando de leve; nas "mãos" ele abre as mãozinhas; na "vida" uma luz dourada entra e ele sorri
    bebe.root.rotation.set(0.15 + 0.04 * Math.sin(t * 0.6), 0.3 + 0.12 * Math.sin(t * 0.3), 0.12 * Math.sin(t * 0.5));
    bebe.root.position.y = 1.0 + 0.08 * Math.sin(t * 0.7);
    bebe.pose(t, { sentado: true, lean: 0.35, bracos: { lx: -1.3 - 0.5 * maos, lz: 0.4 + 0.5 * maos, le: 1.6 - 1.2 * maos, rx: -1.3 - 0.5 * maos, rz: -0.4 - 0.5 * maos, re: 1.6 - 1.2 * maos },
      cabeca: { yaw: 0.1 * Math.sin(t * 0.4), pitch: 0.2 - 0.2 * vida }, expr: { smile: 0.2 + 0.7 * vida, fechados: 1 } });
    bebe.root.updateMatrixWorld(true); caixa.setFromObject(bebe.root); caixa.getCenter(peito);
    const pv = bebe.ancoras.peito(); coracao.position.copy(root.worldToLocal(pv)).add(v3(0, 0, 0.32));
    coracao.scale.setScalar(1 + 0.25 * bat); coracao.material.opacity = 0.5 + 0.4 * (1 - vida * 0.6);
    brilho.position.copy(peito).add(v3(0, 0.4, 1.4)); brilho.intensity = 6 * vida + 1.2 * bat;
    parts.forEach((p) => { const u = p.userData, a = u.a + t * 0.12; const puxa = vida * 0.5;
      p.position.set(Math.cos(a) * u.rr * (1 - puxa) + peito.x * puxa, u.y + Math.sin(t * 0.4 + u.s) * 0.3, Math.sin(a) * u.rr * (1 - puxa) + peito.z * puxa); });
    return { miguel: { visivel: false } };
  }
  function planos(mm, fim, inicio) {
    if (modo === "2") { C0 = { inicio, fim }; return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(peito.x - 3.0 + 2.0 * u, peito.y + 1.6 - 0.6 * u, peito.z + 6.5 - 1.0 * u), alvo: v3(peito.x, peito.y + 0.3, peito.z), fov: 42 }) } ]; }
    C0 = { inicio, fim }; M = { ...(mm || {}) }; const d = fim - inicio, tm = M.maos ?? inicio + d * 0.3;
    return [
      { inicio, fim: tm, fn: (tt, u) => ({ pos: v3(peito.x + 1.4 - 0.8 * u, peito.y + 0.6, peito.z + 7.0 - 1.2 * u), alvo: v3(peito.x, peito.y + 0.2, peito.z), fov: 38 }) },        // o coraçãozinho batendo
      { inicio: tm, fim, fn: (tt, u) => ({ pos: v3(peito.x - 1.2 + 1.8 * u, peito.y + 0.9 - 0.3 * u, peito.z + 5.6 + 1.0 * u), alvo: v3(peito.x, peito.y + 0.3, peito.z), fov: 40 }) },   // as mãos, a luz da vida
    ];
  }
  function sons(mm, c) { const ini = c?.inicio ?? 0; return [{ som: "coracao", t: ini, vol: 0.55, dur: Math.max(3, (c?.fim ?? ini + 8) - ini) }]; }
  return { root, atualizar, planos, sons, estilo: ESTILO_NOITE, nevoa: { cor: 0x6a1a1a, densidade: 0.0 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- O SERVO doente em casa (bíblica): sentado na cama, fraco; em "healed" ele se endireita e sorri, com a luz da janela ----------
export function servo(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "pedra", [8, 8], { corTex: "#cdb894" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  root.add(em(rb(16, 8, 0.4, 0xeadcbc, 0.05), 0, 4, -4)); root.add(em(rb(0.4, 8, 12, 0xe2d2b0, 0.05), -6, 4, 1));
  const janela = em(rb(2.4, 2.2, 0.1, 0xfff0c8, 0.04, { emissive: 0xffd890, emissiveIntensity: 0.8 }), 2.6, 4.4, -3.75); root.add(janela);
  root.add(em(rb(5, 0.9, 2.6, 0x8a5a34, 0.1), 0, 0.45, -2.2)); root.add(em(rb(5.1, 0.35, 2.7, 0xe8dcc0, 0.12), 0, 1.05, -2.2)); root.add(em(rb(1.4, 0.4, 1.0, 0xf2ead8, 0.15), -1.8, 1.35, -2.6));
  root.add(em(rb(0.9, 1.3, 0.9, 0x6a4a3a, 0.08), 3.4, 0.65, -2.8)); root.add(em(bola(0.25, 0.3, 0.25, 0xc8a050), 3.4, 1.5, -2.8));   // mesinha com jarro
  root.add(new THREE.HemisphereLight(0xfff0dc, 0x5a4a3a, 0.9));
  const sol = new THREE.SpotLight(0xffe0a8, 0, 20, 0.5, 0.7, 1.2); sol.position.set(3.5, 6.5, -2.5); sol.target.position.set(0, 1.5, -1.5); root.add(sol); root.add(sol.target);
  const fill = new THREE.PointLight(0xffe2c0, 1.6, 12, 1.3); fill.position.set(0, 4, 5); root.add(fill);
  const sv = criar(THREE, kit, "servoElam", { expr: { smile: 0 } }); sv.root.position.set(0.2, 1.2, -2.0); root.add(sv.root);
  const manta = em(rb(2.4, 0.3, 1.4, 0xd8c8a8, 0.15), 0.2, 1.3, -1.5); root.add(manta);
  let C0 = { inicio: 0, fim: 4 }, M = {};
  function atualizar(t, ctx = {}) {
    const { inicio, marcos } = ctx; if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const cura = sm(kit, C0.fim - 1.3, C0.fim - 0.6, t);
    sv.pose(t, { sentado: true, lean: 0.35 * (1 - cura) - 0.05 * cura + 0.03 * Math.sin(t * 1.2) * (1 - cura), bracos: { lx: -0.5 + -1.0 * cura, lz: -0.2, le: 0.9 - 0.6 * cura, rx: -0.5 - 1.0 * cura, rz: 0.2, re: 0.9 - 0.6 * cura },
      cabeca: { yaw: 0, pitch: 0.4 * (1 - cura) - 0.25 * cura }, expr: { smile: -0.2 + 1.2 * cura, triste: 0.6 * (1 - cura), fechados: 0.6 * (1 - cura), susto: 0.3 * cura } });
    sol.intensity = 4 + 26 * cura; janela.material.emissiveIntensity = 0.8 + 1.0 * cura;
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(3.0 - 1.0 * u, 3.4, 9.0 - 1.4 * u), alvo: v3(0.2, 2.4, -2.0), fov: 44 }) } ]; }   // o servo doente; e de repente curado
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8dcc8, densidade: 0.005 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- A MÃE do Elam grávida, perto da janela, com a mão na barriga, sorrindo (ele não sentia nada; Deus estava lá) ----------
export function maeBarriga(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "madeira", [8, 8], { corTex: "#b08a60" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  root.add(em(rb(16, 8, 0.3, 0xf2e6d0, 0.05), 0, 4, -4));
  root.add(em(rb(3.2, 3.2, 0.1, 0xfff2c8, 0.04, { emissive: 0xffe0a0, emissiveIntensity: 1.0 }), 2.4, 3.8, -3.82));
  for (let i = 0; i < 2; i++) root.add(em(rb(1.3, 3.6, 0.12, 0xf0b8b8, 0.03), 2.4 + (i ? 1.9 : -1.9), 3.8, -3.7));     // cortinas
  root.add(em(rb(2.4, 1.0, 1.6, 0xb0805a, 0.2), -0.4, 0.5, -2.4)); root.add(em(rb(2.4, 1.8, 0.4, 0xa0704a, 0.15), -0.4, 1.6, -3.1));   // poltrona
  root.add(em(rb(0.9, 1.0, 0.9, 0xe8e0d0, 0.1), -3.0, 0.5, -2.6)); root.add(em(bola(0.35, 0.3, 0.35, 0x8ac08a), -3.0, 1.2, -2.6));   // berço/cesta ao lado (com mantinha verde)
  root.add(new THREE.HemisphereLight(0xfff2dc, 0x8a7a6a, 1.3));
  const sol = new THREE.DirectionalLight(0xffe0b0, 2.0); sol.position.set(5, 7, 3); root.add(sol);
  const raio = new THREE.PointLight(0xffe8c0, 2.4, 9, 1.3); raio.position.set(0.8, 3.6, 1.4); root.add(raio);
  const mae = criar(THREE, kit, "mamaeElam", { expr: { smile: 0.9 } }); mae.root.position.set(-0.4, 0.95, -2.3); root.add(mae.root);
  { mae.root.updateMatrixWorld(true); const b = new THREE.Box3(), inv = new THREE.Matrix4().copy(mae.tronco.matrixWorld).invert();
    for (const ch of mae.tronco.children) if (ch.isMesh) { ch.geometry.computeBoundingBox(); b.union(ch.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, ch.matrixWorld))); }
    const tw = b.max.x - b.min.x, th = b.max.y - b.min.y;
    mae.tronco.add(em(bola(tw * 0.42, th * 0.3, tw * 0.36, 0x9fb8d8), (b.max.x + b.min.x) / 2, b.min.y + th * 0.3, b.max.z + tw * 0.05)); }   // a barriga
  const brilhos = []; for (let i = 0; i < 14; i++) { const p = em(bola(0.04, 0.04, 0.04, 0xfff0b0, { emissive: 0xffe080, emissiveIntensity: 1.5 }), 0, 0, 0); root.add(p); brilhos.push(p); }
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    mae.pose(t, { sentado: true, lean: -0.05, bracos: { lx: -0.55, lz: -0.3, le: 1.1, rx: -0.4 + 0.05 * Math.sin(t * 1.1), rz: 0.35, re: 1.25 }, cabeca: { yaw: 0.1 * Math.sin(t * 0.5), pitch: 0.4 }, expr: { smile: 1, fechados: 0.3 } });
    brilhos.forEach((p, i) => { const a = t * 0.5 + i * 0.45; p.position.set(-0.4 + Math.cos(a) * 1.0, 2.2 + Math.sin(t * 1.2 + i) * 0.3, -1.5 + Math.sin(a) * 0.5); });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(1.6 - 0.8 * u, 2.8, 7.4 - 1.2 * u), alvo: v3(-0.4, 2.2, -2.2), fov: 44 }) } ]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf6ead8, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
