// ELAM 21: O tanque de Siloé: ele lava o rosto, enxerga e encontra Jesus (scenes/_elam21.js)
import { cego } from "./_elam21.js";
export const perfil = { id: "elam21-siloe", nome: "O tanque de Siloé: ele lava o rosto, enxerga e encontra Jesus", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cego(THREE, kit, "piscina"); }
