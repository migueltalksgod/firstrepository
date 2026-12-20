// ELAM 08 "O farol": O ônibus amanhã: lugares ELAM e KAI (scenes/_elam-flash.js, modo "onibus")
import { flash } from "./_elam-flash.js";
export const perfil = { id: "elam-onibus", nome: "O ônibus amanhã: lugares ELAM e KAI", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return flash(THREE, kit, "onibus"); }
