// ELAM 24: O jardim ao amanhecer: Jesus vivo (scenes/_elam24.js)
import { evangelho } from "./_elam24.js";
export const perfil = { id: "elam24-evangelho-vivo", nome: "O jardim ao amanhecer: Jesus vivo", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return evangelho(THREE, kit, "vivo"); }
