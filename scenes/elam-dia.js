// ELAM 11: Escola: dia barulhento, gente
import { dia } from "./_elam11.js";
export const perfil = { id: "elam-dia", nome: "Escola: dia barulhento, gente", tipo: "acao" };
export function sons(m, c) { return [{ som: "passos", t: c.inicio, vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "alegria" }]; }
export function construir(THREE, kit) { return dia(THREE, kit); }
