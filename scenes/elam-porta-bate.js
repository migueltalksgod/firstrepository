// ELAM 19: Bate a porta
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-porta-bate", nome: "Bate a porta", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'porta', t: (m && m.bate) || (c.fim - 1.6), vol: 0.8 }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "emburrado" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "porta"); }
