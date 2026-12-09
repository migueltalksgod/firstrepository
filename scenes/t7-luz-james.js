// Ep7b (novo): "…until the light I put in you is in him, too." 2ª parte de t7-divide-lanche: os vagalumes de luz
// que giravam em volta do Miguel passam a girar em volta do James; os postes da rua acendem.
import * as Base from "./t7-divide-lanche.js";
export const perfil = { id: "t7-luz-james", nome: "A luz chega no James", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.2), vol: 0.3 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "alegria" }, { t: fr(c, 0.5), expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) { return Base.construir(THREE, kit, { fase: 2 }); }
