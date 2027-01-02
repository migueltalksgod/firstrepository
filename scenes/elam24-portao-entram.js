// ELAM 24: A porta estreita: de mãos vazias, entram na luz (scenes/_elam24.js)
import { portao } from "./_elam24.js";
export const perfil = { id: "elam24-portao-entram", nome: "A porta estreita: de mãos vazias, entram na luz", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return portao(THREE, kit, "entram"); }
