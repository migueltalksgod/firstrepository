// ELAM 21: Emaús: os rostos dos três andando (scenes/_elam21.js)
import { emaus } from "./_elam21.js";
export const perfil = { id: "elam21-emaus-rostos", nome: "Emaús: os rostos dos três andando", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return emaus(THREE, kit, "rostos"); }
