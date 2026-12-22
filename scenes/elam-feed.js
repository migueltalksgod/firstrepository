// ELAM 11: o feed do tablet (POV) — fotos felizes dos outros descendo
import { feed } from "./_elam-feed.js";
export const perfil = { id: "elam-feed", nome: "Feed do tablet: todo mundo feliz", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) { return feed(THREE, kit, "feed"); }
