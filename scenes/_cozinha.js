// Base da cozinha da casa do Miguel (ep "The night my dad cried"): piso de ladrilho, bancada, geladeira com a
// lista de Natal (bicicleta vermelha) e o bilhete, mesa com contas e celular, luminária pendurada sobre a mesa,
// escada encostada na parede esquerda. Coordenadas do mundo (Miguel sentado ~2,5 de altura; adulto ~3,6).
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
export { criar, planosProporcionais, plano };

function canvasTex(THREE, w, h, desenhar) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d"); desenhar(g, w, h);
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; return t;
}
const MAO = '"Comic Sans MS", "Chalkboard SE", "Comic Neue", cursive';

// papel com textura (lista colorida ou bilhete a lápis)
export function papelLista(THREE) {
  return canvasTex(THREE, 512, 680, (g, w, h) => {
    g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#e04a3a"; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.strokeStyle = "#2f9a4a"; g.lineWidth = 6; g.strokeRect(30, 30, w - 60, h - 60);
    g.fillStyle = "#d8302a"; g.font = `bold 54px ${MAO}`; g.textAlign = "center";
    g.fillText("MY CHRISTMAS", w / 2, 110); g.fillStyle = "#2f8a3a"; g.fillText("LIST ★", w / 2, 172);
    // bicicleta vermelha
    g.strokeStyle = "#d8302a"; g.lineWidth = 12;
    g.beginPath(); g.arc(150, 430, 70, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(362, 430, 70, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(150, 430); g.lineTo(230, 330); g.lineTo(330, 330); g.lineTo(362, 430); g.moveTo(230, 330); g.lineTo(262, 430); g.lineTo(150, 430); g.moveTo(330, 330); g.lineTo(320, 290); g.lineTo(360, 280); g.moveTo(230, 330); g.lineTo(220, 300); g.stroke();
    g.fillStyle = "#333"; g.font = `bold 46px ${MAO}`; g.fillText("1. A RED BIKE!!", w / 2, 580);
    g.fillStyle = "#e8b830"; for (const [x, y] of [[60, 240], [452, 250], [70, 630], [440, 620]]) { g.font = "40px sans-serif"; g.fillText("★", x, y); }
  });
}
// bilhete dobrado (por fora só "Dad" — não revela o que está escrito dentro)
export function papelDobrado(THREE) {
  return canvasTex(THREE, 512, 384, (g, w, h) => {
    g.fillStyle = "#fdfdf8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#e6e6dc"; g.fillRect(0, h / 2 - 3, w, 6); // vinco da dobra
    g.fillStyle = "#ecece2"; g.beginPath(); g.moveTo(w, h); g.lineTo(w - 70, h); g.lineTo(w, h - 70); g.fill(); // cantinho
    g.fillStyle = "#111118"; g.font = `bold 64px ${MAO}`; g.textAlign = "center"; g.fillText("Dad ♥", w / 2, h / 2 - 50);
  });
}
// rascunho a lápis (linhas ilegíveis, para a folha na mesa do quarto)
export function papelRabisco(THREE) {
  return canvasTex(THREE, 640, 560, (g, w, h) => {
    g.fillStyle = "#fdfdf8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#c8d8f0"; g.lineWidth = 3;
    for (let y = 90; y < h; y += 72) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); }
    g.strokeStyle = "#55555e"; g.lineWidth = 5;
    [[36, 200], [36, 470], [36, 380], [36, 400], [330, 560]].forEach(([x0, x1], i) => {
      const y = 70 + i * 72; g.beginPath(); g.moveTo(x0, y);
      for (let x = x0; x < x1; x += 14) g.lineTo(x, y + Math.sin(x * 0.35 + i) * 7);
      g.stroke();
    });
  });
}
export function papelBilhete(THREE) {
  return canvasTex(THREE, 640, 560, (g, w, h) => {
    g.fillStyle = "#fdfdf8"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#c8d8f0"; g.lineWidth = 3;
    for (let y = 90; y < h; y += 72) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); }
    g.fillStyle = "#111118"; g.font = `bold 50px ${MAO}`; g.textAlign = "left";
    const L = ["Dad,", "I don't need a bike.", "I already have", "the best dad.", "           — Miguel ♥"];
    L.forEach((s, i) => g.fillText(s, 36, 80 + i * 72));
  });
}
export function telaCelular(THREE) {
  return canvasTex(THREE, 300, 560, (g, w, h) => {
    g.fillStyle = "#0e1a30"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#e8eef8"; g.font = "bold 30px sans-serif"; g.textAlign = "center"; g.fillText("2:47 AM", w / 2, 60);
    g.fillStyle = "#ffffff"; g.fillRect(16, 150, w - 32, 250);
    g.fillStyle = "#1a2a4a"; g.textAlign = "left"; g.font = "bold 28px sans-serif"; g.fillText("Mr. Carter", 32, 195);
    g.font = "26px sans-serif"; ["I need someone", "I can trust.", "You start Monday."].forEach((s, i) => g.fillText(s, 32, 245 + i * 42));
  });
}

export function montarCozinha(THREE, kit, { dia = false, amanhecer = false } = {}) {
  const { Batch, box, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(2121);
  const c = new Batch({ radius: 0.03, roughness: 0.9 });
  // piso de ladrilho
  for (let x = -8; x <= 8; x += 1) for (let z = -6; z <= 9; z += 1) c.add(x, -0.1, z, 1, 0.2, 1, (x + z) % 2 === 0 ? jitter(0xd8d0c0, r, 0.03) : jitter(0xb8ae9c, r, 0.03));
  const parede = dia ? 0xe8dcc0 : 0xb8c0d4, rodape = 0xf4f0e8;
  for (let x = -8; x <= 8; x += 1) for (let y = 0; y < 8; y++) {
    const jan = x >= -5 && x <= -3 && y >= 3 && y <= 5;
    if (!jan) c.add(x, y + 0.5, -6, 1, 1, 0.3, y === 0 ? rodape : jitter(parede, r, 0.02));
  }
  for (let z = -6; z <= 9; z += 1) for (let y = 0; y < 8; y++) {
    c.add(-8, y + 0.5, z, 0.3, 1, 1, y === 0 ? rodape : jitter(parede, r, 0.02));
    c.add(8, y + 0.5, z, 0.3, 1, 1, y === 0 ? rodape : jitter(parede, r, 0.02));
  }
  for (let x = -8; x <= 8; x += 2) for (let z = -6; z <= 9; z += 2) c.add(x, 8.1, z, 2, 0.2, 2, 0xf6f2ea);
  // janela (moldura) — o vidro é um mesh separado para mudar de cor no amanhecer
  c.add(-4, 2.95, -5.8, 3.4, 0.2, 0.5, 0xffffff); c.add(-4, 6.05, -5.8, 3.4, 0.2, 0.5, 0xffffff);
  c.add(-5.6, 4.5, -5.8, 0.2, 3.2, 0.5, 0xffffff); c.add(-2.4, 4.5, -5.8, 0.2, 3.2, 0.5, 0xffffff); c.add(-4, 4.5, -5.8, 0.12, 3.0, 0.4, 0xffffff);
  // bancada com pia e armários em cima
  c.add(1.5, 0.9, -5.3, 5.2, 1.8, 1.1, 0x5a7a9a); c.add(1.5, 1.86, -5.25, 5.4, 0.12, 1.2, 0xe8e4dc);
  for (const x of [-0.4, 1.5, 3.4]) c.add(x, 0.95, -4.73, 1.6, 1.4, 0.05, 0x4a6a8a);
  c.add(0.6, 1.9, -5.2, 1.2, 0.1, 0.7, 0xa8b0b8); c.add(0.6, 2.4, -5.6, 0.12, 0.9, 0.12, 0xb8c0c8);
  c.add(1.5, 5.6, -5.5, 5.2, 1.8, 0.8, 0x5a7a9a);
  // geladeira
  c.add(6, 2.1, -5.0, 1.9, 4.2, 1.6, 0xe8eef2); c.add(6, 3.0, -4.18, 1.85, 0.04, 0.04, 0xb8c0c8);
  c.add(5.25, 3.7, -4.15, 0.1, 0.9, 0.1, 0xa0a8b0); c.add(5.25, 1.8, -4.15, 0.1, 1.2, 0.1, 0xa0a8b0);
  // ímãs
  for (const [x, y, k] of [[6.7, 3.95, 0xe84a3a], [5.6, 1.1, 0x3a8ad8], [6.6, 1.5, 0xf2c230]]) c.add(x, y, -4.15, 0.16, 0.16, 0.06, k);
  // mesa (topo y ~1.9) e cadeiras
  c.add(0, 1.86, -1.2, 4.2, 0.14, 2.6, 0x8a5a34);
  for (const [x, z] of [[-1.9, -2.3], [1.9, -2.3], [-1.9, -0.1], [1.9, -0.1]]) c.add(x, 0.9, z, 0.18, 1.8, 0.18, 0x6a4024);
  // cadeira do pai (atrás da mesa, virada para a câmera) e outra da frente
  c.add(0, 1.0, -3.2, 1.3, 0.14, 1.2, 0x7a4a2a); c.add(0, 2.3, -3.75, 1.3, 2.6, 0.14, 0x7a4a2a);
  for (const [x, z] of [[-0.55, -2.7], [0.55, -2.7], [-0.55, -3.7], [0.55, -3.7]]) c.add(x, 0.5, z, 0.12, 1.0, 0.12, 0x6a4024);
  // escada na parede esquerda (sobe para o fundo)
  for (let i = 0; i < 9; i++) {
    const hy = 0.5 * (i + 1), z = 3.2 - i * 0.85;
    c.add(-6.6, hy / 2, z, 2.4, hy, 0.85, i % 2 ? 0x9a6a3e : 0xa8784a);
    c.add(-5.35, hy + 1.2, z, 0.1, 2.4, 0.1, 0xf4f0e8);
  }
  c.add(-5.35, 4.4, -0.2, 0.12, 0.12, 7.8, 0xf4f0e8);
  // contas espalhadas e caneca
  for (let i = 0; i < 11; i++) c.add(-1.4 + (i % 4) * 0.8 + (r() - 0.5) * 0.3, 1.95 + i * 0.004, -1.7 + Math.floor(i / 4) * 0.7 + (r() - 0.5) * 0.2, 0.55, 0.02, 0.7, i % 3 === 0 ? 0xf4e6b0 : 0xfafafa, (r() - 0.5) * 0.8);
  c.add(-1.6, 2.15, -0.4, 0.3, 0.4, 0.3, 0xd84a3a);
  root.add(c.build());
  // vidro da janela
  const vidro = box(3.0, 2.8, 0.05, 0, { material: new THREE.MeshBasicMaterial({ color: dia ? 0x9ad0f0 : 0x0f1a40 }), castShadow: false });
  vidro.position.set(-4, 4.5, -6.05); root.add(vidro);
  const lua = box(0.5, 0.5, 0.03, 0, { material: new THREE.MeshBasicMaterial({ color: 0xf4f1d6 }), castShadow: false });
  lua.position.set(-3.3, 5.2, -6.0); lua.visible = !dia; root.add(lua);
  // luminária pendente sobre a mesa
  // (pendurada num pivô no teto: pode balançar de leve — pend.rotation.z/x)
  const pend = new THREE.Group(); pend.position.set(0, 8.1, -1.2); root.add(pend);
  const cabo = box(0.04, 3.4, 0.04, 0x222222); cabo.position.set(0, -1.7, 0); pend.add(cabo);
  const cupula = box(1.1, 0.5, 1.1, 0x2a4a3a, { radius: 0.1 }); cupula.position.set(0, -3.5, 0); pend.add(cupula);
  const bulbo = box(0.3, 0.2, 0.3, 0, { material: new THREE.MeshBasicMaterial({ color: 0xffe0a0 }), castShadow: false }); bulbo.position.set(0, -3.78, 0); pend.add(bulbo);
  // luz da luminária mais contida (cabelo/barba do pai com a mesma cor em todas as cenas)
  const luzLamp = new THREE.PointLight(0xffe2bc, dia ? 0 : 8, 11, 1.3); luzLamp.position.set(0, -4.0, 0); pend.add(luzLamp);
  // lista de Natal e bilhete (na porta da geladeira)
  const lista = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.33), new THREE.MeshStandardMaterial({ map: papelLista(THREE), roughness: 0.9 }));
  lista.position.set(5.85, 2.95, -4.16); root.add(lista);
  const bilhete = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.79), new THREE.MeshStandardMaterial({ map: papelBilhete(THREE), roughness: 0.9, emissive: 0x3a3a3a }));
  bilhete.position.set(6.3, 2.0, -4.15); bilhete.visible = false; root.add(bilhete);
  // celular na mesa (tela apagada -> acende)
  const cel = new THREE.Group();
  const corpo = box(0.36, 0.05, 0.66, 0x1a1a22, { radius: 0.03 }); cel.add(corpo);
  const telaMat = new THREE.MeshBasicMaterial({ map: telaCelular(THREE), color: 0x000000, toneMapped: false });
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.6), telaMat); tela.rotation.x = -Math.PI / 2; tela.position.y = 0.03; cel.add(tela);
  const luzCel = new THREE.PointLight(0xbfd8ff, 0, 3.5, 1.5); luzCel.position.y = 0.6; cel.add(luzCel);
  cel.position.set(1.2, 1.97, -0.7); cel.rotation.y = 0.3; root.add(cel);
  const acenderCel = (v) => { telaMat.color.setScalar(v); luzCel.intensity = 4 * v; };
  // luzes gerais
  const hemi = new THREE.HemisphereLight(dia ? 0xfff4e0 : 0x8a9ad8, 0x6a5a4a, dia ? 1.2 : 0.75); root.add(hemi);
  const sol = new THREE.DirectionalLight(dia ? 0xffe8c8 : 0x8a9ad0, dia ? 1.8 : 0.45); sol.position.set(-6, 9, 8); sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); root.add(sol, sol.target);
  const frente = new THREE.PointLight(0xffe8c8, dia ? 4 : 6.5, 16, 1.3); frente.position.set(0, 4.5, 5); root.add(frente);
  // luz do amanhecer entrando pela janela (controlável)
  const aurora = new THREE.PointLight(0xffc070, 0, 14, 1.2); aurora.position.set(-4, 4.5, -4.5); root.add(aurora);
  const ceuNoite = new THREE.Color(0x0f1a40), ceuDia = new THREE.Color(0xffb878);
  const amanhecer_ = (v) => { vidro.material.color.copy(ceuNoite).lerp(ceuDia, v); aurora.intensity = 14 * v; lua.visible = !dia && v < 0.5; };
  if (amanhecer) amanhecer_(1);
  return { root, lista, bilhete, cel, acenderCel, luzLamp, pend, amanhecer: amanhecer_, hemi };
}
