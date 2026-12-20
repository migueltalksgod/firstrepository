// ELAM 07 "A mão no escuro": a mãe dorme em paz no quarto ao lado ("today she's here, in the room next door")
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-dorme", nome: "A mãe dorme em paz", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "paz" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "dorme"); }
