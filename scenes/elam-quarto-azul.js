// ELAM 11 "Why am I sad if nothing happened?" (23/dez/2026): o quarto do Elam com a LUZ APAGADA, tudo em tons ESCUROS e AZUIS
// (paredes, cama, cobertor). Ele senta na cama com as pernas debaixo do cobertor (volume das pernas e dos pés aparecendo) e o
// TABLET no colo acende o rosto dele com luz fria. Na parede do fundo, a PORTA entreaberta com a luz quente do CORREDOR
// (a mãe deixa acesa toda noite). Estrelinhas que brilham no escuro, lua na janela. Planos de frente (frente: sim).
import { pecas } from "./_redondo.js";
import { matTex, vagalumes, ESTILO_NOITE } from "./_elam-mundos.js";

export const perfil = { id: "elam-quarto-azul", nome: "Quarto do Elam, luz apagada, azul (tablet no colo)" };

// (23/dez) as pernas reais furavam o cobertor: escondidas; o cobertor desenha as pernas esticadas
if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = true;
export function construir(THREE, kit) {
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const r = kit.rng(1111);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const parede = (w, h, mat, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); return m; };

  // ---- piso, paredes, teto (azul-escuro) ----
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), matTex(THREE, "madeira", [6, 7], { corTex: "#6a7aa4" }));
  piso.rotation.x = -Math.PI / 2; piso.position.set(0, 0, 3); piso.receiveShadow = true; root.add(piso);
  const matParede = matTex(THREE, "reboco", [4, 3], { corTex: "#a8b4d8" });
  parede(14, 7, matParede, 0, 3.5, -2.6, 0);
  parede(16, 7, matParede, -5.2, 3.5, 3, Math.PI / 2);
  parede(16, 7, matParede, 5.2, 3.5, 3, -Math.PI / 2);
  parede(14, 7, matParede, 0, 3.5, 9, Math.PI);
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), new THREE.MeshStandardMaterial({ color: 0x7a88b4, roughness: 1 }));
  teto.rotation.x = Math.PI / 2; teto.position.set(0, 7, 3); root.add(teto);
  root.add(em(rb(14, 0.22, 0.06, 0x4a5888, 0.02), 0, 0.11, -2.56));

  // ---- cama azul-escura ----
  const madeira = 0x4e64a0;
  root.add(em(rb(2.6, 0.45, 4.0, madeira, 0.1), 0, 0.22, -0.2));
  root.add(em(rb(2.4, 0.26, 3.8, 0x6a80b8, 0.12), 0, 0.5, -0.2));                         // colchão (topo ≈ 0.63)
  root.add(em(rb(2.7, 1.9, 0.22, madeira, 0.12), 0, 0.95, -2.3));                         // cabeceira
  for (const x of [-0.9, 0.9]) root.add(em(bola(0.16, 0.16, 0.16, 0x4a5e96), x, 1.95, -2.3));
  root.add(em(rb(1.9, 0.5, 0.75, 0x6a7cb8, 0.24), 0, 0.85, -1.75, -0.35));               // travesseiro
  // COBERTOR por cima das pernas: volume das coxas/canelas + dois montinhos dos pés (nunca parecer sem pernas)
  const corCob = 0x5a78b8;
  // cobertor grosso cobrindo as pernas esticadas: base lisa + duas pernas compridas e retas + os pés levantando o pano no fim
  root.add(em(rb(2.35, 0.46, 2.9, corCob, 0.2), 0, 0.92, 0.95));
  for (const x of [-0.33, 0.33]) { root.add(em(rb(0.62, 0.16, 1.3, corCob, 0.08), x, 1.12, 0.85)); root.add(em(rb(0.5, 0.2, 0.26, corCob, 0.1), x, 1.2, 1.5)); }
  root.add(em(rb(0.16, 0.7, 2.0, corCob, 0.07), 1.25, 0.45, 0.8));                         // caindo pelo lado
  root.add(em(rb(2.0, 0.05, 0.25, 0x5a74b8, 0.02), 0, 1.0, -0.38));                       // dobra (barra) na cintura
  for (let i = 0; i < 0; i++) root.add(em(bola(0.045, 0.02, 0.045, 0xbfd0ff, { emissive: 0x8fa8ff, emissiveIntensity: 0.25 }), -0.9 + (i % 5) * 0.45, 1.01, 0.1 + Math.floor(i / 5) * 0.9));

  // ---- TABLET no colo, inclinado pra ele, tela acesa (feed de fotos) ----
  const tela = (() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 360; const g = c.getContext("2d");
    g.fillStyle = "#f4f6fb"; g.fillRect(0, 0, 256, 360);
    const cores = [["#f2c6a0", "#9ad0f0"], ["#ffd890", "#f0a0b8"], ["#b8e0a8", "#ffd0a0"], ["#c8b8f0", "#f8e0a0"]];
    for (let i = 0; i < 4; i++) { const y = 10 + i * 88; g.fillStyle = cores[i][1]; g.fillRect(12, y, 232, 78); g.fillStyle = cores[i][0]; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(60 + k * 60, y + 40, 16, 0, Math.PI * 2); g.fill(); } g.fillStyle = "#333"; for (let k = 0; k < 3; k++) { g.fillRect(53 + k * 60, y + 37, 4, 4); g.fillRect(63 + k * 60, y + 37, 4, 4); } g.strokeStyle = "#333"; g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(60 + k * 60, y + 44, 7, 0.2, Math.PI - 0.2); g.stroke(); } }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const tablet = new THREE.Group(); tablet.position.set(0, 1.3, 0.42); tablet.rotation.x = -0.95; root.add(tablet);
  tablet.add(em(rb(0.72, 0.05, 1.0, 0x1e2230, 0.04), 0, 0, 0));
  const telaM = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.9), new THREE.MeshBasicMaterial({ map: tela, toneMapped: false }));
  telaM.rotation.x = -Math.PI / 2; telaM.position.y = 0.028; tablet.add(telaM);

  // ---- janela à esquerda com a lua ----
  root.add(em(rb(0.12, 2.3, 2.5, 0x4a5888, 0.05), -5.14, 3.4, 0.6));
  root.add(em(rb(0.04, 2.0, 2.2, 0x0e1638, 0.03, { emissive: 0x18245a, emissiveIntensity: 0.6 }), -5.1, 3.4, 0.6));
  root.add(em(bola(0.02, 0.34, 0.34, 0xf4f2e0, { emissive: 0xfff8e0, emissiveIntensity: 1.3 }), -5.06, 3.9, 1.1));
  const estrelasJ = []; for (let i = 0; i < 0; i++) { const s = em(bola(0.01, 0.025, 0.025, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1.5 }), -5.07, 2.6 + r() * 1.6, -0.3 + r() * 1.8); root.add(s); estrelasJ.push(s); }
  for (const s of [-1, 1]) { const c = new THREE.Group(); for (let k = 0; k < 3; k++) c.add(em(capsula(0.12, 2.5, 0x3a4c8a), 0, 0, k * 0.22)); c.position.set(-4.95, 3.3, 0.6 + s * 1.45 - 0.22); root.add(c); }

  // ---- estrelinhas que brilham no escuro ----
  const adesivos = [];
  const estrelaGeo = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 0.07 : 0.16; i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } return new THREE.ShapeGeometry(s); })();
  for (let i = 0; i < 0; i++) {
    const m = new THREE.Mesh(estrelaGeo, new THREE.MeshBasicMaterial({ color: 0xc8f0ff, toneMapped: false, transparent: true, opacity: 0.6 }));
    m.position.set(-4.5 + r() * 9, 3.0 + r() * 3.6, -2.58); if (Math.abs(m.position.x - 3.4) < 1.2) m.position.x -= 2.6;
    m.scale.setScalar(0.5 + r() * 0.7); m.rotation.z = r() * 6; root.add(m); adesivos.push(m);
  }

  // ---- PORTA entreaberta na parede do FUNDO (à direita da cama) com a luz quente do corredor ----
  const PX = 3.4;
  root.add(em(rb(1.9, 4.5, 0.12, 0x4a5888, 0.03), PX, 2.25, -2.56));                      // batente
  const vao = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.2), new THREE.MeshBasicMaterial({ color: 0x0a0e1c })); vao.position.set(PX, 2.1, -2.5); root.add(vao);
  const fresta = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 4.2), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false })); fresta.position.set(PX - 0.62, 2.1, -2.49); root.add(fresta);
  const folha = em(rb(1.25, 4.2, 0.08, 0x3a4a7a, 0.03), PX + 0.2, 2.1, -2.3, 0, -0.35, 0); root.add(folha);
  const faixa = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 5.5), new THREE.MeshBasicMaterial({ color: 0xffc880, transparent: true, opacity: 0.2, depthWrite: false }));
  faixa.rotation.x = -Math.PI / 2; faixa.rotation.z = -0.35; faixa.position.set(PX - 1.3, 0.012, 0.2); root.add(faixa);

  // criado-mudo com abajur APAGADO, ursinho
  root.add(em(rb(0.9, 0.9, 0.8, madeira, 0.08), -1.9, 0.45, -1.8));
  root.add(em(cil(0.26, 0.38, 0.42, 0x6a78a8), -1.9, 1.1, -1.8));
  const urso = new THREE.Group(); urso.add(em(bola(0.26, 0.3, 0.22, 0x6a5a6a), 0, 0.3, 0)); urso.add(em(bola(0.2, 0.2, 0.2, 0x6a5a6a), 0, 0.68, 0.02));
  urso.position.set(0.85, 0.62, -1.5); urso.rotation.y = -0.4; root.add(urso);
  root.add(em(cil(1.6, 1.6, 0.03, 0x2a3466), 0.4, 0.015, 2.4));

  // ---- luzes: quarto escuro (ambiente azul baixo), luar, a TELA no rosto, o corredor ----
  root.add(new THREE.HemisphereLight(0xa4b0e4, 0x3a3a5a, 0.95));
  const lua = new THREE.DirectionalLight(0x9ab4ff, 1.2); lua.position.set(-8, 6, 2); lua.target.position.set(0, 1, 0); root.add(lua, lua.target);
  const luzTela = new THREE.PointLight(0xa8c8ff, 5, 4.5, 1.5); luzTela.position.set(0, 1.55, 0.75); root.add(luzTela); // a tela acende o rosto
  const rebate = new THREE.PointLight(0xb0c4f0, 3.4, 12, 1.6); rebate.position.set(0.6, 3.4, 4.6); root.add(rebate);
  const corredor = new THREE.PointLight(0xffc880, 5, 7, 1.6); corredor.position.set(PX - 0.6, 2.6, -1.9); root.add(corredor);
  const contra = new THREE.PointLight(0x9ab0ff, 1.8, 7, 1.6); contra.position.set(-1.4, 3.6, -2.0); root.add(contra);

  const poeira = vagalumes(THREE, kit, root, { n: 0, centro: [0.6, 2.4, 0.2], raio: [2.4, 1.2, 1.8], cor: 0xc8d8ff, tam: 0.016, semente: 111 });

  function atualizar(t, o = {}) {
    const deus = o.deusFala ? 1 : 0;
    adesivos.forEach((m, i) => (m.material.opacity = 0.35 + 0.2 * Math.sin(t * 0.9 + i * 1.7) + 0.25 * deus));
    estrelasJ.forEach((s, i) => (s.material.emissiveIntensity = 0.8 + 0.8 * Math.max(0, Math.sin(t * 2 + i * 2.3))));
    luzTela.intensity = 5 + Math.sin(t * 3.1) * 0.3 + (Math.sin(t * 0.7) > 0.95 ? 0.8 : 0); // a tela pisca de leve quando ele rola
    tela.offset.y = (t * 0.03) % 1; tela.wrapS = tela.wrapT = THREE.RepeatWrapping; // o feed descendo
    poeira.atualizar(t, { forca: 0.6 + 0.4 * deus });
  }
  atualizar(0);

  const V = (x, y, z) => () => v3(x, y, z);
  return {
    root, atualizar,
    ancoras: { assento: V(0, 0.62, -0.4), ceu: V(-3.2, 6.0, 2.0), centro: V(0, 0.6, 0), estrela: V(PX - 0.6, 2.1, -2.5), lanterna: V(PX - 0.6, 2.1, -2.5) },
    lugares: { principal: { pos: [0, 0.62, -0.42], rotY: 0 } },
    nevoa: { cor: 0x3a4670, densidade: 0.004 },
    estilo: ESTILO_NOITE,
  };
}
