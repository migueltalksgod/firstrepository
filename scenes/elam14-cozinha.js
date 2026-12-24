// ELAM 14: A mãe ao telefone na cozinha, a conta do aluguel
import { cozinhaNoite } from "./_elam14.js";
export const perfil = { id: "elam14-cozinha", nome: "A mãe ao telefone na cozinha, a conta do aluguel", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) { return cozinhaNoite(THREE, kit, "telefone"); }
