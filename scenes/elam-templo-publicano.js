// ELAM 18 (v3): Templo: publicano
import { templo } from "./_elam18.js";
export const perfil = { id: "elam-templo-publicano", nome: "Templo: publicano", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return templo(THREE, kit, "publicano"); }
