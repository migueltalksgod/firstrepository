// ELAM 13: o Elam com o binóculo do vovô apontado pro céu (1ª pergunta)
import { varanda } from "./_elam13.js";
export const perfil = { id: "elam-varanda-bino", nome: "Varanda: binóculo pro céu", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "curioso" }]; }
export function construir(THREE, kit) { return varanda(THREE, kit, "bino"); }
