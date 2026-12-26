// ELAM 19 "If God forgives, why does the guilt stay?" (26/dez/2026)
// A COZINHA à noite (torrada queimada, fumaça, o ALARME de fumaça apitando, o Elam abanando um pano), o CORREDOR (a porta que ele bateu,
// o abraço, a luz acesa no quarto da mãe), o QUARTO do Elam (pedindo perdão de joelhos), o QUARTO da mãe (ela de joelhos orando),
// o homem na MACA levado até Jesus (bíblica), alguém que continua deitado na maca, o CADERNO com "I'm sorry" sumindo,
// a casa por fora à noite e o FINAL: o Elam larga o pano, abre a janela, a fumaça sai e o alarme para.
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/elenco.js";
import { matTex, ceuSol, luzCinema, passaros, ESTILO_DIA, ESTILO_NOITE } from "./_elam-mundos.js";

const EM_PE = [{ coxa: Math.PI / 2, joelho: -Math.PI / 2 }, { coxa: Math.PI / 2, joelho: -Math.PI / 2 }];
const ANCORAS = (v3) => ({ assento: () => v3(0, 1.0, 0), ceu: () => v3(0, 5, 6), centro: () => v3(0, 1.0, 0), estrela: () => v3(0, 3, -3), lanterna: () => v3(0, 3, -3) });
const cam = (THREE, inicio, fim, a, b, alvoA, alvoB, fov = 42) => ({ inicio, fim, fn: (tt, u) => {
  const k = u * u * (3 - 2 * u) * 0.35 + u * 0.65;
  return { pos: new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k),
    alvo: new THREE.Vector3(alvoA[0] + (alvoB[0] - alvoA[0]) * k, alvoA[1] + (alvoB[1] - alvoA[1]) * k, alvoA[2] + (alvoB[2] - alvoA[2]) * k), fov }; } });

// ---------- A COZINHA à noite ----------
// Elam (diálogo) sentado num banquinho no meio da cozinha, de frente pra câmera (+z). Atrás dele (z=-4) a bancada com a torradeira e a pia;
// a JANELA fica na parede ESQUERDA (x=-4.6); o ALARME no teto, à direita, em cima de onde ele abana o pano.
const ALARME = [1.5, 5.9, -1.0];
function cozinha(THREE, kit, root) {
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), matTex(THREE, "madeira", [7, 7], { corTex: "#8a6446" })); piso.rotation.x = -Math.PI / 2; piso.position.z = 1; piso.receiveShadow = true; root.add(piso);
  const parede = 0xe8dcc8;
  root.add(em(rb(10, 6.4, 0.3, parede, 0.03), 0, 3.2, -4.3));                       // fundo
  root.add(em(rb(0.3, 6.4, 12, parede, 0.03), 4.8, 3.2, 1));                        // direita
  // parede esquerda com o VÃO da janela (x=-4.6, janela entre z=-2.4..-0.4, y=2.4..4.4)
  root.add(em(rb(0.3, 6.4, 6.6, parede, 0.03), -4.8, 3.2, 3.9));
  root.add(em(rb(0.3, 6.4, 1.6, parede, 0.03), -4.8, 3.2, -3.4));
  root.add(em(rb(0.3, 2.4, 2.0, parede, 0.03), -4.8, 1.2, -1.4));
  root.add(em(rb(0.3, 2.0, 2.0, parede, 0.03), -4.8, 5.4, -1.4));
  root.add(em(rb(10, 0.3, 12, 0xf2ece0, 0.03), 0, 6.45, 1));                         // teto
  // céu noturno lá fora (atrás da janela) com a lua
  const fora = em(rb(0.1, 3.0, 3.2, 0x1a2848, 0.01, { emissive: 0x24365e, emissiveIntensity: 0.9 }), -5.6, 3.4, -1.4); root.add(fora);
  root.add(em(bola(0.32, 0.32, 0.05, 0xfff6dc, { emissive: 0xfff0c8, emissiveIntensity: 1.6 }), -5.5, 4.0, -0.8, 0, Math.PI / 2, 0));
  // a JANELA: moldura + vidro que abre (gira pra fora, dobradiça em z=-2.4)
  for (const [w, h, d, x, y, z] of [[0.24, 0.14, 2.1, -4.7, 2.42, -1.4], [0.24, 0.14, 2.1, -4.7, 4.38, -1.4], [0.24, 2.1, 0.14, -4.7, 3.4, -2.42], [0.24, 2.1, 0.14, -4.7, 3.4, -0.38]]) root.add(em(rb(w, h, d, 0xf4f0e8, 0.03), x, y, z));
  const vidroG = new THREE.Group(); vidroG.position.set(-4.72, 3.4, -2.35); root.add(vidroG);
  vidroG.add(em(rb(0.06, 1.9, 1.9, 0xbcd4ec, 0.01, { transparent: true, opacity: 0.32, metalness: 0.1, roughness: 0.05 }), 0, 0, 0.95));
  vidroG.add(em(rb(0.1, 1.95, 0.1, 0xf4f0e8, 0.02), 0, 0, 0.95)); vidroG.add(em(rb(0.1, 0.1, 1.95, 0xf4f0e8, 0.02), 0, 0, 0.95));
  vidroG.add(em(rb(0.12, 0.18, 0.08, 0xb0a890, 0.02), 0.06, 0, 1.75));               // trinco
  // bancada do fundo, armários, pia, torradeira (com a torrada queimada), fogão
  root.add(em(rb(9.4, 1.9, 1.4, 0xf2efe8, 0.06), 0, 0.95, -3.55));
  root.add(em(rb(9.6, 0.16, 1.6, 0x6a7a8a, 0.04), 0, 1.98, -3.5));
  for (let i = 0; i < 6; i++) root.add(em(rb(0.06, 0.4, 0.06, 0xc0b8a8, 0.02), -3.9 + i * 1.56, 1.4, -2.83));
  for (let i = 0; i < 4; i++) root.add(em(rb(1.8, 1.6, 0.8, 0xf2efe8, 0.06), -2.8 + i * 1.95, 5.0, -3.8));
  root.add(em(rb(1.6, 0.1, 0.9, 0x9aa8b4, 0.03), -2.2, 2.08, -3.4));                 // pia
  root.add(em(cil(0.05, 0.05, 0.7, 0xc8ccd0), -2.2, 2.4, -3.95));
  const torr = new THREE.Group(); torr.position.set(1.3, 2.06, -3.35); root.add(torr);
  torr.add(em(rb(0.9, 0.6, 0.55, 0xd8d8dc, 0.14, { metalness: 0.5, roughness: 0.3 }), 0, 0.3, 0));
  torr.add(em(rb(0.5, 0.42, 0.08, 0x2a1a10, 0.04), 0, 0.72, 0.0, 0.25, 0, 0));        // torrada queimada saltada
  torr.add(em(rb(0.5, 0.06, 0.4, 0x3a2414, 0.02), 0.9, 0.04, 0.1));                  // outra torrada queimada no prato
  torr.add(em(cil(0.36, 0.3, 0.05, 0xf4f4f0), 0.9, 0.0, 0.1));
  root.add(em(rb(1.6, 0.12, 1.2, 0x2a2a2e, 0.03), 3.3, 2.06, -3.45));                // cooktop
  root.add(em(cil(0.22, 0.22, 0.26, 0x5a6a7a), 3.0, 2.26, -3.4));                   // panelinha
  // geladeira (direita) com desenhos presos
  root.add(em(rb(1.5, 4.4, 1.3, 0xeef0f2, 0.12), 4.0, 2.2, -0.8));
  for (const [c, y, z] of [[0xf2c230, 3.3, -0.5], [0x6ab0e8, 2.7, -1.0], [0xe86a8a, 3.0, -1.4]]) root.add(em(rb(0.04, 0.5, 0.42, c, 0.01), 3.23, y, z));
  // mesa pequena ao lado (com caneca e um bilhete dobrado)
  // o banquinho do Elam
  root.add(em(cil(0.62, 0.58, 0.16, 0xb07a4a), 0, 0.9, 0)); root.add(em(cil(0.08, 0.1, 0.84, 0x6a4a30), 0, 0.42, 0)); root.add(em(cil(0.45, 0.45, 0.04, 0x6a4a30), 0, 0.02, 0));
  // o ALARME no teto: disco branco + LED vermelho
  const alarme = new THREE.Group(); alarme.position.set(...ALARME); root.add(alarme);
  alarme.add(em(cil(0.42, 0.46, 0.14, 0xf6f6f2), 0, 0, 0)); alarme.add(em(cil(0.3, 0.3, 0.04, 0xe2e2dc), 0, -0.09, 0));
  const led = em(bola(0.06, 0.04, 0.06, 0x501010, { emissive: 0xff2010, emissiveIntensity: 0 }), 0.18, -0.12, 0.12); alarme.add(led);
  const ledLuz = new THREE.PointLight(0xff3020, 0, 2, 1.8); ledLuz.position.set(ALARME[0] + 0.18, ALARME[1] - 0.3, ALARME[2] + 0.12); root.add(ledLuz);
  // luz: noite, azul do luar pela janela + luz quente embaixo dos armários + pendente fraco no Elam
  root.add(new THREE.HemisphereLight(0x8a9ac8, 0x3a2a22, 0.75));
  const lua = new THREE.DirectionalLight(0xa8c0ff, 1.5); lua.position.set(-9, 6, -1.2); lua.target.position.set(0, 0, 0); lua.castShadow = true; root.add(lua); root.add(lua.target);
  const fita = new THREE.PointLight(0xffc888, 1.6, 7, 1.4); fita.position.set(0, 3.6, -2.9); root.add(fita);
  const rosto = new THREE.PointLight(0xffe0c0, 2.4, 10, 1.3); rosto.position.set(0.4, 4.2, 4.2); root.add(rosto);
  const pend = new THREE.PointLight(0xffd8a8, 1.2, 8, 1.5); pend.position.set(0, 5.6, 0.4); root.add(pend);
  root.add(em(cil(0.02, 0.02, 0.7, 0x3a2a1a), 0, 6.1, 0.4)); root.add(em(bola(0.32, 0.22, 0.32, 0xfff0d0, { emissive: 0xffd8a0, emissiveIntensity: 0.9 }), 0, 5.65, 0.4));
  // FUMAÇA: bolhas cinza transparentes perto do teto
  const r = kit.rng(19), fum = [];
  const cvF = document.createElement("canvas"); cvF.width = cvF.height = 128; { const g = cvF.getContext("2d"), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(220,220,226,1)"); gr.addColorStop(0.5, "rgba(210,210,218,0.45)"); gr.addColorStop(1, "rgba(200,200,210,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const txF = new THREE.CanvasTexture(cvF);
  for (let i = 0; i < 34; i++) { const b = new THREE.Sprite(new THREE.SpriteMaterial({ map: txF, transparent: true, opacity: 0.2, depthWrite: false, color: 0xc8c8d0 }));
    b.userData = { x: -3.6 + r() * 8, y: 4.6 + r() * 1.5, z: -3 + r() * 5, s: r() * 9, e: 0.5 + r() * 0.7 }; root.add(b); fum.push(b); }
  // feixe do luar entrando pela janela (visível na fumaça)
  const cv = document.createElement("canvas"); cv.width = 32; cv.height = 256; { const g = cv.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(180,200,255,0.5)"); gr.addColorStop(1, "rgba(180,200,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 32, 256); }
  const feixe = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, opacity: 0.55 }));
  feixe.position.set(-1.6, 2.6, -1.4); feixe.rotation.set(0, Math.PI / 2, -1.05); root.add(feixe);
  // o PANO (prende na mão do Elam em `depois`)
  const pano = em(rb(0.08, 0.95, 0.6, 0x5a8ad0, 0.04), 0, 0, 0); root.add(pano);
  // listras do pano
  for (const y of [-0.25, 0.25]) pano.add(em(rb(0.09, 0.08, 0.62, 0xf2f0ea, 0.01), 0, y, 0));
  return {
    alarme, pano, vidroG,
    // fumaça: k = quantidade (0..1); sai = 0..1 (indo embora pela janela)
    fumaca(t, k = 1, sai = 0) {
      fum.forEach((b, i) => { const u = b.userData;
        const x = u.x + Math.sin(t * 0.18 + u.s) * 0.6 - sai * (u.x + 5.2) * Math.min(1, sai * 1.4 + (i % 5) * 0.05);
        const z = u.z + Math.cos(t * 0.15 + u.s) * 0.5 + sai * (-1.4 - u.z) * Math.min(1, sai * 1.4);
        b.position.set(x, u.y + Math.sin(t * 0.3 + u.s) * 0.12 - sai * (u.y - 3.4) * 0.6, z);
        b.scale.setScalar(2.6 * u.e * (1 + 0.15 * Math.sin(t * 0.4 + u.s)));
        b.material.opacity = 0.22 * k * (1 - Math.max(0, sai - 0.55) / 0.45); b.visible = b.material.opacity > 0.005; });
      feixe.material.opacity = 0.25 + 0.35 * k;
    },
    // apito: liga/desliga o LED (3 bipes curtos e pausa, como alarme de verdade)
    apita(t, ligado) {
      const f = (t % 1.6); const on = ligado && (f < 0.18 || (f > 0.36 && f < 0.54) || (f > 0.72 && f < 0.9));
      led.material.emissiveIntensity = on ? 3.2 : 0.1; ledLuz.intensity = on ? 0.9 : 0;
    },
    abreJanela(k) { vidroG.rotation.y = -1.25 * k; fora.material.emissiveIntensity = 0.9 + 0.5 * k; },
  };
}

// ---------- CORREDOR + QUARTOS (em outra parte do mundo, x=30) ----------
function quarto(THREE, kit, root, ox, { parede = 0xdfe6f0, colcha = 0x7a9ad8, abajur = true, mae = false } = {}) {
  const { rb, em, bola, cil } = pecas(THREE, kit);
  const g = new THREE.Group(); g.position.set(ox, 0, 0); root.add(g);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), matTex(THREE, "madeira", [6, 6], { corTex: "#8a6a50" })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; g.add(piso);
  g.add(em(rb(12, 6.4, 0.3, parede, 0.03), 0, 3.2, -4.5)); g.add(em(rb(0.3, 6.4, 12, parede, 0.03), -5.5, 3.2, 0)); g.add(em(rb(0.3, 6.4, 12, parede, 0.03), 5.5, 3.2, 0));
  g.add(em(rb(12, 0.3, 12, 0xf2ece0, 0.03), 0, 6.45, 0)); g.add(em(rb(12, 6.4, 0.3, parede, 0.03), 0, 3.2, 6.0));
  // cama: cabeceira encostada na parede do fundo, pé virado pra frente (+z)
  g.add(em(rb(3.6, 1.0, 5.4, 0x8a5a3a, 0.1), 0, 0.5, -1.6)); g.add(em(rb(3.7, 2.4, 0.3, 0x7a4a2c, 0.1), 0, 1.2, -4.25));
  g.add(em(rb(3.5, 0.5, 5.2, 0xf4f0e8, 0.18), 0, 1.2, -1.6)); g.add(em(rb(3.55, 0.3, 3.6, colcha, 0.14), 0, 1.5, -0.7));
  g.add(em(bola(1.2, 0.3, 0.6, 0xffffff), 0, 1.6, -3.6));
  // criado-mudo + abajur
  g.add(em(rb(1.2, 1.4, 1.0, 0xa87a50, 0.08), 2.6, 0.7, -3.6));
  const ab = em(cil(0.36, 0.5, 0.6, 0xfff0d0, { emissive: 0xffd8a0, emissiveIntensity: abajur ? 1.2 : 0.05 }), 2.6, 2.1, -3.6); g.add(ab); g.add(em(cil(0.06, 0.06, 0.5, 0x5a4a3a), 2.6, 1.6, -3.6));
  const luzAb = new THREE.PointLight(0xffc888, abajur ? 3.2 : 0, 12, 1.4); luzAb.position.set(2.3, 2.6, -2.8); g.add(luzAb);
  // janela com o luar (parede esquerda)
  g.add(em(rb(0.1, 2.2, 2.2, 0x22345e, 0.01, { emissive: 0x2a4070, emissiveIntensity: 0.8 }), -5.33, 3.4, -1.4));
  g.add(em(rb(0.2, 2.4, 0.14, 0xf4f0e8, 0.02), -5.3, 3.4, -1.4)); g.add(em(rb(0.2, 0.14, 2.4, 0xf4f0e8, 0.02), -5.3, 3.4, -1.4));
  g.add(new THREE.HemisphereLight(0x8a9ac8, 0x3a2a22, 0.55));
  const lua = new THREE.DirectionalLight(0xa8c0ff, 1.1); lua.position.set(ox - 9, 6, -1.4); lua.target.position.set(ox, 0, 0); g.add(lua); root.add(lua.target);
  const rosto = new THREE.PointLight(0xffe0c0, 1.6, 10, 1.4); rosto.position.set(0.5, 4.0, 4.0); g.add(rosto);
  // decoração
  if (mae) { g.add(em(rb(0.06, 0.9, 0.7, 0x9a7a5a, 0.02), 2.6, 1.85, -3.75)); g.add(em(rb(1.6, 1.1, 0.06, 0xb88a5a, 0.03), -2.2, 3.8, -4.33)); g.add(em(rb(1.4, 0.9, 0.04, 0xc8d8e8, 0.02), -2.2, 3.8, -4.29)); }
  else { g.add(em(rb(1.2, 1.6, 0.04, 0xf2c230, 0.02), -2.4, 3.8, -4.33)); g.add(em(bola(0.5, 0.5, 0.5, 0xe86a3a), -3.8, 0.5, 1.6)); }
  return { g, luzAb, ab };
}

// ---------- O CORREDOR (x=-30): porta do Elam (esq.), porta da mãe (fundo, com a luz por baixo) ----------
function corredor(THREE, kit, root) {
  const { rb, em, cil } = pecas(THREE, kit);
  const g = new THREE.Group(); g.position.set(-30, 0, 0); root.add(g);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(10, 24), matTex(THREE, "madeira", [5, 12], { corTex: "#8a6446" })); piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; g.add(piso);
  g.add(em(rb(0.3, 6.4, 24, 0xe8dcc8, 0.03), -2.9, 3.2, 0)); g.add(em(rb(0.3, 6.4, 24, 0xe8dcc8, 0.03), 2.9, 3.2, 0)); g.add(em(rb(6, 0.3, 24, 0xf2ece0, 0.03), 0, 6.45, 0));
  g.add(em(rb(6, 6.4, 0.3, 0xe8dcc8, 0.03), 0, 3.2, -10));
  // porta do Elam (parede esquerda, z=-2.5): dobradiça em z=-3.6, abre pra dentro do quarto (x<-2.9)
  g.add(em(rb(0.1, 4.4, 2.2, 0x2a2018, 0.01, { emissive: 0x6a5030, emissiveIntensity: 0.4 }), -2.92, 2.2, -2.5));
  const pE = new THREE.Group(); pE.position.set(-2.85, 0, -3.6); g.add(pE);
  pE.add(em(rb(0.16, 4.3, 2.1, 0xf4ecdc, 0.04), 0, 2.15, 1.05)); pE.add(em(cil(0.08, 0.08, 0.2, 0xc8b080), 0.14, 2.1, 1.85, 0, 0, Math.PI / 2));
  // plaquinha "ELAM" na porta (canvas)
  { const c = document.createElement("canvas"); c.width = 256; c.height = 96; const x = c.getContext("2d"); x.fillStyle = "#f2c230"; x.fillRect(0, 0, 256, 96); x.fillStyle = "#3a2a1a"; x.font = "bold 64px sans-serif"; x.textAlign = "center"; x.fillText("ELAM", 128, 72);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.34), new THREE.MeshStandardMaterial({ map: tx })); pl.position.set(0.1, 3.4, 1.05); pl.rotation.y = Math.PI / 2; pE.add(pl); }
  // porta da mãe (no fundo, z=-9.85), fechada; a luz quente passa por BAIXO dela
  g.add(em(rb(2.2, 4.4, 0.05, 0x3a2a1a, 0.01, { emissive: 0xffc878, emissiveIntensity: 0.5 }), 0.6, 2.25, -9.86));
  const pM = new THREE.Group(); pM.position.set(-0.5, 0, -9.78); g.add(pM);
  pM.add(em(rb(2.2, 4.4, 0.16, 0xf4ecdc, 0.04), 1.1, 2.25, 0)); pM.add(em(cil(0.08, 0.08, 0.2, 0xc8b080), 1.9, 2.1, 0.14, Math.PI / 2, 0, 0));
  const fresta = em(rb(2.1, 0.05, 0.02, 0xffd890, 0.005, { emissive: 0xffc870, emissiveIntensity: 2.2 }), 0.6, 0.03, -9.68); g.add(fresta);
  const fLuz = new THREE.SpotLight(0xffc878, 6, 6, 1.2, 0.8, 1.4); fLuz.position.set(0.6, 0.15, -9.6); fLuz.target.position.set(0.6, 0, -7); g.add(fLuz); g.add(fLuz.target);
  // quadros na parede
  for (const [z, c] of [[1.5, 0x8ab0d8], [5, 0xd8a08a]]) { g.add(em(rb(0.06, 1.2, 1.6, 0x8a6a4a, 0.02), 2.82, 3.6, z)); g.add(em(rb(0.04, 1.0, 1.4, c, 0.01), 2.78, 3.6, z)); }
  const hemi = new THREE.HemisphereLight(0xb8c0d8, 0x4a3a30, 0.7); g.add(hemi);
  const teto = new THREE.PointLight(0xffe0b8, 2.2, 14, 1.3); teto.position.set(0, 5.8, 0); g.add(teto);
  return { g, pE, pM, fresta, fLuz, teto, hemi };
}

// ---------- uma casa vista de fora à noite (x=60) ----------
function casaFora(THREE, kit, root) {
  const { rb, em, bola } = pecas(THREE, kit);
  const g = new THREE.Group(); g.position.set(300, 0, 0); root.add(g);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), matTex(THREE, "grama", [40, 40], { corTex: "#2e4a32" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; g.add(chao);
  g.add(em(rb(12, 6, 8, 0xd8cdb8, 0.1), 0, 3, -6)); g.add(em(rb(13, 0.5, 9, 0x6a3a30, 0.1), 0, 6.2, -6));
  g.add(em(rb(9, 3, 7, 0x7a4038, 0.2), 0, 7.8, -6, 0, 0, 0));
  // janelas acesas (a da cozinha e a do quarto da mãe)
  const jan = [[-3.2, 3.4, 1.2], [3.2, 3.4, 1.0]].map(([x, y, k]) => { const m = em(rb(1.8, 1.6, 0.1, 0xffd890, 0.02, { emissive: 0xffc870, emissiveIntensity: 1.4 * k }), x, y, -1.95); g.add(m); return m; });
  g.add(em(rb(1.4, 3, 0.1, 0x6a4a30, 0.02), 0, 1.5, -1.95));
  for (const [x, z, s] of [[-9, -4, 1.3], [9, -7, 1.1], [-12, -12, 1.6]]) { g.add(em(rb(0.5, 3 * s, 0.5, 0x2a2018, 0.1), x, 1.5 * s, z)); g.add(em(bola(2 * s, 1.8 * s, 2 * s, 0x1e3424), x, 3.6 * s, z)); }
  // estrelas
  const pts = new THREE.BufferGeometry(); const n = 900, arr = new Float32Array(n * 3); const r = kit.rng(91);
  for (let i = 0; i < n; i++) { const a = r() * Math.PI - Math.PI / 2, b = 0.15 + r() * 1.2, R = 80; arr[i * 3] = Math.sin(a) * Math.cos(b) * R; arr[i * 3 + 1] = Math.sin(b) * R; arr[i * 3 + 2] = -Math.cos(a) * Math.cos(b) * R; }
  pts.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const est = new THREE.Points(pts, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, sizeAttenuation: true, fog: false })); g.add(est);
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 16), new THREE.MeshBasicMaterial({ color: 0x0e1834, side: THREE.BackSide, fog: false })); g.add(ceu);
  g.add(em(bola(1.6, 1.6, 0.2, 0xfff6dc, { emissive: 0xfff0c8, emissiveIntensity: 1.5, fog: false }), 18, 30, -60));
  g.add(new THREE.HemisphereLight(0x7a8ac0, 0x1a2018, 0.7));
  const lua = new THREE.DirectionalLight(0xb0c4ff, 1.2); lua.position.set(318, 30, 20); lua.target.position.set(300, 0, -6); root.add(lua); root.add(lua.target);
  const porta = new THREE.PointLight(0xffc878, 3, 10, 1.4); porta.position.set(0, 4, -0.5); g.add(porta);
  return { g, jan };
}

// ---------- o PARALÍTICO na maca (bíblica, x=120) ----------
function cafarnaum(THREE, kit, root) {
  const { rb, em, bola } = pecas(THREE, kit);
  const g = new THREE.Group(); g.position.set(600, 0, 0); root.add(g);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), matTex(THREE, "areia", [40, 40], { corTex: "#d8c08a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; g.add(chao);
  // pátio de uma casa: paredes de pedra clara, escadinha, árvore, jarros
  g.add(em(rb(16, 5, 0.8, 0xf0e2c4, 0.1), 0, 2.5, -9)); g.add(em(rb(0.8, 5, 12, 0xe8d4b0, 0.1), -8, 2.5, -3)); g.add(em(rb(0.8, 4, 8, 0xf4e8d0, 0.1), 8, 2, -5));
  g.add(em(rb(3, 3.4, 0.2, 0x3a2a20, 0.03), 2, 1.7, -8.55));
  for (let i = 0; i < 4; i++) g.add(em(rb(1.6, 0.4, 0.9, 0xd8c8a4, 0.04), -6.4, 0.2 + i * 0.4, -6.6 + i * 0.9));
  for (const [x, z] of [[5.6, -7.6], [6.4, -7.0]]) g.add(em(bola(0.45, 0.6, 0.45, 0xb8683a), x, 0.6, z));
  { const a = new THREE.Group(); a.position.set(-5, 0, -7); g.add(a); a.add(em(rb(0.5, 3, 0.5, 0x7a5a3a, 0.1), 0, 1.5, 0)); a.add(em(bola(2.0, 1.4, 2.0, 0x8aa060), 0, 3.6, 0)); }
  for (let i = 0; i < 6; i++) g.add(em(rb(3.5, 3 + (i % 3), 3.5, [0xf0e2c4, 0xe8d4b0, 0xf4e8d0][i % 3], 0.1), -14 + i * 5.5, 1.6, -16));
  return g;
}

export function elam19(THREE, kit, modo = "dialogo") {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const sm = (a, b, t) => kit.smooth(a, b, t);
  const { rb, em, bola } = pecas(THREE, kit);
  const K = cozinha(THREE, kit, root);
  const COR = corredor(THREE, kit, root);
  const QE = quarto(THREE, kit, root, 30, { colcha: 0x7a9ad8, abajur: true });                         // quarto do Elam
  const QM = quarto(THREE, kit, root, 45, { parede: 0xeee0d8, colcha: 0xd8a0a8, abajur: true, mae: true }); // quarto da mãe
  const CF = casaFora(THREE, kit, root);
  // céu do dia (só nas cenas bíblicas) — fica bem longe
  const biblica = modo.startsWith("maca") && modo !== "maca-fica";
  const CA = cafarnaum(THREE, kit, root);
  if (biblica) { const cg = new THREE.Group(); cg.position.set(600, 0, 0); root.add(cg); ceuSol(THREE, cg, { baixo: [0.98, 0.88, 0.7], alto: [0.42, 0.62, 0.92], sol: [0.4, 0.35, -0.8], corSol: [1.0, 0.9, 0.7] });
    const lg = new THREE.Group(); lg.position.set(600, 0, 0); root.add(lg); luzCinema(THREE, lg, { sol: 2.2, pos: [6, 10, 8], hemi: 1.0, contra: 0.9, corSol: 0xffe0b0 });
    const f = new THREE.PointLight(0xffe8c8, 2.0, 14, 1.3); f.position.set(600, 4, 6); root.add(f); }
  const aves = biblica ? passaros(THREE, kit, CA, { n: 4, y: 11, z: -24, dur: 18 }) : null;

  // ---- elenco ----
  const mae = criar(THREE, kit, "mamaeElam"); root.add(mae.root);
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const carregadores = ["discipuloA", "discipuloB", "discipuloC", "judeuTemplo"].map((n) => { const c = criar(THREE, kit, n); root.add(c.root); return c; });
  const paral = criar(THREE, kit, "servoElam", { semente: 391 }); root.add(paral.root);
  const povo = [["fielC", 392], ["fielE", 393], ["judeuTemplo", 394]].map(([n, s]) => { const c = criar(THREE, kit, n === "judeuTemplo" ? n : "judeuTemplo", { semente: s, veu: [0x8a9ab0, 0xb08a6a, 0x9ab08a][s % 3] }); root.add(c.root); return c; });
  const deitado = criar(THREE, kit, "fielA", { semente: 395 }); root.add(deitado.root);
  const maca = em(rb(1.6, 0.12, 3.6, 0xc8a878, 0.04), 0, 0, 0); root.add(maca);
  const maca2 = em(rb(1.5, 0.08, 3.4, 0x6a7a9a, 0.03), 0, 0, 0); root.add(maca2);   // a "maca" de hoje (tapetinho no chão do quarto)
  // o caderno com "I'm sorry" (canvas que vai apagando linha por linha)
  const cv = document.createElement("canvas"); cv.width = 768; cv.height = 1024; const cx = cv.getContext("2d");
  const txC = new THREE.CanvasTexture(cv); txC.colorSpace = THREE.SRGBColorSpace;
  const folha = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 4.0), new THREE.MeshStandardMaterial({ map: txC, roughness: 0.9 })); folha.rotation.x = -Math.PI / 2; folha.position.set(-30, 0.02, 30); root.add(folha);
  root.add(em(rb(7, 0.2, 6, 0x9a6a44, 0.04), -30, -0.1, 30));
  const lapis = em(rb(0.12, 0.12, 1.6, 0xf2c230, 0.04), -28.6, 0.1, 30.8, 0, 0.5, 0); root.add(lapis);
  { const l = new THREE.PointLight(0xffe0b8, 3, 10, 1.3); l.position.set(-30.5, 4, 32); root.add(l); root.add(new THREE.HemisphereLight(0xffffff, 0x8a6a4a, 0.15)); }
  let ultimoEstado = "";
  const desenhaFolha = (alfas) => {
    const est = alfas.map((a) => Math.round(a * 10)).join(","); if (est === ultimoEstado) return; ultimoEstado = est;
    cx.fillStyle = "#fbf7ec"; cx.fillRect(0, 0, 768, 1024);
    cx.strokeStyle = "#9cc0e0"; cx.lineWidth = 3; for (let y = 160; y < 1024; y += 120) { cx.beginPath(); cx.moveTo(40, y); cx.lineTo(728, y); cx.stroke(); }
    cx.strokeStyle = "#e8a0a0"; cx.beginPath(); cx.moveTo(110, 0); cx.lineTo(110, 1024); cx.stroke();
    cx.font = "italic bold 62px 'Comic Sans MS', 'Segoe Print', cursive"; cx.textBaseline = "alphabetic";
    alfas.forEach((a, i) => { cx.fillStyle = `rgba(40,50,110,${a})`; cx.fillText("I'm sorry, God.", 135, 145 + i * 120); });
    txC.needsUpdate = true;
  };

  let C0 = { inicio: 0, fim: 6 }, M = {};
  const esconde = () => { mae.root.visible = false; jesus.root.visible = false; carregadores.forEach((c) => (c.root.visible = false)); paral.root.visible = false; povo.forEach((c) => (c.root.visible = false)); deitado.root.visible = false; maca.visible = false; maca2.visible = false; };

  function atualizar(t, ctx = {}) {
    const { inicio, marcos } = ctx; if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false;
    const T0 = C0.inicio, tt = t - T0;
    esconde(); K.pano.visible = false;
    const naCozinha = ["dialogo", "abana", "abana2", "close", "close2", "close3", "torrada", "fumaca", "janela", "janela2", "final"].includes(modo);
    // alarme: apita em todas as cenas da cozinha, menos no final depois que a janela abre
    const tj = M.janela ?? T0 + 0.6;
    const abre = modo === "final" ? sm(tj + 1.0, tj + 2.0, t) : 0;
    K.apita(t, naCozinha && !(modo === "final" && t > tj + 2.1));
    K.fumaca(t, modo === "dialogo" ? 0.55 : modo === "fumaca" ? 1.0 : modo === "final" ? 1 : 1, modo === "final" ? sm(tj + 1.6, tj + 5.0, t) : 0);
    K.abreJanela(abre);
    aves && aves.atualizar(t);
    const bal = Math.sin(t * 1.6);

    if (modo === "dialogo") return undefined;
    if (modo === "abana2") {
      // (26/dez, pedido do usuário) "Ah… é da torrada": sem graça, abaixa o pano, vai até o banquinho e SENTA (a conversa segue sentado)
      K.pano.visible = true;
      const anda = sm(T0 + 0.5, T0 + 1.5, t), senta = sm(T0 + 1.4, T0 + 2.1, t);
      const x = 1.1 - 1.1 * anda, z = -0.2 + 0.2 * anda;
      const f = Math.sin(t * 6.5) * 0.42 * (anda > 0.02 && anda < 0.98 ? 1 : 0);
      const coxa = Math.PI / 2 + (0.32 - Math.PI / 2) * senta;
      const ry = -0.15 * (1 - anda) + (anda > 0.02 && anda < 0.9 ? -0.6 * Math.sin(Math.PI * anda) : 0);
      return { miguel: { visivel: true, pos: v3(x, 0.98 + 0.02 * senta + Math.abs(Math.cos(t * 6.5)) * 0.04 * (f ? 1 : 0), z), rot: [0, ry, 0],
        pose: { pernas: [{ coxa: coxa + f, joelho: -Math.PI / 2 }, { coxa: coxa - f, joelho: -Math.PI / 2 }], lean: 0.08 * Math.sin(Math.PI * senta) + 0.02 * bal,
          bracos: { lx: -0.15, lz: 0.12, le: 0.1, rx: -0.55 * (1 - senta) - 0.3 * senta, rz: -0.12, re: 0.6, soUm: 1 } },
        olhar: { yaw: 0.35 * (1 - anda), pitch: 0.12 - 0.1 * senta } } };
    }
    if (modo === "abana") {
      // EM PÉ embaixo do alarme, abanando o pano lá em cima (abana) / pano abaixado, sem graça, olhando a torradeira (abana2)
      K.pano.visible = true;
      const ab = modo === "abana" ? 1 : 0, w = Math.sin(t * 9);
      return { miguel: { visivel: true, pos: v3(1.1, 0.98, -0.2), rot: [0, -0.15, 0],
        pose: { pernas: EM_PE, lean: -0.04 * ab + 0.02 * bal, bracos: ab ? { lx: -0.2, lz: 0.2, le: 0.2, rx: -2.55 + 0.25 * w, rz: -0.35 + 0.25 * w, re: 0.25, soUm: 1 } : { lx: -0.15, lz: 0.12, le: 0.1, rx: -0.55, rz: -0.12, re: 0.6, soUm: 1 } },
        olhar: ab ? { yaw: 0.15 + 0.05 * Math.sin(t * 0.7), pitch: -0.55 } : { yaw: 0.35, pitch: 0.12 } } };
    }
    if (modo === "final") {
      // anda até a janela (esq.) segurando o pano; larga o pano; abre a janela; a fumaça sai; vira pra câmera, aliviado
      const anda = sm(T0 + 0.1, tj + 0.6, t), larga = sm(tj + 0.5, tj + 0.9, t), vira = sm(tj + 3.0, tj + 3.8, t);
      const x = 1.1 - 4.0 * anda, z = -0.2 - 1.0 * anda;
      K.pano.visible = true;
      const ry = anda < 0.98 ? -Math.PI / 2 * sm(0, 0.3, anda) : -Math.PI / 2 * (1 - vira);
      const f = Math.sin(t * 6.5) * 0.42 * (anda > 0.02 && anda < 0.98 ? 1 : 0);
      const brJ = sm(tj + 0.9, tj + 1.2, t) * (1 - sm(tj + 2.2, tj + 2.6, t));
      return { miguel: { visivel: true, pos: v3(x, 0.98 + Math.abs(Math.cos(t * 6.5)) * 0.04 * (f ? 1 : 0), z), rot: [0, ry, 0],
        pose: { pernas: f ? [{ coxa: Math.PI / 2 + f, joelho: -Math.PI / 2 }, { coxa: Math.PI / 2 - f, joelho: -Math.PI / 2 }] : EM_PE, lean: 0.02 * bal,
          bracos: { lx: -0.15 - 1.4 * brJ, lz: 0.12, le: 0.2, rx: -0.55 * (1 - larga) - 0.15 * larga, rz: -0.12, re: 0.6 * (1 - larga), soUm: 1 } },
        olhar: { yaw: 0.1 * Math.sin(t * 0.5), pitch: 0.02 - 0.12 * vira } } };
    }
    if (["close", "close2", "close3", "torrada", "fumaca", "janela", "janela2"].includes(modo)) return { miguel: { visivel: false } };

    if (modo === "ora") {
      // de joelhos ao lado da cama, mãos juntas, cabeça baixa, de olhos fechados (pedindo perdão de novo e de novo)
      const reza = 0.5 + 0.5 * Math.sin(t * 2.2);
      return { miguel: { visivel: true, pos: v3(30 + 0.0, 0.8, 2.0), rot: [0, Math.PI, 0],
        pose: { pernas: EM_PE, lean: 0.12 + 0.04 * reza, bracos: { lx: -1.05, lz: -0.32, le: 0.9, rx: -1.05, rz: 0.32, re: 0.9 } }, olhar: { yaw: 0, pitch: 0.12 } } };
    }
    if (modo === "porta" || modo === "porta2") {
      // o corredor: o Elam na porta do quarto dele, a mãe no corredor; em "slammed" (ou no fim) a porta bate
      mae.root.visible = true; mae.root.position.set(-30 + 0.6, 0, -0.6); mae.root.rotation.y = -Math.PI / 2 - 0.3;
      const tb = M.bate ?? (modo === "porta2" ? T0 + 0.7 : C0.fim - 1.6);
      const bate = sm(tb, tb + 0.22, t), dentro = sm(tb - 0.5, tb - 0.1, t);
      COR.pE.rotation.y = 1.45 * (1 - bate);
      mae.pose(t, { lean: 0.04, bracos: { lx: -0.6 + 0.4 * bate, lz: 0.2, le: 0.6, rx: -0.3, rz: -0.15, re: 0.4 }, cabeca: { yaw: -0.05, pitch: 0.12 }, expr: { smile: 0, triste: 0.5 + 0.4 * bate, susto: 0.6 * bate * (1 - sm(tb + 0.6, tb + 1.4, t)) } });
      const grito = t < tb ? 1 : 0;
      return { miguel: { visivel: t < tb + 0.15, pos: v3(-30 - 2.2 - 0.9 * dentro, 0.98, -2.5), rot: [0, Math.PI / 2 - 0.35, 0],
        pose: { pernas: EM_PE, lean: -0.05 * grito, bracos: { lx: -0.35 * grito, lz: 0.5 * grito, le: 0.4, rx: -0.35 * grito, rz: -0.5 * grito, re: 0.4 } }, olhar: { yaw: 0, pitch: 0.05 } } };
    }
    if (modo === "abraco" || modo === "volta") {
      // a mãe se abaixa e abraça o Elam no corredor (volta: ele bate na porta dela e ela abre e abraça)
      mae.root.visible = true;
      const ta = modo === "volta" ? T0 + 1.6 : T0 + 0.3, ab = sm(ta, ta + 0.9, t);
      COR.pE.rotation.y = 1.45;
      COR.pM.rotation.y = 0;
      if (modo === "volta") { COR.fresta.material.emissiveIntensity = 2.2; COR.pM.rotation.y = 1.4 * sm(ta - 0.7, ta - 0.1, t); mae.root.visible = t > ta - 0.35; }
      const mz = modo === "volta" ? -8.2 : -1.0;
      mae.root.position.set(-30 + 0.3, -0.15 * ab, mz); mae.root.rotation.y = modo === "volta" ? 0 : -Math.PI / 2 + 0.25;
      mae.pose(t, { lean: 0.35 * ab, bracos: { lx: -1.2 * ab - 0.1, lz: -0.55 * ab, le: 0.9 * ab, rx: -1.2 * ab - 0.1, rz: 0.55 * ab, re: 0.9 * ab }, cabeca: { yaw: 0, pitch: 0.25 * ab }, expr: { smile: 0.55 * ab, fechados: ab > 0.8 ? 1 : 0, triste: 0.15 } });
      const bate = modo === "volta" ? Math.max(0, Math.sin((t - T0) * 9)) * (t - T0 < 1.4 ? 1 : 0) : 0;
      return { miguel: { visivel: true, pos: modo === "volta" ? v3(-30 + 0.3, 0.98, mz + 1.55 - 0.25 * ab) : v3(-30 - 1.25 + 0.15 * ab, 0.98, -1.0 + 0.15 * ab), rot: [0, modo === "volta" ? Math.PI : Math.PI / 2 - 0.25, 0],
        pose: { pernas: EM_PE, lean: 0.08 * ab, bracos: ab > 0.1 ? { lx: -1.4 * ab, lz: 0.5 * ab, le: 0.7 * ab, rx: -1.4 * ab, rz: -0.5 * ab, re: 0.7 * ab } : { lx: -0.15, lz: 0.12, le: 0.1, rx: -1.3 - 0.3 * bate, rz: -0.2, re: 1.2, soUm: 1 } },
        olhar: { yaw: 0, pitch: -0.1 } } };
    }
    if (modo === "luz") { COR.fresta.material.emissiveIntensity = 2.0 + 0.4 * Math.sin(t * 1.3); COR.teto.intensity = 0.15; COR.hemi.intensity = 0.25; return { miguel: { visivel: false } }; }

    if (["mae", "mae2", "maeLevanta"].includes(modo)) {
      // a mãe de JOELHOS ao lado da cama, cotovelos na cama, mãos juntas, olhos fechados, orando pelo Elam
      mae.root.visible = true;
      const lev = modo === "maeLevanta" ? sm(T0 + 1.2, T0 + 2.6, t) : 0;
      mae.root.position.set(45 + 2.25, -1.05 + 1.05 * lev, -1.2); mae.root.rotation.y = -Math.PI / 2 + 0.25 * lev;
      const reza = Math.sin(t * 1.4);
      mae.pose(t, { lean: 0.16 * (1 - lev) + 0.02 * reza, bracos: lev < 0.5 ? { lx: -1.25, lz: -0.3, le: 0.95, rx: -1.25, rz: 0.3, re: 0.95 } : { lx: -0.15, lz: 0.12, le: 0.1, rx: -0.15, rz: -0.12, re: 0.1 },
        cabeca: { yaw: 0, pitch: 0.08 * (1 - lev) - 0.1 * lev }, expr: { fechados: lev > 0.6 ? 0 : 1, smile: 0.25 + 0.5 * lev, lagrima: modo === "mae2" ? 0.6 : 0.3 * (1 - lev) } });
      if (modo === "maeLevanta") { const apaga = sm(C0.fim - 1.0, C0.fim - 0.6, t); QM.luzAb.intensity = 3.2 * (1 - 0.85 * apaga); QM.ab.material.emissiveIntensity = 1.2 * (1 - 0.9 * apaga); }
      return { miguel: { visivel: false } };
    }
    if (modo === "caderno") {
      // "I'm sorry, God." escrito 5 vezes; fica inteiro e legível ~2 s, depois as linhas somem uma a uma (de baixo pra cima)
      const t1 = T0 + 2.2, passo = Math.max(0.5, (C0.fim - 1.2 - t1) / 5);
      desenhaFolha([0, 1, 2, 3, 4].map((i) => 1 - sm(t1 + (4 - i) * passo, t1 + (4 - i) * passo + 0.5, t)));
      lapis.position.set(-28.6 - 0.05 * Math.sin(t), 0.1, 30.8);
      return { miguel: { visivel: false } };
    }
    if (modo === "casa") { CF.jan.forEach((j, i) => { j.material.emissiveIntensity = 1.3 + 0.1 * Math.sin(t * 0.8 + i); }); return { miguel: { visivel: false } }; }

    if (modo === "fica") {
      // alguém de hoje, deitado no tapetinho do quarto à noite, mãos juntas no peito, olhos abertos pro teto (perdoado, mas não levanta)
      deitado.root.visible = true; maca2.visible = true;
      maca2.position.set(30 - 2.2, 0.05, 2.6); maca2.rotation.set(0, 0.35, 0);
      deitado.root.position.set(30 - 2.2, 0.42, 2.6); deitado.root.rotation.set(-Math.PI / 2, 0, 0.35); deitado.root.rotation.order = "YXZ"; deitado.root.rotation.set(-Math.PI / 2, 0.35, 0);
      const pis = (t % 3.4) < 0.15 ? 1 : 0;
      deitado.pose(t, { bracos: { lx: -0.9, lz: -0.4, le: 1.3, rx: -0.9, rz: 0.4, re: 1.3 }, cabeca: { yaw: 0.05 * Math.sin(t * 0.3), pitch: 0 }, expr: { smile: 0, triste: 0.5, fechados: pis } });
      QE.luzAb.intensity = 1.2;
      return { miguel: { visivel: false } };
    }

    // ---- bíblica: o paralítico na maca ----
    jesus.root.visible = true; povo.forEach((c) => (c.root.visible = true));
    const X = 600;
    jesus.root.position.set(X - 0.6, 0, -4.4); jesus.root.rotation.y = 0.15;
    povo[0].root.position.set(X - 4.2, 0, -5.6); povo[0].root.rotation.y = 0.6; povo[1].root.position.set(X + 3.6, 0, -6.2); povo[1].root.rotation.y = -0.5; povo[2].root.position.set(X - 2.6, 0, -7.4); povo[2].root.rotation.y = 0.3;
    if (modo === "maca") {
      // quatro homens carregando a maca até Jesus (vêm da direita/frente)
      const k = sm(T0 + 0.2, Math.min(C0.fim - 0.4, T0 + 4.2), t), anda = k > 0.01 && k < 0.99 ? 1 : 0;
      const mx = X + 6.5 - 5.8 * k, mz = 2.6 - 4.2 * k, my = 2.3 - 1.9 * sm(0.9, 1, k);
      maca.visible = true; maca.position.set(mx, my, mz); maca.rotation.set(0, 0.85 * (1 - k), 0);
      paral.root.visible = true; paral.root.rotation.order = "YXZ"; paral.root.rotation.set(-Math.PI / 2, 0.85 * (1 - k), 0); paral.root.position.set(mx, my + 0.42, mz);
      paral.pose(t, { bracos: { lx: -0.1, lz: 0.2, le: 0.1, rx: -0.1, rz: -0.2, re: 0.1 }, cabeca: { yaw: 0, pitch: -0.2 }, expr: { smile: 0, triste: 0.5 } });
      const off = [[-0.9, -1.6], [0.9, -1.6], [-0.9, 1.6], [0.9, 1.6]];
      carregadores.forEach((c, i) => { c.root.visible = true; const a = 0.85 * (1 - k), [ox, oz] = off[i];
        c.root.position.set(mx + ox * Math.cos(a) + oz * Math.sin(a) + Math.sign(ox) * 0.5 * Math.cos(a), 0, mz - ox * Math.sin(a) + oz * Math.cos(a) - Math.sign(ox) * 0.5 * Math.sin(a));
        c.root.rotation.y = Math.PI + a + 0.6 * (1 - k);
        c.pose(t, { andar: anda, fase: t * 1.6 + i, bracos: { lx: -0.7 * (1 - sm(0.9, 1, k)), lz: Math.sign(ox) * 0.3, le: 0.6, rx: -0.7 * (1 - sm(0.9, 1, k)), rz: -0.3, re: 0.6 }, expr: { smile: 0.3 } }); });
      // Jesus olha pra baixo pro homem e fala
      const fala = M.fala ?? T0 + 4.0;
      jesus.pose(t, { lean: 0.12 * sm(fala - 0.6, fala, t), bracos: { lx: -0.8 * sm(fala - 0.4, fala + 0.3, t), lz: 0.3, le: 0.3, rx: 0.05, rz: -0.1, re: 0.1 }, cabeca: { yaw: 0.25 * k, pitch: 0.35 * sm(0.8, 1, k) }, expr: { smile: 0.6 } });
      povo.forEach((c, i) => c.pose(t, { cabeca: { yaw: 0.1 * Math.sin(t * 0.6 + i), pitch: 0.15 }, expr: { smile: 0.2 } }));
      return { miguel: { visivel: false } };
    }
    if (modo === "macaJesus") {
      // a maca no chão na frente de Jesus; Jesus se inclina, mão estendida: "Filho, os teus pecados estão perdoados"
      maca.visible = true; maca.position.set(X - 0.7, 0.08, -1.6); maca.rotation.set(0, 0, 0);
      paral.root.visible = true; paral.root.rotation.order = "YXZ"; paral.root.rotation.set(-Math.PI / 2, 0, 0); paral.root.position.set(X - 0.7, 0.5, -1.6);
      const olha = sm(T0 + 0.4, T0 + 1.2, t);
      paral.pose(t, { bracos: { lx: -0.1, lz: 0.2, le: 0.1, rx: -0.1, rz: -0.2, re: 0.1 }, cabeca: { yaw: 0, pitch: -0.5 * olha }, expr: { smile: 0.5 * sm(T0 + 1.6, T0 + 2.4, t), triste: 0.4 * (1 - olha), brilho: 0.7 * olha } });
      jesus.root.position.set(X - 0.7, 0, -4.0); jesus.root.rotation.y = 0;
      jesus.pose(t, { lean: 0.25, bracos: { lx: -0.9, lz: 0.25, le: 0.25, rx: 0.05, rz: -0.1, re: 0.1, soUm: 1 }, cabeca: { yaw: 0, pitch: 0.45 }, expr: { smile: 0.8 } });
      carregadores.forEach((c, i) => { c.root.visible = true; c.root.position.set(X - 3.2 + (i % 2) * 5.0, 0, -0.8 + Math.floor(i / 2) * 1.6); c.root.rotation.y = (i % 2 ? -1 : 1) * 1.2; c.pose(t, { cabeca: { yaw: 0, pitch: 0.1 }, expr: { smile: 0.4 } }); });
      povo.forEach((c, i) => c.pose(t, { cabeca: { yaw: 0.1 * Math.sin(t * 0.6 + i), pitch: 0.15 }, expr: { smile: 0.3 } }));
      return { miguel: { visivel: false } };
    }
    if (modo === "macaLevanta") {
      // ele LEVANTA, enrola a maca, põe no ombro e vai embora; o povo levanta as mãos, espantado
      const lev = sm(T0 + 0.5, T0 + 1.8, t), anda = sm(T0 + 2.6, C0.fim, t);
      paral.root.visible = true; paral.root.rotation.order = "YXZ";
      paral.root.rotation.set(-Math.PI / 2 * (1 - lev), lev > 0.95 ? 1.9 * sm(T0 + 2.2, T0 + 2.6, t) : 0, 0);
      const px = X - 0.7 + 5.0 * anda, pz = -1.6 + 3.0 * anda;
      paral.root.position.set(px, 0.5 + 0.48 * lev, pz);
      paral.pose(t, { andar: anda > 0.01 && anda < 0.99 ? 1 : 0, fase: t * 1.6, bracos: lev > 0.9 ? { lx: -0.15, lz: 0.12, le: 0.1, rx: -2.2, rz: -0.35, re: 1.6, soUm: 1 } : { lx: -0.1, lz: 0.2, le: 0.1, rx: -0.1, rz: -0.2, re: 0.1 }, cabeca: { yaw: 0, pitch: -0.1 * (1 - lev) }, expr: { smile: 1, aberta: 0.4 * lev } });
      // a maca: no chão → enrolada no ombro dele
      const enrola = sm(T0 + 1.8, T0 + 2.4, t);
      maca.visible = true;
      if (enrola < 1) { maca.position.set(X - 0.7, 0.08, -1.6); maca.rotation.set(0, 0, 0); maca.scale.set(1, 1 + 3 * enrola, 1 - 0.75 * enrola); }
      else { maca.scale.set(0.35, 3.0, 0.3); maca.position.set(px, 3.7, pz); maca.rotation.set(0, 1.9, Math.PI / 2); }
      jesus.root.position.set(X - 0.7, 0, -4.0); jesus.root.rotation.y = 0.5 * anda;
      jesus.pose(t, { lean: 0.05, bracos: { lx: -0.4, lz: 0.25, le: 0.25, rx: 0.05, rz: -0.1, re: 0.1, soUm: 1 }, cabeca: { yaw: 0.4 * anda, pitch: 0.1 }, expr: { smile: 0.9 } });
      const esp = sm(T0 + 1.0, T0 + 1.8, t);
      carregadores.forEach((c, i) => { c.root.visible = true; c.root.position.set(X - 3.2 + (i % 2) * 5.0, 0, -0.8 + Math.floor(i / 2) * 1.6); c.root.rotation.y = (i % 2 ? -1 : 1) * 1.2;
        c.pose(t, { bracos: { lx: -2.4 * esp, lz: 0.35, le: 0.2, rx: -2.4 * esp, rz: -0.35, re: 0.2 }, cabeca: { yaw: 0, pitch: -0.1 }, expr: { smile: 0.9 * esp, aberta: 0.5 * esp } }); });
      povo.forEach((c, i) => c.pose(t, { bracos: { lx: -2.2 * esp, lz: 0.35, le: 0.2, rx: -0.2, rz: -0.1, re: 0.2, soUm: 1 }, cabeca: { yaw: 0.1 * Math.sin(t * 0.6 + i), pitch: 0.05 }, expr: { smile: 0.8 * esp, susto: 0.4 * esp } }));
      return { miguel: { visivel: false } };
    }
    return { miguel: { visivel: false } };
  }
  atualizar(0);

  // ---- câmeras de cada modo ----
  const P = (m, fim, inicio) => {
    C0 = { inicio, fim }; M = { ...M, ...(m || {}) };
    const d = fim - inicio, A = inicio + d * 0.5;
    const Ax = ALARME;
    switch (modo) {
      case "abana": return [cam(THREE, inicio, fim, [3.2, 2.4, 9.5], [1.9, 3.2, 5.6], [1.2, 3.2, -0.6], [1.2, 3.8, -0.8], 50)];         // de frente-baixo: ele abanando + o alarme no teto
      case "abana2": return [cam(THREE, inicio, fim, [2.6, 3.4, 7.8], [1.8, 3.3, 7.0], [1.0, 2.8, -0.3], [0.3, 2.7, -0.1], 44)];
      case "close": return [cam(THREE, inicio, fim, [Ax[0] - 1.6, Ax[1] - 2.4, Ax[2] + 2.8], [Ax[0] - 1.1, Ax[1] - 1.9, Ax[2] + 2.0], [Ax[0], Ax[1] - 0.15, Ax[2]], [Ax[0], Ax[1] - 0.12, Ax[2]], 40)];
      case "close2": return [cam(THREE, inicio, fim, [Ax[0] + 2.4, Ax[1] - 2.0, Ax[2] + 1.6], [Ax[0] + 1.6, Ax[1] - 1.5, Ax[2] + 1.0], [Ax[0], Ax[1] - 0.1, Ax[2]], [Ax[0], Ax[1] - 0.1, Ax[2]], 42)];
      case "close3": return [cam(THREE, inicio, A, [1.4, 3.6, 2.2], [1.3, 3.3, 1.4], [1.3, 2.4, -3.35], [1.3, 2.5, -3.35], 44),                              // a torradeira (o fogo já acabou)
        cam(THREE, A, fim, [Ax[0] - 1.2, Ax[1] - 2.2, Ax[2] + 2.4], [Ax[0] - 0.9, Ax[1] - 1.8, Ax[2] + 1.8], [Ax[0], Ax[1] - 0.15, Ax[2]], [Ax[0], Ax[1] - 0.15, Ax[2]], 40)]; // …e o alarme ainda apitando
      case "torrada": return [cam(THREE, inicio, fim, [2.2, 3.4, 1.6], [1.6, 3.0, 0.6], [1.4, 2.5, -3.35], [1.4, 2.5, -3.35], 42)];
      case "janela2": return [cam(THREE, inicio, fim, [-2.0, 3.2, 1.8], [-2.9, 3.4, 0.6], [-4.7, 3.5, -1.4], [-4.7, 3.6, -1.4], 40)];
      case "fumaca": return [cam(THREE, inicio, fim, [3.0, 4.6, 6.0], [1.4, 4.9, 4.2], [-1.2, 4.6, -1.4], [-1.6, 4.9, -1.6], 50)];
      case "janela": return [cam(THREE, inicio, A, [-0.6, 3.6, 3.6], [-1.4, 3.5, 2.4], [-4.0, 3.4, -1.4], [-4.4, 3.4, -1.4], 46), cam(THREE, A, fim, [-2.0, 3.2, 1.8], [-2.9, 3.4, 0.6], [-4.7, 3.5, -1.4], [-4.7, 3.6, -1.4], 40)];
      case "final": { const tj = M.janela ?? inicio + 0.6; const B = Math.min(fim - 2.2, tj + 3.0); return [
        cam(THREE, inicio, B, [0.6, 3.4, 6.2], [-1.0, 3.5, 4.4], [-3.4, 3.0, -1.2], [-3.8, 3.2, -1.3], 46),        // ele abre a janela, a fumaça sai
        cam(THREE, B, fim, [-1.6, 3.2, 4.4], [-2.2, 3.1, 3.4], [-2.9, 2.9, -1.2], [-2.9, 2.95, -1.2], 40) ]; }       // vira pra câmera, aliviado
      case "ora": return [cam(THREE, inicio, fim, [30 + 1.4, 4.1, -3.9], [30 + 0.9, 3.9, -3.3], [30, 3.1, 1.9], [30, 3.15, 1.9], 50)];   // por cima da cama: ele de joelhos, pedindo de novo
      case "porta": return [cam(THREE, inicio, fim, [-30 + 2.0, 3.4, 4.2], [-30 + 1.4, 3.3, 3.0], [-30 - 1.8, 2.8, -2.0], [-30 - 2.0, 2.9, -2.2], 46)];
      case "porta2": return [cam(THREE, inicio, fim, [-30 + 1.6, 3.6, 2.8], [-30 + 1.2, 3.5, 2.2], [-30 - 2.6, 3.0, -2.4], [-30 - 2.6, 3.0, -2.6], 42)];
      case "abraco": return [cam(THREE, inicio, fim, [-30 - 2.4, 4.0, 7.6], [-30 - 2.0, 3.8, 6.4], [-30 - 0.5, 2.8, -1.0], [-30 - 0.5, 2.8, -1.0], 44)];
      case "volta": return [cam(THREE, inicio, fim, [-30 + 1.2, 4.4, 7.0], [-30 + 1.0, 4.2, 5.4], [-30 + 0.3, 2.9, -7.6], [-30 + 0.3, 2.9, -7.6], 34)];
      case "luz": return [cam(THREE, inicio, fim, [-30 + 0.2, 1.6, 2.0], [-30 + 0.4, 1.0, -3.0], [-30 + 0.6, 0.8, -9.7], [-30 + 0.6, 0.6, -9.7], 46)];   // a luz embaixo da porta da mãe
      case "mae": return [cam(THREE, inicio, fim, [45 - 2.4, 3.2, 3.8], [45 - 1.8, 3.0, 3.0], [45 + 2.25, 2.0, -1.2], [45 + 2.25, 2.1, -1.2], 44)];
      case "mae2": return [cam(THREE, inicio, fim, [45 - 1.6, 2.3, 3.0], [45 - 1.2, 2.3, 2.4], [45 + 2.25, 2.3, -1.2], [45 + 2.25, 2.35, -1.2], 40)];   // de perto, as mãos juntas e o rosto
      case "maeLevanta": return [cam(THREE, inicio, fim, [45 - 1.6, 4.0, 3.6], [45 - 1.0, 3.8, 2.8], [45 + 2.25, 2.4, -1.2], [45 + 2.3, 2.8, -1.2], 46)];
      case "caderno": return [cam(THREE, inicio, fim, [-30, 6.6, 31.9], [-30, 5.8, 31.5], [-30, 0, 30.15], [-30, 0, 30.1], 46)];
      case "casa": return [cam(THREE, inicio, fim, [300 + 3, 3.0, 20], [300 + 1.4, 4.4, 16], [300, 4.0, -4], [300, 5.0, -4], 46)];
      case "fica": return [cam(THREE, inicio, A, [30 - 2.2 + 3.4, 2.4, 2.6 + 3.6], [30 - 2.2 + 2.8, 2.2, 2.6 + 3.0], [30 - 2.2, 0.6, 2.4], [30 - 2.2, 0.6, 2.4], 44), cam(THREE, A, fim, [30 - 2.2 + 0.6, 6.4, 2.6 + 2.6], [30 - 2.2 + 0.3, 5.8, 2.6 + 1.8], [30 - 2.2, 0.4, 2.6], [30 - 2.2, 0.4, 2.4], 46)];
      case "maca": return [cam(THREE, inicio, fim, [600 + 4.0, 5.6, 12.0], [600 + 1.6, 5.0, 9.6], [600 + 2.0, 1.8, -1.0], [600 - 0.2, 2.2, -2.6], 50)];
      case "macaJesus": return [cam(THREE, inicio, fim, [600 + 1.6, 5.2, 4.4], [600 + 1.0, 4.8, 3.4], [600 - 0.7, 1.8, -2.6], [600 - 0.7, 2.0, -2.8], 46)];   // por trás do homem deitado, Jesus olhando pra ele
      case "macaLevanta": return [cam(THREE, inicio, fim, [600 + 3.0, 4.6, 12.0], [600 + 4.8, 4.6, 10.4], [600 + 0.0, 2.6, -1.6], [600 + 3.0, 2.8, 0.4], 50)];
      default: return undefined;
    }
  };
  const ret = { root, atualizar, estilo: biblica ? ESTILO_DIA : ESTILO_NOITE, nevoa: biblica ? { cor: 0xf0e0c0, densidade: 0.005 } : { cor: 0x141c30, densidade: 0.004 },
    ancoras: ANCORAS(v3), lugares: { principal: { pos: [0, 1.0, 0], rotY: 0 } } };
  if (modo !== "dialogo") ret.planos = P;
  // o pano preso na mão direita do Elam
  ret.depois = (t, atores) => {
    const an = atores?.miguel?.ancoras; if (!an?.mao || !K.pano.visible) return;
    const solta = modo === "final" ? sm((M.janela ?? C0.inicio + 0.6) + 0.5, (M.janela ?? C0.inicio + 0.6) + 0.9, t) : 0;
    const p = root.worldToLocal(an.mao(-1).clone());
    if (solta > 0) { const cai = Math.min(1, solta); K.pano.position.set(p.x, Math.max(0.05, p.y - 0.5 - 2.6 * cai), p.z + 0.2); K.pano.rotation.set(0, 0.3, Math.PI / 2 * cai); return; }
    K.pano.position.set(p.x, p.y - 0.45, p.z + 0.05); K.pano.rotation.set(0, 0.2, 0.15 * Math.sin(t * 9) * (modo === "abana" ? 1 : 0));
  };
  return ret;
}
