// Rua tranquila ao entardecer (ep7b novo): asfalto, meio-fio (topo a 0,24), calçada, cerca, casas e poste de ônibus.
import { ceu, chao, luzes, arvore } from "../engine/lib/cenario.js";
export function montarRua(THREE, kit, root) {
  const { Batch, rng, jitter } = kit;
  const r = rng(7808);
  root.add(ceu(THREE, { topo: 0x5a6ab8, horizonte: 0xffa870 }));
  // rua (asfalto) em z>1, meio-fio em z=1, calçada e grama atrás
  root.add(chao(kit, { de: -20, ate: 20, deZ: -14, ateZ: 14, f: (x, z, rr) => (z > 1 ? jitter(0x4a4a52, rr, 0.04) : z > -2 ? jitter(0xc8c0b4, rr, 0.03) : jitter(0x6aa04a, rr, 0.08)) }));
  const b = new Batch({ radius: 0.03 });
  for (let x = -20; x <= 20; x++) b.add(x, 0.12, 1.0, 1, 0.24, 0.3, 0xe0dcd4); // meio-fio
  for (let x = -18; x <= 18; x += 4) b.add(x, 0.02, 6, 2, 0.04, 0.25, 0xf2e8a0); // faixa da rua
  // cerca e casas ao fundo
  for (let x = -16; x <= 16; x += 0.8) b.add(x, 0.6, -3.5, 0.2, 1.2, 0.15, 0xf4f0e8);
  for (let x = -16; x <= 16; x += 0.8) b.add(x, 1.0, -3.5, 0.8, 0.12, 0.12, 0xf4f0e8);
  for (const [x, cor, tel] of [[-9, 0xe8c8a0, 0xa84a3a], [0, 0xa8c8e0, 0x5a5a7a], [9, 0xe0e0b0, 0x7a4a3a]]) {
    for (let i = -2; i <= 2; i++) for (let y = 0; y < 4; y++) b.add(x + i * 1.2, y + 0.5, -8, 1.2, 1, 3, jitter(cor, r, 0.03));
    for (let k = 0; k < 3; k++) b.add(x, 4.3 + k * 0.5, -8, 6.4 - k * 2, 0.5, 3.4, tel);
    b.add(x - 1.2, 2.5, -6.45, 1, 1, 0.1, 0xffd890);
  }
  // poste com a placa de ônibus
  b.add(-3.5, 1.6, 0.4, 0.14, 3.2, 0.14, 0x6a6a72); b.add(-3.5, 3.0, 0.4, 0.8, 0.6, 0.08, 0x2a7ad8);
  root.add(b.build());
  root.add(arvore(kit, 5, -5, { esc: 1.1, semente: 79 }));
  return luzes(THREE, root, { ceuCor: 0xffd8c0, chaoCor: 0x5a5a5a, hemi: 1.05, solCor: 0xffb880, sol: 1.9, pos: [-8, 6, 10], area: 12 });
}
