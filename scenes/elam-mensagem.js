// ELAM 11: Mensagem para a Lily
import { mensagem } from "./_elam11.js";
export const perfil = { id: "elam-mensagem", nome: "Mensagem para a Lily", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return mensagem(THREE, kit); }
