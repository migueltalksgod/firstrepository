// ELAM 13: o Elam vira a esquina da escola e a janela de cima está acesa, dourada (Deus esperando)
import { esquina } from "./_elam13.js";
export const perfil = { id: "elam-esquina", nome: "A esquina e a janela acesa", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return esquina(THREE, kit); }
