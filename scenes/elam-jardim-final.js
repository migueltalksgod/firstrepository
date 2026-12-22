// ELAM 11: final — Elam e Lily ajoelhados onde Jesus estava, olhos fechados; Jesus põe as mãos nos ombros e eles sorriem
import { jardim } from "./_elam-jardim.js";
export const perfil = { id: "elam-jardim-final", nome: "Final: Jesus com as mãos nos ombros do Elam e da Lily", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.06 }]; }
export function expressoes(m, c) { const t0 = c?.inicio ?? 0; return [{ t: 0, expr: "el_olhos_fechados", transicao: 0 }, { t: t0 + 6.4, expr: "el_fechados_sorri", transicao: 0.6 }]; }
export function construir(THREE, kit) { return jardim(THREE, kit, "final"); }
