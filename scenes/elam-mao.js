// ELAM 07 "A mão no escuro": a porta abre, o Elam entra e segura a mão da mãe (quarto da mãe, modo "mao"; marcos: entra, segura)
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-mao", nome: "O Elam entra e segura a mão da mãe", tipo: "acao" };
export function sons(m, c) { const e = m.entra ?? c.inicio + 1; return [{ som: "porta", t: e, vol: 0.4 }, { som: "passos", t: e + 0.4, vol: 0.35 }]; }
export function expressoes(m, c) { return [{ t: 0, expr: "tristeza" }, { t: (m.segura ?? c.inicio + 2) + 0.3, expr: "comovido" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "mao"); }
