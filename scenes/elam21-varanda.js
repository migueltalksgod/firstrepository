// ELAM 21 "Why is my life so hard?" (31/dez/2026): a VARANDA de casa num DIA CLARO (31/dez: o usuário pediu dia claro; a noite de chuva ficou escura demais) — é aqui que o Elam conversa com
// Deus o vídeo todo. Ele está sentado na beira do piso da varanda (degrau), de frente pra câmera; atrás, a parede de madeira
// da casa com a porta (luz quente pela janelinha), a janela da sala acesa com cortina, a luminária da varanda; na frente, a
// chuva caindo da beirada do telhado (cortina de gotas), poças no quintal, cerca e árvores no escuro. Sem relâmpagos
// (nada piscando): a luz é estável; só a chuva, as gotas e as plantas se mexem.
import { pecas } from "./_redondo.js";
import { matTex, vagalumes, ceuSol, passaros, ESTILO_DIA } from "./_elam-mundos.js";

export const perfil = { id: "elam21-varanda", nome: "Varanda na chuva (noite)" };

export function construir(THREE, kit) {
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const r = kit.rng(2131);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const PISO = 0.62, ZB = 0.35;              // altura do piso da varanda e a beirada (o Elam senta ali)

  // ---- céu e quintal ----
  ceuSol(THREE, root, { baixo: [0.95, 0.9, 0.82], alto: [0.42, 0.66, 0.95], sol: [0.4, 0.5, 0.75], corSol: [1.0, 0.95, 0.82] });
  const aves = passaros(THREE, kit, root, { n: 4, y: 14, z: 30 });
  const quintal = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), matTex(THREE, "grama", [30, 22], { corTex: "#7aae5a" })); quintal.rotation.x = -Math.PI / 2; quintal.position.set(0, 0, 20); quintal.receiveShadow = true; root.add(quintal);
  const caminho = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 14), matTex(THREE, "pedra", [1, 8], { corTex: "#7a7a80" })); caminho.rotation.x = -Math.PI / 2; caminho.position.set(2.6, 0.01, 8); root.add(caminho);
  // poças que refletem a luz da casa (com anéis de gota)
  const pocas = [];
  for (const [x, z, s] of [[-1.8, 3.2, 1.0], [1.2, 4.6, 0.8], [3.4, 2.6, 0.7], [-3.4, 5.4, 1.2]]) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(s, 32), new THREE.MeshStandardMaterial({ color: 0x2a3448, roughness: 0.05, metalness: 0.6 }));
    p.rotation.x = -Math.PI / 2; p.position.set(x, 0.015, z); p.scale.y = 0.6; root.add(p); pocas.push(p);
  }
  const aneis = [];
  const anelMat = new THREE.MeshBasicMaterial({ color: 0xaab8e0, transparent: true, opacity: 0.5, depthWrite: false });
  for (let i = 0; i < 0; i++) { const pc = pocas[i % pocas.length]; const a = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.08, 20), anelMat.clone()); a.rotation.x = -Math.PI / 2; a.userData = { x: pc.position.x + (r() - 0.5) * pc.geometry.parameters.radius, z: pc.position.z + (r() - 0.5) * 0.5, f: r() }; root.add(a); aneis.push(a); }
  // cerca e árvores escuras no fundo (pra frente da casa: a câmera olha a casa, então ficam ATRÁS da câmera nos planos de
  // frente; aparecem nos planos laterais)
  for (let x = -12; x <= 12; x += 1.2) root.add(em(rb(0.14, 1.1, 0.12, 0x5a5048, 0.03), x, 0.55, 14));
  root.add(em(rb(25, 0.1, 0.08, 0x5a5048, 0.02), 0, 0.85, 14));
  for (const [x, z, s] of [[-9, 6, 1.6], [9.5, 7, 1.9], [-7, -6, 2.2], [8, -6, 2.0]]) { root.add(em(cil(0.22, 0.28, 3.2, 0x2a2018), x, 1.6, z)); root.add(em(bola(1.6 * s, 1.4 * s, 1.6 * s, 0x1e3424), x, 3.4 + s, z)); }

  // ---- a casa: parede de madeira (tábuas horizontais) ----
  const tabua = matTex(THREE, "madeira", [2, 8], { corTex: "#9a8a7a" });
  const parede = (w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tabua); m.position.set(x, y, z); m.receiveShadow = true; root.add(m); return m; };
  const ZP = -2.4;
  // parede com os vãos da porta (x -2.2..-0.8) e da janela (x 1.2..3.4, y 2.1..4.1)
  parede(4.8, 6, -5.0, PISO + 3, ZP);                    // esquerda da porta
  parede(2.0, 6, 0.2, PISO + 3, ZP);                     // entre porta e janela
  parede(4.6, 6, 5.7, PISO + 3, ZP);                     // direita da janela
  parede(1.4, 1.6, -1.5, PISO + 5.2, ZP);                // acima da porta
  parede(2.2, 1.5, 2.3, PISO + 0.75, ZP);                // abaixo da janela
  parede(2.2, 1.9, 2.3, PISO + 5.05, ZP);                // acima da janela
  // porta: batente, folha com almofadas, janelinha acesa, maçaneta
  const branco = 0xf0ebe0;
  root.add(em(rb(0.14, 4.5, 0.18, branco, 0.03), -2.27, PISO + 2.2, ZP + 0.05)); root.add(em(rb(0.14, 4.5, 0.18, branco, 0.03), -0.73, PISO + 2.2, ZP + 0.05)); root.add(em(rb(1.68, 0.16, 0.18, branco, 0.03), -1.5, PISO + 4.45, ZP + 0.05));
  root.add(em(rb(1.4, 4.3, 0.1, 0x5a7a9a, 0.04), -1.5, PISO + 2.15, ZP - 0.02));
  for (const y of [1.0, 2.2]) root.add(em(rb(0.95, 0.85, 0.04, 0x4e6c8a, 0.03), -1.5, PISO + y, ZP + 0.05));
  const jan1 = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.9), new THREE.MeshStandardMaterial({ color: 0xd8e8f0, roughness: 0.1 })); jan1.position.set(-1.5, PISO + 3.4, ZP + 0.04); root.add(jan1);
  root.add(em(rb(0.06, 0.9, 0.04, branco, 0.01), -1.5, PISO + 3.4, ZP + 0.06)); root.add(em(rb(0.8, 0.06, 0.04, branco, 0.01), -1.5, PISO + 3.4, ZP + 0.06));
  root.add(em(bola(0.08, 0.08, 0.08, 0xd8b048, { metalness: 0.6, roughness: 0.3 }), -0.95, PISO + 2.1, ZP + 0.1));
  // janela da sala acesa com cortina e a silhueta de um abajur
  const sala = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.0), new THREE.MeshStandardMaterial({ color: 0xe8d4b8, roughness: 0.9 })); sala.position.set(2.3, PISO + 3.1, ZP - 0.3); root.add(sala);
  root.add(em(rb(0.5, 1.9, 0.06, 0xd88a5a, 0.04), 1.5, PISO + 3.1, ZP - 0.1)); root.add(em(rb(0.5, 1.9, 0.06, 0xd88a5a, 0.04), 3.1, PISO + 3.1, ZP - 0.1));
  root.add(em(cil(0.25, 0.35, 0.4, 0xb86a3a), 2.4, PISO + 2.9, ZP - 0.25)); root.add(em(cil(0.04, 0.04, 0.6, 0x5a3a2a), 2.4, PISO + 2.45, ZP - 0.25));
  for (const [w, h, x, y] of [[2.4, 0.14, 2.3, 2.1], [2.4, 0.14, 2.3, 4.1], [0.14, 2.1, 1.15, 3.1], [0.14, 2.1, 3.45, 3.1], [0.06, 2.0, 2.3, 3.1]]) root.add(em(rb(w, h, 0.16, branco, 0.02), x, PISO + y, ZP + 0.05));
  root.add(em(rb(2.6, 0.12, 0.35, branco, 0.03), 2.3, PISO + 2.0, ZP + 0.18));   // peitoril
  // luminária da varanda (luz estável, quente)
  root.add(em(rb(0.3, 0.12, 0.2, 0x2a2a2a, 0.03), 0.25, PISO + 3.9, ZP + 0.1));
  const lamp = em(cil(0.16, 0.2, 0.34, 0xfff0c8, { emissive: 0xffc870, emissiveIntensity: 0.1 }), 0.25, PISO + 3.7, ZP + 0.28); root.add(lamp);

  // ---- piso da varanda, degraus, colunas, guarda-corpo, telhado ----
  const pisoM = matTex(THREE, "madeira", [6, 3], { corTex: "#8a6a4e" });
  const piso = new THREE.Mesh(new THREE.BoxGeometry(16, PISO, ZB - ZP + 0.1), pisoM); piso.position.set(0, PISO / 2, (ZB + ZP) / 2); piso.receiveShadow = true; piso.castShadow = true; root.add(piso);
  const degrau = new THREE.Mesh(new THREE.BoxGeometry(3.2, PISO / 2, 0.7), pisoM); degrau.position.set(0, PISO / 4, ZB + 0.35); degrau.receiveShadow = true; root.add(degrau);
  for (const x of [-4.2, 4.2]) { root.add(em(rb(0.36, 4.8, 0.36, branco, 0.06), x, PISO + 2.4, ZB - 0.25)); }
  // guarda-corpo dos lados (deixa o meio aberto: o Elam senta no meio)
  for (const s of [-1, 1]) { root.add(em(rb(2.4, 0.12, 0.12, branco, 0.02), s * 5.6, PISO + 1.4, ZB - 0.25)); for (let i = 0; i < 6; i++) root.add(em(rb(0.08, 1.3, 0.08, branco, 0.01), s * (4.6 + i * 0.4), PISO + 0.7, ZB - 0.25)); }
  const telha = matTex(THREE, "telha", [6, 2], { corTex: "#5a3a34" });
  const telhado = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.2, ZB - ZP + 1.6), telha); telhado.position.set(0, PISO + 5.0, (ZB + ZP) / 2 + 0.55); telhado.rotation.x = -0.12; root.add(telhado);
  root.add(em(rb(16.6, 0.3, 0.12, branco, 0.03), 0, PISO + 4.72, ZB + 1.28));          // calha
  // coisas da varanda: capacho, vaso de samambaia, galochas, um banquinho
  root.add(em(rb(1.3, 0.03, 0.7, 0x8a5a3a, 0.02), -1.5, PISO + 0.02, ZP + 0.6));
  root.add(em(cil(0.38, 0.3, 0.6, 0xb86a4a), -3.3, PISO + 0.3, ZP + 0.6));
  const samambaia = new THREE.Group(); samambaia.position.set(-3.3, PISO + 0.65, ZP + 0.6); root.add(samambaia);
  for (let i = 0; i < 9; i++) { const f = em(capsula(0.07, 0.9, 0x4a8a44), 0, 0, 0); f.position.set(Math.cos(i * 0.7) * 0.2, 0.25, Math.sin(i * 0.7) * 0.2); f.rotation.set(Math.sin(i * 0.7) * 0.8, 0, -Math.cos(i * 0.7) * 0.8); samambaia.add(f); }
  for (const x of [3.0, 3.35]) root.add(em(rb(0.26, 0.5, 0.45, 0xd8b030, 0.08), x, PISO + 0.25, ZP + 0.5, 0, 0.2, 0));
  root.add(em(rb(0.8, 0.08, 0.6, 0x7a5a3a, 0.02), 4.0, PISO + 0.7, ZP + 0.9)); for (const [x, z] of [[3.7, ZP + 0.7], [4.3, ZP + 0.7], [3.7, ZP + 1.1], [4.3, ZP + 1.1]]) root.add(em(rb(0.08, 0.66, 0.08, 0x6a4a2a, 0.01), x, PISO + 0.33, z));

  // ---- CHUVA: riscos caindo na frente da varanda (de z = beirada do telhado até longe) e gotas pingando da calha ----
  const riscos = [];
  const riscoMat = new THREE.MeshBasicMaterial({ color: 0x9ab0e0, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 0; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.014, 0.5 + r() * 0.3), riscoMat); m.userData = { x: -10 + r() * 20, z: ZB + 6.5 + r() * 12, f: r(), v: 9 + r() * 3 }; root.add(m); riscos.push(m); }
  const pingos = [];
  const pingoMat = new THREE.MeshBasicMaterial({ color: 0xc8d8ff, transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false });
  for (let i = 0; i < 0; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), pingoMat); m.scale.y = 2.2; m.userData = { x: -7 + r() * 14, f: r(), v: 0.9 + r() * 0.4 }; root.add(m); pingos.push(m); }

  // ---- luzes (estáveis) ----
  root.add(new THREE.HemisphereLight(0xdce8ff, 0x6a5a40, 1.25));
  const sol = new THREE.DirectionalLight(0xfff0d8, 2.4); sol.position.set(8, 14, 12); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.camera.left = -12; sol.shadow.camera.right = 12; sol.shadow.camera.top = 12; sol.shadow.camera.bottom = -12; root.add(sol);
  const luzLamp = new THREE.PointLight(0xffc070, 0, 10, 1.4); luzLamp.position.set(0.25, PISO + 3.4, ZP + 0.8); luzLamp.castShadow = true; luzLamp.shadow.mapSize.set(1024, 1024); root.add(luzLamp);
  const frente = new THREE.PointLight(0xfff0e0, 3.0, 12, 1.6); frente.position.set(0.6, PISO + 3.0, 4.5); root.add(frente);           // rebate quente no rosto
  const salaLuz = new THREE.PointLight(0xf2b870, 0, 6, 1.6); salaLuz.position.set(2.3, PISO + 3.0, ZP + 0.6); root.add(salaLuz);
  const lua = new THREE.DirectionalLight(0xffffff, 0.0); lua.position.set(-6, 8, 8); root.add(lua);
  const contra = new THREE.PointLight(0xfff4e0, 1.2, 7, 1.6); contra.position.set(-1.2, PISO + 3.6, ZP + 0.4); root.add(contra);
  const mariposas = vagalumes(THREE, kit, root, { n: 0, centro: [0.25, PISO + 3.6, ZP + 0.6], raio: [0.35, 0.3, 0.3], cor: 0xffe8c0, tam: 0.02, semente: 31 });

  function atualizar(t) {
    for (const m of riscos) { const u = (m.userData.f + t * m.userData.v / 7) % 1; m.position.set(m.userData.x + 0.3 * u, 6.5 - u * 7, m.userData.z); m.rotation.z = 0.05; }
    for (const m of pingos) { const u = (m.userData.f + t * m.userData.v) % 1; m.position.set(m.userData.x, PISO + 4.55 - u * (PISO + 4.5), ZB + 1.3); }
    for (const a of aneis) { const u = (a.userData.f + t * 1.3) % 1; a.position.set(a.userData.x, 0.02, a.userData.z); a.scale.setScalar(0.4 + 3.2 * u); a.material.opacity = 0.5 * (1 - u); }
    aves.atualizar(t);
    samambaia.rotation.z = Math.sin(t * 0.9) * 0.03; samambaia.rotation.x = Math.sin(t * 0.7 + 1) * 0.02;
    mariposas.atualizar(t, { forca: 0.6 });
  }
  atualizar(0);
  return {
    root, atualizar,
    ancoras: { assento: () => V(0, PISO, ZB - 0.35), ceu: () => V(-2.5, 6.0, 4.0), centro: () => V(0, PISO, 0), estrela: () => V(0.25, PISO + 3.7, ZP + 0.3), lanterna: () => V(0.25, PISO + 3.7, ZP + 0.3) },
    lugares: { principal: { pos: [0, PISO, ZB - 0.35], rotY: 0 } },
    nevoa: { cor: 0xe8eef4, densidade: 0.006 },
    estilo: ESTILO_DIA,
  };
}

export function sons() { return []; }
