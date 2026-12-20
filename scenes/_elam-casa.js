// ELAM 07 "A mão no escuro" (20/dez/2026, v2 — pedido do usuário: MAIS ANIMAÇÃO, a cena mostra SEMPRE o que está sendo dito,
// e o Elam NUNCA atravessa a mãe: ele fica EM PÉ no chão, ao lado da cama, e as mãos dos dois ficam COLADAS).
// O QUARTO DA MÃE do Elam, usado por várias cenas de lembrança. Liso, com texturas, abajur quente e luar azul.
// A porta do quarto fica na parede DIREITA (é por ela que o Elam escuta e por ela que ele entra), com o corredor iluminado atrás.
//   "telefone" : pela fresta da porta, ela chora ao telefone; mão na testa em "test results"; o Elam espiando em "I heard it
//                from the door"; em "crying about you" ela pega o porta-retrato do Elam e olha pra ele
//   "desliga"  : "hung up" abaixa o celular; "said to Me" junta as mãos e ora; "What about Elam?" pega o retrato do Elam e olha pra ele
//   "mao"      : ela dorme com a mão pra fora; "went in" a porta abre e o Elam entra; "held" a mão dele segura a dela
//   "ora"      : no telefone -> "hung up" -> "lay down in the dark" (deita, abajur apaga) -> "Lord, I'm so scared" (ora)
//                -> "Hold my hand" (estende a mão vazia) -> "A minute later" (a porta abre, o Elam entra)
//                -> "holding hers" (as mãos se seguram) -> [luz] a luz de Deus envolve as duas mãos
//   "dorme"    : ela dorme em paz (para "today she's here, in the room next door")
// Marcos (roteiro, [acao: nome @Palavra]): resultado, espia, foto | desliga, reza1, olhaporta | entra, segura |
//   desliga2, deita, reza, pede, abre, mao, luz
// As mãos: a mão esquerda da mãe é levada até a mão direita do Elam por uma busca numérica (uma vez, na montagem);
// a posição da mão dele nessa pose foi medida no navegador (tools/elam-maos.mjs) e fica em ELAM_MAO_PADRAO.
import { plano, criar } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { criarOrbe } from "./_luz.js";
import { vagalumes, matTex, ESTILO_NOITE } from "./_elam-mundos.js";

const ELAM_POS = [2.15, 0.98, -1.1]; // y = comprimento da perna (em pé, o pé encosta no chão)
const ELAM_ROT = -1.2;
const ELAM_SEGURA = { rx: -0.62, rz: -0.06, re: 0.18 }; // braço direito descendo até a mão dela
const ELAM_MAO_PADRAO = [1.345, 1.341, -1.573];            // onde a mão direita dele fica nessa pose (calibrado)
const PORTA = { x: 5.2, z0: 1.0, z1: 2.6, h: 4.2 };
const EM_PE = [{ coxa: Math.PI / 2, joelho: -Math.PI / 2 }, { coxa: Math.PI / 2, joelho: -Math.PI / 2 }];

function retrato(THREE) {
  // porta-retrato com um desenho do Elam (cabelo mel, moletom lilás) — feito em canvas
  const c = document.createElement("canvas"); c.width = 256; c.height = 320;
  const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, "#9fc4e8"); gr.addColorStop(1, "#e8d8b0"); g.fillStyle = gr; g.fillRect(0, 0, 256, 320);
  g.fillStyle = "#a88ad8"; g.fillRect(48, 215, 160, 110);
  g.fillStyle = "#f0c8a0"; g.fillRect(70, 90, 116, 116);
  g.fillStyle = "#d8a860"; g.fillRect(62, 70, 132, 40); g.fillRect(62, 70, 18, 70); g.fillRect(176, 70, 18, 70);
  g.fillStyle = "#1a1210"; g.fillRect(96, 140, 16, 20); g.fillRect(146, 140, 16, 20);
  g.fillStyle = "#ffffff"; g.fillRect(104, 142, 5, 5); g.fillRect(154, 142, 5, 5);
  g.strokeStyle = "#7a3a2a"; g.lineWidth = 5; g.beginPath(); g.arc(128, 172, 16, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const grp = new THREE.Group();
  const moldura = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.52, 0.04), new THREE.MeshStandardMaterial({ color: 0x8a5a36, roughness: 0.6 }));
  moldura.castShadow = true; grp.add(moldura);
  const foto = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.43), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.25 }));
  foto.position.z = 0.022; grp.add(foto);
  return grp;
}

export function quartoMae(THREE, kit, modo) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const lerp = (a, b, k) => a + (b - a) * k;
  const s = (a, b, t) => smooth(a, b, t);
  const parede = (w, h, mat, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); return m; };

  // ---- quarto ----
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(22, 18), matTex(THREE, "madeira", [8, 7], { corTex: "#7a5a40" }));
  piso.rotation.x = -Math.PI / 2; piso.position.set(2, 0, 3); piso.receiveShadow = true; root.add(piso);
  const matP = matTex(THREE, "reboco", [4, 3], { corTex: "#b8a490" });
  parede(14, 7, matP, 0, 3.5, -2.8, 0); parede(16, 7, matP, -5.2, 3.5, 3, Math.PI / 2);
  // parede direita SÓLIDA (caixas) com o vão da porta — aparece de dentro e do corredor
  const corP = 0xb8a490;
  root.add(em(rb(0.2, 7, PORTA.z0 + 2.8, corP, 0.02), PORTA.x, 3.5, (PORTA.z0 - 2.8) / 2));
  root.add(em(rb(0.2, 7, 11 - PORTA.z1, corP, 0.02), PORTA.x, 3.5, (PORTA.z1 + 11) / 2));
  root.add(em(rb(0.2, 7 - PORTA.h, PORTA.z1 - PORTA.z0, corP, 0.02), PORTA.x, (7 + PORTA.h) / 2, (PORTA.z0 + PORTA.z1) / 2));
  for (const z of [PORTA.z0, PORTA.z1]) root.add(em(rb(0.3, PORTA.h, 0.12, 0xf2ede2, 0.03), PORTA.x, PORTA.h / 2, z));
  root.add(em(rb(0.3, 0.14, PORTA.z1 - PORTA.z0 + 0.24, 0xf2ede2, 0.03), PORTA.x, PORTA.h, (PORTA.z0 + PORTA.z1) / 2));
  root.add(em(rb(14, 0.22, 0.06, 0xf2ede2, 0.02), 0, 0.11, -2.76));
  // folha da porta (dobradiça no batente da frente, abre pra dentro do quarto; a fresta fica do lado de trás)
  const portaG = new THREE.Group(); portaG.position.set(PORTA.x - 0.05, 0, PORTA.z1); root.add(portaG);
  portaG.add(em(rb(0.1, PORTA.h - 0.05, PORTA.z1 - PORTA.z0 - 0.04, 0xe8dcc8, 0.03), 0, PORTA.h / 2, -(PORTA.z1 - PORTA.z0) / 2));
  portaG.add(em(bola(0.07, 0.07, 0.07, 0xc8a050), -0.09, 1.9, -(PORTA.z1 - PORTA.z0) + 0.2));
  // corredor atrás da porta: parede e luz quente
  root.add(em(rb(0.2, 7, 12, 0xd8c0a0, 0.02), 8.8, 3.5, 2));
  const corr = new THREE.PointLight(0xffc880, 0, 9, 1.5); corr.position.set(6.8, 3.2, 1.8); root.add(corr);
  root.add(em(rb(0.6, 0.06, 0.6, 0xfff2d0, 0.02, { emissive: 0xffd890, emissiveIntensity: 1.2 }), 6.8, 6.9, 1.8));
  // quadros e uma cruz simples de madeira acima da cama
  for (const [x, y, w, h, c] of [[-3.2, 3.6, 0.9, 0.7, 0xe8d0a0], [-2.1, 3.9, 0.6, 0.8, 0xa8c8d8], [3.0, 3.7, 1.0, 0.75, 0xd8b8c8]]) { root.add(em(rb(w + 0.12, h + 0.12, 0.05, 0x6a4a2a, 0.03), x, y, -2.76)); root.add(em(rb(w, h, 0.04, c, 0.02), x, y, -2.72)); }
  root.add(em(rb(0.12, 0.8, 0.06, 0x8a5a36, 0.03), 0, 3.95, -2.74)); root.add(em(rb(0.5, 0.12, 0.06, 0x8a5a36, 0.03), 0, 4.1, -2.74));

  // ---- cama de casal ----
  const mad = 0x7a5232;
  root.add(em(rb(3.2, 0.5, 3.9, mad, 0.1), 0, 0.25, -0.5));
  root.add(em(rb(3.0, 0.28, 3.7, 0xf4efe6, 0.12), 0, 0.62, -0.5)); // topo ≈ 0.76
  root.add(em(rb(3.4, 2.1, 0.24, mad, 0.14), 0, 1.05, -2.5));
  for (const x of [-0.75, 0.75]) root.add(em(rb(1.2, 0.55, 0.6, 0xffffff, 0.24), x, 1.1, -2.1, -0.4, 0, 0));
  root.add(em(rb(3.05, 0.34, 2.4, 0xc87a6a, 0.14), 0, 0.88, 0.3));
  root.add(em(rb(3.05, 0.08, 0.3, 0xe8b0a0, 0.04), 0, 1.06, -0.82));

  // ---- criado-mudo, abajur ----
  root.add(em(rb(0.9, 0.9, 0.8, mad, 0.08), -2.25, 0.45, -1.9));
  root.add(em(cil(0.12, 0.18, 0.18, 0xe8e2d4), -2.25, 0.99, -1.9));
  const cup = em(cil(0.26, 0.38, 0.42, 0xfff0c8, { emissive: 0xffc870, emissiveIntensity: 1.0 }), -2.25, 1.3, -1.9); root.add(cup);
  root.add(em(rb(0.42, 0.06, 0.32, 0x5a3a6a, 0.03), -2.05, 0.93, -1.65, 0, 0.3, 0)); // Bíblia dela

  // ---- janela à esquerda com a lua ----
  root.add(em(rb(0.12, 2.3, 2.4, 0xf2ede2, 0.05), -5.14, 3.4, 0.6));
  root.add(em(rb(0.04, 2.0, 2.1, 0x14204a, 0.03, { emissive: 0x1a2a6a, emissiveIntensity: 0.6 }), -5.1, 3.4, 0.6));
  root.add(em(bola(0.02, 0.3, 0.3, 0xf4f2e0, { emissive: 0xfff8e0, emissiveIntensity: 1.4 }), -5.06, 3.95, 1.1));
  const cortinas = [];
  for (const sd of [-1, 1]) { const c = new THREE.Group(); for (let k = 0; k < 3; k++) c.add(em(capsula(0.12, 2.5, 0xe8d8c0), 0, 0, k * 0.22)); c.position.set(-4.95, 3.3, 0.6 + sd * 1.4 - 0.22); root.add(c); cortinas.push(c); }

  // ---- a mãe ----
  const mae = criar(THREE, kit, "mamaeElam");
  mae.root.position.set(0.0, 0.76, -1.75); root.add(mae.root);
  const braceE = mae.bracos.find((b) => b.lado === 1), braceD = mae.bracos.find((b) => b.lado === -1);
  const cel = em(rb(0.2, 0.4, 0.05, 0x1e1e2a, 0.04), 0, 0, 0.14); cel.add(em(rb(0.16, 0.33, 0.01, 0x4a6aa8, 0.02, { emissive: 0x3a5aa0, emissiveIntensity: 0.8 }), 0, 0, 0.03));
  braceD.segura.add(cel);
  const celColo = em(rb(0.22, 0.03, 0.42, 0x1e1e2a, 0.03), -0.55, 1.07, -0.2, 0, 0.4, 0); root.add(celColo); // celular largado no cobertor
  const telaColo = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.01, 0.34), new THREE.MeshStandardMaterial({ color: 0x4a6aa8, emissive: 0x3a5aa0, emissiveIntensity: 0 }));
  telaColo.position.y = 0.02; celColo.add(telaColo);
  // porta-retrato do Elam em cima do cobertor, do lado dela (ela pega com a mão esquerda)
  const fotoCama = retrato(THREE); fotoCama.position.set(0.85, 1.08, -0.55); fotoCama.rotation.set(-Math.PI / 2 + 0.15, 0, 0.35); root.add(fotoCama);
  const fotoMao = retrato(THREE); fotoMao.scale.setScalar(0.9); root.add(fotoMao); // segue a mão esquerda dela, sempre virado pra ela/pra câmera
  const seguraFoto = (inc = 0) => { braceE.segura.getWorldPosition(fotoMao.position); fotoMao.position.add(v3(-0.05, 0.12, 0.12)); fotoMao.rotation.set(-0.55 - inc, 0.35, 0); };

  // ---- luz de Deus ----
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.55, luz: 2.2, alcance: 3.5 }); root.add(orbe.root, orbe.trilha);

  // ---- luzes ----
  const hemi = new THREE.HemisphereLight(0x7a8ad8, 0x3a2a2a, 0.7); root.add(hemi);
  const abaj = new THREE.PointLight(0xffb868, 8, 8, 1.4); abaj.position.set(-2.0, 1.8, -1.3); abaj.castShadow = true; abaj.shadow.mapSize.set(1024, 1024); root.add(abaj);
  const lua = new THREE.DirectionalLight(0x8aa8ff, 0.9); lua.position.set(-8, 6, 3); lua.target.position.set(0, 1, -1); root.add(lua, lua.target);
  const rosto = new THREE.PointLight(0xffd8b0, 3, 8, 1.6); rosto.position.set(0.6, 2.6, 2.4); root.add(rosto);
  const luzCel = new THREE.PointLight(0x7aa0ff, 0, 2.5, 1.5); root.add(luzCel);
  const luzMaos = new THREE.PointLight(0xffe0c0, 0, 4, 1.6); root.add(luzMaos); // rebate suave pra ver as mãos no escuro
  const poeira = vagalumes(THREE, kit, root, { n: 18, centro: [0, 2.3, -0.8], raio: [2.2, 1.0, 1.4], cor: 0xffe2b0, tam: 0.016, semente: 81 });

  // ---- calibração: a mão esquerda da mãe vai até a mão direita do Elam (busca numérica, uma vez) ----
  const MAO_ELAM = v3(...(window.ELAM_MAO_CAL || ELAM_MAO_PADRAO));
  const LEAN_DEITADA = -0.42, CAB_DEITADA = { pitch: 0.1, yaw: 0.35 };
  const tmpV = new THREE.Vector3();
  function maoMaeEm(b) {
    mae.pose(0, { sentado: true, lean: LEAN_DEITADA, bracos: { lx: -0.35, lz: 0.2, le: 0.2, rx: -0.3, rz: -0.12, re: 0.2, ...b }, cabeca: CAB_DEITADA });
    root.updateMatrixWorld(true);
    return braceE.segura.getWorldPosition(tmpV);
  }
  const alvoMae = MAO_ELAM.clone().add(v3(-0.06, -0.08, -0.04)); // um tiquinho por baixo/dentro da mão dele: ficam coladas
  let BR_SEGURA = { lx: -0.4, lz: 0.9, le: 0.2 }, melhor = 1e9;
  for (let lx = -2.0; lx <= 0.61; lx += 0.1) for (let lz = 0.0; lz <= 2.2; lz += 0.08) for (let le = 0; le <= 1.01; le += 0.2) {
    const d = maoMaeEm({ lx, lz, le }).distanceTo(alvoMae) + le * 0.02;
    if (d < melhor) { melhor = d; BR_SEGURA = { lx, lz, le }; }
  }
  for (let it = 0; it < 4; it++) for (const k of ["lx", "lz", "le"]) for (const dd of [-0.04, -0.02, 0.02, 0.04]) {
    const b = { ...BR_SEGURA, [k]: BR_SEGURA[k] + dd }; const d = maoMaeEm(b).distanceTo(alvoMae) + Math.max(0, b.le) * 0.02;
    if (d < melhor) { melhor = d; BR_SEGURA = b; }
  }
  // a mão vazia estendida sobre o cobertor (antes do Elam chegar): mesma direção, um pouco mais baixa
  const BR_PEDE = { lx: BR_SEGURA.lx + 0.1, lz: BR_SEGURA.lz - 0.08, le: BR_SEGURA.le };

  let C = { inicio: 0, fim: 8 };
  let M = {};
  const mk = (nome, padrao) => M[nome] ?? C.inicio + (C.fim - C.inicio) * padrao;

  function poseElamSegura(t, k) {
    // k: 0 = braço solto, 1 = segurando a mão dela
    const resp = Math.sin(t * 1.6) * 0.015;
    return {
      visivel: true, pos: v3(...ELAM_POS), rot: [0, ELAM_ROT, 0],
      pose: { pernas: EM_PE,
        bracos: { lx: -0.12, lz: 0.14, le: 0.05, rx: lerp(-0.1, ELAM_SEGURA.rx, k), rz: lerp(-0.14, ELAM_SEGURA.rz, k), re: lerp(0.05, ELAM_SEGURA.re, k), soUm: 1 },
        lean: 0.16 * k + resp },
      olhar: { yaw: 0.12, pitch: 0.2 + Math.sin(t * 0.7) * 0.02 }, // olha pra ela (ela está à frente dele), rosto virado pra câmera
    };
  }
  function poseElamAndando(t, de, para, k) {
    // anda calmamente do corredor até o lado da cama (pés alternando, corpo sobe e desce de leve)
    const p = v3(lerp(de[0], para[0], k), ELAM_POS[1], lerp(de[2], para[2], k));
    const ang = Math.atan2(para[0] - de[0], para[2] - de[2]);
    const andando = k > 0 && k < 1 ? 1 : 0;
    const f = Math.sin(t * 6.5) * 0.42 * andando;
    p.y += Math.abs(Math.cos(t * 6.5)) * 0.05 * andando;
    return { visivel: true, pos: p, rot: [0, lerp(ang, ELAM_ROT, s(0.75, 1, k)), 0],
      pose: { pernas: [{ coxa: Math.PI / 2 + f, joelho: -Math.PI / 2 }, { coxa: Math.PI / 2 - f, joelho: -Math.PI / 2 }],
        bracos: { lx: -0.1 - f * 0.5, lz: 0.14, le: 0.08, rx: -0.1 + f * 0.5, rz: -0.14, re: 0.08, soUm: 1 }, lean: 0.08 },
      olhar: { yaw: -0.3 * s(0.5, 1, k), pitch: 0.2 } };
  }
  function abrePorta(k) { portaG.rotation.y = 1.15 * k; corr.intensity = 0.8 + 5 * k; }

  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    if (marcos) M = { ...M, ...marcos };
    const soluco = Math.max(0, Math.sin(t * 5.2)) * 0.035;
    cortinas.forEach((c, i) => (c.rotation.x = Math.sin(t * 0.7 + i) * 0.05));
    poeira.atualizar(t, { forca: 0.8 });
    let elam = { visivel: false };
    let orbeV = 0;
    cel.visible = false; celColo.visible = true; telaColo.material.emissiveIntensity = 0;
    fotoMao.visible = false; fotoCama.visible = true;
    abrePorta(0.12); luzCel.intensity = 0;
    abaj.intensity = 8; cup.material.emissiveIntensity = 1.0; hemi.intensity = 0.7; lua.intensity = 0.9; rosto.intensity = 3;

    if (modo === "telefone") {
      const tR = mk("resultado", 0.36), tE = mk("espia", 0.5), tF = mk("foto", 0.7);
      cel.visible = true; celColo.visible = false;
      const testa = s(tR - 0.2, tR + 0.4, t) * (1 - s(tR + 2.2, tR + 3.0, t));
      const enxuga = Math.max(0, Math.sin((t - C.inicio) * 1.3)) ** 3 * (1 - testa) * (1 - s(tF - 0.3, tF, t)); // enxuga as lágrimas de vez em quando
      const foto = s(tF - 0.1, tF + 0.8, t);
      fotoMao.visible = foto > 0.25; fotoCama.visible = !fotoMao.visible;
      const lx = lerp(lerp(lerp(-0.5, -2.2, enxuga), -2.75, testa), -0.62, foto);
      const lz = lerp(lerp(lerp(0.25, -0.15, enxuga), -0.05, testa), 0.05, foto);
      const le = lerp(lerp(lerp(0.6, 1.9, enxuga), 2.3, testa), 0.85, foto);
      mae.pose(t, { sentado: true, lean: -0.22 + soluco * (1 - foto * 0.5) + 0.1 * foto, bracos: { lx, lz, le, rx: -2.55, rz: 0.3, re: 2.55 },
        cabeca: { pitch: 0.28 + 0.12 * testa + 0.12 * foto, yaw: -0.15 + 0.2 * foto + Math.sin(t * 2.6) * 0.04 * (1 - foto) },
        expr: { smile: 0, triste: 1, lagrima: 0.9, fechados: 0.45 * (1 - foto) + 0.4 * testa } });
      luzCel.intensity = 0.8; luzCel.position.copy(mae.ancoras.rosto()).add(v3(-0.4, 0, 0.3));
      root.updateMatrixWorld(true); seguraFoto();
      abrePorta(0.78);
      // o Elam espiando pela fresta, no corredor ("I heard it from the door")
      if (t > tE - 0.4 && t < tF - 0.3) elam = { visivel: true, pos: v3(6.35, ELAM_POS[1], 1.3), rot: [0, -Math.PI / 2 - 0.25, 0],
        pose: { pernas: EM_PE, bracos: { lx: -0.9, lz: 0.2, le: 0.5, rx: -0.1, rz: -0.14, re: 0.05, soUm: 1 }, lean: 0.12 },
        olhar: { yaw: 0.18 + Math.sin(t * 1.1) * 0.04, pitch: 0.12 } };
    } else if (modo === "desliga") {
      const tD = mk("desliga", 0.1), tO = mk("reza1", 0.3), tP = mk("olhaporta", 0.7);
      const k = s(tD, tD + 0.7, t), olha = s(tP - 0.2, tP + 0.6, t), ora = s(tO - 0.1, tO + 0.6, t) * (1 - olha);
      fotoMao.visible = olha > 0.3; fotoCama.visible = !fotoMao.visible;
      cel.visible = k < 0.95; celColo.visible = !cel.visible; telaColo.material.emissiveIntensity = 0.8 * (1 - s(tD + 1, tD + 3, t));
      mae.pose(t, { sentado: true, lean: -0.2 + soluco * (1 - k) + 0.06 * ora,
        bracos: { lx: lerp(lerp(-0.5, -1.05, ora), -0.62, olha), lz: lerp(lerp(0.25, -0.5, ora), 0.05, olha), le: lerp(lerp(0.6, 1.5, ora), 0.85, olha),
          rx: lerp(lerp(-2.55, -0.5, k), -1.05, ora), rz: lerp(lerp(0.3, -0.12, k), 0.5, ora), re: lerp(lerp(2.55, 0.6, k), 1.5, ora) },
        cabeca: { pitch: lerp(lerp(0.25, -0.35, ora), 0.4, olha), yaw: lerp(-0.15, 0.15, olha) },
        expr: { smile: 0, triste: 1, lagrima: 0.8, fechados: lerp(0.2, 0.9, ora * (1 - olha)) } });
      if (cel.visible) { luzCel.intensity = 0.8 * (1 - k * 0.7); luzCel.position.copy(mae.ancoras.peito()).add(v3(0, 0.2, 0.4)); }
      root.updateMatrixWorld(true); seguraFoto();
      abrePorta(0.12);
    } else if (modo === "dorme") {
      mae.pose(t, { sentado: true, lean: LEAN_DEITADA + Math.sin(t * 1.2) * 0.012, bracos: { lx: -0.4, lz: 0.3, le: 0.4, rx: -0.4, rz: -0.3, re: 0.4 },
        cabeca: { pitch: 0.12, yaw: 0.25 }, expr: { smile: 0.35, triste: 0, lagrima: 0, fechados: 1 } });
      abaj.intensity = 4; cup.material.emissiveIntensity = 0.6;
    } else {
      // "mao" e "ora"
      const ehOra = modo === "ora";
      const tD = ehOra ? mk("desliga2", 0.12) : -1e9, tDeita = ehOra ? mk("deita", 0.17) : -1e9;
      const tReza = ehOra ? mk("reza", 0.24) : -1e9, tPede = ehOra ? mk("pede", 0.32) : -1e9;
      const tAbre = ehOra ? mk("abre", 0.37) : mk("entra", 0.3), tMao = ehOra ? mk("mao", 0.43) : mk("segura", 0.42), tL = ehOra ? M.luz ?? 1e9 : 1e9;
      const desl = s(tD, tD + 0.6, t), deita = s(tDeita, tDeita + 1.0, t), apaga = s(tDeita + 0.6, tDeita + 0.9, t);
      const reza = s(tReza - 0.1, tReza + 0.5, t) * (1 - s(tPede - 0.1, tPede + 0.5, t));
      const pede = s(tPede - 0.1, tPede + 0.7, t);
      const seg = s(tMao - 0.45, tMao, t);
      const fora = ehOra ? pede : 1; // no modo "mao" a mão dela já está pra fora (dormindo)
      const bE = {
        lx: lerp(lerp(-0.5, -1.05, reza), lerp(BR_PEDE.lx, BR_SEGURA.lx, seg), fora),
        lz: lerp(lerp(0.25, -0.5, reza), lerp(BR_PEDE.lz, BR_SEGURA.lz, seg), fora),
        le: lerp(lerp(0.6, 1.5, reza), lerp(BR_PEDE.le, BR_SEGURA.le, seg), fora),
      };
      const bD = ehOra ? { rx: lerp(lerp(-2.55, -0.45, desl), -1.05, reza), rz: lerp(lerp(0.3, -0.15, desl), 0.5, reza), re: lerp(lerp(2.55, 0.5, desl), 1.5, reza) }
        : { rx: -0.35, rz: -0.15, re: 0.35 };
      cel.visible = ehOra && desl < 0.95; celColo.visible = !cel.visible;
      telaColo.material.emissiveIntensity = ehOra ? 0.8 * (1 - s(tD + 0.8, tD + 2.5, t)) : 0;
      if (cel.visible) { luzCel.intensity = 0.8 * (1 - desl * 0.6); luzCel.position.copy(mae.ancoras.rosto()).add(v3(-0.4, 0, 0.3)); }
      const deitada = ehOra ? deita : 1;
      mae.pose(t, { sentado: true, lean: lerp(-0.22 + soluco * (1 - desl), LEAN_DEITADA + soluco * 0.4 * (1 - seg), deitada),
        bracos: { ...bE, ...bD },
        cabeca: { pitch: lerp(0.25, 0.1, deitada) - 0.3 * reza, yaw: lerp(-0.15, CAB_DEITADA.yaw, deitada) + 0.12 * seg },
        expr: { smile: 0.4 * seg, triste: 0.8 * (1 - seg), lagrima: ehOra ? 0.7 : 0.4, fechados: ehOra ? lerp(0.35, 1, deitada) : 1 } });
      // o quarto escurece ("in the dark") e o corredor acende quando a porta abre
      const tPorta = Math.min(tAbre, tMao - 2.1); // a porta abre ~2 s antes das mãos se tocarem (dá tempo de ele entrar andando)
      const abre = s(tPorta, tPorta + 0.8, t);
      const escuro = ehOra ? apaga : 0.6;
      abaj.intensity = lerp(8, 0, escuro); cup.material.emissiveIntensity = lerp(1.0, 0.05, escuro);
      hemi.intensity = lerp(0.7, 0.42, escuro); lua.intensity = lerp(0.9, 1.4, escuro); rosto.intensity = lerp(3, 1.5, escuro);
      abrePorta(lerp(0.05, 1, abre));
      luzMaos.intensity = 0.9; luzMaos.position.copy(MAO_ELAM).add(v3(-1.0, 0.8, 1.4));
      // o Elam: entra pela porta, vai até o lado da cama, estica a mão e segura a dela
      const tAnda = tPorta + 0.3, tChega = tMao - 0.5;
      if (t > tAnda - 0.3) {
        const k = clamp01((t - tAnda) / Math.max(0.6, tChega - tAnda));
        elam = k < 1 ? poseElamAndando(t, [5.6, ELAM_POS[1], 1.8], ELAM_POS, k) : poseElamSegura(t, seg);
      }
      // a luz de Deus: envolve as mãos e o abajur volta a acender devagar, quente
      orbeV = s(tL, tL + 1.0, t);
      if (ehOra) { const q = s(tL + 0.4, tL + 2.0, t); abaj.intensity += 3.5 * q; cup.material.emissiveIntensity += 0.9 * q; rosto.intensity += 1.2 * s(tL, tL + 1.5, t); }
    }
    const maos = MAO_ELAM.clone().add(v3(-0.04, 0.02, -0.02));
    orbe.mover((tt) => maos.clone().add(v3(Math.sin(tt * 1.3) * 0.16, 0.28 + Math.sin(tt * 2.1) * 0.06, Math.cos(tt * 1.3) * 0.16)), t, { visivel: orbeV });
    return { miguel: elam };
  }

  // ---- câmeras: cortes em tempos ABSOLUTOS (as palavras do roteiro), cada plano sempre em movimento ----
  function cortes(lista, inicio, fim) {
    let ok = lista.map(([t0, fn]) => [Math.max(inicio, t0), fn]).filter(([t0]) => t0 < fim - 0.3).sort((a, b) => a[0] - b[0]);
    ok = ok.filter((p, i) => i + 1 >= ok.length || ok[i + 1][0] - p[0] > 0.4);
    if (!ok.length) ok = [[inicio, lista[0][1]]];
    ok[0] = [inicio, ok[0][1]];
    return ok.map(([t0, fn], i) => ({ inicio: t0, fim: i + 1 < ok.length ? ok[i + 1][0] : fim, fn }));
  }
  // K: as câmeras ficam K× mais longe do alvo (a mãe e o Elam são grandes; nada de rosto enchendo a tela)
  const K = 1.75, longe = (p, a, k) => p.map((v, i) => a[i] + (v - a[i]) * k);
  const P = (p0, p1, a0, a1, fov, k = K) => plano(THREE, longe(p0, a0, k), longe(p1, a1, k), a0, a1, fov);
  const rostoMae = [0.0, 2.05, -1.75];
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    if (marcos) M = { ...marcos };
    const D = fim - inicio;
    if (modo === "telefone") {
      const tR = mk("resultado", 0.36), tE = mk("espia", 0.5), tF = mk("foto", 0.7);
      return cortes([
        [inicio, P([8.45, 2.3, 3.05], [8.05, 2.25, 2.8], [0.0, 1.9, -1.6], [0.0, 2.0, -1.7], 34, 1)],         // pela fresta (do corredor)
        [tR - 0.5, P([7.6, 2.2, 2.35], [7.1, 2.15, 2.05], [-0.05, 2.0, -1.7], [-0.05, 2.05, -1.75], 30, 1)], // mais perto da fresta: mão na testa
        [tE - 0.2, P([1.4, 2.4, -0.6], [1.8, 2.35, -0.3], [6.2, 2.6, 1.3], [6.2, 2.7, 1.3], 40, 1.55)],     // de dentro: o Elam espiando pela fresta
        [tE + (tF - tE) * 0.45, P([1.6, 2.5, 4.4], [1.3, 2.35, 3.6], rostoMae, rostoMae, 38)],              // "I know. But she wasn't..."
        [tF + 0.7, P([1.3, 2.3, 1.6], [1.0, 2.15, 0.9], [0.3, 1.75, -1.2], [0.2, 1.85, -1.4], 38, 2.1)],       // ela olha o retrato do Elam
      ], inicio, fim);
    }
    if (modo === "desliga") {
      const tO = mk("reza1", 0.3), tP = mk("olhaporta", 0.7);
      return cortes([
        [inicio, P([1.8, 2.4, 5.4], [1.4, 2.3, 4.4], [-0.2, 1.7, -1.5], [-0.15, 1.8, -1.6], 38)],          // ela abaixa o celular
        [tO - 0.3, P([-1.2, 1.6, 2.2], [-0.9, 1.7, 1.6], rostoMae, [0, 2.1, -1.75], 38)],                  // de baixo: ela ora
        [tP - 0.35, P([1.6, 2.5, 4.4], [1.3, 2.35, 3.6], [0.2, 1.85, -1.4], [0.15, 1.9, -1.5], 38, 2.0)],          // "What about Elam?": ela olha o retrato dele
      ], inicio, fim);
    }
    if (modo === "dorme") return cortes([[inicio, P([1.4, 2.6, 4.6], [1.0, 2.4, 3.4], [0, 1.6, -1.4], [0, 1.8, -1.6], 38)]], inicio, fim);
    const ehOra = modo === "ora";
    const tAbre = ehOra ? mk("abre", 0.37) : mk("entra", 0.3), tMao = ehOra ? mk("mao", 0.43) : mk("segura", 0.42);
    const mao = MAO_ELAM.toArray();
    const portaShot = P([-0.6, 2.0, -0.7], [-0.2, 2.0, -0.4], [5.2, 2.1, 1.8], [4.0, 1.9, 0.9], 44);
    const maoShot = P([-0.1, 2.0, 1.2], [0.1, 1.9, 0.8], mao, [mao[0] - 0.05, mao[1] + 0.05, mao[2]], 36, 2.3);
    const doisShot = P([-0.9, 2.9, 3.4], [-0.6, 2.8, 2.9], [1.0, 1.9, -1.3], [1.05, 1.95, -1.3], 40);
    if (!ehOra) return cortes([[inicio, portaShot], [tMao - 0.75, maoShot], [tMao + 0.9, doisShot]], inicio, fim);
    const tD = mk("desliga2", 0.12), tReza = mk("reza", 0.24), tPede = mk("pede", 0.32), tL = M.luz ?? 1e9;
    // 2º trecho (depois do flashback do Elam acordando): plano final, a câmera se afasta devagar
    if (inicio > tL + 2) return cortes([[inicio, P([-0.4, 2.4, 1.8], [-1.6, 3.6, 5.8], mao, [0.8, 1.8, -1.4], 40, 1.6)]], inicio, fim);
    const lista = [
      [inicio, P([1.6, 2.5, 5.2], [1.25, 2.4, 4.3], [-0.1, 1.9, -1.6], [-0.1, 1.95, -1.7], 38)],         // ela ao telefone
      [tD - 0.2, P([3.4, 3.0, 3.8], [3.0, 2.8, 3.2], [-0.2, 1.4, -1.0], [-0.2, 1.5, -1.3], 44, 1.3)],         // desliga e deita no escuro
      [tReza - 0.3, P([0.9, 2.3, 1.3], [0.7, 2.2, 0.8], rostoMae, [0, 2.0, -1.8], 36)],                   // "Lord, I'm so scared"
      [tPede - 0.25, P([2.6, 2.0, 1.2], [2.3, 1.8, 0.6], [1.2, 1.15, -1.2], mao, 38)],                     // a mão vazia estendida
      [Math.min(tAbre, tMao - 2.1) - 0.15, portaShot],                                                                            // a porta abre, ele entra
      [tMao - 0.75, maoShot],                                                                              // as mãos se seguram
      [tMao + 1.1, doisShot],                                                                              // "It was mine"
    ];
    if (tL < fim) {
      lista.push([tL - 0.05, P([-0.5, 2.5, 2.0], [-0.3, 2.4, 1.6], mao, mao, 38, 1.9)]);                         // a luz envolve as mãos
      lista.push([tL + 3.0, P([-0.9, 2.9, 3.4], [-0.7, 2.8, 3.0], [0.9, 1.8, -1.4], [0.9, 1.85, -1.4], 40)]);
    }
    void D;
    return cortes(lista, inicio, fim);
  }

  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x141a36, densidade: 0.006 }, ancoras: { centro: () => v3(0, 1, -1) },
    lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.05,
    debug: { maoMae: () => braceE.segura.getWorldPosition(new THREE.Vector3()), BR_SEGURA: () => BR_SEGURA, erro: () => melhor } };
}
