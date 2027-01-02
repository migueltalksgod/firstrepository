// ELAM 24: As ovelhas entram no curral, uma por uma (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-aprisco", nome: "As ovelhas entram no curral, uma por uma", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "aprisco"); }
