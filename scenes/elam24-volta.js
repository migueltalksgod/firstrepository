// ELAM 24: A Terra com bilhões de luzinhas e a luz descendo (scenes/_elam24.js)
import { volta } from "./_elam24.js";
export const perfil = { id: "elam24-volta", nome: "A Terra com bilhões de luzinhas e a luz descendo", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return volta(THREE, kit); }
