// ELAM 08 "O farol": o Kai no banco de trás de outro carro, fazendo a lista dele; em [acao: catorze] escreve o item 14
// (scenes/_elam-caderno.js, modo "kai")
import { cadernoCena } from "./_elam-caderno.js";
export const perfil = { id: "elam-kai", nome: "O Kai fazendo a lista dele", tipo: "acao" };
export function sons(m, c) { const l = [{ som: "carro-dentro", t: c.inicio, vol: 0.15 }]; if (m.catorze && m.catorze < c.fim && m.catorze > c.inicio) l.push({ som: "lapis", t: m.catorze, vol: 0.6 }); return l; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cadernoCena(THREE, kit, "kai"); }
