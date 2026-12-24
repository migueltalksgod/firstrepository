// ELAM 15 v4: o Elam fala de Deus pro Theo, que balança a cabeça, levanta e vai embora
import { refeitorio } from "./_elam15.js";
export const perfil = { id: "elam-refeitorio-recusa", nome: "O Theo não quer ouvir", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) { return refeitorio(THREE, kit, "recusa"); }
