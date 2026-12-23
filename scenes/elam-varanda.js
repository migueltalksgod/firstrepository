// ELAM 13: a varanda de casa ao anoitecer (diálogo); o binóculo do vovô ao lado do Elam no degrau
import { varanda } from "./_elam13.js";
export const perfil = { id: "elam-varanda", nome: "Varanda ao anoitecer" };
export function construir(THREE, kit) { return varanda(THREE, kit, "dialogo"); }
