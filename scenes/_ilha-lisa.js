// Versão LISA da ilha (pedido do usuário, 10/dez/2026): o mesmo cenário da conversa, mas sem "pecinhas":
// chão verde contínuo e liso, pedras, arco, árvore, arbustos, lago e planetas em formas suaves e arredondadas.
// Mantém as mesmas posições da ilha original (assento do Miguel, arco com lanterna, árvore com lanterna, baú, estrela, lago).
import { pecas } from "./_redondo.js";

// raio da esfera-chão (pedido do usuário, 10/dez/2026: o chão vira uma esfera verde e o Miguel fica em cima)
export const ESFERA = 6.5;
// o usuário testou a esfera e preferiu a ilha lisa achatada (10/dez/2026): esfera DESLIGADA
export const USAR_ESFERA = false;
// move um objeto junto com o objeto assentado em (cx, cz) (ex.: lanterna pendurada no arco): mesma descida e giro,
// mas ele continua "de pé" (pendurado na vertical)
export function seguir(THREE, obj, cx, cz) {
  const g = new THREE.Object3D(); g.position.set(cx, 0, cz); assentar(g); g.updateMatrixWorld(true);
  const p = obj.position.clone().sub(new THREE.Vector3(cx, 0, cz)).applyMatrix4(g.matrixWorld);
  obj.position.copy(p);
}
// coloca um objeto "assentado" na esfera: desce até a superfície e inclina acompanhando a curva
export function assentar(obj, inclinar = true) {
  if (!USAR_ESFERA) return;
  const x = obj.position.x, z = obj.position.z, R = ESFERA, r2 = x * x + z * z;
  if (r2 >= R * R) return;
  obj.position.y += Math.sqrt(R * R - r2) - R;
  if (inclinar) { obj.rotation.x += Math.asin(z / R); obj.rotation.z -= Math.asin(x / R); }
}

function perfilIlha(THREE, cor, corTerra, fundo = 3.6) {
  const g = new THREE.Group();
  // tampa de grama: disco liso com borda arredondada
  const topo = [];
  for (let i = 0; i <= 12; i++) topo.push(new THREE.Vector2((i / 12) * 0.94, 0));
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI * 0.5; topo.push(new THREE.Vector2(0.94 + Math.sin(a) * 0.06, -0.06 + Math.cos(a) * 0.06 - 0.06 * (i / 10))); }
  topo.push(new THREE.Vector2(0.99, -0.22)); topo.push(new THREE.Vector2(0.95, -0.3));
  const mGrama = new THREE.Mesh(new THREE.LatheGeometry(topo.map((p) => new THREE.Vector2(p.x, p.y)), 72), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.85, side: THREE.DoubleSide }));
  // base de terra: cone macio por baixo
  const base = [new THREE.Vector2(0.96, -0.2)];
  for (let i = 1; i <= 14; i++) { const u = i / 14; base.push(new THREE.Vector2(0.96 * (1 - Math.pow(u, 1.35)) + 0.02, -0.2 - u * fundo)); }
  base.push(new THREE.Vector2(0, -0.2 - fundo - 0.1));
  const mTerra = new THREE.Mesh(new THREE.LatheGeometry(base, 72), new THREE.MeshStandardMaterial({ color: corTerra, roughness: 0.9, side: THREE.DoubleSide }));
  for (const m of [mGrama, mTerra]) { m.receiveShadow = true; m.castShadow = false; g.add(m); }
  return g;
}

export function ilhaLisa(THREE, kit, { ARCO, A, AX, AZ, LX, LZ, P }) {
  const { rb, bola, cil, capsula, anel, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const pedra = P.pedra[0], pedra2 = P.pedra[1] ?? P.pedra[0];
  const verde = 0x6cbf45, verdeClaro = 0x86d256, folha = 0x4f9a33, folha2 = 0x5fae3c;
  // peças que formam um objeto só (arco, árvore, lago…) se assentam JUNTAS, girando em torno do centro do objeto
  const marca = () => root.children.length;
  const agrupar = (de, cx, cz) => {
    const g = new THREE.Group(); g.position.set(cx, 0, cz);
    for (const o of root.children.slice(de)) { o.position.x -= cx; o.position.z -= cz; g.add(o); }
    root.add(g);
  };
  // chão: uma ESFERA verde lisa (pequeno planeta) com o topo em y = 0; o Miguel senta no alto dela
  let chao;
  if (USAR_ESFERA) {
    chao = new THREE.Mesh(new THREE.SphereGeometry(ESFERA, 96, 64), kit.mat(verde, { roughness: 0.85 }));
    chao.position.set(0, -ESFERA, 0); chao.receiveShadow = true; chao.castShadow = false;
  } else { chao = perfilIlha(THREE, verde, 0x8a5032); chao.scale.set(4.75, 1, 3.75); } // ilha lisa achatada (a preferida)
  root.add(chao);
  // manchinhas de grama mais clara (lisas, rentes)
  const manchas = [[-1.6, 1.4, 0.9], [1.0, -1.4, 0.8], [-2.8, -0.6, 0.7], [0.4, 2.2, 0.7], [3.2, 0.2, 0.6]];
  for (const [x, z, s] of manchas) { const m = cil(s, s, 0.02, verdeClaro); m.scale.z = 0.75; m.position.set(x, 0.005, z); m.castShadow = false; root.add(m); }
  // banco de pedra (assento do Miguel) e encosto
  { const m0 = marca();
  root.add(em(rb(1.62, 0.62, 0.96, pedra, 0.24), 0, 0.31, -0.45));
  root.add(em(rb(1.62, 1.0, 0.36, pedra2, 0.17), 0, 1.1, -1.07));
  agrupar(m0, 0, -0.6); }
  // arco de pedra: pilares em cápsula + meia-rosca lisa
  { const m0 = marca();
  const cx = (ARCO.x0 + ARCO.x1) / 2, R = (ARCO.x1 - ARCO.x0) / 2, zA = ARCO.z - A / 2, hP = ARCO.h - 0.55;
  for (const x of [ARCO.x0, ARCO.x1]) { root.add(em(capsula(0.3, hP - 0.3, pedra), x, hP / 2, zA)); root.add(em(bola(0.42, 0.22, 0.42, pedra2), x, 0.08, zA)); }
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.3, 18, 48, Math.PI), kit.mat(pedra)); arco.position.set(cx, hP, zA); arco.castShadow = true; root.add(arco);
  // trepadeira: folhas lisas descendo pelos pilares e pelo arco
  for (const x of [ARCO.x0, ARCO.x1]) for (let y = 0.4; y < hP + 0.2; y += 0.32) {
    const lado = x === ARCO.x0 ? 1 : -1;
    root.add(em(bola(0.17, 0.13, 0.1, (Math.round(y * 10) % 2) ? folha : folha2), x + lado * 0.22 + Math.sin(y * 7) * 0.06, y, zA + 0.27));
  }
  for (let a = 0.15; a < Math.PI; a += 0.26) root.add(em(bola(0.19, 0.14, 0.12, Math.round(a * 10) % 2 ? folha : folha2), cx + Math.cos(a) * R, hP + Math.sin(a) * R + 0.12, zA + 0.2));
  agrupar(m0, (ARCO.x0 + ARCO.x1) / 2, ARCO.z - A / 2); }
  // arbustos: bolhas lisas
  for (const [bx, bz] of [[-3.6, -0.4], [3.9, -0.9], [-2.2, 2.4], [0.9, -2.6], [-4.0, 1.2]]) {
    const m1 = marca(); root.add(em(bola(0.55, 0.45, 0.5, folha2), bx, 0.32, bz)); root.add(em(bola(0.4, 0.36, 0.4, folha), bx + 0.38, 0.28, bz + 0.12)); root.add(em(bola(0.35, 0.3, 0.35, verdeClaro), bx - 0.3, 0.5, bz - 0.05)); agrupar(m1, bx, bz);
  }
  // pedrinhas lisas
  for (const [x, z, s] of [[-2.4, 1.0, 0.28], [2.9, -0.2, 0.22], [-0.8, 2.6, 0.24], [-3.9, -1.6, 0.3], [1.6, 2.9, 0.2]]) root.add(em(bola(s * 1.2, s * 0.7, s, pedra2), x, s * 0.4, z));
  // árvore: tronco liso, galho da lanterna, copa de bolhas
  { const m0 = marca();
  root.add(em(cil(0.24, 0.34, 2.9, 0x7a4a2a), AX, 1.45, AZ));
  root.add(em(capsula(0.1, 0.55, 0x6e4224), AX - 0.42, 2.0, AZ + 0.1, 0, 0, Math.PI / 2));
  for (const [dx, dy, dz, s, c] of [[0, 3.6, 0, 1.25, folha2], [-0.9, 3.2, 0.3, 0.85, folha], [0.9, 3.3, 0.2, 0.9, folha], [0.2, 4.4, -0.2, 0.85, 0x6cbd45], [-0.3, 3.4, -0.8, 0.9, 0x3f8f35]])
    root.add(em(bola(s, s * 0.88, s, c), AX + dx, dy, AZ + dz));
  agrupar(m0, AX, AZ); }
  // laguinho: borda lisa de pedra + vitórias-régias
  { const m0 = marca();
  const borda = anel(1, 0.12, pedra2); borda.rotation.x = Math.PI / 2; borda.scale.set(0.98, 0.75, 1); borda.position.set(LX, 0.06, LZ); root.add(borda);
  for (const [dx, dz, flor] of [[-0.35, 0.1, 0], [0.3, -0.2, 1], [0.1, 0.35, 0]]) {
    const v = cil(0.15, 0.15, 0.025, 0x4fa83a); v.position.set(LX + dx, 0.05, LZ + dz); v.castShadow = false; root.add(v);
    if (flor) root.add(em(bola(0.07, 0.06, 0.07, 0xf29ab8), LX + dx, 0.1, LZ + dz));
  }
  agrupar(m0, LX, LZ); }
  // cogumelos lisos
  for (const [x, z] of [[-3.1, 0.6], [-2.9, 0.85], [3.7, -1.3], [1.2, -1.9]]) {
    const m2 = marca(); root.add(em(cil(0.04, 0.05, 0.16, 0xf2ead8), x, 0.08, z));
    const chapeu = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), kit.mat(0xd8423a)); chapeu.position.set(x, 0.15, z); chapeu.castShadow = true; root.add(chapeu);
    root.add(em(bola(0.02, 0.02, 0.02, 0xffffff), x + 0.04, 0.24, z + 0.03)); agrupar(m2, x, z);
  }
  // pedestal liso com a estrela dourada (estrela de verdade, com volume)
  { const m0 = marca();
  root.add(em(cil(0.3, 0.36, 1.0, pedra), 2.27, 0.5, -1.08));
  root.add(em(cil(0.38, 0.38, 0.1, pedra2), 2.27, 1.02, -1.08));
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i / 10) * Math.PI * 2, rr = i % 2 ? 0.11 : 0.26; i ? sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const est = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4 }), kit.mat(0xffd23a, { emissive: 0xffb300, emissiveIntensity: 1.4, roughness: 0.5 }));
  est.position.set(2.27, 1.38, -1.12); root.add(est);
  agrupar(m0, 2.27, -1.08); }
  // cerca de cápsulas
  { const m0 = marca();
  for (const x of [-3.7, -3.05]) root.add(em(capsula(0.07, 0.55, P.madeira[1]), x, 0.36, 0.5));
  for (const y of [0.3, 0.55]) root.add(em(capsula(0.045, 0.7, P.madeira[0]), -3.37, y, 0.5, 0, 0, Math.PI / 2));
  agrupar(m0, -3.37, 0.5); }
  // florzinhas lisas
  for (const [x, z] of [[-1.7, 1.9], [-0.6, 1.5], [1.9, -0.6], [-3.3, 0.2], [0.2, -1.8], [-1.2, -2.3], [3.6, 0.9], [-2.6, 2.9]]) {
    const f = new THREE.Group(); f.position.set(x, 0, z);
    f.add(em(cil(0.02, 0.02, 0.16, 0x4f9a33), 0, 0.08, 0));
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; f.add(em(bola(0.05, 0.025, 0.05, 0xf7f4ee), Math.cos(a) * 0.06, 0.17, Math.sin(a) * 0.06)); }
    f.add(em(bola(0.035, 0.03, 0.035, 0xf2c330), 0, 0.185, 0)); root.add(f);
  }
  for (const o of [...root.children]) if (o !== chao) assentar(o);
  // planetas lisos
  const planetas = [];
  const terraP = new THREE.Group(); terraP.add(bola(4.5, 4.5, 4.5, 0x3a5fd0, { roughness: 0.7 }));
  for (const [x, y, z, s] of [[2.5, 1.8, 3, 1.9], [-2.2, -1.2, 3.4, 1.6], [0.5, 3.4, 2.4, 1.3], [-3.4, 1.6, 2.0, 1.2]]) terraP.add(em(bola(s, s * 0.75, s, 0x6fbf4a), x * 0.95, y * 0.95, z * 0.95));
  terraP.add(em(bola(1.2, 0.9, 1.2, 0xd9c56a), 1.0, -2.8, 3.2));
  terraP.position.set(16, 13, -34); planetas.push(terraP);
  const roxoP = new THREE.Group(); roxoP.add(bola(3.2, 3.2, 3.2, 0x6c4cc8, { roughness: 0.8 }));
  const anelP = anel(4.6, 0.25, 0xb89ae0); anelP.rotation.x = 1.2; anelP.rotation.y = 0.4; roxoP.add(anelP);
  roxoP.position.set(-18, 17, -42); planetas.push(roxoP);
  for (const p of planetas) { p.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = false; }); root.add(p); }
  return { root, planetas };
}

// Ilhas lisas do fundo (mesma ideia da principal, pequenas), algumas com uma arvorezinha de bolhas.
export function ilhaLisaFundo(THREE, kit, s, n, i) {
  const { bola, cil } = pecas(THREE, kit);
  const g = new THREE.Group();
  const raio = (n + 0.6) * s;
  const corpo = perfilIlha(THREE, 0x5aa83a, i % 2 ? 0x8a4a32 : 0x6b3a2a, 2.2); corpo.scale.set(raio, raio, raio); g.add(corpo);
  if (i % 2 === 0) {
    g.add(Object.assign(cil(s * 0.25, s * 0.32, s * 2.6, 0x7a4a2a), {})).position.set(0, s * 1.3, 0);
    const c = bola(s * 1.3, s * 1.15, s * 1.3, 0x3f8f35); c.position.set(0, s * 3.0, 0); g.add(c);
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = false; });
  return g;
}
