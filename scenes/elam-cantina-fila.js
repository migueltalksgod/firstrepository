// ELAM 12: Cantina: cada um revivendo a própria cena
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina-fila", nome: "Cantina: cada um revivendo a própria cena", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m) { return [{ t: 0, expr: "vergonha" }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "fila"); }
