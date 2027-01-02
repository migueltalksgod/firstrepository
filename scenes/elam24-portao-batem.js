// ELAM 24: A porta estreita: a multidão de fora chamando 'Senhor, Senhor' (scenes/_elam24.js)
import { portao } from "./_elam24.js";
export const perfil = { id: "elam24-portao-batem", nome: "A porta estreita: a multidão de fora chamando 'Senhor, Senhor'", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return portao(THREE, kit, "batem"); }
