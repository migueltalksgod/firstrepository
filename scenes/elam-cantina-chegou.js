// ELAM 12: "I just made sure it reached her" — a luz dourada chega na moça da cantina
import { cantina } from "./_elam12.js";
export const perfil = { id: "elam-cantina-chegou", nome: "Cantina: a gentileza chegando nela", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return cantina(THREE, kit, "chegou"); }
