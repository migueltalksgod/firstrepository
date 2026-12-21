// ELAM 08 "O farol" v2: a piada de Deus ("there's a lake right next to the camp"). Logo depois do "camp":
//   1) corte pro CÉU: no meio das estrelas, uma luz um pouco maior que as outras, piscando (simboliza Deus) + o prato;
//   2) corte pro Elam "😑" (el_seco) já de perto, com um zoom bem curtinho (~1 s);
//   depois o roteiro volta pra conversa (elam-carro) na distância normal, com o caderno no COLO.
import { construir as construirCarro } from "./elam-carro.js";
import { ASSENTO_ELAM } from "./_elam-carro.js";

export const perfil = { id: "elam-piada", nome: "A piada: o céu com a estrela (Deus) e o Elam 😑", tipo: "acao" };
export function sons(m, c) { return [{ som: "prato", t: c.inicio + 0.12, vol: 0.7 }]; }
const T_CEU = 0.55; // quanto tempo fica no céu antes do 😑
export function expressoes(m, c) { return [{ t: 0, expr: "el_seco", transicao: 0 }]; }

function brilhoTex(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.08, "rgba(255,250,230,0.95)"); rg.addColorStop(0.25, "rgba(255,235,190,0.35)"); rg.addColorStop(1, "rgba(255,230,180,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
  // raios em cruz (estrela)
  g.globalCompositeOperation = "lighter";
  for (const [w, h] of [[256, 6], [6, 256]]) { const lg = g.createRadialGradient(128, 128, 0, 128, 128, 128); lg.addColorStop(0, "rgba(255,250,235,0.9)"); lg.addColorStop(1, "rgba(255,250,235,0)"); g.fillStyle = lg; g.fillRect(128 - w / 2, 128 - h / 2, w, h); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function construir(THREE, kit) {
  const base = construirCarro(THREE, kit);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ESTRELA = v3(-30, 72, 95);
  const est = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex(THREE), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  est.position.copy(ESTRELA); est.scale.setScalar(9); base.root.add(est);
  const ROSTO = v3(ASSENTO_ELAM[0], Number(globalThis.ROSTO_Y ?? 3.55), ASSENTO_ELAM[2] + 0.35);
  function atualizar(t, o = {}) {
    base.atualizar(t, o);
    const p = 1 + 0.12 * Math.sin(t * 9) + 0.06 * Math.sin(t * 23);
    est.scale.setScalar(9 * p); est.material.rotation = t * 0.15;
    return { miguel: { visivel: true, pos: v3(...ASSENTO_ELAM), rot: [0, 0, 0], olhar: { yaw: -0.25, pitch: -0.22 } } };
  }
  function planos(marcos, fim, inicio) {
    const m = Math.min(fim - 0.35, inicio + T_CEU);
    return [
      // o céu pela janela: a estrela-Deus no meio das outras (a câmera sobe de leve)
      { inicio, fim: m, fn: (tt, u) => ({ pos: v3(-7.5, 3.2, 1.5), alvo: ESTRELA.clone().add(v3(0, -14 + 8 * u, 0)), fov: 40 }) },
      // o Elam 😑 já de perto, zoom curtinho
      { inicio: m, fim, fn: (tt, u) => ({ pos: ROSTO.clone().add(v3(0.12, -0.35, 4.9 - 0.5 * u)), alvo: ROSTO.clone().add(v3(0, -0.3, 0)), fov: 38 }) },
    ];
  }
  return { ...base, atualizar, planos };
}
