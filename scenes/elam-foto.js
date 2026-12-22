// ELAM 11: a foto da turma em que o Elam sorriu ("I smiled in the picture, and nobody noticed")
import { feed } from "./_elam-feed.js";
export const perfil = { id: "elam-foto", nome: "Foto da turma: o Elam sorrindo", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) { return feed(THREE, kit, "foto"); }
