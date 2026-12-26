// ELAM 18: o da frente (olha pra si) e o do fundo (olha pra Deus)
import { templo } from "./_elam18.js";
export const perfil = { id: "elam-templo-comparar", nome: "Templo: quem olha pra si e quem olha pra Deus", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return templo(THREE, kit, "comparar"); }
