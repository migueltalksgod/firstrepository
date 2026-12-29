// ELAM 20: Todos nadam de volta
import { praiaSalva } from "./_elam20.js";
export const perfil = { id: "elam20-praia-volta", nome: "Todos nadam de volta", tipo: "acao" };
export function sons(m, c) { return c ? [{ som: "praia", t: c.inicio, vol: 0.35, dur: Math.max(2, c.fim - c.inicio + 0.2) }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { const c = praiaSalva(THREE, kit, "volta"); const v = (x, y, z) => new THREE.Vector3(x, y, z); c.lugares ??= { principal: { pos: [0, -80, 0], rotY: 0 } }; c.ancoras ??= { assento: () => v(0, -80, 0), ceu: () => v(0, 5, 6), centro: () => v(0, 1, 0), estrela: () => v(0, 3, -3), lanterna: () => v(0, 3, -3) }; return c; }
