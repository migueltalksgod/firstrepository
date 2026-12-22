// ELAM 11: o feed para na selfie da Lily sorrindo ("I never noticed")
import { feed } from "./_elam-feed.js";
export const perfil = { id: "elam-feed-lily", nome: "Feed: a selfie da Lily sorrindo", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "pensativo" }]; }
export function construir(THREE, kit) { return feed(THREE, kit, "lily"); }
