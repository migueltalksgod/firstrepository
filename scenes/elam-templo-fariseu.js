// ELAM 18 (v3): Templo: fariseu
import { templo } from "./_elam18.js";
export const perfil = { id: "elam-templo-fariseu", nome: "Templo: fariseu", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return templo(THREE, kit, "fariseu"); }
