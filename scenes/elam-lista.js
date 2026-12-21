// ELAM 08 "O farol": close no caderninho do Elam; ele escreve o item 13 enquanto fala (scenes/_elam-caderno.js, modo "lista")
import { cadernoCena } from "./_elam-caderno.js";
export const perfil = { id: "elam-lista", nome: "A lista do Elam (item 13 sendo escrito)", tipo: "acao" };
export function sons(m, c) { const tA = m.abre ?? c.inicio + 1.8, t0 = Math.max(c.inicio + 0.5, tA - 1.6); return [{ som: "livro", t: t0 + 0.7, vol: 0.6 }, { som: "lapis", t: (m.escreve ?? c.inicio + 3.5), vol: 0.6 }]; }
export function expressoes() { return [{ t: 0, expr: "el_nervoso" }]; }
export function construir(THREE, kit) { return cadernoCena(THREE, kit, "lista"); }
