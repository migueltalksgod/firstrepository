// ELAM 11: Gente sozinha no escuro com o celular
import { outros } from "./_elam11.js";
export const perfil = { id: "elam-outros", nome: "Gente sozinha no escuro com o celular", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return outros(THREE, kit); }
