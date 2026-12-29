// ELAM 20: A Bíblia aberta no Apocalipse (noite)
import { bibliaAberta } from "./_elam20.js";
export const perfil = { id: "elam20-biblia", nome: "A Bíblia aberta no Apocalipse (noite)", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "paginas", t: c.inicio + 0.2, vol: 0.5 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { const c = bibliaAberta(THREE, kit, "noite"); const v = (x, y, z) => new THREE.Vector3(x, y, z); c.lugares ??= { principal: { pos: [0, -80, 0], rotY: 0 } }; c.ancoras ??= { assento: () => v(0, -80, 0), ceu: () => v(0, 5, 6), centro: () => v(0, 1, 0), estrela: () => v(0, 3, -3), lanterna: () => v(0, 3, -3) }; return c; }
