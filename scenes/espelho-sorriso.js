// Ep13 (final): "Então não esqueça mais, Meu filho. Você não precisa se tornar outra pessoa para ser digno de amor."
// De volta ao espelho: de manhã, o Miguel se olha e sorri para o próprio reflexo; brilhinhos dourados.
import { fabricar } from "./espelho.js";
export const perfil = { id: "espelho-sorriso", nome: "Miguel sorri para o reflexo", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.6, vol: 0.25 }]; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "atento" }, { t: c.inicio + D * 0.2, expr: "sorriso", transicao: 0.6 }, { t: c.inicio + D * 0.6, expr: "comovido", transicao: 0.6 }];
}
export const construir = fabricar(true);
