// ELAM 21: Emaús: Jesus parte o pão e os olhos deles se abrem (scenes/_elam21.js)
import { emaus } from "./_elam21.js";
export const perfil = { id: "elam21-pao", nome: "Emaús: Jesus parte o pão e os olhos deles se abrem", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return emaus(THREE, kit, "pao"); }
