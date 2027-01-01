// ELAM 21: O túmulo aberto ao amanhecer (Jesus ressuscitou) (scenes/_elam21.js)
import { tumulo } from "./_elam21.js";
export const perfil = { id: "elam21-tumulo-aberto", nome: "O túmulo aberto ao amanhecer (Jesus ressuscitou)", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return tumulo(THREE, kit, "aberto"); }
