// Ep7: "Eu toco o coração do James todos os dias, para que ele se arrependa. Estou esperando por ele."
// O quarto do James à noite: ele sentado na cama, sozinho, cabisbaixo, olhando a janela.
// Uma luz dourada suave entra pela janela e acende no peito dele; ele levanta o rosto.
import { criar } from "../engine/lib/cenario.js";

export const perfil = { id: "james-quarto", nome: "James sozinho no quarto", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.25, dur: Math.max(1, c.fim - c.inicio) }, { som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.45, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box } = kit;
  const root = new THREE.Group();
  const r = rng(707);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const casa = new Batch({ radius: 0.02, roughness: 0.9 });
  for (let x = -3; x <= 3; x += 0.5) for (let z = -3; z <= 3; z += 0.5) casa.add(x, -0.05, z, 0.5, 0.1, 0.5, jitter(0x5a4a3a, r, 0.05));
  for (let x = -3; x <= 3; x += 0.5) for (let y = 0; y <= 3.5; y += 0.5) {
    const janela = x > -0.6 && x < 1.1 && y > 1.2 && y < 2.6;
    if (!janela) casa.add(x, y + 0.25, -3, 0.5, 0.5, 0.1, jitter(0x3a4a3a, r, 0.04));
  }
  for (let z = -3; z <= 3; z += 0.5) for (let y = 0; y <= 3.5; y += 0.5) casa.add(-3, y + 0.25, z, 0.1, 0.5, 0.5, jitter(0x334333, r, 0.04));
  // pôsteres, bola de basquete, mochila jogada
  casa.add(-2.94, 2.0, -1.2, 0.04, 0.9, 0.7, 0xc8302a);
  casa.add(-2.94, 2.0, 0.2, 0.04, 0.7, 0.6, 0x2a6ab8);
  root.add(casa.build());
  const mold = new Batch({ radius: 0.01 });
  for (const [x, y, sx, sy] of [[0.25, 1.15, 1.8, 0.1], [0.25, 2.65, 1.8, 0.1], [-0.6, 1.9, 0.1, 1.6], [1.1, 1.9, 0.1, 1.6], [0.25, 1.9, 0.08, 1.5]]) mold.add(x, y, -2.98, sx, sy, 0.12, 0xe8e2d6);
  root.add(mold.build());
  const ceu = box(1.7, 1.5, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: 0x0f1a3d }), castShadow: false });
  ceu.position.set(0.25, 1.9, -3.08);
  const estrela = box(0.12, 0.12, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: 0xfff2b0 }), castShadow: false });
  estrela.position.set(0.7, 2.3, -3.06);
  root.add(ceu, estrela);
  const cama = new Batch({ radius: 0.04 });
  cama.add(0, 0.25, -0.2, 1.5, 0.5, 2.9, 0x3a3a48);
  cama.add(0, 0.6, -1.7, 1.6, 1.2, 0.15, 0x2a2a38);
  cama.add(0, 0.58, -0.2, 1.4, 0.18, 2.8, 0xe8e2d6);
  cama.add(0, 0.82, 0.5, 1.46, 0.3, 1.4, 0xc8302a);
  cama.add(1.6, 0.3, 1.2, 0.6, 0.6, 0.4, 0x2e2e33);
  cama.cube(-1.7, 0.3, 1.6, 0.55, 0xe0702a);
  root.add(cama.build());
  const james = criar(THREE, kit, "james");
  james.root.position.set(0, 0.68, -0.9);
  root.add(james.root);
  // luz dourada no peito
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,230,150,0.85)"); gr.addColorStop(1, "rgba(255,200,100,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  brilho.scale.set(1.0, 1.0, 1);
  root.add(brilho);
  // raio suave entrando pela janela (partículas douradas)
  const part = new Batch({ radius: 0.01, emissive: 0xffd890, emissiveIntensity: 1 });
  for (let i = 0; i < 40; i++) { const k = r(); part.cube(0.25 + (r() - 0.5) * 0.8 - k * 0.2, 2.0 - k * 0.6 + (r() - 0.5) * 0.4, -2.9 + k * 2.0, 0.05, 0xffe8a0); }
  const partM = part.build();
  root.add(partM);
  root.add(new THREE.HemisphereLight(0x7a8fd0, 0x2a2a3c, 1.1));
  const lua = new THREE.DirectionalLight(0x9fb6ff, 1.5); lua.position.set(1.2, 4, -6); root.add(lua);
  const quente = new THREE.PointLight(0xffc870, 0, 5, 1.4); quente.position.set(0.8, 1.2, 0.8); root.add(quente);
  const preench = new THREE.PointLight(0x9fb2ff, 7, 8, 1.4); preench.position.set(1.4, 2.6, 1.6); root.add(preench);

  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const toque = smooth(0.35, 0.7, u);
    james.pose(t, {
      sentado: true,
      bracos: { lx: -0.6, lz: 0.2, le: 0, rx: -0.6, rz: -0.2, re: 0 },
      lean: 0.25 * (1 - toque),
      cabeca: { pitch: 0.45 * (1 - toque) - 0.15 * toque, yaw: 0.25 * toque },
      expr: { smile: -0.3 + 0.6 * toque, triste: 0.8 * (1 - toque) },
    });
    brilho.position.set(0, 1.3, -0.45);
    brilho.material.opacity = 0.7 * toque;
    quente.intensity = 1.5 * toque;
    partM.visible = u > 0.25;
    partM.position.y = Math.sin(t * 0.8) * 0.05;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    const D = fim - inicio;
    return [
      { inicio, fim: inicio + D * 0.45, fn: (t, u) => ({ pos: v3(2.6 - u * 0.4, 3.0, 3.8 - u * 0.5), alvo: v3(0, 1.4, -1.0), fov: 42 }) },
      { inicio: inicio + D * 0.45, fim, fn: (t, u) => ({ pos: v3(-0.9 + u * 0.2, 1.9, 1.9 - u * 0.4), alvo: v3(0, 1.8, -0.9), fov: 38 }) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 0.8, -0.8) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, nevoa: { cor: 0x0c1022, densidade: 0.02 }, exposicao: 1.2 };
}
