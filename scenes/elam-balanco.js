// ELAM 12 "Why do I keep reliving it?" (23/dez/2026): o Elam sentado no BALANÇO do quintal de casa, no fim de tarde.
// Céu laranja-rosado com o sol baixo, a casa com a janela acesa, cerca de madeira, árvore, flores, pássaros e folhas caindo.
// O balanço (estrutura de madeira em A) balança de leve; o Elam conversa com Deus olhando o nada.
import { pecas } from "./_redondo.js";
import { matTex, ceuSol, luzCinema, arvoreLisa, arbustos, florzinhas, passaros, folhasCaindo, ESTILO_DIA } from "./_elam-mundos.js";

export const perfil = { id: "elam-balanco", nome: "Balanço do quintal, fim de tarde" };

export function construir(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  ceuSol(THREE, root, { baixo: [1.0, 0.7, 0.5], alto: [0.45, 0.42, 0.72], sol: [-0.5, 0.12, -0.86], corSol: [1.0, 0.78, 0.5] });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), matTex(THREE, "grama", [30, 30], { corTex: "#6a9a4a" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  // a casa ao fundo com a janela acesa
  const casa = new THREE.Group(); casa.position.set(4.5, 0, -9);
  casa.add(em(rb(9, 5, 5, 0xe8d8c0, 0.1), 0, 2.5, 0));
  const tel = new THREE.Mesh(new THREE.ConeGeometry(6.6, 2.6, 4), matTex(THREE, "telha", [3, 2], { corTex: "#9a4a3a" })); tel.rotation.y = Math.PI / 4; tel.scale.set(1, 1, 0.62); tel.position.set(0, 6.3, 0); casa.add(tel);
  for (const x of [-2.5, 1.5]) { casa.add(em(rb(1.6, 1.4, 0.1, 0xffe2a0, 0.05, { emissive: 0xffc870, emissiveIntensity: 0.9 }), x, 2.8, 2.52)); casa.add(em(rb(1.8, 1.6, 0.06, 0xffffff, 0.04), x, 2.8, 2.5)); }
  casa.add(em(rb(1.2, 2.3, 0.1, 0x8a5a3a, 0.05), -0.5, 1.15, 2.52));
  root.add(casa);
  // cerca de madeira
  for (let i = 0; i < 26; i++) root.add(em(rb(0.18, 1.3, 0.1, 0xd8b88a, 0.03), -13 + i * 1.0, 0.65, -6));
  for (const y of [0.45, 1.0]) root.add(em(rb(26, 0.12, 0.06, 0xc8a87a, 0.02), 0, y, -5.95));
  arvoreLisa(THREE, kit, root, -5.5, -3.5, 1.3); arvoreLisa(THREE, kit, root, 9, -4, 1.1);
  arbustos(THREE, kit, root, [[-3.2, -5, 1], [6.5, -5.2, 0.9], [-8, -2, 1.1]]);
  florzinhas(THREE, kit, root, 40, { x0: -8, x1: 8, z0: -5, z1: 5, evitar: (x, z) => Math.abs(x) < 2.2 && Math.abs(z) < 2.2, semente: 12 });
  // o BALANÇO: estrutura em A, barra, cordas e assento
  const madeira = 0x9a6a42, gB = new THREE.Group(); root.add(gB);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const p = em(cil(0.11, 0.13, 4.4, madeira), sx * 1.75, 2.1, sz * 0.6); p.rotation.x = -sz * 0.27; p.rotation.z = sx * 0.06; gB.add(p); }
  const barra = em(cil(0.12, 0.12, 3.9, madeira), 0, 4.25, 0); barra.rotation.z = Math.PI / 2; gB.add(barra);
  const pend = new THREE.Group(); pend.position.set(0, 4.2, 0); gB.add(pend);
  for (const x of [-1.05, 1.05]) { const c = em(cil(0.025, 0.025, 3.5, 0x6a5040), x, -1.75, 0.02); pend.add(c); }
  pend.add(em(rb(2.25, 0.12, 0.6, 0x7a4a2a, 0.04), 0, -3.55, 0.05));   // assento (topo ≈ 0.72)
  const ps = passaros(THREE, kit, root, { n: 5, y: 10, z: -22, dur: 16, cor: 0x3a3040 });
  const fol = folhasCaindo(THREE, kit, root, { centro: [-5.5, 5, -3.5], n: 8, cor: 0xd8a040, raio: 2.5, altura: 5, semente: 13 });
  luzCinema(THREE, root, { sol: 2.4, pos: [-9, 6, 9], hemi: 0.9, contra: 1.3, corSol: 0xffc890 });
  const rosto = new THREE.PointLight(0xffd8b0, 2.2, 10, 1.4); rosto.position.set(-1.5, 3.2, 4.5); root.add(rosto);
  function atualizar(t) { if (typeof window !== "undefined") window.ELAM_SEM_PERNAS = false; pend.rotation.x = Math.sin(t * 1.1) * 0.025; ps.atualizar(t); fol.atualizar(t); }
  atualizar(0);
  const V = (x, y, z) => () => v3(x, y, z);
  return { root, atualizar,
    ancoras: { assento: V(0, 0.72, 0), ceu: V(-3.2, 6.5, 2.5), centro: V(0, 0.6, 0), estrela: V(-3, 3, -3), lanterna: V(-3, 3, -3) },
    lugares: { principal: { pos: [0, 0.72, -0.05], rotY: 0 } },
    nevoa: { cor: 0xf0c8a0, densidade: 0.008 }, estilo: ESTILO_DIA };
}
