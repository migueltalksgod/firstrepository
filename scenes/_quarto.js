// Base do quarto do Miguel de dia/fim de tarde (ep13): paredes azul-claro, piso de madeira,
// tapete, janela com céu, cama, estante com brinquedos, mesinha baixa no chão (o Miguel senta
// no tapete com as pernas esticadas por baixo dela) e, opcionalmente, um espelho de pé
// (Reflector de verdade: mostra o rosto do Miguel refletido).
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { Reflector } from "three/addons/objects/Reflector.js";

// O Miguel é grande (sentado num assento de 0,62 o rosto fica a ~2 m): o quarto é montado em
// "unidades de quarto" e escalado por E. As cenas usam coordenadas do MUNDO (já multiplicadas).
export const E = 1.7;
export function montarQuarto(THREE, kit, { espelho = false, mesa = false, tarde = true, pufe = null, luz = 1 } = {}) {
  const { Batch, box, rng, jitter } = kit;
  const mundo = new THREE.Group();
  const root = new THREE.Group();
  root.scale.setScalar(E);
  mundo.add(root);
  const r = rng(1313);

  const c = new Batch({ radius: 0.02, roughness: 0.9 });
  // piso de madeira (tábuas)
  for (let x = -3.5; x <= 3.5; x += 0.5) for (let z = -3; z <= 4; z += 0.5) c.add(x, -0.05, z, 0.5, 0.1, 0.5, jitter(0x9a6a42, r, 0.05));
  // tapete redondo-quadrado
  for (let x = -1.25; x <= 1.25; x += 0.25) for (let z = -1.0; z <= 1.5; z += 0.25)
    if (Math.hypot(x / 1.3, (z - 0.25) / 1.3) < 1) c.add(x, 0.005, z, 0.25, 0.02, 0.25, (Math.round(x * 4 + z * 4) % 3 === 0) ? 0xf2c94a : 0xe86a5a);
  // parede do fundo (z=-3) com janela, parede esquerda (x=-3.5)
  for (let x = -3.5; x <= 3.5; x += 0.5) for (let y = 0; y <= 4; y += 0.5) {
    const jan = x > 0.9 && x < 2.6 && y > 1.2 && y < 2.8;
    if (!jan) c.add(x, y + 0.25, -3, 0.5, 0.5, 0.1, y < 0.6 ? 0xf2efe8 : jitter(0x8ec3e6, r, 0.03));
  }
  for (let z = -3; z <= 4; z += 0.5) for (let y = 0; y <= 4; y += 0.5) c.add(-3.5, y + 0.25, z, 0.1, 0.5, 0.5, y < 0.6 ? 0xf2efe8 : jitter(0x7fb4da, r, 0.03));
  // parede direita (x=+3.5) e da frente (z=+4.2, atrás das câmeras) — nada de vazio preto ao fundo
  for (let z = -3; z <= 4.2; z += 0.5) for (let y = 0; y <= 4; y += 0.5) c.add(3.5, y + 0.25, z, 0.1, 0.5, 0.5, y < 0.6 ? 0xf2efe8 : jitter(0x7fb4da, r, 0.03));
  for (let x = -3.5; x <= 3.5; x += 0.5) for (let y = 0; y <= 4; y += 0.5) {
    const porta = x > -2.2 && x < -1.2 && y < 2.2;
    c.add(x, y + 0.25, 4.2, 0.5, 0.5, 0.1, porta ? 0xb8743e : y < 0.6 ? 0xf2efe8 : jitter(0x8ec3e6, r, 0.03));
  }
  // teto
  for (let x = -3.5; x <= 3.5; x += 1) for (let z = -3; z <= 4.2; z += 1) c.add(x, 4.5, z, 1, 0.1, 1, 0xf6f2ea);
  // moldura da janela
  for (const [x, y, sx, sy] of [[1.75, 1.15, 1.9, 0.1], [1.75, 2.85, 1.9, 0.1], [0.85, 2.0, 0.1, 1.8], [2.65, 2.0, 0.1, 1.8], [1.75, 2.0, 0.08, 1.7]])
    c.add(x, y, -2.97, sx, sy, 0.12, 0xffffff);
  // cama (lado direito, encostada na parede do fundo)
  c.add(2.6, 0.25, -1.6, 1.5, 0.5, 2.6, 0x8a5a2e);
  c.add(2.6, 0.58, -1.6, 1.4, 0.18, 2.5, 0xf1ece2);
  c.add(2.6, 0.75, -2.55, 1.0, 0.25, 0.5, 0xffffff);
  c.add(2.6, 0.72, -1.2, 1.46, 0.2, 1.6, 0xf2c94a); // cobertor amarelo
  // estante com livros e brinquedos (parede esquerda)
  c.add(-3.2, 1.0, -1.6, 0.5, 2.0, 1.6, 0xb8743e);
  for (let k = 0; k < 3; k++) {
    c.add(-3.0, 0.45 + k * 0.6, -1.6, 0.45, 0.06, 1.5, 0x8a5a2e);
    for (let i = 0; i < 5; i++) c.add(-3.05, 0.65 + k * 0.6, -2.2 + i * 0.28, 0.3, 0.34, 0.2, [0xe05a4a, 0x4a8ad8, 0x5ab06a, 0xf2c94a, 0x9a6ab8][(i + k) % 5]);
  }
  // pôsteres (estrela e foguete)
  c.add(-1.2, 2.6, -2.93, 1.0, 1.2, 0.04, 0xfff4d6);
  c.add(-1.2, 2.7, -2.9, 0.3, 0.6, 0.04, 0xe05a4a);
  c.add(-1.2, 2.25, -2.9, 0.5, 0.15, 0.04, 0xf2a030);
  c.add(-3.43, 2.6, 1.2, 0.04, 0.9, 0.9, 0x2a3a6a);
  c.add(-3.4, 2.6, 1.2, 0.04, 0.3, 0.3, 0xf2c94a);
  root.add(c.build());

  // céu na janela
  const ceuJ = box(1.7, 1.6, 0.02, 0, { material: new THREE.MeshBasicMaterial({ color: tarde ? 0xffc48a : 0x9fd0f8 }), castShadow: false });
  ceuJ.position.set(1.75, 2.0, -3.1);
  root.add(ceuJ);

  // mesinha baixa no tapete
  let mesaG = null;
  if (mesa) {
    const m = new Batch({ radius: 0.03 });
    // tampo em z 0,2..1,0 (unidades do quarto) = 0,34..1,7 no mundo; altura do tampo 0,58 (≈1 m no mundo)
    m.add(0, 0.56, 0.6, 1.6, 0.08, 0.8, 0xc8925a);
    for (const x of [-0.7, 0.7]) for (const z of [0.3, 0.9]) m.add(x, 0.26, z, 0.1, 0.52, 0.1, 0xa8784a);
    mesaG = m.build();
    root.add(mesaG);
  }

  // pufe redondo-quadrado onde o Miguel senta (assento a 0,62 no mundo), em [x, z] do MUNDO
  if (pufe) {
    const pf = box(0.9 / E, 0.36, 0.9 / E, 0x4a8ad8, { radius: 0.08 });
    pf.position.set(pufe[0] / E, 0.18, pufe[1] / E);
    root.add(pf);
  }
  // espelho de pé (moldura de madeira + Reflector)
  let reflexo = null;
  if (espelho) {
    const mf = new Batch({ radius: 0.03 });
    mf.add(0, 1.8, -2.35, 1.6, 0.12, 0.12, 0xc8925a);
    mf.add(0, 0.1, -2.35, 1.6, 0.12, 0.12, 0xc8925a);
    mf.add(-0.75, 0.95, -2.35, 0.12, 1.8, 0.12, 0xc8925a);
    mf.add(0.75, 0.95, -2.35, 0.12, 1.8, 0.12, 0xc8925a);
    mf.add(0, 0.95, -2.45, 1.6, 1.8, 0.06, 0x8a5a2e);
    root.add(mf.build());
    reflexo = new Reflector(new THREE.PlaneGeometry(1.4, 1.6), { textureWidth: 1024, textureHeight: 1170, color: 0xdde4ea });
    reflexo.position.set(0, 0.95, -2.33);
    root.add(reflexo);
  }

  // luzes: sol da tarde entrando pela janela + preenchimento quente
  root.add(new THREE.HemisphereLight(0xfff2e0, 0x8a6a4a, 1.25 * luz));
  const sol = new THREE.DirectionalLight(tarde ? 0xffd2a0 : 0xfff4e0, 2.2 * luz);
  sol.position.set(3, 5, -6);
  sol.target.position.set(0, 0.5, 0);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  root.add(sol, sol.target);
  const frente = new THREE.PointLight(0xffe6c8, 7, 9 * E, 1.4);
  frente.position.set(-1.5, 2.6, 2.6);
  root.add(frente);
  return { root: mundo, interno: root, mesa: mesaG, reflexo, E };
}

export { criar, planosProporcionais, plano };
