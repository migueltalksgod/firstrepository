// Ep13: "Não, Miguel. Significa entender que você tem valor mesmo enquanto está aprendendo a melhorar."
// De manhã, na mesinha: o vasinho do Miguel. A plantinha cresce, abre folhas e floresce devagar;
// o Miguel, atrás, olha para ela com os olhos brilhando. Um raio de sol entra pela janela.
import { montarQuarto, planosProporcionais, plano } from "./_quarto.js";
import { montarVaso } from "./tratar-bem.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "planta-cresce", nome: "A plantinha floresce", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.7, vol: 0.25 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + (c.fim - c.inicio) * 0.55, expr: "brilho", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const Q = montarQuarto(THREE, kit, { mesa: true, tarde: false, pufe: [0, 0] });
  const root = Q.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const crescer = montarVaso(THREE, kit, root, v3(0.75, 1.02, 1.05));
  root.children[root.children.length - 1].scale.setScalar(2.0);
  const sol = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,250,225,1)", "rgba(255,215,140,0.4)"), transparent: true, depthWrite: false, toneMapped: false }));
  root.add(sol);
  const luz = new THREE.PointLight(0xfff0c8, 3, 4, 1.4); luz.position.set(0.3, 2.2, 1.6); root.add(luz);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    crescer(0.3 + 0.7 * smooth(0, 0.6, u), smooth(0.58, 0.85, u), t);
    sol.position.set(0.9, 1.7, 1.2); sol.scale.setScalar(0.8 + 0.4 * smooth(0.58, 0.85, u)); sol.material.opacity = 0.2 + 0.2 * smooth(0.58, 0.85, u);
    return {
      miguel: {
        pos: v3(0, 0.62, 0), rot: [0, 0, 0],
        pose: { bracos: { lx: -0.55, lz: 0.3, le: 0, rx: -0.55, rz: -0.3, re: 0 }, lean: 0.1 },
        olhar: { yaw: 0.3, pitch: 0.25 },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // baixo, perto do vaso: a planta crescendo, o Miguel desfocado atrás
      { de: 0, fn: plano(THREE, [-1.5, 1.9, 5.0], [-1.3, 2.0, 4.5], [0.4, 1.8, 0.9], [0.4, 1.9, 0.9], 42) },
      // a flor aberta e o rosto do Miguel brilhando
      { de: 0.55, fn: plano(THREE, [-2.5, 2.5, 5.8], [-2.2, 2.45, 5.2], [0, 1.85, 0.6], [0, 1.9, 0.6], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: 0 } }, exposicao: 1.0 };
}
