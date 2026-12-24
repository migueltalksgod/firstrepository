// ELAM 15: Ônibus escolar no fim da tarde (diálogo)
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus", nome: "Ônibus escolar no fim da tarde (diálogo)" };
export function construir(THREE, kit) { return onibus(THREE, kit, "dialogo"); }
