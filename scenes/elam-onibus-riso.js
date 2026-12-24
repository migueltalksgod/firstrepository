// ELAM 15 v4: o primeiro dia no ônibus, os dois rindo lado a lado
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-riso", nome: "Primeiro dia: os dois rindo no ônibus", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "risada" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "riso"); }
