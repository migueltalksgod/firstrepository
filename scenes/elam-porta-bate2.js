// ELAM 19: Bate a porta (de novo)
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-porta-bate2", nome: "Bate a porta (de novo)", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: 'porta', t: c.inicio + 0.7, vol: 0.7 }] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "emburrado" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "porta2"); }
