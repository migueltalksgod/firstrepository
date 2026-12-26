// ELAM 18: o centurião de joelhos olhando pra Jesus ("ele não olhou pra si, olhou pra Jesus")
import { centuriao } from "./_elam18.js";
export const perfil = { id: "elam-centuriao-olha", nome: "O centurião olhando pra Jesus", tipo: "acao", biblica: true };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return centuriao(THREE, kit, "olha"); }
