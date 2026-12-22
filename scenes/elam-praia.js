// ELAM 12: Jesus na praia com peixe e pão na brasa
import { praia } from "./_elam12.js";
export const perfil = { id: "elam-praia", nome: "Jesus na praia com peixe e pão na brasa", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "mar-calmo", t: c.inicio, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return praia(THREE, kit, "chegada"); }
