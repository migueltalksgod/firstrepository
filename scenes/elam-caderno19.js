// ELAM 19: I'm sorry, God (apagando)
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-caderno19", nome: "I'm sorry, God (apagando)", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "caderno"); }
