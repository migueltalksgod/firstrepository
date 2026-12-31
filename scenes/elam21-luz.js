// ELAM 21: A saída do túnel vira luz e aparece Jesus (scenes/_elam21.js)
import { tunel } from "./_elam21.js";
export const perfil = { id: "elam21-luz", nome: "A saída do túnel vira luz e aparece Jesus", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return tunel(THREE, kit, "luz"); }
