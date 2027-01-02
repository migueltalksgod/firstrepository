// ELAM 24: Jesus na vila levanta um menino que caiu (scenes/_elam24.js)
import { evangelho } from "./_elam24.js";
export const perfil = { id: "elam24-evangelho-vida", nome: "Jesus na vila levanta um menino que caiu", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return evangelho(THREE, kit, "vida"); }
