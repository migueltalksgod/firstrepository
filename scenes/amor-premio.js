// Ep13: "Você nunca precisou. O Meu amor não é um prêmio que você recebe quando acerta tudo."
// Na mesinha do quarto: a prova do Miguel com X vermelhos e nota baixa. Ele olha triste.
// A bola de luz (Deus) entra pela janela, para na frente dele, e uma luz dourada o envolve;
// ele levanta o rosto e sorri com os olhos brilhando (a prova continua lá: o amor não depende dela).
import { montarQuarto, planosProporcionais, plano } from "./_quarto.js";
import { criarOrbe, textoGlow } from "./_luz.js";

export const perfil = { id: "amor-premio", nome: "A prova e o amor que não é prêmio", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.3, vol: 0.3 }]; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "tristeza" }, { t: c.inicio + D * 0.32, expr: "admirado", transicao: 0.4 }, { t: c.inicio + D * 0.6, expr: "comovido", transicao: 0.6 }];
}
export function construir(THREE, kit) {
  const { Batch, box, smooth, clamp01, ease } = kit;
  const Q = montarQuarto(THREE, kit, { mesa: true, tarde: true, pufe: [0, 0] });
  const root = Q.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // a prova: folha branca, linhas cinza, 3 X vermelhos e a nota "D" em vermelho
  const prova = new Batch({ radius: 0.005 });
  prova.add(0, 0, 0, 0.75, 0.01, 0.95, 0xfafafa);
  for (let i = 0; i < 4; i++) prova.add(-0.08, 0.008, -0.25 + i * 0.17, 0.42, 0.005, 0.03, 0x9a9aa8);
  const provaG = prova.build();
  provaG.position.set(-0.05, 1.03, 0.85); provaG.rotation.y = 0.12;
  root.add(provaG);
  // os X (malhas soltas, por cima da folha)
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    const b = box(0.17, 0.012, 0.035, 0xd82a2a); b.position.set(0.2, 1.045, 0.6 + i * 0.17); b.rotation.y = s * 0.78; root.add(b);
  }
  // nota "D" no canto (blocos vermelhos)
  const nota = new Batch({ radius: 0.005 });
  for (const [x, z] of [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [2, 1], [2, 2], [1, 3]]) nota.add(-0.3 + x * 0.045, 1.045, 0.45 + z * 0.045, 0.04, 0.012, 0.04, 0xd82a2a);
  root.add(nota.build());
  // lápis
  const lapis = box(0.05, 0.05, 0.45, 0xf2c230, { radius: 0.01 }); lapis.position.set(0.55, 1.05, 0.9); lapis.rotation.y = -0.4; root.add(lapis);

  const orbe = criarOrbe(THREE, kit, { tamanho: 1.4, luz: 4, alcance: 7 });
  root.add(orbe.root, orbe.trilha);
  const abraco = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,245,210,1)", "rgba(255,190,90,0.45)"), transparent: true, depthWrite: false, toneMapped: false }));
  root.add(abraco);
  const janela = v3(3.0, 3.4, -5.0), frente = v3(0, 2.6, 1.7);
  let C = { inicio: 0, fim: 5 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(smooth(0.12, 0.38, u));
    // entra pela janela, contorna pela direita (nunca por trás da cabeça dele) e para à frente
    const p = janela.clone().lerp(frente, k);
    p.x += Math.sin(k * Math.PI) * 1.6;
    p.y += Math.sin(t * 1.6) * 0.06;
    return p;
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0.1, 0.16, u) });
    const a = smooth(0.45, 0.75, u);
    abraco.position.set(0, 1.9, 0.2);
    abraco.scale.setScalar(3.6 * a * (1 + Math.sin(t * 2.2) * 0.04));
    abraco.material.opacity = 0.55 * a;
    const olha = smooth(0.28, 0.4, u);
    return {
      miguel: {
        pos: v3(0, 0.62, 0), rot: [0, 0, 0],
        pose: { bracos: { lx: -0.6 + 0.25 * olha, lz: 0.22, le: 0, rx: -0.6 + 0.25 * olha, rz: -0.22, re: 0 }, lean: 0.12 * (1 - olha) - 0.02 * olha },
        olhar: { yaw: 0.04, pitch: 0.38 * (1 - olha) - 0.12 * olha },
      },
    };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // a prova na mesa e o Miguel triste (de cima, pela frente)
      { de: 0, fn: plano(THREE, [-2.2, 2.3, 5.4], [-1.9, 2.25, 4.8], [0, 1.6, 0.6], [0, 1.65, 0.5], 46) },
      // a luz chega; o rosto dele se ilumina
      { de: 0.32, fn: plano(THREE, [-2.6, 2.5, 5.4], [-2.2, 2.45, 4.7], [0, 2.1, 0.5], [0, 2.1, 0.5], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: 0 } }, exposicao: 1.0 };
}
