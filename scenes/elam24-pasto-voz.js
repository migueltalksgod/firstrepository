// ELAM 24: O pastor chama e a ovelha reconhece a voz (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-voz", nome: "O pastor chama e a ovelha reconhece a voz", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "voz"); }
