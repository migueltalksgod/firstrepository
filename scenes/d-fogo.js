// en22: "Once, My bravest prophet watched Me send fire down from heaven when he asked…" (1 Reis 18)
// Topo de monte LISO, céu carregado. O profeta de braços erguidos diante de um altar de pedras redondas com lenha
// e um rego d'água; em "fire" uma coluna de fogo desce do céu e incendeia o altar; o povo ao fundo se encolhe.
// Várias cenas (pedido do usuário, 11/dez/2026): céu+profeta → altar de perto → o fogo descendo → rosto iluminado.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "d-fogo", nome: "Fogo do céu no altar", tipo: "acao" };
export function sons(m, c) { const d = c.fim - c.inicio; return [{ som: "brilho", t: c.inicio + d * 0.5, vol: 0.5 }, { som: "batida", t: c.inicio + d * 0.56, vol: 0.4 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "determinacao" }]; }

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, anel, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(160, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 d; void main(){ float y = d.y; vec3 c = mix(vec3(0.95,0.62,0.42), vec3(0.28,0.3,0.42), smoothstep(-0.05,0.5,y)); gl_FragColor = vec4(c,1.); }" }));
  root.add(ceu);
  // nuvens carregadas (bolhas cinza) e o topo do monte liso
  const nuvens = new THREE.Group(); root.add(nuvens);
  for (const [x, y, z, s] of [[-8, 16, -14, 4], [-2, 18, -16, 5], [5, 17, -13, 4.2], [11, 15, -18, 5], [0, 20, -6, 3.6], [-12, 14, -8, 3.4]])
    for (let k = 0; k < 3; k++) nuvens.add(em(bola(s * (1 - k * 0.2), s * 0.45, s * 0.7, [0x8a8a9a, 0x9a9aaa, 0x7a7a8c][k], { emissive: 0x7a7488, emissiveIntensity: 0.6 }), x + k * s * 0.7, y + k * 0.3, z));
  root.add(em(bola(40, 6, 40, 0xb89a72), 0, -5.6, -4));
  for (const [x, z, sx, sy, c] of [[-30, -50, 22, 9, 0x8a7a8a], [26, -55, 26, 11, 0x7a6e80], [0, -80, 40, 14, 0x9a8a96]]) root.add(em(bola(sx, sy, sx * 0.6, c), x, -2, z));
  for (const [x, z, s] of [[3.5, 2.5, 0.4], [-3.4, 1.8, 0.3], [5, -2, 0.55], [-5, -3, 0.5]]) root.add(em(bola(s * 1.3, s * 0.7, s, 0x9a8466), x, s * 0.3, z));
  // altar: anel de 12 pedras redondas, lenha em cima, rego d'água em volta
  const altar = new THREE.Group(); altar.position.set(0.8, 0, -0.6); root.add(altar);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; altar.add(em(bola(0.42, 0.34, 0.38, [0x8a8478, 0x9a9488, 0x7e786c][i % 3]), Math.cos(a) * 0.75, 0.3, Math.sin(a) * 0.75)); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; altar.add(em(bola(0.36, 0.3, 0.34, 0x908a7e), Math.cos(a) * 0.45, 0.78, Math.sin(a) * 0.45)); }
  for (let i = 0; i < 5; i++) altar.add(em(capsula(0.09, 1.3, 0x7a4a2a), -0.3 + i * 0.15, 1.15, 0, Math.PI / 2, i * 0.5, 0));
  const rego = em(anel(1.45, 0.16, 0x6ab8e8, { emissive: 0x2a6a9a, emissiveIntensity: 0.3 }), 0, 0.05, 0, Math.PI / 2); altar.add(rego);
  // fogo: coluna que desce do céu + chamas no altar + brilho
  const colMat = new THREE.MeshBasicMaterial({ color: 0xffb040, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const coluna = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.1, 1, 24, 1, true), colMat); altar.add(coluna);
  const nucleo = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); altar.add(nucleo);
  const chamas = [];
  for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: [0xff7a20, 0xffb040, 0xffe080][i % 3], transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false }));
    altar.add(c); chamas.push([c, (i / 9) * Math.PI * 2, 0.15 + (i % 3) * 0.18]); }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,240,190,1)", "rgba(255,140,40,0.5)"), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  glow.position.y = 1.6; altar.add(glow);
  // o céu se abre: um clarão dourado entre as nuvens antes do fogo cair
  const clarao = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,250,220,1)", "rgba(255,190,90,0.45)"), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  clarao.position.set(0.8, 21, -0.6); root.add(clarao);
  const luzFogo = new THREE.PointLight(0xffa040, 0, 18, 1.3); luzFogo.position.y = 2; altar.add(luzFogo);
  // o profeta (de braços erguidos) e o povo ao fundo
  const prof = criar(THREE, kit, "elias"); root.add(prof.root);
  const povo = ["hebreu3", "irmao3", "pedro"].map((n) => { const b = criar(THREE, kit, n); root.add(b.root); return b; });
  root.add(new THREE.HemisphereLight(0xc8c0d8, 0x6a5a48, 0.9));
  const luz = new THREE.DirectionalLight(0xffd0a8, 1.6); luz.position.set(-6, 9, 8); luz.castShadow = true;
  Object.assign(luz.shadow.camera, { left: -10, right: 10, top: 10, bottom: -4 }); luz.shadow.mapSize.set(2048, 2048); root.add(luz);

  let C = { inicio: 0, fim: 6 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    nuvens.rotation.y = Math.sin(t * 0.15) * 0.06; nuvens.position.x = Math.sin(t * 0.3) * 0.6;
    const abre = smooth(0.24, 0.48, u); clarao.material.opacity = 0.95 * abre * (1 - smooth(0.7, 0.85, u)); clarao.scale.setScalar(4 + 10 * abre + Math.sin(t * 3) * 0.4);
    const desce = smooth(0.5, 0.6, u), some = smooth(0.66, 0.82, u), arde = smooth(0.56, 0.62, u);
    // coluna: cresce do céu (y=22) até o altar
    const topo = 22, base = topo - (topo - 0.9) * desce, h = Math.max(0.01, topo - base);
    for (const m of [coluna, nucleo]) { m.scale.set(1, h, 1); m.position.y = base + h / 2; }
    colMat.opacity = 0.75 * desce * (1 - some); nucleo.material.opacity = 0.9 * desce * (1 - some);
    chamas.forEach(([c, a, r], i) => {
      const f = 0.5 + 0.5 * Math.sin(t * 11 + i * 1.7);
      c.position.set(Math.cos(a + t * 0.8) * r, 1.3 + (i % 3) * 0.35 + f * 0.15, Math.sin(a + t * 0.8) * r);
      c.scale.set(0.42 * arde, (0.7 + 0.35 * f) * arde, 0.42 * arde); c.visible = arde > 0.01;
    });
    glow.material.opacity = Math.min(1, arde * 0.85 + desce * (1 - some) * 0.6); glow.scale.setScalar(3.2 + 2.5 * desce * (1 - some) + Math.sin(t * 9) * 0.15);
    luzFogo.intensity = 22 * arde + 18 * desce * (1 - some) + Math.sin(t * 13) * 1.5 * arde;
    // profeta: braços erguidos pro céu; quando o fogo cai, recua um pouco e abre o rosto
    prof.root.position.set(2.6, 0, -2.6); prof.root.rotation.y = -0.35;
    const recua = Math.exp(-Math.pow((u - 0.6) / 0.05, 2));
    prof.pose(t, { vivo: true, squash: -0.05 * recua, lean: -0.08 - 0.08 * recua,
      bracos: { lx: -2.5 - 0.15 * Math.sin(t * 2), lz: 0.35, le: 0.1, rx: -2.5 - 0.15 * Math.sin(t * 2 + 1), rz: -0.35, re: 0.1 },
      cabeca: { yaw: 0.1, pitch: -0.45 + 0.25 * arde }, expr: { smile: 0.15 + 0.3 * arde, aberta: 0.3 * recua, brilho: arde } });
    povo.forEach((b, i) => {
      b.root.position.set(-4.6 + i * 2.3, 0, -5.4 - (i % 2) * 0.7); b.root.rotation.y = 0.45 - i * 0.15;
      b.pose(t + i, { vivo: true, squash: -0.04 * recua, lean: 0.05 - 0.15 * recua, bracos: { lx: -0.3 - 1.2 * recua, lz: 0.1, le: 0.6 * recua, rx: -0.3 - 1.2 * recua, rz: -0.1, re: 0.6 * recua },
        cabeca: { yaw: 0.2, pitch: -0.25 }, expr: { aberta: 0.4 * arde, smile: 0 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // 1) o rosto do profeta, de braços erguidos, olhando pro céu (câmera baixa, de frente)
      { de: 0, fn: plano(THREE, [0.6, 1.5, 2.8], [1.1, 1.8, 2.2], [2.5, 3.0, -2.6], [2.5, 3.2, -2.6], 46) },
      // 2) o que ele vê: o CÉU carregado se abrindo num clarão dourado (câmera olhando pra cima)
      { de: 0.25, fn: plano(THREE, [2.6, 2.2, 3.0], [2.4, 2.6, 2.6], [1.0, 16, -2.0], [0.8, 20, -1.0], 50) },
      // 3) o fogo descendo do céu sobre o altar (aberto)
      { de: 0.5, fn: plano(THREE, [-2.5, 1.5, 11.0], [-3.0, 1.8, 12.5], [0.8, 5.0, -0.6], [0.8, 3.8, -0.6], 52) },
      // 4) o rosto dele iluminado pelo fogo
      { de: 0.74, fn: plano(THREE, [0.4, 2.6, 4.6], [1.0, 2.6, 4.0], [2.4, 2.7, -2.6], [2.5, 2.7, -2.6], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.004, max: 0.01 }, quente: 0.35 } };
}
