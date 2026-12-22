// ELAM 12: Cantina: como Deus vê (gentil)
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina-gentil", nome: "Cantina: como Deus vê (gentil)", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m) { return [{ t: 0, expr: "el_careta" }, { t: (m?.ver ?? 0), expr: "sorriso", transicao: 0.5 }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "gentil"); }
