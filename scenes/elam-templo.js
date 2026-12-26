// ELAM 18: o fariseu e o publicano no templo (bíblica)
import { templo } from "./_elam18.js";
export const perfil = { id: "elam-templo", nome: "O fariseu e o publicano no templo", tipo: "acao", biblica: true };
export function sons(m) { return m?.peito ? [{ som: "peito", t: m.peito - 0.05, vol: 0.7 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return templo(THREE, kit); }
