// en22: "The night before the cross, Jesus said: 'My soul is exceeding sorrowful, even unto death.'" (Mt 26:38)
// Jardim de oliveiras à noite, cenário LISO: lua cheia, oliveiras de tronco torto e copa prateada, uma pedra grande.
// Jesus ajoelhado atrás da pedra, braços apoiados nela, cabeça baixa, orando; ao fundo três amigos dormindo encostados
// numa oliveira. Jesus sempre em plano médio (nunca close).
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
export const perfil = { id: "d-getsemani", nome: "Jesus no jardim à noite", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.16, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "tristeza" }]; }
export function construir(THREE, kit) {
  const { clamp01, smooth } = kit;
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(160, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 d; void main(){ float y = d.y; vec3 c = mix(vec3(0.12,0.14,0.32), vec3(0.03,0.04,0.14), smoothstep(-0.1,0.7,y)); gl_FragColor = vec4(c,1.); }" }));
  root.add(ceu);
  const lua = em(bola(4, 4, 1, 0xf6f2dc, { emissive: 0xf0ecd0, emissiveIntensity: 1.2 }), 24, 26, -80); root.add(lua);
  for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, y = 0.2 + Math.random() * 0.7; const s = em(bola(0.18, 0.18, 0.18, 0xffffff, { emissive: 0xffffff, emissiveIntensity: 1 }), Math.cos(a) * 120 * (1 - y * 0.5), y * 110, Math.sin(a) * 120 * (1 - y * 0.5) - 20); s.castShadow = false; root.add(s); }
  const chao = new THREE.Mesh(new THREE.CircleGeometry(100, 64), kit.mat(0x3a5a3a)); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  for (const [x, z, sx, sy] of [[-18, -30, 16, 5], [20, -34, 20, 6], [0, -50, 30, 9]]) root.add(em(bola(sx, sy, sx * 0.5, 0x2e4a34), x, -sy * 0.2, z));
  // oliveiras
  const oliveira = (x, z, s = 1, r = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; g.scale.setScalar(s);
    g.add(em(capsula(0.32, 1.6, 0x6a5444), 0, 1.1, 0, 0, 0, 0.25)); g.add(em(capsula(0.24, 1.2, 0x6a5444), 0.35, 2.4, 0, 0, 0, -0.35));
    for (const [dx, dy, dz, k, c] of [[0.2, 3.3, 0, 1.3, 0x7a947a], [-0.9, 3.0, 0.3, 0.9, 0x6a846c], [1.1, 3.0, -0.2, 0.95, 0x86a086], [0.4, 3.9, -0.4, 0.9, 0x7a947a]])
      g.add(em(bola(k, k * 0.65, k, c), dx, dy, dz));
    root.add(g);
  };
  oliveira(-9.5, -1.5, 1.1, 0.4); oliveira(4.5, -4.0, 1.2, -0.6); oliveira(-7.5, -7, 1.3, 1.2); oliveira(8, -8, 1.1, 2);
  oliveira(6.5, 1.5, 1.0, 0.8);
  // pedra grande lisa onde Jesus apoia os braços
  root.add(em(rb(2.6, 1.3, 1.5, 0x8a8478, 0.55), 0, 0.62, 0.4));
  root.add(em(bola(0.7, 0.4, 0.6, 0x7a7468), -1.5, 0.2, 0.9));
  // Jesus ajoelhado (atrás da pedra: as pernas ficam escondidas) e os amigos dormindo
  const jesus = criar(THREE, kit, "jesus"); root.add(jesus.root);
  const amigos = ["pedro", "hebreu3", "irmao3"].map((n) => { const b = criar(THREE, kit, n); root.add(b.root); return b; });
  root.add(new THREE.HemisphereLight(0x8a9adf, 0x203020, 0.9));
  const luar = new THREE.DirectionalLight(0xb8c8ff, 1.6); luar.position.set(6, 10, 6); luar.castShadow = true;
  Object.assign(luar.shadow.camera, { left: -10, right: 10, top: 10, bottom: -4 }); luar.shadow.mapSize.set(2048, 2048); root.add(luar);
  const quente = new THREE.PointLight(0xffd8a8, 3, 9, 1.4); quente.position.set(-1.5, 3.2, 3.0); root.add(quente);
  const luzAmigos = new THREE.PointLight(0xc8d4ff, 4, 9, 1.4); luzAmigos.position.set(-5, 3.5, -1.5); root.add(luzAmigos); // luz suave no rosto de Jesus
  let C = { inicio: 0, fim: 9 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const ora = 0.5 + 0.5 * Math.sin(t * 1.4);
    jesus.root.position.set(0, -0.55, -0.6); jesus.root.rotation.y = 0;
    jesus.pose(t, { vivo: true, lean: 0.16 + 0.04 * ora,
      bracos: { lx: -1.25, lz: -0.05, le: 0.55, rx: -1.25, rz: 0.05, re: 0.55 },
      cabeca: { yaw: 0, pitch: 0.1 + 0.08 * smooth(0.5, 1, u) - 0.12 * ora }, expr: { smile: 0, triste: 1, fechados: 0.85, lagrima: 0.5 } });
    amigos.forEach((b, i) => {
      b.root.position.set(-6.4 + i * 2.3, 0, -4.6 + (i % 2) * 0.5); b.root.rotation.y = 0.5 - i * 0.2;
      b.pose(t + i, { sentado: true, vivo: true, lean: 0.3 + 0.06 * Math.sin(t * 0.8 + i), cabeca: { yaw: 0.3 - i * 0.3, pitch: 0.55 }, expr: { fechados: 1, smile: 0.1 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // a lua sobre as oliveiras (câmera descendo do céu) → os amigos dormindo → Jesus orando (plano médio) → outro lado
      { de: 0, fn: plano(THREE, [3.0, 3.0, 12.0], [2.4, 2.6, 10.5], [8, 9, -30], [-1.0, 2.6, -1.0], 48) },
      { de: 0.27, fn: plano(THREE, [-2.6, 3.0, 5.8], [-3.6, 2.9, 5.2], [-4.0, 1.2, -4.4], [-4.3, 1.2, -4.4], 44) },
      { de: 0.45, fn: plano(THREE, [-2.4, 2.3, 7.4], [-2.0, 2.25, 6.7], [0, 2.3, -0.6], [0, 2.3, -0.6], 44) },
      { de: 0.74, fn: plano(THREE, [4.8, 2.6, 7.2], [4.2, 2.5, 6.5], [0, 2.2, -0.6], [0, 2.2, -0.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.05,
    estilo: { dof: { abertura: 0.004, max: 0.01 }, quente: 0.15 } };
}
