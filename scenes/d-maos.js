// en22 — o arrepio final: "…every morning, she reaches out… and finds a full glass. She sees your hands, Miguel…
// but the One handing her that water… is Me, through you."
// Amanhecer dourado, fundo desfocado. SÓ braços, mãos e o copo (nenhum rosto):
//  1) o braço do Miguel (manga amarela) sobe do canto de baixo segurando firme o copo cheio;
//  2) a mão da mãe (manga rosa) desce do alto e ENCOSTA no copo (não puxa);
//  3) a partir do toque o braço do Miguel brilha em branco e vira o braço de Jesus (manga de túnica branca,
//     marca do cravo nas costas da mão), em luz branca. Os braços ficam inteiros na tela (enquadramento vertical).
// Os tempos batem com a fala (cena entra em "every"): toque ≈ 4,6 s ("She sees your hands"), brilho a partir de
// ≈ 7,2 s ("handing") e Jesus por completo em ≈ 9 s ("Me").
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "d-maos", nome: "As mãos e o copo d'água", tipo: "acao" };
const T_TOQUE = 1.8, T_BRILHO = 2.6, T_JESUS = 4.4; // cena entra em "She sees": hands 0,6 · Miguel 1,0 · handing 2,6 · Me 4,4
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + T_BRILHO, vol: 0.45 }, { som: "brilho", t: c.inicio + T_JESUS, vol: 0.35 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "comovido" }]; }

function braco(THREE, kit, { manga, pele, punho, cravo = false }) {
  // braço GORDINHO e fofo (pedido do usuário, 11/dez/2026): manga larga com dobrinha, punho redondo, mão cheinha,
  // dedos roliços e polegar separado
  const { rb, capsula, bola, em } = pecas(THREE, kit);
  const g = new THREE.Group();                 // origem = mão; o braço segue pra -Y local
  const mg = capsula(0.28, 1.5, manga); mg.position.y = -1.12; g.add(mg);
  const dobra = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 10, 28), kit.mat(manga)); dobra.rotation.x = Math.PI / 2; dobra.position.y = -0.95; g.add(dobra);
  const pu = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.085, 12, 28), kit.mat(punho)); pu.rotation.x = Math.PI / 2; pu.position.y = -0.34; g.add(pu);
  const pulso = capsula(0.17, 0.14, pele); pulso.position.y = -0.2; g.add(pulso);
  const mao = rb(0.38, 0.34, 0.24, pele, 0.11); g.add(mao);
  const palma = bola(0.17, 0.15, 0.11, pele); palma.position.set(0.02, -0.03, 0.04); g.add(palma);
  const dedao = capsula(0.07, 0.12, pele); dedao.position.set(-0.22, 0.03, 0.05); dedao.rotation.z = 0.65; g.add(dedao);
  for (let i = 0; i < 4; i++) { const d = capsula(0.058, 0.1 - Math.abs(i - 1.5) * 0.015, pele); d.position.set(-0.13 + i * 0.087, 0.22 - Math.abs(i - 1.5) * 0.015, 0.06); g.add(d); }
  if (cravo) { const m = bola(0.06, 0.06, 0.02, 0x8a1e22); m.position.set(0, 0.02, -0.125); g.add(m); const m2 = bola(0.06, 0.06, 0.02, 0x8a1e22); m2.position.set(-0.03, 0.0, 0.125); g.add(m2); }
  const mats = []; g.traverse((o) => o.isMesh && mats.push(o.material));
  return { g, mats };
}

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const { cil, bola, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // fundo: quarto de manhã bem desfocado (janela clara, cortina, parede lilás) — formas lisas
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ color: 0xb8a0c8 })); fundo.position.z = -6; root.add(fundo);
  const janela = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.2), new THREE.MeshBasicMaterial({ color: 0xfff0c8, toneMapped: false })); janela.position.set(1.6, 1.0, -5.9); root.add(janela);
  // halo de sol
  const tex = textoGlow(THREE, "rgba(255,240,200,1)", "rgba(255,200,120,0.35)");
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.8 })); halo.scale.setScalar(6); halo.position.set(1.4, 1.6, -5.5); root.add(halo);
  // o copo cheio (com reflexo)
  const copo = new THREE.Group();
  copo.add(em(cil(0.2, 0.16, 0.52, 0xdff4ff, { transparent: true, opacity: 0.45, roughness: 0.1 }), 0, 0, 0));
  const agua = em(cil(0.18, 0.15, 0.38, 0x8ad0f6, { transparent: true, opacity: 0.8, emissive: 0x3a8ac0, emissiveIntensity: 0.35 }), 0, -0.06, 0); copo.add(agua);
  copo.scale.setScalar(1.3); root.add(copo);
  // braços
  const mig = braco(THREE, kit, { manga: 0xf6b52b, pele: 0xf2b88c, punho: 0xe0a020 });
  const jes = braco(THREE, kit, { manga: 0xf6f2ea, pele: 0xd9a27a, punho: 0xe8e2d4, cravo: true });
  const mae = braco(THREE, kit, { manga: 0xe07a8a, pele: 0xf6d2b0, punho: 0xd06070 });
  root.add(mig.g, jes.g, mae.g);
  for (const m of [...mig.mats, ...jes.mats]) { m.emissive = new THREE.Color(0xffffff); m.emissiveIntensity = 0; }
  // luz branca da transformação + faíscas
  const brilho = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); root.add(brilho);
  const luzB = new THREE.PointLight(0xfff6e0, 0, 6, 1.2); root.add(luzB);
  const fais = []; for (let i = 0; i < 22; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE), transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); s.scale.setScalar(0.12); root.add(s); fais.push([s, Math.random() * 6.28, 0.3 + Math.random() * 0.7, Math.random()]); }
  // luzes de manhã
  root.add(new THREE.HemisphereLight(0xfff0dc, 0x8a6a7a, 1.4));
  const sol = new THREE.DirectionalLight(0xffd8a0, 2.4); sol.position.set(2, 3, 4); root.add(sol);

  let C = { inicio: 0, fim: 14 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const s = t - C.inicio;
    // braço do Miguel sobe de baixo-esquerda até o centro (0–2,4 s), segurando o copo; respiração leve
    const sobe = kit.ease.inOut(clamp01(s / 1.0));
    const resp = Math.sin(t * 1.8) * 0.015;
    const maoM = v3(-0.12 - 0.9 * (1 - sobe), -0.32 - 1.6 * (1 - sobe) + resp, 0.05);
    for (const b of [mig, jes]) { b.g.position.copy(maoM); b.g.rotation.set(0, 0, -0.45); }
    copo.position.copy(maoM).add(v3(0.26, 0.12, -0.04)); // atrás dos dedos: a mão abraça o copo // o copo na frente da palma: a mão segura firme
    // a mãe: a mão desce do alto-direita (2,0–4,6 s) e encosta no copo; os dedos tremem de leve
    const desce = kit.ease.inOut(clamp01((s - 0.5) / 1.3));
    const alvoMae = copo.position.clone().add(v3(0.4, 0.26, 0.04));
    const maoMae = v3(alvoMae.x + 0.9 * (1 - desce), alvoMae.y + 1.7 * (1 - desce) + Math.sin(t * 7) * 0.006 * desce, alvoMae.z);
    mae.g.position.copy(maoMae); mae.g.rotation.set(0, 0, Math.PI - 0.55);
    // transformação: brilho branco sobe (7,0→8,2), troca no pico, assenta em Jesus (8,2→9,4)
    const acende = smooth(T_BRILHO, T_BRILHO + 1.2, s), assenta = smooth(T_JESUS - 0.8, T_JESUS + 0.4, s);
    const pico = acende * (1 - assenta);
    const virou = s >= T_JESUS - 0.8 + 0.6;
    mig.g.visible = !virou; jes.g.visible = virou;
    for (const m of mig.mats) m.emissiveIntensity = acende * 1.6;
    for (const m of jes.mats) m.emissiveIntensity = (1 - assenta) * 1.6 + 0.12;
    brilho.position.copy(maoM).add(v3(-0.25, -0.5, 0.3)); brilho.scale.setScalar(1.2 + 2.6 * pico + 0.8 * assenta);
    brilho.material.opacity = Math.min(1, pico * 1.2 + assenta * 0.35);
    luzB.position.copy(maoM).add(v3(0, 0, 0.8)); luzB.intensity = 6 * pico + 2.5 * assenta;
    fais.forEach(([sp, a, r, f], i) => {
      const k = clamp01(acende * 1.2 - f * 0.2);
      const y = ((t * 0.35 + f) % 1);
      sp.position.set(maoM.x - 0.4 + Math.cos(a + t * 0.6) * r, maoM.y - 1.0 + y * 2.0, 0.25 + Math.sin(a) * 0.2);
      sp.material.opacity = k * (1 - y) * 0.9;
    });
    agua.scale.y = 1 + Math.sin(t * 3) * 0.01;
    halo.material.opacity = 0.7 + 0.1 * Math.sin(t * 0.8);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    // câmera sempre se movendo devagar: aproxima até o toque, recua um pouco na transformação, e segue
    // aproxima até o toque → recua na transformação → outro ângulo (de baixo, mais perto da luz) até o fim
    return [
      { inicio, fim: inicio + 2.4, fn: plano(THREE, [0.45, -0.2, 5.4], [0.2, -0.05, 4.6], [0.1, 0.0, 0], [0.05, 0.0, 0], 42) },
      { inicio: inicio + 2.4, fim: inicio + 6.0, fn: plano(THREE, [-0.3, 0.05, 4.6], [-0.1, 0.05, 5.2], [0.0, -0.05, 0], [0.0, -0.05, 0], 42) },
      { inicio: inicio + 6.0, fim, fn: plano(THREE, [1.6, -1.0, 4.6], [1.0, -0.6, 5.4], [0.0, 0.0, 0], [0.0, 0.05, 0], 42) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 0, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.006, max: 0.014 }, quente: 0.5 } };
}
