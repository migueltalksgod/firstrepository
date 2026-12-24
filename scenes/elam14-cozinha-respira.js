// ELAM 14: A mãe desliga e respira fundo
import { cozinhaNoite } from "./_elam14.js";
export const perfil = { id: "elam14-cozinha-respira", nome: "A mãe desliga e respira fundo", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cozinhaNoite(THREE, kit, "respira"); }
