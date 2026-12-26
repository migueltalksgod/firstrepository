// ELAM 15 "If God loves everyone, why do some end up in hell?" (24/dez/2026) — versão nova do campeão do Miguel.
// O ÔNIBUS ESCOLAR vazio no fim da tarde (o Elam guarda o banco do lado com a mochila), o ônibus de manhã (o Theo passa direto
// e senta no fundo), o REFEITÓRIO (o Elam ora pela comida, o Theo ri), o QUARTO do Theo (larga o videogame e olha o teto),
// o MORRO sobre a cidade (Jesus chora; a galinha junta os pintinhos) e o final (o Elam tira a mochila do banco).
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ceuSol, luzCinema, passaros, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";

const sm = (kit, a, b, t) => kit.smooth(a, b, t);
const VERDE = 0x3f8a5a, VERDE2 = 0x357a4e;

// ---------- mochila ----------
export function mochila(THREE, kit, cor = 0xf2a33a) {
  const { rb, em } = pecas(THREE, kit); const g = new THREE.Group();
  g.add(em(rb(0.95, 1.1, 0.5, cor, 0.16), 0, 0.55, 0));
  g.add(em(rb(0.75, 0.45, 0.22, 0xd8892a, 0.1), 0, 0.38, 0.3));
  for (const x of [-0.26, 0.26]) g.add(em(rb(0.1, 0.9, 0.08, 0x8a5a2a, 0.03), x, 0.6, -0.28));
  g.add(em(rb(0.3, 0.1, 0.1, 0x8a5a2a, 0.03), 0, 1.15, 0));
  return g;
}

// ---------- o ônibus escolar por dentro ----------
// o Elam senta no 1º banco do lado esquerdo (janela), sem banco na frente dele (a câmera fica no corredor da frente)
function onibusInterior(THREE, kit, root, { luz = "tarde" } = {}) {
  const { rb, em } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(9, 44), new THREE.MeshStandardMaterial({ color: 0x3a3a40, roughness: 0.95 })); piso.rotation.x = -Math.PI / 2; piso.position.set(0, 0, -3); root.add(piso);
  root.add(em(rb(1.3, 0.02, 30, 0x55555e, 0.01), 0, 0.01, -3));                                    // passadeira do corredor
  const parede = 0xfaf2e2, teto = 0xffffff;
  for (const sx of [-1, 1]) {
    root.add(em(rb(0.3, 1.9, 44, 0xf2b81e, 0.05), sx * 4.35, 0.95, 4));                            // lataria amarela por baixo
    root.add(em(rb(0.3, 1.0, 44, parede, 0.05), sx * 4.35, 4.6, 4));                               // faixa de cima
    for (let i = 0; i < 8; i++) { const z = 14 - i * 3.4;
      { const vid = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.0, 2.7), new THREE.MeshStandardMaterial({ color: luz === "tarde" ? 0xffe2b0 : 0xe0f0ff, transparent: true, opacity: 0.16, roughness: 0.1 })); vid.position.set(sx * 4.25, 3.0, z); root.add(vid); }   // vidro (dá pra ver lá fora)
      root.add(em(rb(0.3, 2.1, 0.5, parede, 0.03), sx * 4.3, 3.0, z - 1.65)); }                       // coluna entre janelas
  }
  root.add(em(rb(9, 0.3, 44, teto, 0.1), 0, 5.2, 4));
  for (let i = 0; i < 5; i++) root.add(em(rb(0.9, 0.08, 1.6, 0xfff8e0, 0.03, { emissive: 0xfff0c0, emissiveIntensity: luz === "tarde" ? 0.4 : 0.2 }), 0, 5.02, 5 - i * 4.5));
  // bancos (fileiras atrás do Elam, dos dois lados) — o 1º da esquerda é o dele
  const bancoOnibus = (x, z, w = 3.3) => { const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
    g.add(em(rb(w, 0.36, 1.25, VERDE, 0.16), 0, 0.78, 0)); g.add(em(rb(w, 1.75, 0.34, VERDE2, 0.16), 0, 1.75, -0.6));
    g.add(em(rb(w + 0.1, 0.14, 0.4, 0x2f6a44, 0.06), 0, 2.64, -0.6)); g.add(em(rb(0.2, 0.62, 0.9, 0x8a8a92, 0.04), w / 2 - 0.25, 0.31, 0)); return g; };
  // (24/dez) o banco do Elam é mais LARGO: cabem ele (janela) e o Theo/mochila (corredor) sem um atravessar o outro
  bancoOnibus(-2.25, 0, 3.9); bancoOnibus(2.45, 0);
  for (let i = 1; i < 5; i++) { bancoOnibus(-2.45, -i * 3.0); bancoOnibus(2.45, -i * 3.0); }
  // parede do FUNDO com uma janela de vidro: dá pra ver a estrada e as árvores ficando pra trás
  root.add(em(rb(2.5, 5.4, 0.3, parede, 0.05), -3.25, 2.7, -14.5)); root.add(em(rb(2.5, 5.4, 0.3, parede, 0.05), 3.25, 2.7, -14.5));
  root.add(em(rb(4.0, 2.3, 0.3, 0xf2b81e, 0.05), 0, 1.15, -14.5)); root.add(em(rb(4.0, 1.3, 0.3, parede, 0.05), 0, 4.75, -14.5));
  { const vt = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.8, 0.05), new THREE.MeshStandardMaterial({ color: 0xe0f0ff, transparent: true, opacity: 0.12, roughness: 0.1 })); vt.position.set(0, 3.2, -14.5); root.add(vt); }
  for (let i = 0; i < 2; i++) { const l = new THREE.PointLight(0xffe8c8, 0.9, 10, 1.4); l.position.set(0, 4.4, -8 - i * 4); root.add(l); }
  // frente: banco do motorista do lado direito, painel, para-brisa
  root.add(em(rb(1.6, 1.8, 1.4, 0x2a2a2a, 0.15), 3.0, 1.3, 15.0)); root.add(em(rb(8.6, 1.4, 0.6, 0x3a3a3a, 0.1), 0, 1.6, 17.4));
  root.add(em(rb(8.6, 2.6, 0.1, luz === "tarde" ? 0xffd8a0 : 0xd8ecff, 0.04, { emissive: luz === "tarde" ? 0xffb870 : 0xb8dcff, emissiveIntensity: 0.35 }), 0, 3.6, 17.7));
  const sol = new THREE.DirectionalLight(luz === "tarde" ? 0xffc890 : 0xffffff, luz === "tarde" ? 1.8 : 2.2); sol.position.set(-8, 7, 4); sol.castShadow = true; root.add(sol); root.add(sol.target);
  root.add(new THREE.HemisphereLight(0xfff2dc, 0x8a7a6a, luz === "tarde" ? 1.5 : 1.3));
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(luz === "tarde" ? 0xffe2b8 : 0xffffff, 1.0, 9, 1.4); l.position.set(0, 4.6, 6 - i * 4.5); root.add(l); }
  const rosto = new THREE.PointLight(0xffe0c0, 2.4, 12, 1.3); rosto.position.set(-1.2, 3.6, 5.5); root.add(rosto);
  // LÁ FORA: céu, grama e ÁRVORES PASSANDO sem parar (o ônibus está andando)
  const fora = new THREE.Group(); root.add(fora);
  const ceuCor = luz === "tarde" ? 0xffc890 : 0xbfe0ff;
  // (24/dez) céu AZUL de dia: uma cúpula em volta do ônibus inteiro (degradê azul em cima, claro no horizonte)
  { const cv = document.createElement("canvas"); cv.width = 4; cv.height = 256; const g2 = cv.getContext("2d"); const gr2 = g2.createLinearGradient(0, 0, 0, 256);
    gr2.addColorStop(0, "#4f8fd8"); gr2.addColorStop(0.45, "#8cc0ee"); gr2.addColorStop(0.62, "#d8ecfa"); gr2.addColorStop(1, "#d8ecfa"); g2.fillStyle = gr2; g2.fillRect(0, 0, 4, 256);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const ceu = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 16), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false })); ceu.renderOrder = -1; fora.add(ceu); }
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: luz === "tarde" ? 0x7a9a4a : 0x6aae4a, roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.position.set(0, -0.35, 0); fora.add(gr);
  const asf = new THREE.Mesh(new THREE.PlaneGeometry(7, 200), new THREE.MeshStandardMaterial({ color: 0x5a5a60, roughness: 1 })); asf.rotation.x = -Math.PI / 2; asf.position.set(0, -0.32, 0); fora.add(asf);
  const faixas = []; for (let i = 0; i < 14; i++) { const f = em(rb(0.2, 0.02, 2.2, 0xf2f0e0, 0.01), 0, -0.3, 0); f.userData.z0 = i * 8; fora.add(f); faixas.push(f); }
  const arvs = []; const r = kit.rng(77), copas = [0x4f9a3c, 0x5aa845, 0x3f8a34, 0x67b650];
  for (const sx of [-1, 1]) for (let i = 0; i < 16; i++) {
    const g = new THREE.Group(); const esc = 0.8 + r() * 0.6;
    g.add(em(rb(0.5, 2.6, 0.5, 0x7a5030, 0.1), 0, 1.3 * esc, 0)); g.add(em(pecas(THREE, kit).bola(1.8 * esc, 1.6 * esc, 1.8 * esc, copas[i % 4]), 0, 3.2 * esc, 0));
    g.position.set(sx * (7.5 + r() * 6), -0.3, 0); g.userData.z0 = i * 7 + r() * 3; fora.add(g); arvs.push(g);
  }
  const casas = []; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const h = em(rb(3.5, 2.6, 3, [0xe8d8b8, 0xd8a890, 0xc8d8e8][i], 0.1), sx * 16, 1.0, 0); h.userData.z0 = i * 37 + 12; fora.add(h); casas.push(h); }
  const VEL = 7.5, LOOP = 112;
  const andar = (t) => { for (const f of faixas) f.position.z = 40 - ((f.userData.z0 + t * VEL) % 112); for (const a of arvs) a.position.z = 40 - ((a.userData.z0 + t * VEL) % LOOP); for (const c of casas) c.position.z = 40 - ((c.userData.z0 + t * VEL * 0.6) % LOOP); };
  andar(0);
  return { bancoOnibus, andar };
}

// ---------- ÔNIBUS: "dialogo" (fim da tarde, vazio), "manha" (o Theo passa direto e senta no fundo), "final" (tira a mochila) ----------
export function onibus(THREE, kit, modo = "dialogo") {
  let moK = 0;   // (24/dez) quanto a mochila já foi pras mãos dele (0..1)
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const OI = onibusInterior(THREE, kit, root, { luz: "manha" });   // (24/dez) tudo de DIA, dentro e fora
  const BASE_MO = v3(-2.05, 0.96, 0.05);   // (24/dez) mais perto do Elam: a mão esquerda alcança
  const mo = mochila(THREE, kit); mo.position.copy(BASE_MO); mo.rotation.y = 0.15; root.add(mo);
  // (24/dez) a mochila NÃO flutua: o Elam estica a mão ESQUERDA até ela (k1), pega e traz pro colo (k2); ela vai presa na mão
  let pega = { k1: 0, k2: 0 };
  const bracoPega = (k1, k2) => { const r = { lx: -0.3 - 0.25 * k1, lz: 0.15 + 0.85 * k1, le: 0.05 }, c = { lx: -0.8, lz: -0.1, le: 1.0 };
    return { lx: r.lx + (c.lx - r.lx) * k2, lz: r.lz + (c.lz - r.lz) * k2, le: r.le + (c.le - r.le) * k2 }; };
  // luz amarela de Deus vindo de cima (final)
  const luzDeus = new THREE.SpotLight(0xffd070, 0, 9, 0.5, 0.6, 1.2); luzDeus.position.set(-3.15, 6.6, 1.2); luzDeus.target.position.set(-3.15, 2.4, 0.1); root.add(luzDeus); root.add(luzDeus.target);
  // feixe de luz suave descendo do alto até a cabeça (visível no close)
  const cvG = document.createElement("canvas"); cvG.width = cvG.height = 256; { const g = cvG.getContext("2d"), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,236,170,1)"); gr.addColorStop(0.35, "rgba(255,214,120,0.55)"); gr.addColorStop(1, "rgba(255,200,90,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }
  const raio = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cvG), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  raio.scale.set(5, 2.6, 1); raio.position.set(-3.3, 4.45, 1.4); raio.visible = false; root.add(raio);   // brilho suave de luz no alto (de onde Deus olha)
  const comTheo = ["manha", "manha2", "puxa", "puxa1", "puxa2", "riso", "riso1", "riso2"].includes(modo);
  const theo = comTheo ? criar(THREE, kit, "theoElam") : null; if (theo) root.add(theo.root);
  const crianca = comTheo ? criar(THREE, kit, "kai") : null; if (crianca) root.add(crianca.root);
  let C0 = { inicio: 0, fim: 6 };
  function atualizar(t, ctx = {}) { const { inicio } = ctx;
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    OI.andar(t);
    const tt = t - C0.inicio, dur = Math.max(2, C0.fim - C0.inicio);
    if (modo === "manha") {
      // o Theo entra pela frente, passa pelo corredor, olha rapidinho pro banco guardado e segue até o fundo
      const u = kit.clamp01(tt / (dur - 0.6)), z = 3.6 - 14.1 * u;   /* (24/dez) começa já à frente da câmera: o cabelo não tampa a tela */
      theo.root.position.set(0.15, 0, z); theo.root.rotation.y = Math.PI;
      const olha = sm(kit, 0.28, 0.38, u) * (1 - sm(kit, 0.5, 0.6, u));
      theo.pose(t, { andar: u < 1 ? 1 : 0, fase: tt * 2, cabeca: { yaw: -0.9 * olha, pitch: 0 }, expr: { smile: 0.2 } });
      crianca.root.position.set(2.5, 0.95, -6); crianca.root.rotation.y = 0; crianca.pose(t, { sentado: true, cabeca: { yaw: 0.2, pitch: 0 } });
      return { miguel: { visivel: true, pos: v3(-3.15, 1.02, 0.1), rot: [0, 0, 0], pose: { lean: 0.04, bracos: { lx: -0.35, lz: -0.25, le: 0.4, rx: 0.05, rz: -0.1, re: 0 } }, olhar: { yaw: -0.6 * olha - 0.1, pitch: 0.1 } } };
    }
    if (modo === "manha2") {
      // o Elam tira a mochila do banco quando o Theo passa; o Theo para, olha o banco guardado e dá um meio sorriso
      const u = kit.clamp01(tt / (dur - 0.4)), para = sm(kit, 0.27, 0.35, u) * (1 - sm(kit, 0.75, 0.85, u));
      const z = u < 0.3 ? 3.4 - 6.7 * u : u < 0.8 ? 1.4 : 1.4 - 28 * (u - 0.8);
      theo.root.position.set(0.15, 0, z); theo.root.rotation.y = Math.PI - 0.9 * para;
      theo.pose(t, { andar: para > 0.5 ? 0 : 1, fase: tt * 2, cabeca: { yaw: -0.4 * para, pitch: 0.25 * para }, expr: { smile: 0.15 + 0.55 * para } });
      crianca.root.position.set(2.5, 0.95, -6); crianca.pose(t, { sentado: true });
      const k = sm(kit, 0.2, 0.32, u); pega = { k1: sm(kit, 0.12, 0.26, u), k2: sm(kit, 0.27, 0.4, u) }; const bp = bracoPega(pega.k1, pega.k2);
      return { miguel: { visivel: true, pos: v3(-3.15, 1.02, 0.1), rot: [0, 0, 0], pose: { lean: 0.04, bracos: { ...bp, rx: -0.3, rz: 0.15, re: 0.3 } }, olhar: { yaw: 0.45, pitch: 0.2 } } };   // olha pro Theo que passa
    }
    if (modo === "riso" || modo === "riso1" || modo === "riso2") {
      // (24/dez, v2) O PRIMEIRO DIA, em partes que acompanham a fala: o Theo vem pelo corredor e senta do lado (o Elam tira a
      // mochila pro colo) → o Theo diz que não acredita em Deus (balança a cabeça, mãos abertas) → os dois riem → batem os punhos
      // (viraram amigos) → ficam lado a lado sorrindo, o Theo encosta no ombro dele
      const u0 = kit.clamp01(tt / Math.max(2, dur - 0.3)), u = modo === "riso1" ? 0.42 * u0 : modo === "riso2" ? 0.5 + 0.5 * u0 : u0;
      const anda = Math.min(1, u / 0.26), senta = sm(kit, 0.26, 0.36, u), fala = sm(kit, 0.36, 0.4, u) * (1 - sm(kit, 0.53, 0.57, u));
      const rindo = sm(kit, 0.55, 0.6, u) * (1 - sm(kit, 0.73, 0.77, u)), punho = sm(kit, 0.75, 0.8, u) * (1 - sm(kit, 0.86, 0.9, u)), junto = sm(kit, 0.88, 0.94, u);
      const ri = Math.abs(Math.sin(tt * 7)) * rindo;
      const zT = 6 - 5.85 * anda, xT = 0.15 - 1.4 * senta;
      theo.root.position.set(xT, 0.95 * senta, senta > 0 ? 0.15 : zT); theo.root.rotation.y = Math.PI * (1 - senta) + (-0.35 + 0.15 * junto) * senta;
      theo.pose(t, { sentado: senta, andar: anda < 1 ? 1 : 0, fase: tt * 1.6, lean: -0.08 * ri + 0.04 - 0.12 * junto,
        bracos: punho > 0.05 ? { lx: -1.3 * punho, lz: -0.35 * punho, le: 0.5, rx: -0.3, rz: -0.15, re: 0.4 }
          : fala > 0.05 ? { lx: -0.9 * fala, lz: 0.5 * fala, le: 0.6, rx: -0.9 * fala, rz: -0.5 * fala, re: 0.6 }
          : { lx: -0.35 - 0.4 * rindo, lz: 0.2, le: 0.5 + 0.6 * Math.abs(Math.sin(tt * 3.5)) * rindo, rx: -0.3, rz: -0.15, re: 0.4 },
        cabeca: { yaw: -0.45 + fala * 0.35 * Math.sin(tt * 6), pitch: -0.12 * ri }, expr: { smile: 0.5 + 0.5 * (rindo + junto + punho), fechados: 0.5 * ri, aberta: 0.5 * ri + 0.3 * fala } });
      crianca.root.position.set(2.5, 0.95, -6); crianca.pose(t, { sentado: true });
      pega = { k1: sm(kit, 0.08, 0.17, u), k2: sm(kit, 0.19, 0.27, u) }; const bp = bracoPega(pega.k1, pega.k2);
      return { miguel: { visivel: true, pos: v3(-3.15, 1.02, 0.1), rot: [0, 0.25 + 0.2 * senta, 0], pose: { lean: -0.06 * ri + 0.06 * junto,
        bracos: punho > 0.05 ? { lx: -1.25 * punho, lz: 0.55 * punho, le: 0.4, rx: -0.4, rz: 0.25, re: 0.7 } : { ...bp, rx: -0.35, rz: 0.2, re: 0.5 } },
        olhar: { yaw: 0.85, pitch: 0.12 + 0.18 * (1 - senta) } } };   // (24/dez) olha pro Theo o tempo todo (rindo de olhos fechados, cabeça virada pra ele)
    }
    if (modo === "puxa" || modo === "puxa1" || modo === "puxa2") {
      // IMAGINAÇÃO: o Elam puxa o Theo pelo braço e faz ele sentar; o Theo senta emburrado, de braços cruzados
      const u0 = kit.clamp01(tt / (dur - 0.3)), u = modo === "puxa1" ? 0.62 * u0 : modo === "puxa2" ? 0.62 + 0.38 * u0 : u0, pu = sm(kit, 0.15, 0.45, u), sen = sm(kit, 0.45, 0.6, u);
      theo.root.position.set(0.15 - 1.25 * sen, sen > 0.5 ? 0.95 : 0, 0.15 * sen); theo.root.rotation.y = -Math.PI / 2 * (1 - sen) + 0;
      theo.pose(t, { sentado: sen > 0.5, lean: -0.2 * pu * (1 - sen), bracos: sen > 0.5 ? { lx: -1.3, lz: 0.9, le: 1.9, rx: -1.3, rz: -0.9, re: 1.9 } : { lx: 0.05, lz: 0.1, le: 0, rx: -1.2 * pu, rz: -0.6 * pu, re: 0.1 }, cabeca: { yaw: sen > 0.5 ? -0.6 : 0.4, pitch: 0.1 }, expr: { smile: 0, bravo: 0.9 } });
      crianca.root.position.set(2.5, 0.95, -6); crianca.pose(t, { sentado: true });
      mo.position.set(BASE_MO.x, 0.96 - 5 * sen, 0.05);   // a mochila sai do banco (vai pro chão do lado)
      // (24/dez) o Elam OLHA pro Theo e APONTA o banco (mandando sentar); depois puxa pelo braço; com o Theo sentado, continua olhando pra ele
      const aponta = sm(kit, 0.0, 0.08, u) * (1 - sm(kit, 0.18, 0.24, u)), jab = Math.sin(tt * 7) * 0.12 * aponta;
      const puxa = pu * (1 - sen);
      return { miguel: { visivel: true, pos: v3(-3.15, 1.02, 0.1), rot: [0, 0.45, 0], pose: { lean: 0.08 * pu,
        bracos: { lx: -0.2 - 0.55 * aponta - jab - 1.1 * puxa, lz: 0.1 + 0.75 * aponta + 0.35 * puxa, le: 0.05, rx: -0.25, rz: -0.15, re: 0.4 } },
        olhar: { yaw: 0.4, pitch: 0.22 - 0.12 * sen } } };
    }
    if (modo === "final") {
      // tira a mochila do banco do lado e põe no colo (as mãos encostam nela)
      const curto = (ctx?.marcos?.rostoDeus ?? 1e9) - C0.inicio < 3;   // (26/dez) cena curta: a luz vem logo, a mochila fica no banco
      pega = curto ? { k1: 0, k2: 0 } : { k1: sm(kit, 0.4, 1.1, tt), k2: sm(kit, 1.2, 2.0, tt) }; const bp = bracoPega(pega.k1, pega.k2);
      // (24/dez) em "you're My face": luz amarela de Deus de cima, ele olha pra cima (1,8 s) e depois fecha os olhos sorrindo, ainda olhando pra cima
      const R = ctx?.marcos?.rostoDeus ?? 1e9, sobe = sm(kit, R, R + 0.6, t);
      luzDeus.intensity = 20 * sobe; raio.material.opacity = 0.6 * sobe; raio.visible = sobe > 0.01;
      return { miguel: { visivel: true, pos: v3(-3.15, 1.02, 0.1), rot: [0, 0, 0], pose: { bracos: { ...bp, rx: -0.3, rz: 0.15, re: 0.3 } }, olhar: { yaw: 0.45 * (1 - pega.k2) * (1 - sobe), pitch: 0.1 * (1 - sobe) - 0.85 * sobe } } };
    }
  }
  atualizar(0);
  const ret = { root, atualizar, nevoa: { cor: 0xf0d8b8, densidade: 0.004 }, estilo: ESTILO_DIA };
  // a mochila: no banco do lado; no final as duas mãos encostam e ela vem pro colo
  if (["manha2", "riso", "riso1", "riso2", "final"].includes(modo)) ret.depois = (t, atores) => {
    const an = atores?.miguel?.ancoras; if (!an?.mao) return;
    if (pega.k1 < 0.97) { mo.position.copy(BASE_MO); mo.rotation.y = 0.15; return; }
    const h = root.worldToLocal(an.mao(1).clone());   // presa na mão esquerda (a alça encosta na mão)
    mo.position.copy(h.add(v3(0.0, -0.78, 0.05))); mo.rotation.y = 0.15 * (1 - pega.k2);
  };
  ret.ancoras = { assento: () => v3(-3.15, 1.0, 0.1), ceu: () => v3(-3.15, 4.5, 6), centro: () => v3(-3.15, 1.0, 0.1), estrela: () => v3(-3.15, 3, -3), lanterna: () => v3(-3.15, 3, -3) };
  ret.lugares = { principal: { pos: [-3.15, 1.02, 0.1], rotY: 0 } };
  if (modo === "manha2") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(-0.3 - 0.3 * u, 3.2, 8.4 - 0.8 * u), alvo: v3(-2.0, 1.8, -0.5), fov: 50 }) } ]; };
  if (modo === "riso") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; const d = fim - inicio, T = (x) => inicio + d * x; return [
    { inicio, fim: T(0.3), fn: (tt, u) => ({ pos: v3(0.6 - 0.3 * u, 3.3, 9.6 - 0.8 * u), alvo: v3(-1.0 - 0.6 * u, 2.1, 1.6 - 1.4 * u), fov: 50 }) },   // o Theo vem pelo corredor e senta
    { inicio: T(0.3), fim: T(0.55), fn: (tt, u) => ({ pos: v3(-1.4 + 0.4 * u, 3.0, 8.0 - 0.6 * u), alvo: v3(-2.0, 2.0, 0), fov: 46 }) },          // "não acredito em Deus"
    { inicio: T(0.55), fim: T(0.75), fn: (tt, u) => ({ pos: v3(-2.4 + 0.3 * u, 2.9, 8.8 - 0.6 * u), alvo: v3(-2.1, 2.3, 0), fov: 46 }) },         // os dois rindo
    { inicio: T(0.75), fim, fn: (tt, u) => ({ pos: v3(-0.6 - 0.8 * u, 2.2, 6.6 - 0.6 * u), alvo: v3(-2.2, 2.0, 0.2), fov: 46 }) } ]; };        // batem os punhos e ficam amigos
  if (modo === "riso1") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(0.6 - 0.5 * u, 3.3, 9.6 - 1.2 * u), alvo: v3(-1.0 - 0.8 * u, 2.1, 1.6 - 1.6 * u), fov: 50 }) } ]; };   // o 1º dia: o Theo vem pelo corredor e senta
  if (modo === "riso2") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; const d = fim - inicio, T = inicio + d * 0.5; return [
    { inicio, fim: T, fn: (tt, u) => ({ pos: v3(-2.4 + 0.3 * u, 2.9, 8.8 - 0.6 * u), alvo: v3(-2.1, 2.3, 0), fov: 46 }) },          // os dois rindo
    { inicio: T, fim, fn: (tt, u) => ({ pos: v3(-0.6 - 0.8 * u, 2.2, 6.6 - 0.6 * u), alvo: v3(-2.2, 2.0, 0.2), fov: 46 }) } ]; };  // batem os punhos, amigos
  if (modo === "puxa1") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(-0.6 + 0.3 * u, 3.3, 9.6 - 0.8 * u), alvo: v3(-1.3, 2.0, 0), fov: 54 }) } ]; };          // puxando o Theo pelo braço
  if (modo === "puxa2") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(-0.2 - 0.6 * u, 2.6, 6.8 - 0.8 * u), alvo: v3(-1.9, 2.1, 0.1), fov: 46 }) } ]; };       // o Theo sentado emburrado, de braços cruzados
  if (modo === "puxa") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(-0.6 + 0.3 * u, 3.3, 9.6 - 0.8 * u), alvo: v3(-1.3, 2.0, 0), fov: 54 }) } ]; };
  if (modo === "manha") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(0.2 - 0.3 * u, 3.3, 8.6 - 0.6 * u), alvo: v3(-1.7, 1.8, -2.0 - 1.5 * u), fov: 50 }) } ]; };
  if (modo === "final") ret.planos = (m, fim, inicio) => { C0 = { inicio, fim }; const R = Math.min(fim - 1, m?.rostoDeus ?? fim - 4);
    if (R - inicio < 3) return [
      { inicio, fim: R, fn: (tt, u) => ({ pos: v3(-2.6, 3.1, 8.0 - 0.6 * u), alvo: v3(-2.6, 2.4, 0), fov: 44 }) },
      { inicio: R, fim, fn: (tt, u) => ({ pos: v3(-3.35, 3.3, 8.2 - 1.2 * u), alvo: v3(-3.3, 3.05, 0.1), fov: 40 }) } ];
    return [
    { inicio, fim: inicio + 2.4, fn: (tt, u) => ({ pos: v3(-1.9 + 0.2 * u, 2.9, 8.0 - 0.8 * u), alvo: v3(-2.0, 1.9, 0), fov: 44 }) },
    { inicio: inicio + 2.4, fim: R, fn: (tt, u) => ({ pos: v3(-2.1, 3.0 + 0.3 * u, 7.2 + 1.2 * u), alvo: v3(-2.3, 1.9, -0.5), fov: 44 }) },
    // (24/dez) close FRONTAL no rosto com a luz de Deus vindo de cima, aproximando devagar
    { inicio: R, fim, fn: (tt, u) => ({ pos: v3(-3.35, 3.3, 8.2 - 1.2 * u), alvo: v3(-3.3, 3.05, 0.1), fov: 40 }) } ]; };
  return ret;
}

// ---------- REFEITÓRIO: o Elam de mãos juntas agradecendo pela comida; o Theo, do lado, ri ----------
export function refeitorio(THREE, kit, modo = "riso") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, cil, em } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), matTex(THREE, "pedra", [14, 14], { corTex: "#d8d4cc" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  root.add(em(rb(40, 9, 0.4, 0xe8e0cc, 0.05), 0, 4.5, -7)); root.add(em(rb(40, 1.6, 0.42, 0x6aa0c8, 0.05), 0, 0.8, -6.98));
  for (const x of [-9, -3, 3, 9]) root.add(em(rb(3.6, 2.4, 0.1, 0xd8ecff, 0.04, { emissive: 0xc8e4ff, emissiveIntensity: 0.6 }), x, 4.6, -6.76));
  // mesa comprida na frente do Elam (esconde as pernas) e o banco
  root.add(em(rb(9, 0.22, 2.2, 0xe8eef2, 0.06), 0, 1.75, 1.35)); for (const x of [-4, 4]) root.add(em(cil(0.08, 0.08, 1.7, 0x9aa0a8), x, 0.85, 1.35));
  root.add(em(rb(9, 0.2, 1.0, 0x5a8ac8, 0.06), 0, 0.82, -0.25));
  // bandejas: arroz, frango, maçã, caixinha de leite
  const bandeja = (x) => { const g = new THREE.Group(); g.position.set(x, 1.88, 1.05); root.add(g);
    g.add(em(rb(1.3, 0.06, 0.9, 0xf2a33a, 0.04), 0, 0, 0)); g.add(em(rb(0.42, 0.16, 0.3, 0xf6f2e8, 0.08), -0.3, 0.1, 0.15)); g.add(em(rb(0.36, 0.14, 0.3, 0xb87a3a, 0.08), 0.15, 0.09, 0.18));
    g.add(em(pecas(THREE, kit).bola(0.14, 0.14, 0.14, 0xd8342a), 0.42, 0.14, -0.2)); g.add(em(rb(0.18, 0.3, 0.18, 0xf2f6ff, 0.03), -0.42, 0.2, -0.25)); };
  bandeja(-1.0); bandeja(1.6);
  // outras crianças lá atrás
  for (const [nome, x, z] of [["ava", -6, -3.5], ["kai", 5.5, -3.8]]) { const c = criar(THREE, kit, nome); c.root.position.set(x, 0.92, z); root.add(c.root); c.pose(0, { sentado: true }); c.root.userData.c = c; }
  const theo = criar(THREE, kit, "theoElam"); theo.root.position.set(1.6, 0.92, -0.25); theo.root.rotation.y = -0.55; root.add(theo.root);
  luzCinema(THREE, root, { sol: 2.0, pos: [-6, 9, 8], hemi: 1.1, contra: 0.7, corSol: 0xfff2dc });
  let C0 = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    const tt = t - C0.inicio, ri = sm(kit, 0.9, 1.2, tt);
    if (modo === "recusa") {
      // (24/dez) o Elam fala de Deus pro Theo (mão explicando); o Theo balança a cabeça, cruza os braços, levanta e vai embora
      const d = Math.max(3, C0.fim - C0.inicio), u = kit.clamp01(tt / d);
      const nega = sm(kit, 0.3, 0.38, u) * (1 - sm(kit, 0.58, 0.64, u)), cruza = sm(kit, 0.36, 0.46, u) * (1 - sm(kit, 0.6, 0.66, u));
      const lev = sm(kit, 0.6, 0.74, u), anda = Math.max(0, (u - 0.74) / 0.26);
      theo.root.position.set(1.6 + 5.5 * anda, 0.92 * (1 - lev), -0.25 - 0.8 * lev);
      theo.root.rotation.y = -0.55 + (Math.PI / 2 + 0.55) * sm(kit, 0.68, 0.76, u);
      theo.pose(t, { sentado: 1 - lev, andar: anda > 0 ? 1 : 0, fase: tt * 1.2, lean: -0.08 * nega,
        bracos: cruza > 0.05 ? { lx: -1.3 * cruza, lz: 0.9 * cruza, le: 1.9 * cruza, rx: -1.3 * cruza, rz: -0.9 * cruza, re: 1.9 * cruza } : {},
        cabeca: { yaw: (lev > 0.5 ? 0 : 0.35) + nega * 0.45 * Math.sin(tt * 6.5), pitch: 0.05 }, expr: { smile: 0.1, bravo: 0.35 * nega } });
      const fala = 1 - sm(kit, 0.34, 0.42, u), triste = sm(kit, 0.62, 0.75, u);
      return { miguel: { visivel: true, pos: v3(-1.0, 0.92, -0.25), rot: [0, 0.55 - 0.25 * triste, 0], pose: { lean: 0.08 * fala - 0.04 * triste, bracos: { lx: -0.25, lz: -0.2, le: 0.3, rx: -0.8 * fala - 0.2 + 0.25 * fala * Math.sin(tt * 3.2), rz: 0.2, re: 0.5 * fala } }, olhar: { yaw: -0.55 + 0.4 * anda, pitch: 0.1 + 0.15 * triste } } };
    }
    // o Theo ri (corpo balança) e aponta de leve pro Elam
    theo.pose(t, { sentado: true, lean: -0.06 * ri + Math.sin(t * 14) * 0.04 * ri, bracos: { lx: 0.05, lz: 0.1, le: 0, rx: -1.2 * ri, rz: 0.25 * ri, re: 0.2 }, cabeca: { yaw: 0.2, pitch: -0.15 * ri }, expr: { smile: 1.0, fechados: 0.6 * ri, aberta: 0.7 * ri } });
    // o Elam de olhos fechados e mãos juntas (agradecendo); quando o Theo ri, abre os olhos sem graça
    const abre = sm(kit, 1.4, 1.7, tt);
    return { miguel: { visivel: true, pos: v3(-1.0, 0.92, -0.25), rot: [0, 0.15, 0], pose: { lean: 0.06, bracos: { lx: -0.95, lz: -0.32, le: 1.15, rx: -0.95, rz: 0.32, re: 1.15 } }, olhar: { yaw: -0.5 * abre, pitch: 0.25 * (1 - abre) }, fechaOlhos: 1 - abre } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim };
    if (modo === "recusa") { const d = fim - inicio; return [
      { inicio, fim: inicio + d * 0.55, fn: (tt, u) => ({ pos: v3(0.2 + 0.5 * u, 3.4, 9.8 - 1.2 * u), alvo: v3(0.3, 2.2, -0.2), fov: 46 }) },   // o Elam falando, o Theo balançando a cabeça
      { inicio: inicio + d * 0.55, fim, fn: (tt, u) => ({ pos: v3(1.5 + 2.0 * u, 3.4, 10.5 - 0.6 * u), alvo: v3(1.5 + 3.5 * u, 2.4, -0.6), fov: 48 }) } ]; }   // ele levanta e vai embora
    return [
    { inicio, fim, fn: (tt, u) => ({ pos: v3(0.3 + 0.3 * u, 3.6, 10.5 - 1.4 * u), alvo: v3(0.3, 2.1, -0.2), fov: 46 }) } ]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xe8e4dc, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- QUARTO DO THEO: sozinho, jogando; larga o controle e fica olhando o teto ----------
export function quartoTheo(THREE, kit, modo = "todo") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "madeira", [8, 8], { corTex: "#7a5a40" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  root.add(em(rb(16, 7, 0.3, 0x3a4a6a, 0.05), 0, 3.5, -4)); root.add(em(rb(0.3, 7, 12, 0x34445f, 0.05), -6, 3.5, 1));
  // cama atrás dele, TV na frente (a luz azul da tela no rosto)
  root.add(em(rb(5, 1.2, 3, 0x2a3a5a, 0.2), 0.5, 0.6, -2.4)); root.add(em(rb(5.1, 0.4, 3.1, 0xd8453a, 0.15), 0.5, 1.35, -2.4)); root.add(em(rb(1.6, 0.6, 0.9, 0xf2f2f2, 0.2), -1.2, 1.7, -3.3));
  root.add(em(rb(0.9, 1.2, 0.6, 0x6a4a3a, 0.08), 4.2, 0.6, -3)); root.add(em(rb(0.6, 0.5, 0.6, 0xffe0a0, 0.15, { emissive: 0xffc880, emissiveIntensity: 0.6 }), 4.2, 1.5, -3));
  for (const [x, y, c] of [[-2, 4.4, 0xd84a3a], [-0.4, 4.8, 0x3a8ad8], [1.4, 4.3, 0xf2c040]]) root.add(em(rb(1.0, 1.3, 0.05, c, 0.03), x, y, -3.83));   // pôsteres
  const tela = new THREE.PointLight(0x7ab8ff, 3.0, 10, 1.4); tela.position.set(0.4, 2.0, 4); root.add(tela);
  root.add(new THREE.HemisphereLight(0xa0b0e0, 0x4a4a5a, 1.2)); const fq = new THREE.PointLight(0xffe0c0, 2.2, 10, 1.3); fq.position.set(-1.5, 3.2, 4.5); root.add(fq);
  const lua = new THREE.DirectionalLight(0xc8d8ff, 0.8); lua.position.set(-4, 8, 5); root.add(lua);
  const theo = criar(THREE, kit, "theoElam"); theo.root.position.set(0.4, 0.02, 0.2); root.add(theo.root);
  const ctrl = em(rb(0.5, 0.12, 0.3, 0x1a1a1e, 0.05), 0, 0, 0); root.add(ctrl);
  let C0 = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio, dur0 = Math.max(2, C0.fim - C0.inicio), dur = modo === "jogando" ? 99 : modo === "teto" ? 1.2 : dur0, larga = sm(kit, dur * 0.35, dur * 0.35 + 0.5, tt), olha = sm(kit, dur * 0.4, dur * 0.4 + 0.6, tt);
    tela.intensity = 3.0 + Math.sin(t * 9) * 0.5 * (1 - larga);
    theo.pose(t, { sentado: true, lean: 0.12 - 0.3 * olha, bracos: { lx: -0.9 * (1 - larga) - 0.1, lz: -0.3 * (1 - larga) + 0.15, le: (1.0 + Math.sin(t * 13) * 0.08) * (1 - larga), rx: -0.9 * (1 - larga) - 0.1, rz: 0.3 * (1 - larga) - 0.15, re: (1.0 + Math.sin(t * 11 + 1) * 0.08) * (1 - larga) }, cabeca: { yaw: 0.12 * Math.sin(t * 2.3) * (1 - larga) + 0.25 * olha * Math.sin(t * 0.9), pitch: -0.65 * olha }, expr: { smile: 0.25 * (1 - olha), triste: 0.6 * olha } });
    theo.root.updateMatrixWorld(true);
    const bE = theo.bracos.find((b) => b.lado === 1), bD = theo.bracos.find((b) => b.lado === -1);
    if (larga < 0.5) { const m = bE.segura.getWorldPosition(v3(0, 0, 0)).add(bD.segura.getWorldPosition(v3(0, 0, 0))).multiplyScalar(0.5); ctrl.position.copy(root.worldToLocal(m)); }
    else { const q = sm(kit, dur * 0.35 + 0.25, dur * 0.35 + 0.7, tt); const m = bE.segura.getWorldPosition(v3(0, 0, 0)).add(bD.segura.getWorldPosition(v3(0, 0, 0))).multiplyScalar(0.5); ctrl.position.copy(root.worldToLocal(m)).lerp(v3(1.4, 0.08, 1.2), q); ctrl.rotation.set(q * 1.2, q * 2.0, 0); }   // o controle CAI no chão
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim };
    if (modo === "jogando") return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(2.6 - 2.2 * u, 2.6 + 0.6 * u, 8.6 - 2.6 * u), alvo: v3(0.4, 1.7, -0.2), fov: 44 }) }];
    if (modo === "teto") { const b2 = inicio + 1.4; return [{ inicio, fim: b2, fn: (tt, u) => ({ pos: v3(2.8 - 0.3 * u, 1.6, 5.0 - 0.4 * u), alvo: v3(1.0, 0.8, 0.6), fov: 44 }) },
      { inicio: b2, fim, fn: (tt, u) => ({ pos: v3(-1.0 + 2.6 * u, 1.1 + 0.5 * u, 6.8 - 1.8 * u), alvo: v3(0.4, 2.0, -0.4), fov: 46 }) }]; }
    const d = fim - inicio, a = inicio + d * 0.35, b = inicio + d * 0.58; return [
    { inicio, fim: a, fn: (tt, u) => ({ pos: v3(2.6 - 2.2 * u, 2.6 + 0.6 * u, 8.6 - 2.6 * u), alvo: v3(0.4, 1.7, -0.2), fov: 44 }) },          // jogando, a luz da TV piscando
    { inicio: a, fim: b, fn: (tt, u) => ({ pos: v3(2.8 - 0.3 * u, 1.6, 5.0 - 0.4 * u), alvo: v3(1.0, 0.8, 0.6), fov: 44 }) },         // larga o controle, que cai no chão
    { inicio: b, fim, fn: (tt, u) => ({ pos: v3(-1.0 + 2.6 * u, 1.1 + 0.5 * u, 6.8 - 1.8 * u), alvo: v3(0.4, 2.0, -0.4), fov: 46 }) } ]; }     // de baixo: ele olhando o teto
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x1a2238, densidade: 0.01 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- MORRO SOBRE A CIDADE (bíblica): Jesus olha a cidade e chora; a galinha junta os pintinhos ----------
export function cidadeChora(THREE, kit, modo = "todo") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  ceuSol(THREE, root, { baixo: [0.98, 0.84, 0.66], alto: [0.42, 0.6, 0.9], sol: [0.5, 0.25, -0.8], corSol: [1.0, 0.86, 0.6] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "areia", [40, 40], { corTex: "#c8ae78" })); chao.rotation.x = -Math.PI / 2; chao.position.y = -9; root.add(chao);
  const morro = new THREE.Mesh(new THREE.SphereGeometry(14, 32, 16), matTex(THREE, "grama", [10, 10], { corTex: "#9aa860" })); morro.scale.y = 0.65; morro.position.set(0, -9, 0); root.add(morro);
  // a cidade lá embaixo: casas de pedra clara, muralha e o templo
  const r = kit.rng(15); const cidade = new THREE.Group(); cidade.position.set(0, -9, -34); root.add(cidade); const aves = passaros(THREE, kit, root, { n: 6, y: 6, z: -22, dur: 16 }); root.children.slice(-6).forEach((o) => o.traverse((m) => { m.castShadow = false; }));
  for (let i = 0; i < 90; i++) { const w = 1.4 + r() * 1.8, h = 1.2 + r() * 2.2; cidade.add(em(rb(w, h, w, [0xe8d8b8, 0xd8c49c, 0xf0e2c4][i % 3], 0.05), -22 + r() * 44, h / 2, -10 + r() * 18)); }
  cidade.add(em(rb(48, 3.2, 1.2, 0xc8b088, 0.05), 0, 1.6, 9)); cidade.add(em(rb(9, 6, 7, 0xf4ead2, 0.06), 2, 3, -4)); cidade.add(em(rb(4, 2.4, 4, 0xe8c860, 0.1), 2, 7.2, -4));
  // Jesus no alto do morro, de lado pra cidade
  const jesus = criar(THREE, kit, "jesusElam"); jesus.root.position.set(0.6, -0.2, 2.0); jesus.root.rotation.y = Math.PI * 0.95; root.add(jesus.root);
  // a galinha e os pintinhos no caminho de terra (perto da câmera, plano de baixo)
  const gal = new THREE.Group(); gal.position.set(-3.2, -0.4, 6.2); root.add(gal);
  const corpo = em(bola(0.9, 0.75, 1.1, 0xb8773a), 0, 0.75, 0); gal.add(corpo); gal.add(em(bola(0.42, 0.42, 0.42, 0xb8773a), 0, 1.45, 0.75));
  gal.add(em(bola(0.12, 0.16, 0.14, 0xd8342a), 0, 1.85, 0.8)); gal.add(em(bola(0.1, 0.08, 0.16, 0xf2c040), 0, 1.45, 1.15));
  const asas = [-1, 1].map((s) => { const a = em(bola(0.18, 0.6, 0.9, 0x9a5e2a), s * 0.82, 0.85, -0.05); gal.add(a); return a; });
  const pint = []; for (let i = 0; i < 5; i++) { const p = em(bola(0.24, 0.22, 0.26, 0xf6d84a), 0, 0.22, 0); gal.add(p); pint.push({ p, a: (i / 5) * Math.PI * 2, d: 1.6 + (i % 2) * 0.4 }); }
  luzCinema(THREE, root, { sol: 2.0, pos: [6, 8, -6], hemi: 1.0, contra: 1.0, corSol: 0xffd8a0 });
  const fill = new THREE.PointLight(0xffe0c0, 2.6, 10, 1.2); fill.position.set(-0.5, 3.0, -1.0); root.add(fill);
  let C0 = { inicio: 0, fim: 9 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tg = M.galinha ?? C0.inicio + (C0.fim - C0.inicio) * 0.45;
    aves.atualizar(t);
    jesus.pose(t, { lean: 0.04 + 0.03 * Math.sin(t * 0.6), bracos: { lx: 0.05, lz: 0.12, le: 0.1, rx: 0.05 - 0.4 * sm(kit, C0.inicio + 4, C0.inicio + 5, t), rz: -0.12, re: 0.1 + 0.9 * sm(kit, C0.inicio + 4, C0.inicio + 5, t) }, cabeca: { yaw: 0.3 * Math.sin(t * 0.35), pitch: 0.18 }, expr: { smile: 0.05, triste: 0.8, lagrima: 1 } });
    // os pintinhos correm pra debaixo das asas
    const j = sm(kit, tg + 0.2, tg + 1.6, t), ab = sm(kit, tg, tg + 0.4, t) * (1 - 0.6 * sm(kit, tg + 1.4, tg + 2.0, t));
    asas.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * 0.7 * ab; });
    pint.forEach((q, i) => { const d = q.d * (1 - j) + 0.35 * j, a = q.a + Math.sin(t * 2 + i) * 0.2 * (1 - j); q.p.position.set(Math.cos(a) * d, 0.22 + Math.abs(Math.sin(t * 9 + i)) * 0.08 * (1 - j), Math.sin(a) * d * 0.8); q.p.visible = j < 0.97 || i < 2; });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const tg = M.galinha ?? inicio + (fim - inicio) * 0.45;
    if (modo === "cidade1") return [
      { inicio, fim: inicio + (fim - inicio) * 0.35, fn: (tt, u) => ({ pos: v3(3.2 - 0.8 * u, 4.0, 10.5 - 1.0 * u), alvo: v3(0.4, 1.2, -6 - 6 * u), fov: 48 }) },
      { inicio: inicio + (fim - inicio) * 0.35, fim, fn: (tt, u) => ({ pos: v3(-1.8 + 0.5 * u, 3.2, -5.2 + 0.4 * u), alvo: v3(0.6, 2.1, 2.0), fov: 44 }) } ];   // Jesus e a cidade; o rosto dEle chorando
    if (modo === "cidade2") return [
      { inicio, fim: Math.max(inicio + 1.5, tg - 0.2), fn: (tt, u) => ({ pos: v3(-6.0 + 2.0 * u, 5.0 - 1.0 * u, 11.0 - 2.0 * u), alvo: v3(1.5, 1.2, -4), fov: 50 }) },   // Ele fala com a cidade
      { inicio: Math.max(inicio + 1.5, tg - 0.2), fim, fn: (tt, u) => ({ pos: v3(-1.4 - 0.6 * u, 2.4, 13.2 - 0.8 * u), alvo: v3(-3.2, 0.6, 6.2), fov: 42 }) } ];   // a galinha junta os pintinhos
    return [
      { inicio, fim: inicio + 2.6, fn: (tt, u) => ({ pos: v3(3.2 - 0.8 * u, 4.0, 10.5 - 1.0 * u), alvo: v3(0.4, 1.2, -6 - 6 * u), fov: 48 }) },        // Jesus e a cidade lá embaixo
      { inicio: inicio + 2.6, fim: tg - 0.2, fn: (tt, u) => ({ pos: v3(-1.8 + 0.5 * u, 3.2, -5.2 + 0.4 * u), alvo: v3(0.6, 2.1, 2.0), fov: 44 }) },      // o rosto dEle, chorando
      { inicio: tg - 0.2, fim: Math.min(fim, tg + 3.6), fn: (tt, u) => ({ pos: v3(-1.4 - 0.6 * u, 2.4, 13.2 - 0.8 * u), alvo: v3(-3.2, 0.6, 6.2), fov: 42 }) },   // a galinha junta os pintinhos
      { inicio: Math.min(fim, tg + 3.6), fim, fn: (tt, u) => ({ pos: v3(-6.0 + 4.0 * u, 6.0 - 2.0 * u, 11.0 - 3.5 * u), alvo: v3(2.5, 1.0, -6), fov: 50 }) },          // o morro, Jesus e a cidade lá embaixo (Ele não força ninguém)
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf0dcb8, densidade: 0.006 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- O THEO BEBÊ no colo da mãe (Eu fiz o Theo porque amo ele) ----------
export function theoBebe(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), matTex(THREE, "madeira", [8, 8], { corTex: "#b08a60" })); piso.rotation.x = -Math.PI / 2; root.add(piso);
  root.add(em(rb(16, 7, 0.3, 0xf2e6d0, 0.05), 0, 3.5, -4));
  root.add(em(rb(3.2, 3.0, 0.1, 0xfff2c8, 0.04, { emissive: 0xffe0a0, emissiveIntensity: 0.9 }), 2.6, 3.6, -3.82));   // janela com sol
  root.add(em(rb(3.6, 1.0, 1.6, 0xd8a890, 0.2), -0.6, 0.5, -2.6)); root.add(em(rb(3.6, 1.6, 0.4, 0xc8987e, 0.15), -0.6, 1.6, -3.3));   // sofá
  root.add(new THREE.HemisphereLight(0xfff2dc, 0x8a7a6a, 1.3));
  const sol = new THREE.DirectionalLight(0xffe0b0, 2.2); sol.position.set(5, 7, 3); root.add(sol);
  const raio = new THREE.PointLight(0xffe8c0, 3.0, 9, 1.3); raio.position.set(1.0, 3.4, 1.6); root.add(raio);
  const mae = criar(THREE, kit, "maeTheo"); mae.root.position.set(-0.6, 0.95, -2.5); root.add(mae.root);
  // (25/dez, usuário) o Theo BEBÊ de verdade: o rosto do Theo menor, cabelo curtinho, mesma cor de pele, no colo da mãe
  const bebe = criar(THREE, kit, "theoBebe"); root.add(bebe.root); bebe.root.scale.multiplyScalar(0.62);   // bem menor que a mãe
  const manta = em(bola(0.42, 0.22, 0.34, 0xbfe0f8), 0, 0, 0); root.add(manta);   // mantinha azul no colo
  const brilhos = []; for (let i = 0; i < 18; i++) { const b = em(bola(0.04, 0.04, 0.04, 0xfff0b0, { emissive: 0xffe080, emissiveIntensity: 1.5 }), 0, 0, 0); root.add(b); brilhos.push(b); }
  const caixa = new THREE.Box3(), cab = v3(0, 0, 0);
  let C0 = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio, nin = Math.sin(t * 2.0) * 0.06;
    mae.pose(t, { sentado: true, lean: 0.12, bracos: { lx: -0.45, lz: -0.25, le: 1.0, rx: -0.45, rz: 0.25, re: 1.0 }, cabeca: { yaw: 0.05 * Math.sin(t * 0.8), pitch: 0.45 }, expr: { smile: 1 } });
    mae.root.updateMatrixWorld(true);
    const bE = mae.bracos.find((b) => b.lado === 1), bD = mae.bracos.find((b) => b.lado === -1);
    const m = root.worldToLocal(bE.segura.getWorldPosition(v3(0, 0, 0)).add(bD.segura.getWorldPosition(v3(0, 0, 0))).multiplyScalar(0.5));
    // sentadinho no colo, de frente, balançando de leve (a mãe nina)
    bebe.root.position.copy(m).add(v3(0, -0.95, 0.5)); bebe.root.rotation.set(0, 0.15 * Math.sin(t * 0.7), nin);
    const olhaMae = Math.max(0, Math.sin(tt * 0.9 - 1.2));   // de vez em quando olha pra cima, pra mãe
    const tchau = Math.max(0, Math.sin(tt * 3.2)) * (tt > 1.5 ? 1 : 0);
    bebe.pose(t, { sentado: true, bracos: { lx: -0.6 - 0.9 * tchau, lz: 0.35, le: 0.9, rx: -0.5, rz: -0.3, re: 1.0 }, cabeca: { yaw: 0.15 * Math.sin(t * 1.1), pitch: -0.35 * olhaMae + 0.05 }, expr: { smile: 0.7 + 0.3 * tchau, aberta: 0.35 * tchau } });
    manta.position.copy(bebe.root.position).add(v3(0, 0.02, 0.05));
    bebe.root.updateMatrixWorld(true); caixa.setFromObject(bebe.root); caixa.getCenter(cab); cab.y = caixa.max.y - (caixa.max.y - caixa.min.y) * 0.28;
    brilhos.forEach((b, i) => { const a = t * 0.6 + i * 0.35; b.position.set(cab.x + Math.cos(a) * (0.7 + (i % 3) * 0.2), cab.y + Math.sin(t * 1.3 + i) * 0.35, cab.z + Math.sin(a) * 0.5); });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; const d = fim - inicio, T = inicio + d * 0.45; return [
    // 1) a mãe com ele no colo
    { inicio, fim: T, fn: (tt, u) => ({ pos: v3(0.6 - 0.4 * u, 2.6, 7.4 - 1.0 * u), alvo: v3(-0.6, 2.0, -2.3), fov: 44 }) },
    // 2) perto do rostinho dele, ainda no colo da mãe
    { inicio: T, fim, fn: (tt, u) => ({ pos: v3(cab.x + 0.5 - 0.3 * u, cab.y + 0.4, cab.z + 4.4 - 0.7 * u), alvo: v3(cab.x, cab.y + 0.15, cab.z), fov: 42 }) } ]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf6ead8, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- O THEO voltando sozinho pra casa no fim da tarde (a história dele ainda não acabou) ----------
export function theoRua(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  ceuSol(THREE, root, { baixo: [1.0, 0.8, 0.6], alto: [0.5, 0.55, 0.85], sol: [-0.3, 0.12, -0.9], corSol: [1.0, 0.8, 0.55] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "grama", [40, 40], { corTex: "#7a9a4a" })); chao.rotation.x = -Math.PI / 2; root.add(chao);
  const calc = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 200), matTex(THREE, "pedra", [1, 60], { corTex: "#c8c4bc" })); calc.rotation.x = -Math.PI / 2; calc.position.set(0, 0.02, 0); root.add(calc);
  const r = kit.rng(9);
  for (let i = 0; i < 12; i++) { const z = -i * 8; for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * (5 + r() * 3), 0, z - r() * 3); root.add(g);
    g.add(em(rb(0.5, 2.4, 0.5, 0x7a5030, 0.1), 0, 1.2, 0)); g.add(em(bola(1.8, 1.6, 1.8, [0x5aa845, 0x4f9a3c, 0xd89a3a][i % 3]), 0, 3.0, 0)); } }
  for (let i = 0; i < 4; i++) root.add(em(rb(5, 3.2, 4, [0xe8d8b8, 0xd8a890, 0xc8d8e8, 0xf0e0c8][i], 0.1), 11, 1.6, -6 - i * 12));
  const folhas = []; for (let i = 0; i < 14; i++) { const f = em(rb(0.16, 0.03, 0.12, [0xd89a3a, 0xc8642a, 0xe8b84a][i % 3], 0.02), 0, 0, 0); root.add(f); folhas.push({ f, s: r() * 10, x: -3 + r() * 6 }); }
  luzCinema(THREE, root, { sol: 2.2, pos: [-6, 6, -10], hemi: 1.0, contra: 1.2, corSol: 0xffc890 });
  const fill = new THREE.PointLight(0xffd8b0, 2.0, 10, 1.3); root.add(fill);
  const theo = criar(THREE, kit, "theoElam"); root.add(theo.root);
  let C0 = { inicio: 0, fim: 8 };
  const zT = (tt, dur) => { const t1 = dur * 0.62; return -3.2 * Math.min(tt, t1) - 0.6 * Math.max(0, tt - t1); };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio, dur = Math.max(2, C0.fim - C0.inicio), u = kit.clamp01(tt / dur), olha = sm(kit, 0.6, 0.72, u);
    const z = zT(tt, dur); theo.root.position.set(0, 0, z); theo.root.rotation.y = Math.PI;
    theo.pose(t, { andar: olha > 0.7 ? 0.15 : 1, fase: tt * 1.6, lean: 0.08, cabeca: { yaw: 0, pitch: 0.25 - 0.75 * olha }, expr: { smile: 0.05, triste: 0.4 } });
    fill.position.set(0.8, 3.0, z + 3.5);
    folhas.forEach((q) => { const k = ((tt * 0.35 + q.s) % 1); q.f.position.set(q.x + Math.sin(k * 9) * 0.6, 5 - 5 * k, z - 2 + q.s * 0.3); q.f.rotation.set(k * 9, k * 7, 0); });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; return [
    { inicio, fim: inicio + (fim - inicio) * 0.55, fn: (tt) => { const z = zT(tt - inicio, fim - inicio); return { pos: v3(-2.4, 2.6, z + 6.5), alvo: v3(0, 1.6, z), fov: 46 }; } },
    { inicio: inicio + (fim - inicio) * 0.55, fim, fn: (tt, u) => { const z = zT(tt - inicio, fim - inicio); return { pos: v3(1.4, 1.8, z - 5.5 + 0.6 * u), alvo: v3(0, 2.4, z), fov: 44 }; } },   // de frente: ele para e olha pro céu
  ]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf0c8a0, densidade: 0.008 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
