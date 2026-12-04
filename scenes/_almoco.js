// Mesa de almoço no pátio da escola (ep17): mesa comprida com bandejas, banco atrás; as crianças sentam
// no banco (z=-1.1) de frente para a câmera, pernas esticadas por baixo da mesa.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";
export { criar, planosProporcionais, plano };
export function montarAlmoco(THREE, kit, { tarde = false } = {}) {
  const { Batch } = kit;
  const P = montarPatio(THREE, kit, { tarde });
  const b = new Batch({ radius: 0.04 });
  b.add(0, 1.3, 0.1, 6.4, 0.14, 1.5, 0x5a9ad8);                    // tampo
  for (const x of [-2.9, 2.9]) b.add(x, 0.65, 0.1, 0.2, 1.3, 1.2, 0x3a6aa8); // pés
  b.add(0, 0.5, -1.15, 6.4, 0.12, 0.8, 0x8a5a34);                   // banco
  for (const x of [-2.8, 2.8]) b.add(x, 0.25, -1.15, 0.18, 0.5, 0.6, 0x6a4024);
  // bandejas com comida
  for (const x of [-1.5, 0, 1.5]) {
    b.add(x, 1.4, 0.15, 1.0, 0.06, 0.7, 0xe8e4dc);
    b.cube(x - 0.25, 1.48, 0.1, 0.22, 0xe8b84a); b.cube(x + 0.2, 1.48, 0.2, 0.2, 0x5aae42); b.add(x + 0.05, 1.47, -0.05, 0.3, 0.08, 0.16, 0xc85a3a);
    b.add(x + 0.38, 1.55, 0.3, 0.16, 0.26, 0.16, 0xf6f6f6);
  }
  P.root.add(b.build());
  return P;
}
