// ELAM 12: Balanço: o replay sobe e vira luz
import { entrega } from "./_elam12.js";
export const perfil = { id: "elam-entrega", nome: "Balanço: o replay sobe e vira luz", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes(m) { return [{ t: 0, expr: "pensativo" }, { t: (m?.hoje ?? 0), expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) { return entrega(THREE, kit); }
