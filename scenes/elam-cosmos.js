// ELAM 08 "O farol": Antes do mundo existir: estrelas acendendo, um planeta se formando (scenes/_elam-flash.js, modo "cosmos")
import { flash } from "./_elam-flash.js";
export const perfil = { id: "elam-cosmos", nome: "Antes do mundo existir: estrelas acendendo, um planeta se formando", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.3, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return flash(THREE, kit, "cosmos"); }
