// ELAM 21: O túmulo fechado ao entardecer (Jesus morreu) (scenes/_elam21.js)
import { tumulo } from "./_elam21.js";
export const perfil = { id: "elam21-tumulo", nome: "O túmulo fechado ao entardecer (Jesus morreu)", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return tumulo(THREE, kit, "fechado"); }
