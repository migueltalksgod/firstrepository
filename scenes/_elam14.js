// ELAM 14 "If God knows everything, why pray?" (24/dez/2026).
// A conversa é no QUARTO do Elam à noite (scenes/elam-quarto.js). Cenas novas deste arquivo:
//   cozinhaNoite("telefone") : a mãe na mesa da cozinha à noite, celular no ouvido e a mão na testa; em cima da mesa a conta
//                              "RENT DUE" (aparece inteira e legível em "rent"); o Elam espia da porta do corredor
//   cozinhaNoite("respira")  : a mãe desliga, encosta na cadeira, fecha os olhos e respira fundo; uma luz quente vai chegando
//   portaCasa                : de tarde, a porta da frente abre ("school"), o Elam entra com a mochila na mão e grita "I'm home!"
//                              ("yell"); a mãe na pia da cozinha ouve a porta ("heard") e vem enxugando as mãos ("come")
//   estradaCego(modo)        : estrada de terra; o cego sentado na pedra grita, Jesus para no meio do povo ("stopped") e chega
//                              perto ("close") | "cura": Jesus toca os olhos ("healed") | "rosto": o que o cego viu primeiro
//                              (visão dele: luz abrindo e Jesus olhando pra ele), "far away" (de longe) e "face" (cara a cara)
// Marcos ([acao: nome @Palavra]): aluguel | abre, grita, ouve, vem | para, perto | cura | longe, cara
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ceuSol, luzCinema, passaros, arvoreLisa, vagalumes, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";
import { mochila } from "./_elam15.js";

const sm = (kit, a, b, t) => kit.smooth(a, b, t);
// Elam EM PÉ: coxa e canela retas pra baixo; andando, as pernas alternam (passo completo)
const PE = (andar, t) => { const a = andar ? Math.sin(t * 4.2) * 0.45 : 0;
  return [{ coxa: Math.PI / 2 + a, joelho: -Math.PI / 2 - Math.max(0, -a) * 0.6 }, { coxa: Math.PI / 2 - a, joelho: -Math.PI / 2 - Math.max(0, a) * 0.6 }]; };
const ALT_PE = 1.25;

// papel com texto (canvas), legível
function papel(THREE, linhas, { w = 0.9, h = 1.15, cor = "#fbf8f0", tinta = "#2a2a3a", destaque = "#c8302a" } = {}) {
  const c = document.createElement("canvas"); c.width = 512; c.height = Math.round(512 * h / w);
  const g = c.getContext("2d"); g.fillStyle = cor; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = destaque; g.fillRect(0, 0, c.width, 70);
  g.fillStyle = "#ffffff"; g.font = "bold 46px Arial"; g.textAlign = "center"; g.fillText(linhas[0], c.width / 2, 50);
  g.fillStyle = tinta; g.textAlign = "left";
  linhas.slice(1).forEach((l, i) => { g.font = (i === linhas.length - 2 ? "bold 52px Arial" : "36px Arial"); g.fillText(l, 40, 150 + i * 80); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 }));
  m.receiveShadow = true; return m;
}

// ---------- a COZINHA à noite ----------
export function cozinhaNoite(THREE, kit, modo = "telefone") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), matTex(THREE, "pedra", [10, 8], { corTex: "#c8b8a0" })); piso.rotation.x = -Math.PI / 2; piso.position.z = 2; piso.receiveShadow = true; root.add(piso);
  const matP = matTex(THREE, "reboco", [5, 3], { corTex: "#d8c8a8" });
  const parede = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matP); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); };
  parede(18, 7, 0, 3.5, -3.2, 0); parede(16, 7, 6.5, 3.5, 3, -Math.PI / 2);
  // armários, pia, geladeira no fundo
  root.add(em(rb(7, 1.9, 1.1, 0x8aa8a0, 0.06), 1.5, 0.95, -2.6)); root.add(em(rb(7.1, 0.12, 1.2, 0xe8e2d8, 0.03), 1.5, 1.95, -2.6));
  root.add(em(rb(7, 1.4, 0.7, 0x8aa8a0, 0.06), 1.5, 4.3, -2.85));
  for (let i = 0; i < 4; i++) root.add(em(rb(0.06, 0.06, 0.25, 0xc8c0b0, 0.02), -1.2 + i * 1.8, 1.4, -2.02));
  root.add(em(rb(1.3, 3.6, 1.2, 0xeeeeea, 0.12), 5.4, 1.8, -2.4));
  // janela com noite azul
  root.add(em(rb(2.4, 1.6, 0.06, 0x18224a, 0.02, { emissive: 0x1a2a6a, emissiveIntensity: 0.55 }), 1.5, 3.1, -3.15));
  root.add(em(rb(2.6, 0.12, 0.12, 0xf2ede2, 0.02), 1.5, 2.25, -3.1));
  // mesa e cadeiras
  root.add(em(rb(3.0, 0.14, 1.9, 0xa87a4e, 0.05), 0.4, 1.45, 0.0));
  for (const [x, z] of [[-0.9, -0.75], [1.7, -0.75], [-0.9, 0.75], [1.7, 0.75]]) root.add(em(rb(0.14, 1.4, 0.14, 0x7a5232, 0.03), x, 0.7, z));
  const cadeira = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    g.add(em(rb(1.1, 0.12, 1.0, 0x8a5a36, 0.04), 0, 0.92, 0)); g.add(em(rb(1.1, 1.3, 0.12, 0x8a5a36, 0.04), 0, 1.6, -0.48));
    for (const [a, b] of [[-0.45, -0.4], [0.45, -0.4], [-0.45, 0.4], [0.45, 0.4]]) g.add(em(rb(0.1, 0.9, 0.1, 0x6a4428, 0.02), a, 0.45, b)); return g; };
  cadeira(0.4, -1.55, 0); cadeira(2.6, 0.2, -Math.PI / 2);
  // conta do aluguel e envelope em cima da mesa, uma xícara
  const conta = papel(THREE, ["RENT DUE", "Apartment 4B", "December", "$1,450"]); conta.rotation.x = -Math.PI / 2; conta.rotation.z = 0.12; conta.position.set(0.55, 1.53, 0.25); root.add(conta);
  const env = em(rb(0.8, 0.02, 0.5, 0xf2e8d0, 0.01), -0.45, 1.53, 0.35, 0, 0.4, 0); root.add(env);
  root.add(em(cil(0.14, 0.16, 0.22, 0xf2f0ea), 1.35, 1.63, -0.25));
  // lâmpada pendente
  root.add(em(cil(0.02, 0.02, 2.2, 0x3a3a3a), 0.4, 5.9, 0)); const cup = em(cil(0.6, 0.25, 0.4, 0xfff0c8, { emissive: 0xffc870, emissiveIntensity: 1.0 }), 0.4, 4.7, 0); root.add(cup);
  // porta do corredor à esquerda (de onde o Elam espia), com luz do corredor
  root.add(em(rb(0.25, 4.3, 0.2, 0xf2ede2, 0.02), -4.2, 2.15, 1.0)); root.add(em(rb(0.25, 4.3, 0.2, 0xf2ede2, 0.02), -4.2, 2.15, 3.2));
  root.add(em(rb(0.25, 0.2, 2.4, 0xf2ede2, 0.02), -4.2, 4.3, 2.1));
  root.add(em(rb(0.2, 7, 4.2, 0xd8c8a8, 0.02), -4.25, 3.5, -1.1)); root.add(em(rb(0.2, 7, 6, 0xd8c8a8, 0.02), -4.25, 3.5, 6.3)); root.add(em(rb(0.2, 2.7, 2.2, 0xd8c8a8, 0.02), -4.25, 5.65, 2.1));
  const corr = new THREE.PointLight(0xffc880, 2.5, 8, 1.4); corr.position.set(-6.0, 3.2, 2.1); root.add(corr);
  const luzElam = new THREE.PointLight(0xffd8b0, 2.6, 6, 1.5); luzElam.position.set(-2.2, 3.4, 4.2); root.add(luzElam);

  const mae = criar(THREE, kit, "mamaeElam"); mae.root.position.set(0.4, 0.95, -1.5); root.add(mae.root);
  const bE = mae.bracos.find((b) => b.lado === 1), bD = mae.bracos.find((b) => b.lado === -1);
  const cel = em(rb(0.2, 0.4, 0.05, 0x1e1e2a, 0.04), 0, 0, 0.12); cel.add(em(rb(0.16, 0.33, 0.01, 0x4a6aa8, 0.02, { emissive: 0x3a5aa0, emissiveIntensity: 0.8 }), 0, 0, 0.03)); bD.segura.add(cel);
  const celMesa = em(rb(0.22, 0.03, 0.42, 0x1e1e2a, 0.03), 1.0, 1.54, 0.1, 0, -0.3, 0); root.add(celMesa); celMesa.visible = false;

  const hemi = new THREE.HemisphereLight(0x8a9ad8, 0x3a2a2a, 0.75); root.add(hemi);
  const lamp = new THREE.PointLight(0xffc880, 9, 9, 1.4); lamp.position.set(0.4, 4.2, 0.2); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); root.add(lamp);
  const rosto = new THREE.PointLight(0xffd8b0, 2.4, 7, 1.6); rosto.position.set(0.8, 3.0, 2.4); root.add(rosto);
  const paz = new THREE.PointLight(0xffe6b0, 0, 6, 1.4); paz.position.set(0.4, 3.4, 0.6); root.add(paz);
  const poeira = vagalumes(THREE, kit, root, { n: 16, centro: [0.4, 3.2, -0.4], raio: [2.0, 1.0, 1.2], cor: 0xffe8b8, tam: 0.016, semente: 41 });

  let C0 = { inicio: 0, fim: 10 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, dur = Math.max(2, C0.fim - C0.inicio);
    poeira.atualizar?.(t);
    if (modo === "telefone") {
      // celular no ouvido direito, a mão esquerda na testa; balança a cabeça devagar, preocupada
      const ta = M.aluguel ?? C0.inicio + dur * 0.35, olha = sm(kit, ta - 0.3, ta + 0.4, t) * (1 - sm(kit, ta + 2.6, ta + 3.2, t));
      mae.pose(t, { sentado: true, lean: 0.12 + 0.12 * olha, bracos: { lx: -1.7 + 0.9 * olha, lz: -0.3, le: 2.2 - 1.2 * olha, rx: -1.5, rz: 0.55, re: 2.3 }, cabeca: { yaw: 0.15 * Math.sin(t * 0.9), pitch: 0.1 + 0.45 * olha }, expr: { smile: 0, triste: 0.75 } });
      cel.visible = true; celMesa.visible = false;
      // o Elam espia na porta do corredor (em pé, metade do corpo atrás do batente)
      const recua = sm(kit, C0.fim - 1.6, C0.fim - 0.2, t);
      // (24/dez) ele ANDA de costas (passos de verdade, não desliza): pernas alternando no sentido contrário + sobe/desce a cada passo
      const anda = recua > 0.01 && recua < 0.99, fp = (t - (C0.fim - 1.6)) * 1.3;
      return { miguel: { visivel: true, pos: v3(-3.85 - 1.0 * recua, ALT_PE + (anda ? Math.abs(Math.sin(fp * 4.2)) * 0.05 : 0), 2.1), rot: [0, 1.15, 0], pose: { pernas: PE(anda, -fp), lean: 0.05 - 0.06 * (anda ? 1 : 0), bracos: { lx: -0.9, lz: 0.2, le: 0.4, rx: 0.05, rz: -0.1, re: 0.1 } }, olhar: { yaw: 0.15, pitch: -0.1 } } };
    }
    // "respira": desliga e larga o celular na mesa, encosta, fecha os olhos e respira fundo; a luz quente chega
    const k1 = sm(kit, 0.3, 1.3, tt), k2 = sm(kit, 1.3, 2.4, tt), resp = Math.sin(Math.max(0, tt - 2.4) * 1.3) * 0.5 + 0.5;
    mae.pose(t, { sentado: true, lean: 0.12 - 0.28 * k2, bracos: k1 < 1 ? { lx: -0.4, lz: -0.2, le: 0.9, rx: -1.5 + 0.9 * k1, rz: 0.55 - 0.35 * k1, re: 2.3 - 1.6 * k1 } : { lx: -0.4, lz: -0.2, le: 0.9, rx: -0.6, rz: 0.2, re: 0.7 }, cabeca: { yaw: 0, pitch: 0.2 - 0.45 * k2 }, expr: { smile: 0.35 * k2, triste: 0.6 * (1 - k2), fechados: k2 }, squash: 0.025 * resp * k2 });
    cel.visible = k1 < 0.95; celMesa.visible = k1 >= 0.95;
    paz.intensity = 4.5 * sm(kit, 2.0, 4.5, tt); lamp.intensity = 9 + 2 * sm(kit, 2.0, 4.5, tt);
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const dur = fim - inicio;
    if (modo === "respira") return [
      { inicio, fim, fn: (tt, u) => ({ pos: v3(2.4 - 0.6 * u, 3.3, 7.2 - 1.2 * u), alvo: v3(0.4, 2.7, -1.4), fov: 44 }) } ];
    const ta = M.aluguel ?? inicio + dur * 0.35;
    return [
      { inicio, fim: ta - 0.2, fn: (tt, u) => ({ pos: v3(3.6 - 0.5 * u, 3.6, 7.4 - 0.8 * u), alvo: v3(-0.4, 2.5, -0.6), fov: 48 }) },          // por trás do Elam, da porta: a mãe ao telefone
      { inicio: ta - 0.2, fim: ta + 2.4, fn: (tt, u) => ({ pos: v3(0.75, 3.35 - 0.15 * u, 1.55 - 0.1 * u), alvo: v3(0.55, 1.5, 0.15), fov: 42 }) }, // a conta "RENT DUE" inteira
      { inicio: ta + 2.4, fim: Math.max(ta + 2.5, fim - 2.6), fn: (tt, u) => ({ pos: v3(1.8 - 0.4 * u, 3.2, 6.6 - 0.8 * u), alvo: v3(0.4, 2.8, -1.4), fov: 44 }) }, // o rosto dela, preocupada
      { inicio: Math.max(ta + 2.5, fim - 2.6), fim, fn: (tt, u) => ({ pos: v3(0.2 - 0.4 * u, 3.0, 7.6 - 0.4 * u), alvo: v3(-3.9, 2.5, 2.1), fov: 46 }) }, // o Elam na porta, recuando
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x1a1a2a, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------- a PORTA DA FRENTE de tarde: "I'm home!" ----------
export function portaCasa(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola, cil } = pecas(THREE, kit);
  if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(26, 20), matTex(THREE, "madeira", [9, 7], { corTex: "#b08a60" })); piso.rotation.x = -Math.PI / 2; piso.position.z = 2; piso.receiveShadow = true; root.add(piso);
  const matP = matTex(THREE, "reboco", [5, 3], { corTex: "#e8d8bc" });
  const pl = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matP); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); };
  // parede do fundo com a PORTA DA FRENTE (vão em x -2.6..-0.6), lá fora a rua ensolarada
  const PX0 = -2.6, PX1 = -0.6, PH = 4.4, PZ = -3.0;
  root.add(em(rb(PX0 + 7, 7, 0.25, 0xe8d8bc, 0.02), (PX0 - 7) / 2, 3.5, PZ)); root.add(em(rb(9 - PX1, 7, 0.25, 0xe8d8bc, 0.02), (PX1 + 9) / 2, 3.5, PZ));
  root.add(em(rb(PX1 - PX0, 7 - PH, 0.25, 0xe8d8bc, 0.02), (PX0 + PX1) / 2, (7 + PH) / 2, PZ));
  for (const x of [PX0, PX1]) root.add(em(rb(0.16, PH, 0.32, 0xf6f2ea, 0.03), x, PH / 2, PZ));
  const fora = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshBasicMaterial({ color: 0xfff2d0, fog: false })); fora.position.set(-1.6, 4, PZ - 3); root.add(fora);
  const gramaF = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshStandardMaterial({ color: 0x7ab85a, roughness: 1 })); gramaF.rotation.x = -Math.PI / 2; gramaF.position.set(-1.6, 0.01, PZ - 3); root.add(gramaF);
  const portaG = new THREE.Group(); portaG.position.set(PX0 + 0.08, 0, PZ + 0.05); root.add(portaG);
  portaG.add(em(rb(PX1 - PX0 - 0.16, PH - 0.08, 0.14, 0x3a6a8a, 0.04), (PX1 - PX0 - 0.16) / 2, PH / 2, 0));
  portaG.add(em(bola(0.1, 0.1, 0.1, 0xd8b050), PX1 - PX0 - 0.4, 2.1, 0.12));
  // parede direita com o vão da COZINHA (a mãe vem por ali), cabideiro, tapete, quadros
  pl(16, 7, 6.2, 3.5, 3, -Math.PI / 2);
  root.add(em(rb(30, 0.2, 22, 0xf4efe6, 0.02), 2, 7.0, 3));   /* teto (sem faixa preta em cima) */
  root.add(em(rb(3.0, 0.03, 1.8, 0xc8604a, 0.03), -1.6, 0.02, -1.2));
  root.add(em(cil(0.06, 0.06, 3.6, 0x6a4428), -4.2, 1.8, -2.4)); for (const a of [0, 2, 4]) root.add(em(bola(0.12, 0.12, 0.12, 0x6a4428), -4.2 + Math.cos(a) * 0.25, 3.5, -2.4 + Math.sin(a) * 0.25));
  root.add(em(rb(1.2, 1.6, 0.4, 0xd8a050, 0.2), -4.15, 2.4, -2.15));   // um casaco pendurado
  for (const [x, y, c] of [[1.6, 3.4, 0xa8c8e0], [3.2, 3.8, 0xe8c0a0]]) { root.add(em(rb(1.0, 0.8, 0.05, 0x6a4a2a, 0.02), x, y, PZ + 0.15)); root.add(em(rb(0.86, 0.66, 0.04, c, 0.02), x, y, PZ + 0.18)); }
  // a cozinha (à direita, pelo vão): pia e janela
  const COZ = 9.5;
  root.add(em(rb(0.2, 7, 4, 0xe8d8bc, 0.02), 6.2, 3.5, -1.0)); root.add(em(rb(0.2, 7, 6, 0xe8d8bc, 0.02), 6.2, 3.5, 6.0)); root.add(em(rb(0.2, 2.6, 2.0, 0xe8d8bc, 0.02), 6.2, 5.7, 2.0));
  root.add(em(rb(4, 1.9, 1.1, 0x8aa8a0, 0.06), COZ, 0.95, -0.4)); root.add(em(rb(4.1, 0.12, 1.2, 0xe8e2d8, 0.03), COZ, 1.95, -0.4));
  root.add(em(rb(2.0, 1.4, 0.06, 0xfff2d0, 0.02, { emissive: 0xffe6b0, emissiveIntensity: 0.6 }), COZ, 3.3, -1.1));
  pl(8, 7, COZ, 3.5, -1.2, 0);

  const mae = criar(THREE, kit, "mamaeElam"); root.add(mae.root);
  const bE = mae.bracos.find((b) => b.lado === 1), bD = mae.bracos.find((b) => b.lado === -1);
  const pano = em(rb(0.32, 0.5, 0.06, 0xf2f0ea, 0.03, {}), 0, -0.1, 0.1); bD.segura.add(pano);
  pano.add(em(rb(0.32, 0.08, 0.065, 0xc8302a, 0.01), 0, 0.1, 0));
  const mo = mochila(THREE, kit); mo.scale.setScalar(0.62); root.add(mo);

  const sol = new THREE.DirectionalLight(0xffe0b0, 2.4); sol.position.set(-3, 6, -9); sol.target.position.set(-1, 0, 2); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); root.add(sol, sol.target);
  root.add(new THREE.HemisphereLight(0xfff2dc, 0x8a7a6a, 1.25));
  const fill = new THREE.PointLight(0xffe0c0, 2.6, 12, 1.3); fill.position.set(0.5, 3.6, 4.5); root.add(fill);
  const fillC = new THREE.PointLight(0xffe8c8, 2.2, 9, 1.4); fillC.position.set(COZ - 1, 3.4, 3); root.add(fillC);
  const poeira = vagalumes(THREE, kit, root, { n: 20, centro: [-1.6, 2.6, -1.4], raio: [1.4, 1.6, 1.4], cor: 0xfff0c8, tam: 0.016, semente: 52 });

  let C0 = { inicio: 0, fim: 14 }, M = {};
  const T = () => { const d = C0.fim - C0.inicio; const ab = M.abre ?? C0.inicio + d * 0.12, gr = M.grita ?? C0.inicio + d * 0.35, ou = M.ouve ?? C0.inicio + d * 0.55, ve = M.vem ?? C0.inicio + d * 0.8; return { ab, gr, ou, ve }; };
  let elamPos = v3(-1.6, ALT_PE, -4.2);
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const { ab, gr, ou, ve } = T(); poeira.atualizar?.(t);
    portaG.rotation.y = 1.45 * sm(kit, ab, ab + 0.7, t);
    // o Elam entra andando até o meio do hall, para e grita com o braço pra cima
    const ta = Math.max(0, t - (ab + 0.4)), anda = Math.min(1, ta / 2.0), z = -4.2 + 4.6 * anda, andando = anda > 0 && anda < 1;
    elamPos = v3(-1.6, ALT_PE + (andando ? Math.abs(Math.sin(ta * 4.2)) * 0.05 : 0), z);
    const g = sm(kit, gr - 0.35, gr + 0.4, t) * (1 - sm(kit, gr + 1.7, gr + 2.5, t));
    // a mãe: na pia (de costas pra câmera do hall), vira a cabeça quando ouve a porta; depois vem andando enxugando as mãos
    // caminho: da pia (x 9.5, z 0.6) até o vão da porta (x 6.6, z 2.0) e dali até perto do Elam (x 0.4, z 1.2)
    // (24/dez, usuário) nada de "corrida": ela sai da pia logo depois de ouvir a porta e vem ANDANDO devagar (~1,5 m/s) até a entrada do hall
    const tIni = ou + 0.9, tv = Math.max(0, t - tIni), vem = Math.min(1, tv / Math.max(2.5, ve + 0.6 - tIni)), a1 = Math.min(1, vem / 0.35), a2 = Math.max(0, (vem - 0.35) / 0.65);
    const mx = vem < 0.35 ? COZ - (COZ - 6.6) * a1 : 6.6 - 4.2 * a2, mz = vem < 0.35 ? 0.6 + 1.4 * a1 : 2.0 - 0.8 * a2;
    const ouve = sm(kit, ab + 0.2, ab + 0.7, t), enx = Math.sin(t * 7) * 0.25;
    mae.root.position.set(mx, 0, mz); mae.root.rotation.y = vem > 0 && vem < 0.35 ? -Math.PI / 2 + 0.45 : vem > 0 && vem < 1 ? -Math.PI / 2 - 0.12 : (vem >= 1 ? -Math.PI / 2 - 0.35 : -Math.PI / 2 - 0.3);
    mae.pose(t, { andar: vem > 0 && vem < 1 ? 1 : 0, fase: tv * 1.1, cabeca: { yaw: vem > 0 ? 0 : -0.35 * ouve, pitch: 0.05 }, bracos: vem >= 1 ? { lx: -0.9, lz: 0.5, le: 0.3, rx: -0.9, rz: -0.5, re: 0.3 } : { lx: -0.7 + enx, lz: 0.15, le: 1.2, rx: -0.7 - enx, rz: -0.15, re: 1.2 }, expr: { smile: 0.5 + 0.5 * ouve } });
    pano.visible = vem < 1;
    const virar = sm(kit, ve - 0.2, ve + 1.0, t);   // o Elam vira devagar pra mãe (sem giro brusco)
    return { miguel: { visivel: true, pos: elamPos, rot: [0, 0.45 * virar, 0], pose: { pernas: PE(andando, ta), lean: 0.03 - 0.08 * g, bracos: { lx: andando ? Math.sin(ta * 4.2) * 0.4 : 0.05, lz: 0.1, le: 0.2, rx: -2.6 * g + (andando ? -Math.sin(ta * 4.2) * 0.4 : 0), rz: -0.1 - 0.2 * g, re: 0.1 } }, olhar: { yaw: 0.2 * virar, pitch: -0.15 * g } } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const { ab, gr, ou, ve } = T();
    return [
      { inicio, fim: gr - 0.1, fn: (tt, u) => ({ pos: v3(0.6, 3.1, 6.8 - 1.2 * u), alvo: v3(-1.6, 2.3, -2.4), fov: 48 }) },                      // o hall: a porta abre e o Elam entra
      { inicio: gr - 0.1, fim: ou - 0.1, fn: (tt, u) => ({ pos: v3(-0.6 - 0.3 * u, 2.9, 6.6 - 0.8 * u), alvo: v3(-1.6, 2.5, 0.4), fov: 46 }) },   // "I'm home!"
      { inicio: ou - 0.1, fim: ve + 0.2, fn: (tt, u) => { const k = kit.smooth(0.25, 1, u); return { pos: v3(12.4 - 0.6 * u, 3.9, 8.4 - 0.6 * u), alvo: v3(COZ - 1.6 - 1.2 * k, 2.8, 0.8 + 0.6 * k), fov: 54 }; } },   // a mãe na pia ouve e sai andando (a câmera acompanha) // a mãe na pia ouviu a porta
      { inicio: ve + 0.2, fim, fn: (tt, u) => ({ pos: v3(1.2 - 0.3 * u, 2.9, 11.0 - 1.0 * u), alvo: v3(0.5, 2.5, 0.8), fov: 48 }) },             // ela chega e vê ele             // ela vem ver ele
    ];
  }
  const ret = { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf6ead8, densidade: 0.003 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
  // a mochila vai pendurada na mão esquerda dele (a direita sobe no grito)
  ret.depois = (t, atores) => { const an = atores?.miguel?.ancoras; if (!an?.mao) return; mo.position.copy(root.worldToLocal(an.mao(1).clone()).add(v3(0, -0.72, 0.08))); mo.rotation.set(0, 0.2, 0); };
  atualizar(0);
  return ret;
}

// ---------- a ESTRADA: o cego grita e Jesus para ----------
export function estradaCego(THREE, kit, modo = "grita") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, em, bola } = pecas(THREE, kit);
  ceuSol(THREE, root, { baixo: [0.98, 0.9, 0.76], alto: [0.42, 0.62, 0.9], sol: [0.5, 0.35, -0.8], corSol: [1.0, 0.93, 0.78] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "grama", [40, 40], { corTex: "#a8b06a" })); chao.rotation.x = -Math.PI / 2; root.add(chao);
  const estrada = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 200), matTex(THREE, "areia", [2, 60], { corTex: "#d8c098" })); estrada.rotation.x = -Math.PI / 2; estrada.position.set(-0.6, 0.02, 0); root.add(estrada);
  const r = kit.rng(14);
  for (let i = 0; i < 10; i++) for (const sx of [-1, 1]) arvoreLisa(THREE, kit, root, sx * (6 + r() * 5) - 0.6, -i * 7 + 8 - r() * 3, 0.8 + r() * 0.4, [0x7a9a5a, 0x8aa86a, 0x6a8a4a]);
  for (let i = 0; i < 14; i++) root.add(em(rb(0.9 + r(), 0.6 + r() * 0.5, 0.7, 0xc8b89a, 0.2), 3.6 + r() * 1.5, 0.3, -i * 4 + 6));   // muretas de pedra
  for (let i = 0; i < 4; i++) root.add(em(rb(3, 2.6, 3, 0xe8dcc0, 0.08), -9 - i * 2, 1.3, -30 - i * 6));   // casinhas de pedra lá longe
  const antesP = root.children.length; const aves = passaros(THREE, kit, root, { n: 4, y: 10, z: -20 }); root.children.slice(antesP).forEach((o) => o.traverse((m) => { m.castShadow = false; }));   /* (24/dez) agora voam no céu: antes ficavam paradas no chão (a 'barra preta' piscando) */
  const pedra = em(bola(1.1, 0.62, 1.0, 0xb8a88a), 2.45, 0.31, 2.0); root.add(pedra);   /* baixa: as pernas esticadas ficam POR CIMA */
  luzCinema(THREE, root, { sol: 2.4, pos: [6, 9, 8], hemi: 1.05, contra: 1.0, corSol: 0xffe2b8 });
  const fill = new THREE.PointLight(0xffe0c0, 2.4, 10, 1.3); fill.position.set(1.0, 3.4, 5.5); root.add(fill);

  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const cego = criar(THREE, kit, "cegoElam"); cego.root.position.set(2.45, 0.66, 2.0); cego.root.rotation.y = -Math.PI / 2; root.add(cego.root);
  const povo = ["discipuloA", "discipuloB", "discipuloC"].map((n) => { const p = criar(THREE, kit, n); root.add(p.root); return p; });
  const brilho = new THREE.PointLight(0xfff2c8, 0, 4, 1.5); root.add(brilho);
  const faisca = vagalumes(THREE, kit, root, { n: 26, centro: [1.9, 2.9, 2.0], raio: [0.9, 0.9, 0.9], cor: 0xfff0b0, tam: 0.05, semente: 61 }); faisca.mat.opacity = 0;
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, fog: false, depthTest: false, side: THREE.DoubleSide })); flash.renderOrder = 999; root.add(flash);

  let C0 = { inicio: 0, fim: 10 }, M = {};
  const POV = v3(5.0, 3.0, 1.9);   // onde ficam os olhos do cego (sentado na pedra, virado pra estrada)
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    const tt = t - C0.inicio, dur = Math.max(2, C0.fim - C0.inicio);
    aves.atualizar(t);
    let jx = 0.6, jz = 1.6, jr = Math.PI / 2, jLean = 0.22, jBr = { lx: -0.5, lz: 0.2, le: 0.6, rx: -0.5, rz: -0.2, re: 0.6 }, jAnda = 0, jFase = 0;
    let cegoBr = { lx: -0.3, lz: 0.2, le: 0.4, rx: -0.3, rz: -0.2, re: 0.4 }, cegoExpr = { smile: 0.1, fechados: 1, aberta: 0 }, cegoCab = { yaw: 0, pitch: -0.2 };
    let povoZ = [-1.2, -2.0, -0.6];
    if (modo === "grita") {
      const tp = M.para ?? C0.inicio + dur * 0.5, tc = M.perto ?? C0.inicio + dur * 0.72;
      const vel = 8.5 / Math.max(1, tp - C0.inicio), zAte = Math.min(t, tp) - C0.inicio; const zj = -8 + vel * zAte; const chega = sm(kit, tc, tc + 1.4, t);
      jx = -0.6 + 1.2 * chega; jz = zj + (1.6 - zj) * chega; jr = (Math.PI / 2) * chega;   // anda pra frente (+z), depois vira pro cego (+x)
      jAnda = t < tp || (chega > 0 && chega < 1) ? 1 : 0; jFase = t < tp ? zAte * 1.1 : (t - tc) * 1.1; jLean = 0.22 * sm(kit, tc + 1.0, tc + 1.6, t);
      jBr = { lx: 0.05, lz: 0.1, le: 0.1, rx: 0.05, rz: -0.1, re: 0.1 };
      const gr = 1 - sm(kit, tc - 0.3, tc + 0.4, t), ac = Math.sin(t * 6) * 0.25;
      cegoBr = { lx: -2.4 * gr + ac * gr - 0.3 * (1 - gr), lz: 0.25, le: 0.2, rx: -1.0 * gr - 0.3 * (1 - gr), rz: -0.3, re: 0.6 };
      cegoExpr = { smile: 0, fechados: 1, aberta: 0.8 * gr }; cegoCab = { yaw: 0.3 * Math.sin(t * 1.3) * gr, pitch: -0.35 * gr - 0.1 };
      povoZ = [1.4, 2.2, 0.8].map((d) => -8 + vel * zAte - d);
      for (let i = 0; i < 3; i++) { const p = povo[i]; p.root.position.set(-1.6 + i * 0.7, 0, povoZ[i]); p.root.rotation.y = t < tp ? 0 : 0.6; p.pose(t, { andar: t < tp ? 1 : 0, fase: (t - C0.inicio) * 1.1 + i * 0.3, cabeca: { yaw: t < tp ? 0 : 0.5, pitch: 0 }, expr: { smile: 0.3 } }); }
    } else {
      // (24/dez, pedido do usuário) a cura e a visão do cego com MAIS AÇÃO: Jesus acena com a cabeça e estende a mão perguntando,
      // o cego implora com as mãos, o povo se inclina pra ver; o toque acende brilho e faíscas; depois ele se levanta pulando de
      // alegria, o povo comemora, e no fim Jesus põe a mão no ombro dele, cara a cara.
      const tcu = M.cura ?? C0.inicio + dur * 0.75, a0 = C0.inicio;
      const p1 = a0 + (tcu - a0) * 0.24, p2 = a0 + (tcu - a0) * 0.5;
      const tpv = a0 + 3.7, tst = a0 + 5.4, tf = M.cara ?? a0 + dur * 0.55;
      const toca = modo === "cura" ? sm(kit, tcu - 0.8, tcu - 0.2, t) * (1 - sm(kit, tcu + 1.4, tcu + 2.0, t)) : 0;
      const abriu = modo === "rosto" ? 1 : sm(kit, tcu + 0.3, tcu + 0.9, t);
      const pede = modo === "cura" ? sm(kit, p2 - 0.3, p2 + 0.2, t) * (1 - sm(kit, tcu - 1.0, tcu - 0.6, t)) : 0;
      const ofer = modo === "cura" ? sm(kit, p1 - 0.2, p1 + 0.3, t) * (1 - sm(kit, p2, p2 + 0.4, t)) : 0;
      const levanta = modo === "rosto" ? sm(kit, tst, tst + 0.9, t) : 0;
      const festa = modo === "rosto" ? levanta * (1 - sm(kit, tf - 0.6, tf, t)) : 0;
      const ombro = modo === "rosto" ? sm(kit, tf, tf + 0.8, t) : 0;
      const pula = festa * Math.abs(Math.sin(t * 6.5)) * 0.16;
      for (let i = 0; i < 3; i++) { const p = povo[i], vib = festa * Math.sin(t * 7 + i) * 0.4;
        p.root.position.set(-1.6 + i * 0.7, festa * Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.1, -1.4 - i * 0.6); p.root.rotation.y = 0.7;
        const incl = modo === "cura" ? sm(kit, p2, p2 + 0.6, t) : 0;
        p.pose(t, { lean: 0.15 * incl, bracos: festa > 0.1 ? { lx: -2.6 + vib, lz: 0.3, le: 0.2, rx: -2.6 - vib, rz: -0.3, re: 0.2 } : {}, cabeca: { yaw: 0.4 + 0.15 * Math.sin(t * 0.9 + i), pitch: -0.05 * incl }, expr: { smile: 0.4 + 0.5 * (modo === "rosto" ? 1 : abriu), aberta: festa * 0.6 } }); }
      jBr = toca > 0 ? { lx: -1.2 * toca - 0.4, lz: 0.2, le: 0.4, rx: -1.2 * toca - 0.4, rz: -0.2, re: 0.4 }
        : ombro > 0 ? { lx: -0.5, lz: 0.2, le: 0.6, rx: -0.5 - 1.0 * ombro, rz: -0.2 + 0.25 * ombro, re: 0.6 - 0.4 * ombro }
        : { lx: -0.5, lz: 0.2, le: 0.6, rx: -0.5 - 0.7 * ofer, rz: -0.2 - 0.3 * ofer, re: 0.6 - 0.5 * ofer };
      jLean = 0.22 - 0.12 * festa;
      if (modo === "rosto") { const pj = sm(kit, tst + 0.6, tst + 1.7, t); jx = 0.6 - 0.75 * levanta - 1.5 * pj; jz = 1.6 + 0.3 * pj; jLean = 0.22 - 0.22 * levanta;   /* (24/dez) quando ele levanta, Jesus recua um pouco: perto, mas sem colar os rostos */ jAnda = pj > 0.02 && pj < 0.98 ? 1 : 0; jFase = (t - tst) * 1.2; jr = Math.PI / 2 - 0.25 * Math.sin(Math.PI * pj); }
      cegoExpr = { smile: 0.2 + 0.8 * abriu, fechados: 1 - abriu, brilho: abriu, aberta: modo === "cura" ? Math.max(0.35 * (1 - abriu), 0.5 * pede) * (0.5 + 0.5 * Math.sin(t * 8)) : 0.5 * festa };
      cegoBr = festa > 0.1 ? { lx: -2.7 + Math.sin(t * 7) * 0.3, lz: 0.35, le: 0.2, rx: -2.7 - Math.sin(t * 7) * 0.3, rz: -0.35, re: 0.2 }
        : abriu > 0.5 ? { lx: -1.2, lz: 0.4, le: 0.5, rx: -1.2, rz: -0.4, re: 0.5 }
        : { lx: -0.9 - 0.6 * pede, lz: 0.35, le: 0.5 + 0.3 * pede, rx: -0.9 - 0.6 * pede, rz: -0.35, re: 0.5 + 0.3 * pede };
      // olha em volta maravilhado (céu, árvores) antes de se levantar
      const olhaVolta = modo === "rosto" ? sm(kit, tpv, tpv + 0.4, t) * (1 - levanta) : 0;
      cegoCab = { yaw: olhaVolta * Math.sin((t - tpv) * 1.6) * 0.7, pitch: -0.15 - 0.3 * olhaVolta * (0.5 + 0.5 * Math.sin((t - tpv) * 1.1)) };
      const passo = modo === "rosto" ? sm(kit, tst + 0.6, tst + 1.7, t) : 0;   /* (24/dez) depois de levantar, os DOIS dão um passo pra frente juntos (mesma distância entre eles), longe da pedra */
      cego.root.position.set(2.45 - 0.7 * levanta - 1.5 * passo, 0.66 * (1 - levanta) + pula, 2.0 + 0.3 * passo);   /* (24/dez) anda pra FRENTE na estrada: bem longe da pedra */
      brilho.position.set(1.8, 2.8, 2.0); brilho.intensity = 4.5 * toca + (modo === "rosto" ? 0.8 + 2.5 * festa : 0) + 2.0 * abriu * (modo === "cura" ? 1 : 0);
      faisca.mat.opacity = Math.min(1, toca * 1.4 + (modo === "cura" ? abriu * 0.8 : festa * 0.6));
      faisca.atualizar(t, { forca: 0.6 + toca + festa });
      // a visão do cego: um clarão branco que vai abrindo
      const fl = modo === "rosto" ? 1 - sm(kit, 0.1, 1.6, tt) : 0;
      flash.material.opacity = 0.85 * fl; flash.position.copy(POV).add(v3(-0.35, 0, 0)); flash.rotation.y = -Math.PI / 2; flash.visible = fl > 0.01;
      if (modo === "rosto") cego.root.visible = t >= tpv + 0.04;   /* só aparece DEPOIS do corte da visão dele (antes o cabelo tampava a tela) */
      jesus.root.position.set(jx, 0, jz); jesus.root.rotation.y = jr;
      jesus.pose(t, { lean: jLean, bracos: jBr, cabeca: { yaw: 0, pitch: 0.12 + (modo === "cura" && t < p1 ? 0.1 * Math.sin((t - a0) * 5) : 0) + (modo === "rosto" && t < tpv ? 0.06 * Math.sin((t - a0) * 2.2) : 0) }, expr: { smile: 0.85 + 0.15 * festa } });
      cego.pose(t, { sentado: 1 - levanta, lean: 0.05 + 0.1 * pede, bracos: cegoBr, cabeca: cegoCab, expr: cegoExpr, squash: modo === "rosto" ? 0.06 * Math.sin(Math.PI * kit.clamp01((t - tst) / 0.45)) : 0 });
      return { miguel: { visivel: false } };
    }
    if (modo === "rosto") cego.root.visible = t >= (M.longe ?? C0.inicio + dur * 0.38) - 0.1;
    jesus.root.position.set(jx, 0, jz); jesus.root.rotation.y = jr;
    jesus.pose(t, { andar: jAnda, fase: jFase, lean: jLean, bracos: jBr, cabeca: { yaw: 0, pitch: 0.12 }, expr: { smile: modo === "grita" ? 0.4 : 0.85 } });
    cego.pose(t, { sentado: true, lean: modo === "grita" ? -0.08 : 0.05, bracos: cegoBr, cabeca: cegoCab, expr: cegoExpr });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const dur = fim - inicio;
    if (modo === "grita") { const tp = M.para ?? inicio + dur * 0.5, tc = M.perto ?? inicio + dur * 0.72; return [
      { inicio, fim: tp - 0.1, fn: (tt, u) => ({ pos: v3(4.4 - 0.4 * u, 3.4, 10.8 - 0.8 * u), alvo: v3(1.4, 2.4, 0.6), fov: 46 }) },           // o cego gritando na beira da estrada (o povo vindo)
      { inicio: tp - 0.1, fim: tc + 0.2, fn: (tt, u) => ({ pos: v3(4.6, 4.4, 9.6 + 0.4 * u), alvo: v3(-0.4, 2.8, -2.5), fov: 46 }) },            // Jesus para no meio do povo
      { inicio: tc + 0.2, fim, fn: (tt, u) => ({ pos: v3(1.5, 3.3, 11.5 - 0.8 * u), alvo: v3(1.5, 2.6, 1.8), fov: 46 }) },                     // chega perto
    ]; }
    if (modo === "cura") { const tcu = M.cura ?? inicio + dur * 0.75, p1 = inicio + (tcu - inicio) * 0.24, p2 = inicio + (tcu - inicio) * 0.5; return [
      { inicio, fim: p1, fn: (tt, u) => ({ pos: v3(4.2 - 0.8 * u, 4.0, 12.5 - 1.0 * u), alvo: v3(0.8, 2.6, 1.6), fov: 50 }) },                 // Jesus sorri: Ele já sabia
      { inicio: p1, fim: p2, fn: (tt, u) => ({ pos: v3(0.2 + 2.2 * u, 3.8, 13.0 - 0.8 * u), alvo: v3(1.5, 2.4, 1.8), fov: 50 }) },          // estende a mão: "o que você quer?"
      { inicio: p2, fim: tcu - 0.9, fn: (tt, u) => ({ pos: v3(-3.2 + 1.0 * u, 3.8, 11.5 - 0.8 * u), alvo: v3(2.0, 2.6, 1.9), fov: 50 }) },   // o cego pede, com a voz dele
      { inicio: tcu - 0.9, fim: Math.min(fim, tcu + 1.0), fn: (tt, u) => ({ pos: v3(1.6, 3.8, 11.5 - 0.8 * u), alvo: v3(1.5, 2.7, 1.8), fov: 48 }) }, // o toque: brilho e faíscas
      { inicio: Math.min(fim, tcu + 1.0), fim, fn: (tt, u) => ({ pos: v3(-3.0 + 0.5 * u, 3.6, 11.5), alvo: v3(2.0, 2.7, 1.9), fov: 50 }) },   // os olhos abrem
    ]; }
    const tl = M.longe ?? inicio + dur * 0.38, tf = M.cara ?? inicio + dur * 0.55, tpv = inicio + 3.7;
    return [
      { inicio, fim: tpv, fn: (tt, u) => ({ pos: POV.clone().add(v3(-0.5 * u, 0.04 * Math.sin(tt * 2.4), 0.12 * Math.sin(tt * 1.3))), alvo: v3(0.6, 2.8 + 0.05 * Math.sin(tt * 1.7), 1.6), fov: 58 }) },  // a visão do cego: luz, e Jesus olhando pra ele
      { inicio: tpv, fim: tl - 0.1, fn: (tt, u) => { const k = kit.smooth(0.4, 0.75, u); return { pos: v3(-3.0 + 1.2 * u, 3.4 + 0.4 * u, 12.5 - 0.8 * u), alvo: v3(1.7 - 1.3 * k, 2.8, 1.9 + 0.3 * k), fov: 50 }; } },   // o rosto dele vendo tudo, e se levanta pulando
      { inicio: tl - 0.1, fim: tf - 0.1, fn: (tt, u) => ({ pos: v3(2.6, 8.0 - 0.6 * u, 16 - 1.0 * u), alvo: v3(0.6, 1.6, 0.0), fov: 50 }) },  // de longe: o povo comemorando
      { inicio: tf - 0.1, fim, fn: (tt, u) => { const a = -0.25 + 0.75 * u; return { pos: v3(-0.7 + 12.5 * Math.sin(a), 3.8, 2.2 + 12.5 * Math.cos(a)), alvo: v3(-0.7, 2.7, 2.2), fov: 50 }; } },  // cara a cara: a câmera gira em volta
    ];
  }
  atualizar(0);
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf2e2c4, densidade: 0.006 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
