// ELAM 15: Ônibus de manhã: o Theo passa direto
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-manha", nome: "Ônibus de manhã: o Theo passa direto", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "manha"); }
