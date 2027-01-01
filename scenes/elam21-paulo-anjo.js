// ELAM 21: Paulo calmo e o anjo de Deus ao lado dele (scenes/_elam21.js)
import { paulo } from "./_elam21.js";
export const perfil = { id: "elam21-paulo-anjo", nome: "Paulo calmo e o anjo de Deus ao lado dele", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return paulo(THREE, kit, "anjo"); }
