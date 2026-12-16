// Cenário do Elam (opção 3, 16/dez/2026): o alto de uma COLINA de campo, no fim de tarde (primeiras estrelas).
// Ele senta num FARDO DE FENO redondo; em volta, campo de flores, cerquinha de madeira, vaga-lumes e, lá embaixo,
// uma casinha de fazenda com a janela acesa. Céu de crepúsculo com estrelas — mesmo acabamento da ilha do Elam.
import { palcoElam, liso } from "./_elam-palco.js";

export const perfil = { id: "elam-colina", nome: "Colina ao entardecer" };

export function construir(THREE, kit) {
  const { base, root, chave } = palcoElam(THREE, kit, { ceu: "crepusculo" });
  const r = kit.rng(6634);
  const box = (sx, sy, sz, c, rad = 0.05, o = {}) => kit.box(sx, sy, sz, c, { radius: rad, ...o });
  // sol baixo e dourado vindo de trás/lado (fim de tarde), sombras longas e macias
  if (chave) { chave.color.set(0xffc58a); chave.intensity = 1.6; chave.position.set(-6, 4, -2); }
  const sol = new THREE.DirectionalLight(0xff9a5a, 1.2); sol.position.set(8, 3, -10); root.add(sol);

  // ---- a colina: domo verde liso e bem largo ----
  const R = 22;
  const colina = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 48), liso(THREE, 0x5f8f3c, { roughness: 0.95 }));
  colina.position.set(0, -R, 0); colina.receiveShadow = true; root.add(colina);
  const yEm = (x, z) => Math.sqrt(Math.max(0, R * R - x * x - z * z)) - R;
  // fardo de feno redondo (topo ≈ 0.62) — deitado, com faixas
  const feno = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.5, 40), liso(THREE, 0xd9b45a, { roughness: 1 }));
  feno.rotation.z = Math.PI / 2; feno.position.set(0, 0.0, -0.42); feno.castShadow = feno.receiveShadow = true; root.add(feno);
  for (const x of [-0.45, 0.45]) {
    const fx = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.025, 8, 40), liso(THREE, 0xb98f3c)); fx.rotation.y = Math.PI / 2; fx.position.set(x, 0, -0.42); root.add(fx);
  }
  // campo de flores (bolinhas coloridas em hastes curtas)
  const flores = new THREE.Group(); root.add(flores);
  const corFl = [0xffffff, 0xffd84d, 0xff8fb0, 0xb79cff, 0xff9a5a];
  for (let i = 0; i < 160; i++) {
    let x, z; do { x = (r() - 0.5) * 14; z = (r() - 0.5) * 10 - 1; } while (Math.abs(x) < 1.3 && z > -1.4 && z < 0.9);
    const y = yEm(x, z);
    const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 5), liso(THREE, 0x3f6a2c)); haste.position.set(x, y + 0.11, z);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.05 + r() * 0.03, 10, 8), liso(THREE, corFl[i % corFl.length], { emissive: corFl[i % corFl.length], emissiveIntensity: 0.12 }));
    fl.position.set(x, y + 0.24, z); flores.add(haste, fl);
  }
  // tufinhos de grama macios
  for (let i = 0; i < 70; i++) {
    const x = (r() - 0.5) * 16, z = (r() - 0.5) * 12 - 1; if (Math.abs(x) < 1.2 && Math.abs(z + 0.4) < 1) continue;
    const t = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), liso(THREE, [0x6fa04a, 0x5a8c3c, 0x7cb055][i % 3]));
    t.scale.set(0.22, 0.12, 0.22); t.position.set(x, yEm(x, z) + 0.04, z); root.add(t);
  }
  // cerquinha de madeira atrás
  for (let k = 0; k < 9; k++) {
    const x = -5 + k * 1.25, z = -3.6 - Math.abs(k - 4) * 0.25, y = yEm(x, z);
    const p = box(0.12, 0.9, 0.12, 0x8a6240, 0.03); p.position.set(x, y + 0.45, z); root.add(p);
    if (k < 8) for (const h of [0.35, 0.7]) { const ta = box(1.3, 0.08, 0.06, 0x9b7048, 0.02); ta.position.set(x + 0.62, y + h, z - 0.12); ta.rotation.y = k < 4 ? 0.2 : -0.2; root.add(ta); }
  }
  // casinha de fazenda lá embaixo com janela acesa e colinas atrás
  const casa = new THREE.Group(); casa.position.set(9, -6.5, -18); root.add(casa);
  const corpo = box(3, 2.2, 2.4, 0xc0503f, 0.1); corpo.position.y = 1.1; casa.add(corpo);
  const tel = box(3.4, 0.3, 2.8, 0xe8e0d0, 0.1); tel.position.y = 2.4; casa.add(tel);
  const jan = box(0.6, 0.6, 0.06, 0xffd28a, 0.05, { emissive: 0xffb050, emissiveIntensity: 1.8 }); jan.position.set(0.6, 1.2, 1.22); casa.add(jan);
  for (const [x, z, s, c] of [[-20, -50, 26, 0x46703a], [14, -60, 30, 0x3c6232], [40, -48, 20, 0x527a40]]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), liso(THREE, c, { roughness: 1 }));
    m.scale.set(s, s * 0.3, s * 0.55); m.position.set(x, -9, z); root.add(m);
  }
  // vaga-lumes no campo
  const vagas = [];
  for (let i = 0; i < 26; i++) {
    const v = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0a0 }));
    root.add(v); vagas.push([v, r() * 6.28, 1.2 + r() * 4, 0.2 + r() * 1.3, r()]);
  }

  function atualizar(t, o = {}) {
    base.atualizar(t, o);
    flores.children.forEach((m, i) => { if (i % 2) m.position.x += Math.sin(t * 1.6 + i) * 0.0006; });
    vagas.forEach(([v, a, d, h, s], i) => {
      const ang = a + t * (0.15 + s * 0.2);
      v.position.set(Math.cos(ang) * d, 0.3 + h + Math.sin(t * 1.3 + i) * 0.2, Math.sin(ang) * d * 0.7 - 0.6);
      v.scale.setScalar(0.6 + 0.6 * Math.max(0, Math.sin(t * (2 + s * 2) + i * 2)));
    });
  }
  atualizar(0);
  return { ...base, root, atualizar, lugares: { principal: { pos: [0, 0.62, -0.42], rotY: -0.3 } } };
}
