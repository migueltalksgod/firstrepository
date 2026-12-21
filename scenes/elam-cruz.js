// ELAM 08 "O farol": A cruz ao pôr do sol (dois mil anos antes) (scenes/_elam-flash.js, modo "cruz")
import { flash } from "./_elam-flash.js";
export const perfil = { id: "elam-cruz", nome: "A cruz ao pôr do sol (dois mil anos antes)", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return flash(THREE, kit, "cruz"); }
