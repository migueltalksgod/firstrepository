// ELAM 07 "A mão no escuro" (20/dez/2026): o QUARTO do Elam de madrugada — é aqui que ele conversa com Deus o vídeo todo.
// Ele senta no meio da cama, de frente pra câmera, pernas esticadas sobre o colchão. Luz quente do abajur de estrelas,
// luar azul pela janela, estrelinhas que brilham no escuro coladas na parede (brilham mais quando Deus fala), a porta
// entreaberta com a luz do corredor (a porta por onde ele ouviu a mãe), cortina balançando, poeirinha na luz.
// Paredes são PLANOS virados pra dentro: câmeras atrás delas (frCostas/frSimetrico) enxergam através, sem bater em nada.
import { pecas } from "./_redondo.js";
import { matTex, vagalumes, ESTILO_NOITE } from "./_elam-mundos.js";

export const perfil = { id: "elam-quarto", nome: "Quarto do Elam (madrugada)" };

export function construir(THREE, kit) {
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const r = kit.rng(7707);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const parede = (w, h, mat, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); return m; };

  // ---- piso, paredes e teto ----
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), matTex(THREE, "madeira", [6, 7], { corTex: "#8a6446" }));
  piso.rotation.x = -Math.PI / 2; piso.position.set(0, 0, 3); piso.receiveShadow = true; root.add(piso);
  const matParede = matTex(THREE, "reboco", [4, 3], { corTex: "#7d8fb8" }); // azul-acinzentado (quarto de menino à noite)
  parede(14, 7, matParede, 0, 3.5, -2.6, 0);                 // fundo (atrás da cama)
  parede(16, 7, matParede, -5.2, 3.5, 3, Math.PI / 2);       // esquerda (janela)
  parede(16, 7, matParede, 5.2, 3.5, 3, -Math.PI / 2);       // direita
  parede(14, 7, matParede, 0, 3.5, 9, Math.PI);              // frente (porta)
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), new THREE.MeshStandardMaterial({ color: 0x4a557a, roughness: 1 }));
  teto.rotation.x = Math.PI / 2; teto.position.set(0, 7, 3); root.add(teto);
  // rodapé
  root.add(em(rb(14, 0.22, 0.06, 0xe8e2d4, 0.02), 0, 0.11, -2.56));

  // ---- a cama (comprida no eixo z, ele sentado no meio) ----
  const madeira = 0x9a6a42;
  root.add(em(rb(2.6, 0.45, 4.0, madeira, 0.1), 0, 0.22, -0.2));                         // estrado
  root.add(em(rb(2.4, 0.26, 3.8, 0xf2ede2, 0.12), 0, 0.5, -0.2));                         // colchão (topo ≈ 0.63)
  root.add(em(rb(2.7, 1.9, 0.22, madeira, 0.12), 0, 0.95, -2.3));                         // cabeceira
  for (const x of [-0.9, 0.9]) root.add(em(bola(0.16, 0.16, 0.16, 0xc89a62), x, 1.95, -2.3));
  root.add(em(rb(1.9, 0.5, 0.75, 0xffffff, 0.24), 0, 0.85, -1.75, -0.35));               // travesseiro encostado
  // cobertor azul com estrelinhas, embolado aos pés e caindo pelo lado
  const cob = em(rb(2.5, 0.16, 1.7, 0x3f6fb8, 0.08), 0, 0.68, 1.0); root.add(cob);
  root.add(em(rb(0.16, 0.7, 1.5, 0x3f6fb8, 0.07), 1.28, 0.42, 0.95));
  for (let i = 0; i < 9; i++) root.add(em(bola(0.05, 0.02, 0.05, 0xffe08a, { emissive: 0xffc860, emissiveIntensity: 0.4 }), -1 + (i % 5) * 0.5, 0.77, 0.4 + Math.floor(i / 5) * 0.7));
  const ursinho = new THREE.Group(); // ursinho de pelúcia encostado no travesseiro
  ursinho.add(em(bola(0.26, 0.3, 0.22, 0xb07a4a), 0, 0.3, 0)); ursinho.add(em(bola(0.2, 0.2, 0.2, 0xb07a4a), 0, 0.68, 0.02));
  for (const s of [-1, 1]) { ursinho.add(em(bola(0.08, 0.08, 0.05, 0xb07a4a), s * 0.15, 0.85, 0)); ursinho.add(em(bola(0.06, 0.06, 0.04, 0x1e1612), s * 0.07, 0.72, 0.18)); }
  ursinho.add(em(bola(0.07, 0.05, 0.05, 0xe8c8a0), 0, 0.62, 0.2));
  ursinho.position.set(-0.85, 0.62, -1.5); ursinho.rotation.y = 0.4; root.add(ursinho);

  // ---- criado-mudo com o abajur de estrelas (luz quente principal) ----
  root.add(em(rb(0.9, 0.9, 0.8, madeira, 0.08), 1.9, 0.45, -1.8));
  root.add(em(cil(0.14, 0.2, 0.18, 0xe8e2d4), 1.9, 0.99, -1.8));
  const cupula = em(cil(0.26, 0.38, 0.42, 0xfff0c8, { emissive: 0xffc870, emissiveIntensity: 1.1 }), 1.9, 1.3, -1.8); root.add(cupula);
  root.add(em(rb(0.5, 0.06, 0.34, 0x3a6ab0, 0.03), 1.75, 0.93, -1.55, 0, 0.3, 0)); // livrinho
  const copo = em(cil(0.07, 0.06, 0.22, 0xd8eef8, { transparent: true, opacity: 0.6 }), 2.15, 1.01, -1.6); root.add(copo); // o copo d'água "da desculpa"

  // ---- janela à esquerda com a lua ----
  root.add(em(rb(0.12, 2.3, 2.5, 0xf2ede2, 0.05), -5.14, 3.4, 0.6));
  const vidro = em(rb(0.04, 2.0, 2.2, 0x14204a, 0.03, { emissive: 0x1a2a6a, emissiveIntensity: 0.6 }), -5.1, 3.4, 0.6); root.add(vidro);
  root.add(em(bola(0.02, 0.34, 0.34, 0xf4f2e0, { emissive: 0xfff8e0, emissiveIntensity: 1.4 }), -5.06, 3.9, 1.1)); // lua
  root.add(em(rb(0.05, 2.0, 0.06, 0xf2ede2, 0.02), -5.06, 3.4, 0.6)); root.add(em(rb(0.05, 0.06, 2.2, 0xf2ede2, 0.02), -5.06, 3.4, 0.6));
  const estrelasJ = []; for (let i = 0; i < 8; i++) { const s = em(bola(0.01, 0.025, 0.025, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1.5 }), -5.07, 2.6 + r() * 1.6, -0.3 + r() * 1.8); root.add(s); estrelasJ.push(s); }
  const cortinas = [];
  for (const s of [-1, 1]) { const c = new THREE.Group(); for (let k = 0; k < 3; k++) c.add(em(capsula(0.12, 2.5, 0x6a8ad0), 0, 0, k * 0.22)); c.position.set(-4.95, 3.3, 0.6 + s * 1.45 - 0.22); root.add(c); cortinas.push(c); }
  root.add(em(capsula(0.04, 3.4, 0x5a4a3a), -4.95, 4.7, 0.6, Math.PI / 2, 0, 0));

  // ---- estrelinhas que brilham no escuro, coladas na parede do fundo e no teto ----
  const adesivos = [];
  const estrelaGeo = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 0.07 : 0.16; i ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } return new THREE.ShapeGeometry(s); })();
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(estrelaGeo, new THREE.MeshBasicMaterial({ color: 0xd8ffb8, toneMapped: false, transparent: true, opacity: 0.8 }));
    const naParede = i < 18;
    if (naParede) { m.position.set(-4.5 + r() * 9, 2.6 + r() * 4, -2.58); }
    else { m.position.set(-4 + r() * 8, 6.98, -1.5 + r() * 6); m.rotation.x = Math.PI / 2; }
    m.scale.setScalar(0.6 + r() * 0.8); m.rotation.z = r() * 6; root.add(m); adesivos.push(m);
  }
  const luaAdesivo = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32, 0.6, 5), new THREE.MeshBasicMaterial({ color: 0xd8ffb8, toneMapped: false, transparent: true, opacity: 0.7 }));
  luaAdesivo.position.set(3.2, 5.4, -2.57); root.add(luaAdesivo);

  // ---- parede da direita: prateleira com brinquedos, desenho colado (ele e a mãe) ----
  root.add(em(rb(0.5, 0.1, 2.6, madeira, 0.03), 4.95, 2.6, -0.4));
  const brinq = [[0xd8553f, 0.3], [0x3f8fd8, 0.42], [0xf2c94a, 0.25], [0x5fae5a, 0.36]];
  brinq.forEach(([c, h], i) => root.add(em(rb(0.3, h, 0.28, c, 0.06), 4.95, 2.65 + h / 2, -1.4 + i * 0.6)));
  root.add(em(bola(0.18, 0.18, 0.18, 0xe85a4a), 4.9, 2.83, 0.75)); // bolinha
  // desenho de criança: duas figuras de mãos dadas e um sol
  root.add(em(rb(0.03, 1.0, 1.3, 0xfaf6ea, 0.01), 5.17, 4.1, -0.2));
  for (const [z, c] of [[-0.45, 0x9fb8d8], [0.05, 0xb89ae0]]) { root.add(em(rb(0.02, 0.36, 0.14, c, 0.02), 5.15, 3.95, z)); root.add(em(bola(0.01, 0.1, 0.1, 0xf2b88c), 5.15, 4.22, z)); }
  root.add(em(rb(0.02, 0.04, 0.38, 0xf2b88c, 0.01), 5.15, 4.0, -0.2));
  root.add(em(bola(0.01, 0.12, 0.12, 0xf2c94a), 5.15, 4.45, 0.35));
  // tapete redondo e tênis no chão
  root.add(em(cil(1.6, 1.6, 0.03, 0x6a5aa8), 0.4, 0.015, 2.4)); root.add(em(cil(1.2, 1.2, 0.035, 0x8a7ac8), 0.4, 0.02, 2.4));
  for (const [x, ry] of [[1.6, 0.4], [1.95, 0.7]]) root.add(em(rb(0.3, 0.18, 0.55, 0xffffff, 0.08), x, 0.09, 1.8, 0, ry, 0));

  // ---- porta entreaberta na parede da frente, com a luz do corredor (planos: somem vistos por trás) ----
  const portaFresta = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 4.2), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false }));
  portaFresta.position.set(-2.6, 2.1, 8.98); portaFresta.rotation.y = Math.PI; root.add(portaFresta);
  const portaFolha = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.2), new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.8 }));
  portaFolha.position.set(-1.6, 2.1, 8.97); portaFolha.rotation.y = Math.PI; root.add(portaFolha);
  // faixa de luz do corredor entrando pelo chão
  const faixa = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 7), new THREE.MeshBasicMaterial({ color: 0xffc880, transparent: true, opacity: 0.16, depthWrite: false }));
  faixa.rotation.x = -Math.PI / 2; faixa.position.set(-2.4, 0.012, 5.6); faixa.rotation.z = 0.12; root.add(faixa);

  // ---- luzes: abajur quente (chave), luar azul pela janela, corredor ----
  root.add(new THREE.HemisphereLight(0x7a8ad8, 0x3a2a2a, 0.75));
  const abajur = new THREE.PointLight(0xffb868, 9, 9, 1.4); abajur.position.set(1.7, 1.8, -1.2); abajur.castShadow = true; abajur.shadow.mapSize.set(1024, 1024); root.add(abajur);
  const frente = new THREE.PointLight(0xffd8a8, 3.5, 12, 1.6); frente.position.set(0.8, 3.2, 4.2); root.add(frente); // rebate quente no rosto
  const lua = new THREE.DirectionalLight(0x8aa8ff, 1.1); lua.position.set(-8, 6, 2); lua.target.position.set(0, 1, 0); root.add(lua, lua.target);
  const corredor = new THREE.PointLight(0xffc880, 2.2, 8, 1.6); corredor.position.set(-2.5, 2.5, 8.2); root.add(corredor);
  const contra = new THREE.PointLight(0x9ab0ff, 2.2, 7, 1.6); contra.position.set(-1.4, 3.6, -2.0); root.add(contra); // recorte azul no cabelo

  const poeira = vagalumes(THREE, kit, root, { n: 22, centro: [0.6, 2.4, 0.2], raio: [2.4, 1.2, 1.8], cor: 0xffe2b0, tam: 0.018, semente: 77 });

  function atualizar(t, o = {}) {
    const deus = o.deusFala ? 1 : 0;
    // as estrelinhas da parede "respiram" e brilham um pouco mais quando Deus fala
    adesivos.forEach((m, i) => (m.material.opacity = 0.45 + 0.25 * Math.sin(t * 0.9 + i * 1.7) + 0.3 * deus));
    luaAdesivo.material.opacity = 0.55 + 0.25 * deus;
    estrelasJ.forEach((s, i) => (s.material.emissiveIntensity = 0.8 + 0.8 * Math.max(0, Math.sin(t * 2 + i * 2.3))));
    cortinas.forEach((c, i) => { c.rotation.x = Math.sin(t * 0.8 + i) * 0.05; c.position.x = -4.95 + Math.sin(t * 0.6 + i) * 0.04; });
    abajur.intensity = 9 + Math.sin(t * 0.7) * 0.25;
    poeira.atualizar(t, { forca: 0.8 + 0.4 * deus });
  }
  atualizar(0);

  const V = (x, y, z) => () => v3(x, y, z);
  return {
    root, atualizar,
    ancoras: { assento: V(0, 0.62, -0.4), ceu: V(-3.2, 6.0, 2.0), centro: V(0, 0.6, 0), estrela: V(1.9, 1.3, -1.8), lanterna: V(1.9, 1.3, -1.8) },
    lugares: { principal: { pos: [0, 0.62, -0.42], rotY: 0 } },
    nevoa: { cor: 0x141a36, densidade: 0.006 },
    estilo: ESTILO_NOITE,
  };
}
