// ELAM 12: o replay bom — rebobina e volta pra cantina com luz dourada, ela sorrindo ("You can watch this replay...")
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina-dourado", nome: "Cantina: o replay dourado", tipo: "acao" };
export function sons(m, c) { return [{ som: "rebobina", t: (c?.inicio ?? 0) - 0.05, vol: 0.5 }]; }
export function expressoes() { return [{ t: 0, expr: "comovido" }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "dourado"); }
