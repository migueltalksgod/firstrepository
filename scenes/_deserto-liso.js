// Deserto LISO (en22): chão de areia contínuo, dunas suaves, céu quente de fim de tarde, uma árvore de copa fofa.
// O profeta senta debaixo da árvore, cabeça baixa. Com { pao: true } a bola de luz (Deus) desce e deixa pão e uma
// jarra d'água ao lado dele; ele levanta a cabeça, pega o pão e come.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { criarOrbe } from "./_luz.js";

export function construirDeserto(THREE, kit, { pao = false } = {}) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, anel, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(160, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 d; void main(){ float y = d.y; vec3 c = mix(vec3(1.0,0.78,0.52), vec3(0.45,0.62,0.9), smoothstep(-0.05,0.6,y)); gl_FragColor = vec4(c,1.); }" }));
  root.add(ceu);
  const sol = em(bola(5, 5, 1, 0xfff0c0, { emissive: 0xffd08a, emissiveIntensity: 1.3 }), -30, 12, -90); root.add(sol);
  const chao = new THREE.Mesh(new THREE.CircleGeometry(120, 64), kit.mat(0xe6c48c)); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  for (const [x, z, sx, sy, sz, c] of [[-14, -30, 18, 4, 10, 0xdcb47c], [16, -36, 22, 5, 12, 0xe0bc84], [0, -55, 30, 7, 14, 0xd8ae74], [-26, -12, 12, 3, 8, 0xe2c08a], [24, -10, 10, 2.5, 8, 0xdcb47c]])
    root.add(em(bola(sx, sy, sz, c), x, -sy * 0.25, z));
  for (const [x, z, s] of [[3.5, 1.5, 0.35], [-2.8, 2.2, 0.25], [4.8, -2.5, 0.5], [-4.5, -1.5, 0.4]]) root.add(em(bola(s * 1.3, s * 0.7, s, 0xc8a070), x, s * 0.3, z));
  // árvore (de giesta): tronco liso e fino, galhos em cápsula, copa de bolhas verde-oliva
  const arv = new THREE.Group(); arv.position.set(0.6, 0, -1.4); root.add(arv);
  arv.add(em(cil(0.22, 0.3, 3.4, 0x8a5a36), 0, 1.7, 0));
  arv.add(em(capsula(0.1, 1.2, 0x8a5a36), -0.55, 3.2, 0, 0, 0, 0.7)); arv.add(em(capsula(0.1, 1.1, 0x8a5a36), 0.55, 3.3, 0.1, 0, 0, -0.7));
  for (const [x, y, z, s, c] of [[0, 4.1, 0, 1.4, 0x7a9a4a], [-1.2, 3.8, 0.2, 1.0, 0x6a8a3e], [1.2, 3.9, 0.1, 1.05, 0x86a654], [0.2, 4.6, -0.4, 0.95, 0x7a9a4a], [-0.4, 3.6, 0.9, 0.8, 0x8aaa58]])
    arv.add(em(bola(s, s * 0.7, s, c), x, y, z));
  // elementos do ambiente (pedido do usuário: mostrar o lugar, não só ângulos): cantil vazio, pegadas, arbusto rolando, aves
  const cantil = new THREE.Group(); cantil.add(em(bola(0.42, 0.16, 0.3, 0x8a5a32), 0, 0.14, 0)); cantil.add(em(cil(0.07, 0.09, 0.22, 0x6a4022), 0.44, 0.16, 0, 0, 0, Math.PI / 2));
  cantil.add(em(anel(0.28, 0.03, 0x5a3a1e), 0, 0.2, 0, Math.PI / 2)); cantil.position.set(2.6, 0, 2.4); cantil.rotation.y = 0.6; root.add(cantil);
  for (let i = 0; i < 14; i++) { const k = i / 13; const x = -9 + 8.4 * k + (i % 2 ? 0.22 : -0.22), z = 9 - 8.6 * k;
    root.add(em(bola(0.16, 0.025, 0.26, 0xc8a26a), x, 0.01, z, 0, Math.atan2(8.4, -8.6), 0)); }
  const arbusto = new THREE.Group(); arbusto.add(em(bola(0.5, 0.5, 0.5, 0xa07a48), 0, 0, 0));
  for (let i = 0; i < 4; i++) arbusto.add(em(anel(0.52, 0.045, 0x7a5a32), 0, 0, 0, i * 0.8, i * 1.1, 0));
  root.add(arbusto);
  const aves = [0, 1].map(() => { const g = new THREE.Group(); g.add(em(capsula(0.12, 0.5, 0x3a2e2a), 0, 0, 0, Math.PI / 2));
    const a1 = rb(0.9, 0.05, 0.3, 0x3a2e2a, 0.02), a2 = rb(0.9, 0.05, 0.3, 0x3a2e2a, 0.02); a1.geometry.translate(0.45, 0, 0); a2.geometry.translate(-0.45, 0, 0);
    g.add(a1, a2); root.add(g); return { g, a1, a2 }; });
  // profeta
  const prof = criar(THREE, kit, "elias"); root.add(prof.root);
  // pão e jarra
  const paoM = new THREE.Group(); paoM.add(em(rb(0.5, 0.22, 0.34, 0xc8843e, 0.1), 0, 0.11, 0)); paoM.add(em(rb(0.42, 0.06, 0.26, 0xe0a860, 0.03), 0, 0.22, 0));
  const jarra = new THREE.Group(); jarra.add(em(bola(0.26, 0.3, 0.26, 0xb86a3a), 0, 0.3, 0)); jarra.add(em(cil(0.1, 0.14, 0.24, 0xb86a3a), 0, 0.64, 0)); jarra.add(em(bola(0.1, 0.03, 0.1, 0x7ac8f0, { emissive: 0x2a6a9a, emissiveIntensity: 0.4 }), 0, 0.76, 0));
  paoM.position.set(-0.9, 0, 0.7); jarra.position.set(0.95, 0, 0.6); paoM.scale.setScalar(1.5); root.add(paoM, jarra);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.1, luz: 6, alcance: 8 }); root.add(orbe.root, orbe.trilha);
  root.add(new THREE.HemisphereLight(0xfff0d8, 0xc8a070, 1.2));
  const luz = new THREE.DirectionalLight(0xffd8a8, 2.6); luz.position.set(-6, 9, 8); luz.castShadow = true;
  Object.assign(luz.shadow.camera, { left: -8, right: 8, top: 8, bottom: -4 }); luz.shadow.mapSize.set(2048, 2048); root.add(luz);

  let C = { inicio: 0, fim: 8 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const desce = pao ? smooth(0.0, 0.35, u) : 0, aparece = pao ? smooth(0.3, 0.45, u) : 0;
    const levanta = pao ? smooth(0.45, 0.6, u) : 0, come = pao ? smooth(0.6, 0.75, u) * (1 - smooth(0.9, 1, u)) : 0;
    // profeta sentado debaixo da árvore: cansado, cabeça baixa, ombros caídos; com o pão, levanta a cabeça e come
    prof.root.position.set(0, 0, -0.6); prof.root.rotation.y = 0.25;
    const rosto = pao ? 0 : smooth(0.74, 0.84, u), infla = pao ? 0 : Math.exp(-Math.pow((u - 0.8) / 0.04, 2));
    prof.pose(t, { sentado: true, vivo: true, lean: 0.22 - 0.2 * levanta + 0.1 * rosto,
      bracos: { lx: -0.4 - 0.9 * come, lz: 0.2, le: 0.9 + 0.8 * come, rx: -0.4, rz: -0.2, re: 0.9 },
      cabeca: { yaw: 0.1 - 0.4 * levanta * (1 - come), pitch: 0.26 - 0.36 * levanta - 0.12 * rosto - (pao ? 0 : 0.6 * smooth(0.0, 0.1, u) * (1 - smooth(0.74, 0.84, u))) }, expr: { smile: 0.4 * come, triste: 0.9 * (1 - levanta * 0.7), fechados: 0.4 * (1 - levanta) } });
    paoM.visible = jarra.visible = aparece > 0.01;
    const pop = aparece * (1 + Math.sin(Math.min(1, aparece) * Math.PI) * 0.25);
    paoM.scale.setScalar(Math.max(0.001, 1.5 * pop * (1 - 0.6 * come))); jarra.scale.setScalar(Math.max(0.001, pop));
    // a bola de luz desce do céu, para entre o pão e a jarra e fica rodeando
    const caminho = (tt) => { const k = smooth(0, 0.35, clamp01((tt - C.inicio) / Math.max(0.5, C.fim - C.inicio))); const a = tt * 1.2;
      return v3(-6 + 7.6 * k + Math.cos(a) * 0.4 * k, 9 - 6.2 * k + Math.sin(a * 1.3) * 0.15, -3 + 3.3 * k + Math.sin(a) * 0.3 * k); };
    if (pao) orbe.mover(caminho, t, { visivel: smooth(0, 0.06, u) }); else orbe.mover(caminho, t, { visivel: 0 });
    arbusto.visible = !pao; arbusto.position.set(-9 + 22 * u, 0.5 + Math.abs(Math.sin(t * 4)) * 0.25, -3); arbusto.rotation.z = -t * 3.5;
    aves.forEach(({ g, a1, a2 }, i) => { const a = t * 0.5 + i * Math.PI; g.position.set(-3 + Math.cos(a) * 4, 10 + i * 1.2, -12 + Math.sin(a) * 4); g.rotation.y = -a;
      const bate = Math.sin(t * 5 + i) * 0.35; a1.rotation.z = bate; a2.rotation.z = -bate; });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais(pao ? [
      // a bola de luz descendo do céu (aberto) → o pão e a jarra surgindo (de perto) → o profeta comendo
      { de: 0, fn: plano(THREE, [-4.5, 3.2, 8.5], [-3.8, 3.0, 7.6], [-1.5, 3.4, -0.6], [0, 2.0, -0.6], 46) },
      { de: 0.3, fn: plano(THREE, [2.6, 1.3, 5.0], [1.5, 1.2, 5.3], [0.0, 0.6, 0.6], [0.0, 0.6, 0.6], 46) },
      { de: 0.55, fn: plano(THREE, [3.6, 2.6, 6.6], [3.1, 2.5, 6.0], [0, 1.6, -0.2], [0, 1.6, -0.2], 44) },
    ] : [
      // o CÉU que ele olha: sol forte, aves rodeando (câmera baixa olhando pra cima)
      { de: 0, fn: plano(THREE, [3.5, 0.6, 2.0], [3.2, 0.8, 1.6], [-6, 13, -28], [-4, 14, -26], 50) },
      // muito aberto: o profeta pequenininho debaixo da árvore, no deserto imenso
      { de: 0.28, fn: plano(THREE, [9, 7.5, 20], [8, 6.6, 18], [-1, 2, -1], [-0.6, 2, -1], 46) },
      // o rosto dele, cansado, olhando pro céu
      { de: 0.52, fn: plano(THREE, [1.4, 1.7, 4.6], [1.0, 1.8, 4.0], [0, 2.0, -0.6], [0, 2.1, -0.6], 44) },
      // ele abaixa a cabeça e pede pra morrer (deslizando de lado)
      { de: 0.76, fn: plano(THREE, [-3.6, 2.0, 5.4], [-2.5, 2.0, 5.8], [0, 1.9, -0.6], [0, 1.9, -0.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.004, max: 0.01 }, quente: 0.4 } };
}
