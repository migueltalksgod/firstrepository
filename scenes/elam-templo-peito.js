// ELAM 18 (v3): Templo: batendo no peito
import { templo } from "./_elam18.js";
export const perfil = { id: "elam-templo-peito", nome: "Templo: batendo no peito", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "peito", t: c.inicio + 0.05, vol: 0.7 }] : []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return templo(THREE, kit, "peito"); }
