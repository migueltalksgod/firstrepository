// ELAM 07 "A mão no escuro": A mãe chora ao telefone (pela fresta) (quarto da mãe em scenes/_elam-casa.js, modo "telefone")
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-telefone", nome: "A mãe chora ao telefone (pela fresta)", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "telefone"); }
