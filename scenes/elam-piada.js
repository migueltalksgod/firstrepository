// ELAM 08 "O farol" v3: a piada de Deus ("there's a lake right next to the camp").
//   1) do "there's" até o fim da fala: o ACAMPAMENTO à noite com o LAGO do lado (a câmera vai chegando no lago);
//   2) corte seco (sem clarão) pro rosto do Elam "😑" (el_seco) já de perto, com o PRATO, ~1,2 s;
//   depois o roteiro volta pra conversa (elam-carro) na distância normal, com o livro já deitado no banco.
import { construir as construirCarro } from "./elam-carro.js";
import { ASSENTO_ELAM } from "./_elam-carro.js";
import { pecas } from "./_redondo.js";

export const perfil = { id: "elam-piada", nome: "A piada: o acampamento com o lago e o Elam 😑", tipo: "acao" };
const T_SECO = 1.2; // o 😑 dura isso (no fim do trecho)
export function sons(m, c) { return [{ som: "prato", t: c.fim - T_SECO + 0.05, vol: 0.7 }, { som: "floresta-noite", t: c.inicio, vol: 0.35 }]; }
export function expressoes(m, c) { return [{ t: 0, expr: "el_seco", transicao: 0 }]; }

function placaTex(THREE, txt) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 256; const g = c.getContext("2d");
  g.fillStyle = "#6a4426"; g.fillRect(0, 0, 1024, 256); g.fillStyle = "#7d5230"; for (let y = 0; y < 256; y += 64) g.fillRect(0, y + 4, 1024, 54);
  g.fillStyle = "#fff2d0"; g.font = "bold 104px 'Comic Sans MS', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 512, 136, 900); // cabe inteiro na madeira
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function acampamento(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const g = new THREE.Group();
  const r = kit.rng(808);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // céu noturno + estrelas + lua (a lua reflete no lago)
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: "varying vec3 vP; void main(){ float h = clamp(vP.y*1.5+0.08,0.0,1.0); gl_FragColor = vec4(mix(vec3(0.17,0.19,0.40), vec3(0.03,0.04,0.12), h), 1.0); }" }));
  ceu.renderOrder = -10; g.add(ceu);
  const n = 1800, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const th = r() * 6.283, y = 0.1 + r() * 0.9, rr = Math.sqrt(1 - y * y); pos.set([Math.cos(th) * rr * 280, y * 280, Math.sin(th) * rr * 280], i * 3); }
  const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.add(new THREE.Points(eg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.9 })));
  const lua = new THREE.Mesh(new THREE.SphereGeometry(9, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff4d8, fog: false })); lua.position.set(-40, 70, -200); g.add(lua);
  // chão (grama escura) e o LAGO à esquerda do acampamento
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x1e3a24, roughness: 1 })); chao.rotation.x = -Math.PI / 2; g.add(chao);
  const LAGO = v3(-9, 0, -10);
  const areia = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: 0x8a7a58, roughness: 1 })); areia.rotation.x = -Math.PI / 2; areia.scale.set(13.5, 19, 1); areia.position.set(LAGO.x, 0.02, LAGO.z); g.add(areia);
  const agua = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: 0x1c4274, emissive: 0x061630, emissiveIntensity: 0.5, roughness: 0.3, metalness: 0.15 }));
  agua.rotation.x = -Math.PI / 2; agua.scale.set(12.5, 18, 1); agua.position.set(LAGO.x, 0.05, LAGO.z); g.add(agua);
  // reflexo da lua (faixa brilhante tremendo) e brilhinhos na água
  const reflexo = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 12), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.2, depthWrite: false })); reflexo.rotation.x = -Math.PI / 2; reflexo.position.set(LAGO.x - 1.5, 0.07, LAGO.z - 2); g.add(reflexo);
  const brilhos = []; for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff6dc, transparent: true, opacity: 0, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.set(LAGO.x - 1.5 + (r() - 0.5) * 2.4, 0.08, LAGO.z - 2 + (r() - 0.5) * 15); b.userData.f = r() * 6.28; g.add(b); brilhos.push(b); }
  // píer de madeira entrando no lago + canoa
  const madeira = 0x8a5a32;
  g.add(em(rb(1.6, 0.18, 7, madeira, 0.04), LAGO.x + 8.5, 0.45, LAGO.z + 3, 0, 0.5, 0));
  for (const [dx, dz] of [[0, -3], [0, 0], [0, 3]]) for (const s of [-0.7, 0.7]) g.add(em(cil(0.1, 0.1, 1, 0x5a3a20), LAGO.x + 8.5 + s * Math.cos(0.5) + dz * Math.sin(0.5), 0.3, LAGO.z + 3 - s * Math.sin(0.5) + dz * Math.cos(0.5)));
  const canoa = new THREE.Group(); canoa.add(em(bola(0.7, 0.35, 2.4, 0xc84a2a), 0, 0, 0)); canoa.add(em(bola(0.55, 0.1, 2.1, 0x3a2416), 0, 0.22, 0)); canoa.position.set(LAGO.x + 4, 0.2, LAGO.z + 6); canoa.rotation.y = 0.9; g.add(canoa);
  // o acampamento (à direita): cabanas com janelas acesas, barracas, fogueira, placa
  const janela = new THREE.MeshStandardMaterial({ color: 0xffd890, emissive: 0xffb84a, emissiveIntensity: 1.6 });
  for (const [x, z, ry] of [[8, -6, -0.4], [12, -14, -0.2], [5, -20, 0.1]]) {
    const c = new THREE.Group();
    c.add(em(rb(4.2, 2.6, 3.4, 0x7a4a2a, 0.12), 0, 1.3, 0));
    const telh = em(rb(4.8, 0.3, 2.3, 0x3a2a24, 0.08), 0, 3.05, 0.85); telh.rotation.x = -0.55; c.add(telh);
    const telh2 = em(rb(4.8, 0.3, 2.3, 0x3a2a24, 0.08), 0, 3.05, -0.85); telh2.rotation.x = 0.55; c.add(telh2);
    for (const s of [-1, 1]) { const j = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.05), janela); j.position.set(s * 1.1, 1.5, 1.72); c.add(j); }
    c.add(em(rb(0.9, 1.7, 0.08, 0x4a2a16, 0.04), 0, 0.85, 1.72));
    const lz = new THREE.PointLight(0xffb860, 6, 7, 1.5); lz.position.set(0, 1.6, 2.6); c.add(lz);
    c.position.set(x, 0, z); c.rotation.y = ry; g.add(c);
  }
  for (const [x, z, cor] of [[2.5, -2, 0x3a8a5a], [4.5, -1, 0xd8a03a]]) { const b = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.6, 4), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.8 })); b.position.set(x, 0.8, z); b.rotation.y = 0.785; g.add(b); }
  // fogueira
  const fogo = new THREE.Group(); fogo.position.set(3.5, 0, 1.5); g.add(fogo);
  for (let i = 0; i < 6; i++) fogo.add(em(bola(0.32, 0.2, 0.28, 0x8a8a90), Math.cos(i) * 0.75, 0.1, Math.sin(i) * 0.75));
  const chama = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.1, 10), new THREE.MeshBasicMaterial({ color: 0xffa83a })); chama.position.y = 0.55; fogo.add(chama);
  const chama2 = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 10), new THREE.MeshBasicMaterial({ color: 0xfff08a })); chama2.position.y = 0.42; fogo.add(chama2);
  const luzFogo = new THREE.PointLight(0xff9a3a, 12, 9, 1.6); luzFogo.position.y = 1.2; fogo.add(luzFogo);
  // placa "CAMP PINE LAKE"
  const placa = new THREE.Group(); placa.position.set(0.3, 0, 3.4); placa.rotation.y = 0.46; g.add(placa); // (v3) inteira no quadro, virada pra câmera
  for (const s of [-1.85, 1.85]) placa.add(em(cil(0.12, 0.12, 2.8, 0x5a3a20), s, 1.4, -0.2)); // postes atrás e fora do texto
  const tab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 0.12), [0, 0, 0, 0, 0, 0].map((_, i) => i === 4 ? new THREE.MeshStandardMaterial({ map: placaTex(THREE, "CAMP PINE LAKE"), roughness: 0.8 }) : new THREE.MeshStandardMaterial({ color: 0x5a3a20 })));
  tab.position.y = 2.3; placa.add(tab);
  const luzPlaca = new THREE.PointLight(0xffd8a0, 4, 5, 1.5); luzPlaca.position.set(0, 2.4, 1.4); placa.add(luzPlaca);
  // pinheiros ao redor (fora do lago)
  for (let i = 0; i < 90; i++) {
    const a = r() * 6.283, d = 24 + r() * 45, x = Math.cos(a) * d, z = Math.sin(a) * d - 10;
    const p = new THREE.Group(); const h = 5 + r() * 5;
    p.add(em(cil(0.25, 0.35, 1.2, 0x3a2a1a), 0, 0.6, 0));
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.9 - k * 0.45) * h / 7, h * 0.45, 10), new THREE.MeshStandardMaterial({ color: [0x12301e, 0x163a24, 0x1a4228][k], roughness: 0.9 })); c.position.y = 1.2 + k * h * 0.22 + h * 0.2; p.add(c); }
    p.position.set(x, 0, z); g.add(p);
  }
  // vaga-lumes
  const vl = []; const vMat = new THREE.MeshBasicMaterial({ color: 0xfff08a, transparent: true });
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), vMat.clone()); m.userData = { x: -6 + r() * 20, y: 0.6 + r() * 2.5, z: -16 + r() * 20, f: r() * 6.28 }; g.add(m); vl.push(m); }
  // luzes da noite
  g.add(new THREE.HemisphereLight(0x8a9ad8, 0x1a2a1e, 1.1));
  const luar = new THREE.DirectionalLight(0xbfd0ff, 1.6); luar.position.set(-40, 60, -60); g.add(luar);
  function atualizar(t) {
    brilhos.forEach((b) => (b.material.opacity = 0.7 * Math.max(0, Math.sin(t * 3 + b.userData.f))));
    reflexo.material.opacity = 0.16 + 0.05 * Math.sin(t * 2.1);
    chama.scale.set(1 + 0.12 * Math.sin(t * 17), 1 + 0.2 * Math.sin(t * 11), 1); chama2.scale.y = 1 + 0.25 * Math.sin(t * 13 + 1);
    luzFogo.intensity = 11 + 3 * Math.sin(t * 19) + 2 * Math.sin(t * 7);
    canoa.position.y = 0.2 + 0.05 * Math.sin(t * 1.6); canoa.rotation.z = 0.04 * Math.sin(t * 1.3);
    vl.forEach((m) => { const u = m.userData; m.position.set(u.x + Math.sin(t * 0.6 + u.f) * 0.5, u.y + Math.sin(t * 1.1 + u.f) * 0.3, u.z + Math.cos(t * 0.5 + u.f) * 0.5); m.material.opacity = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2.3 + u.f)); });
  }
  return { g, atualizar, LAGO };
}

export function construir(THREE, kit) {
  const base = construirCarro(THREE, kit);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const outros = [...base.root.children];
  const A = acampamento(THREE, kit); A.g.visible = false; base.root.add(A.g);
  const ROSTO = v3(ASSENTO_ELAM[0], Number(globalThis.ROSTO_Y ?? 3.55), ASSENTO_ELAM[2] + 0.35);
  let C0 = { inicio: 0, fim: 3 };
  const tCorte = () => C0.fim - T_SECO;
  function atualizar(t, o = {}) {
    if (o.inicio !== undefined) C0 = { ...C0, inicio: o.inicio };
    base.atualizar(t, o);
    const noLago = t < tCorte();
    A.g.visible = noLago; outros.forEach((c) => (c.visible = !noLago));
    if (noLago) A.atualizar(t);
    return { miguel: { visivel: !noLago, pos: v3(...ASSENTO_ELAM), rot: [0, 0, 0], olhar: { yaw: -0.25, pitch: -0.22 } } };
  }
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim };
    const m = Math.max(inicio + 0.6, fim - T_SECO), L = A.LAGO;
    return [
      // o acampamento à noite e o lago ao lado: a câmera chega no LAGO (o foco da piada)
      { inicio, fim: m, fn: (tt, u) => ({ pos: v3(7 - 1.2 * u, 10 - 1.4 * u, 15 - 1.8 * u), alvo: v3(L.x + 1 - 1 * u, 1.8, L.z + 1), fov: 48 - 3 * u }) },
      // corte seco: o Elam 😑 já de perto, zoom curtinho
      { inicio: m, fim, fn: (tt, u) => ({ pos: ROSTO.clone().add(v3(0.12, -0.35, 4.9 - 0.5 * u)), alvo: ROSTO.clone().add(v3(0, -0.3, 0)), fov: 38 }) },
    ];
  }
  return { ...base, atualizar, planos };
}
