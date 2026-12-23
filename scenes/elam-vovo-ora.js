// ELAM 13: a última noite — o vovô orando na cama ("Keep an eye on my grandson")
import { vovoOra } from "./_elam13.js";
export const perfil = { id: "elam-vovo-ora", nome: "O vovô orando", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return vovoOra(THREE, kit); }
