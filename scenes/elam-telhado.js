// Cenário do Elam (opção 1, 16/dez/2026): o TELHADO da casa dele, à noite.
// Ele senta na cumeeira do telhado, de frente pra câmera; embaixo, a janela do quarto acesa; ao fundo, os telhados
// da vizinhança com janelinhas quentes, postes e colinas — e o mesmo céu real estrelado do Elam.
import { palcoElam, liso } from "./_elam-palco.js";

export const perfil = { id: "elam-telhado", nome: "Telhado do Elam" };

export function construir(THREE, kit) {
  const { base, root } = palcoElam(THREE, kit);
  const r = kit.rng(4411);
  const box = (sx, sy, sz, c, rad = 0.06, o = {}) => kit.box(sx, sy, sz, c, { radius: rad, ...o });

  // ---- a casa do Elam (telhado de duas águas, liso) ----
  const casa = new THREE.Group(); root.add(casa);
  const matTelha = liso(THREE, 0x8a4b3c, { roughness: 0.7 });
  const L = 9; // comprimento do telhado (eixo x)
  for (const lado of [1, -1]) { // as duas águas
    const agua = box(L, 0.18, 3.6, 0x8a4b3c, 0.04); agua.material = matTelha;
    agua.position.set(0, 0.5 - 0.85, -0.42 + lado * 1.6); agua.rotation.x = lado * 0.5; casa.add(agua);
    // fileiras de telhas (faixas levemente mais escuras)
    for (let k = 0; k < 4; k++) {
      const f = box(L, 0.06, 0.12, 0x763d31, 0.02);
      const d = 0.5 + k * 0.78;
      f.position.set(0, 0.5 - 0.18 - d * Math.sin(0.5) + 0.07, -0.42 + lado * d * Math.cos(0.5)); f.rotation.x = lado * 0.5; casa.add(f);
    }
  }
  const cume = box(L + 0.2, 0.2, 0.42, 0x6e372b, 0.08); cume.position.set(0, 0.52, -0.42); casa.add(cume); // cumeeira (topo ≈ 0.62)
  // paredes (aparecem lá embaixo) e a janela do quarto acesa
  const parede = box(L - 0.6, 3.2, 5.6, 0xe8d9c4, 0.05); parede.position.set(0, -2.7, -0.42); casa.add(parede);
  const janela = box(1.3, 1.1, 0.1, 0xffd28a, 0.06, { emissive: 0xffb050, emissiveIntensity: 1.6 }); janela.position.set(-1.6, -2.3, 2.42); casa.add(janela);
  const moldura = box(1.5, 1.3, 0.08, 0xffffff, 0.06); moldura.position.set(-1.6, -2.3, 2.38); casa.add(moldura);
  const luzJanela = new THREE.PointLight(0xffb565, 2.2, 7, 1.6); luzJanela.position.set(-1.6, -1.8, 3.2); root.add(luzJanela);
  // chaminé com fumacinha
  const chamine = box(0.7, 1.4, 0.7, 0xb06a52, 0.08); chamine.position.set(2.9, 0.55, -1.7); casa.add(chamine);
  const fumaca = [];
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshStandardMaterial({ color: 0xd6d8e8, transparent: true, opacity: 0.35, roughness: 1, depthWrite: false }));
    root.add(b); fumaca.push(b);
  }
  // um vasinho com flor e uma luzinha de varal ao longo da calha (aconchego)
  const varal = [];
  for (let i = 0; i < 11; i++) {
    const x = -4 + i * 0.8, z = 2.6, y = -0.95 - Math.sin((i / 10) * Math.PI) * 0.18;
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffe2a0, emissive: [0xffb84d, 0xff8fa3, 0x9fd0ff][i % 3], emissiveIntensity: 2 }));
    l.position.set(x, y, z); root.add(l); varal.push(l);
  }

  // ---- a vizinhança lá embaixo / ao fundo: telhadinhos com janelas quentes ----
  const cores = [0x6b7fa8, 0x8a6a9c, 0x5f8f86, 0xa67a5a, 0x7a6aa8, 0x9a5f5f];
  const janelas = [];
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group();
    const lx = (r() - 0.5) * 40, lz = -10 - r() * 22, larg = 2 + r() * 1.6, alt = 1.6 + r() * 1.4;
    const corpo = box(larg, alt, 2.2, 0xd9cbb6, 0.08); corpo.position.y = alt / 2; g.add(corpo);
    const tel = box(larg + 0.3, 0.25, 2.6, cores[i % cores.length], 0.1); tel.position.y = alt + 0.25; tel.rotation.z = (r() - 0.5) * 0.1; g.add(tel);
    const nj = 1 + Math.floor(r() * 2);
    for (let k = 0; k < nj; k++) {
      const j = box(0.45, 0.5, 0.06, 0xffd28a, 0.05, { emissive: 0xffb050, emissiveIntensity: 1.2 + r() });
      j.position.set((k - (nj - 1) / 2) * 0.8, alt * 0.55, 1.12); g.add(j); janelas.push(j);
    }
    g.position.set(lx, -4.2 - r() * 1.5, lz); g.rotation.y = (r() - 0.5) * 0.3; root.add(g);
  }
  // colinas suaves no horizonte
  for (const [x, z, s, c] of [[-22, -48, 16, 0x1d3a2e], [8, -55, 20, 0x183226], [30, -46, 14, 0x20402f]]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), liso(THREE, c, { roughness: 1 }));
    m.scale.set(s, s * 0.35, s * 0.6); m.position.set(x, -8, z); root.add(m);
  }
  // postes com luz amarela
  for (const [x, z] of [[-7, -9], [6, -14], [15, -24]]) {
    const p = box(0.12, 4, 0.12, 0x34344a, 0.02); p.position.set(x, -4, z); root.add(p);
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffe2a0, emissive: 0xffc060, emissiveIntensity: 2.4 }));
    l.position.set(x, -1.9, z); root.add(l);
  }
  // chão lá embaixo (grama escura)
  const chao = new THREE.Mesh(new THREE.CircleGeometry(80, 48), liso(THREE, 0x203826, { roughness: 1 }));
  chao.rotation.x = -Math.PI / 2; chao.position.y = -5.6; chao.receiveShadow = true; root.add(chao);

  function atualizar(t, o = {}) {
    base.atualizar(t, o);
    fumaca.forEach((b, i) => {
      const u = ((t * 0.18 + i / 6) % 1);
      b.position.set(2.9 + Math.sin(u * 4 + i) * 0.25 + u * 0.8, 1.4 + u * 2.6, -1.7 - u * 0.5);
      b.scale.setScalar(0.6 + u * 1.6); b.material.opacity = 0.32 * Math.sin(u * Math.PI);
    });
    varal.forEach((l, i) => (l.material.emissiveIntensity = 1.6 + 0.6 * Math.sin(t * 2.2 + i * 1.3)));
    janelas.forEach((j, i) => (j.material.emissiveIntensity = 1.4 + 0.2 * Math.sin(t * 0.7 + i)));
  }
  atualizar(0);
  return { ...base, root, atualizar, lugares: { principal: { pos: [0, 0.62, -0.42], rotY: -0.3 } } };
}
