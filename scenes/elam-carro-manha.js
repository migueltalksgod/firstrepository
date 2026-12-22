// ELAM 12: de manhã, ela chora no carro antes de entrar na escola
import { carroManha } from "./_elam12.js";
export const perfil = { id: "elam-carro-manha", nome: "A moça chorando no carro de manhã", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return carroManha(THREE, kit); }
