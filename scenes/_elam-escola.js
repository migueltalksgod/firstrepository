// (19/dez) Pátio da escola do ELAM — liso e ensolarado: banco de madeira, prédio de cantos redondos, árvores de
// copa redonda, arbustos e florzinhas. Usado pelas lembranças com a Ava (elam-escola, elam-escola-2, elam-escola-3).
import { criar } from "../engine/lib/cenario.js";
import { ESTILO_DIA, ceuGrad, nuvens, chaoLiso, arvoreLisa, arbustos, florzinhas, banco, escolaLisa, luzDia, passaros, folhasCaindo, borboletas, andarNuvens } from "./_elam-mundos.js";
import { pecas } from "./_redondo.js";

export const ELAM_POS = [-0.85, 0.62, -1.1];
export const AVA_POS = [1.05, 0.62, -1.05];

export function patioElam(THREE, kit, { tarde = false } = {}) {
  const root = new THREE.Group();
  const { rb, bola, cil, em } = pecas(THREE, kit);
  ceuGrad(THREE, root, tarde ? [1.0, 0.78, 0.6] : [0.98, 0.9, 0.78], tarde ? [0.5, 0.6, 0.92] : [0.44, 0.68, 0.96]);
  const nv = nuvens(THREE, kit, root, [[-14, 16, -40, 2.6], [12, 19, -46, 3.0], [26, 14, -38, 2.2], [-30, 21, -55, 3.4]]);
  chaoLiso(THREE, kit, root, 0x7cbc5c);
  // caminho de pedra clara, liso
  const cam = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 40), new THREE.MeshStandardMaterial({ color: 0xe8dcc4, roughness: 0.9 }));
  cam.rotation.x = -Math.PI / 2; cam.rotation.z = 0.35; cam.position.set(4.5, 0.01, -2); cam.receiveShadow = true; root.add(cam);
  escolaLisa(THREE, kit, root, 1.5, -10.5);
  banco(THREE, kit, root, 0, -1.0, 4.6);
  arvoreLisa(THREE, kit, root, -4.6, -3.2, 1.25);
  arvoreLisa(THREE, kit, root, 6.8, -5.0, 1.1, [0x6ab84f, 0x5aa845, 0x78c45a]);
  arbustos(THREE, kit, root, [[-7, -6.5, 1.2], [-2.8, -7.4, 1], [8.6, -7.8, 1.1], [4.2, 3.6, 0.8], [-6.2, 2.6, 0.9]]);
  florzinhas(THREE, kit, root, 70, { x0: -8, x1: 8, z0: -7, z1: 6, evitar: (x, z) => Math.abs(x) < 2.8 && z > -1.8 && z < 3.2 });
  // mochilas no chão e um bebedouro liso
  const mE = new THREE.Group(); mE.add(em(rb(0.7, 0.85, 0.36, 0x3a5aa8, 0.16), 0, 0.42, 0)); mE.add(em(rb(0.5, 0.3, 0.1, 0x2a4a8a, 0.08), 0, 0.3, 0.2)); mE.position.set(-2.9, 0, -0.6); mE.rotation.y = 0.4; root.add(mE);
  const beb = new THREE.Group(); beb.add(em(cil(0.22, 0.28, 1.1, 0xb8c4d0), 0, 0.55, 0)); beb.add(em(bola(0.38, 0.12, 0.3, 0xd8e0e8), 0, 1.15, 0)); beb.position.set(-6.5, 0, -1.2); root.add(beb);
  luzDia(THREE, root, tarde ? { sol: 2.2, pos: [-8, 7, 9] } : {});
  const ava = criar(THREE, kit, "ava");
  root.add(ava.root);
  // (19/dez) VIDA: pássaros, folhas caindo, borboletas, nuvens andando, colegas passando no fundo e um menino quicando bola
  const aves = passaros(THREE, kit, root, { n: 5, y: 11, z: -20, dur: 16 });
  const aves2 = passaros(THREE, kit, root, { n: 3, y: 14, z: -30, dur: 22, off: 9, esc: 0.8 });
  const folhas = [folhasCaindo(THREE, kit, root, { centro: [-4.6, 4.6, -3.2], n: 7 }), folhasCaindo(THREE, kit, root, { centro: [6.8, 4.2, -5.0], n: 6, semente: 8 })];
  const borb = borboletas(THREE, kit, root, { n: 3, centro: [0.2, 1.2, 1.8], raio: 3.2 });
  const colegas = [
    criar(THREE, kit, "filhoElam", { semente: 501, escala: 1.0, pele: "clara", cabelo: { estilo: "curto", cor: [0xc89a4a, 0xb88a3a] }, roupa: { tronco: 0x5aa8e8, capuz: true, calca: 0x3a3a52, sapato: 0xffffff }, mochila: 0xe85a5a }),
    criar(THREE, kit, "filhoElam", { semente: 502, escala: 1.0, pele: "media", cabelo: { estilo: "rabo", cor: [0x2a1d16] }, roupa: { tronco: 0xf2c94a, calca: 0x5a6aa8, sapato: 0xffffff }, mochila: 0x5fae5a }),
  ];
  colegas.forEach((c) => root.add(c.root));
  const bolaM = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 14), new THREE.MeshStandardMaterial({ color: 0xe8553f, roughness: 0.5 })); bolaM.castShadow = true; root.add(bolaM);
  const menino = criar(THREE, kit, "filhoElam", { semente: 503, escala: 0.95, roupa: { tronco: 0x9a7ac8, calca: 0x3a4a7a, sapato: 0xffffff } }); root.add(menino.root);
  function atualizar(t) {
    andarNuvens(nv, t, 0.3); aves.atualizar(t); aves2.atualizar(t); folhas.forEach((f) => f.atualizar(t)); borb.atualizar(t);
    colegas.forEach((c, i) => { const per = 26 + i * 6, u = ((t / per + i * 0.45) % 1), ida = u < 0.5, k = ida ? u * 2 : (1 - u) * 2;
      c.root.position.set(-9 + 18 * k, 0, -6.2 - i * 1.0); c.root.rotation.y = ida ? Math.PI / 2 : -Math.PI / 2;
      c.pose(t + i, { andar: 0.8, fase: t * 1.4 + i, cabeca: { yaw: Math.sin(t * 0.7 + i) * 0.3 }, expr: { smile: 0.6 } }); });
    const q = Math.abs(Math.sin(t * 3.2)); bolaM.position.set(6.2, 0.28 + q * 1.3, -2.6); bolaM.rotation.x = t * 3;
    menino.root.position.set(6.2, 0, -3.3); menino.root.rotation.y = 0.2;
    menino.pose(t, { bracos: { lx: -0.6 - 0.5 * (1 - q), lz: 0.1, le: 0, rx: -0.6 - 0.5 * (1 - q), rz: -0.1, re: 0 }, cabeca: { pitch: 0.25 - 0.2 * q }, expr: { smile: 0.8 } });
  }
  return { root, ava, estilo: ESTILO_DIA, atualizar };
}
