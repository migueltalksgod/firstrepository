// ELAM 21 "Why is my life so hard?" (31/dez/2026): o QUARTO do Elam numa noite de TEMPESTADE — é aqui que ele conversa com
// Deus o vídeo todo. Base: o quarto do Elam (scenes/elam-quarto.js) + uma JANELA GRANDE na parede do fundo (à esquerda da
// cabeceira, aparece nos planos de frente) com chuva escorrendo no vidro, gotas caindo lá fora e RELÂMPAGOS que clareiam o
// quarto. [acao: raio @palavra] força um relâmpago; sem marca há um logo no começo (ação no 1º segundo) e outros esparsos.
import { construir as quartoBase } from "./elam-quarto.js";
import { pecas } from "./_redondo.js";

export const perfil = { id: "elam21-quarto", nome: "Quarto do Elam na tempestade" };

export function construir(THREE, kit) {
  const base = quartoBase(THREE, kit);
  const { root } = base;
  const { rb, em } = pecas(THREE, kit);
  const r = kit.rng(2121);
  const JX = -2.75, JY = 3.55, JZ = -2.55, JW = 2.1, JH = 2.3;   // janela no fundo, à esquerda da cabeceira

  // moldura branca, peitoril e a cruz da janela
  root.add(em(rb(JW + 0.3, 0.18, 0.2, 0xf2ede2, 0.04), JX, JY - JH / 2 - 0.05, JZ + 0.06));
  root.add(em(rb(JW + 0.3, 0.14, 0.14, 0xf2ede2, 0.04), JX, JY + JH / 2 + 0.05, JZ + 0.04));
  for (const s of [-1, 1]) root.add(em(rb(0.14, JH + 0.2, 0.14, 0xf2ede2, 0.04), JX + s * (JW / 2 + 0.05), JY, JZ + 0.04));
  root.add(em(rb(0.06, JH, 0.06, 0xf2ede2, 0.02), JX, JY, JZ + 0.05));
  root.add(em(rb(JW, 0.06, 0.06, 0xf2ede2, 0.02), JX, JY + 0.2, JZ + 0.05));
  // o vidro: noite azul-escura de tempestade (fica branco no relâmpago)
  const vidroMat = new THREE.MeshBasicMaterial({ color: 0x18244a, toneMapped: false });
  const vidro = new THREE.Mesh(new THREE.PlaneGeometry(JW, JH), vidroMat); vidro.position.set(JX, JY, JZ + 0.01); root.add(vidro);
  // silhueta de árvore balançando lá fora
  const arvMat = new THREE.MeshBasicMaterial({ color: 0x0c1430, toneMapped: false, transparent: true, opacity: 0.85 });
  const arvore = new THREE.Group(); arvore.position.set(JX + 0.6, JY - 1.2, JZ + 0.015); root.add(arvore);
  for (let i = 0; i < 6; i++) { const g = new THREE.Mesh(new THREE.CircleGeometry(0.35 + r() * 0.3, 16), arvMat); g.position.set(-0.4 + r() * 0.9, 1.2 + r() * 1.0, 0.001 * i); arvore.add(g); }
  { const tr = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 1.4), arvMat); tr.position.set(0.05, 0.6, 0); arvore.add(tr); }
  // chuva lá fora (riscos caindo) e gotas escorrendo no vidro
  const fora = [], escorre = [];
  const riscoMat = new THREE.MeshBasicMaterial({ color: 0x8aa0d8, transparent: true, opacity: 0.55, toneMapped: false, depthWrite: false });
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.22 + r() * 0.12), riscoMat); m.userData = { x: JX - JW / 2 + r() * JW, f: r(), v: 3.2 + r() * 1.6 }; m.rotation.z = 0.12; m.position.z = JZ + 0.02; root.add(m); fora.push(m); }
  const gotaMat = new THREE.MeshBasicMaterial({ color: 0xc8d8ff, transparent: true, opacity: 0.7, toneMapped: false, depthWrite: false });
  for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.022 + r() * 0.012, 8), gotaMat); m.userData = { x: JX - JW / 2 + 0.08 + r() * (JW - 0.16), f: r(), v: 0.18 + r() * 0.35 }; m.position.z = JZ + 0.03; m.scale.y = 1.5; root.add(m); escorre.push(m); }
  // cortininha lilás dos lados da janela nova
  for (const s of [-1, 1]) root.add(em(rb(0.35, JH + 0.4, 0.08, 0x7a6ac8, 0.06), JX + s * (JW / 2 + 0.35), JY - 0.1, JZ + 0.12));
  // a luz do relâmpago (fria, de trás) e o reflexo da janela no chão
  const raio = new THREE.PointLight(0xdce6ff, 0, 16, 1.2); raio.position.set(JX, JY, JZ + 1.2); root.add(raio);
  const reflexo = new THREE.Mesh(new THREE.PlaneGeometry(JW * 0.9, 2.2), new THREE.MeshBasicMaterial({ color: 0x9ab0ff, transparent: true, opacity: 0.06, depthWrite: false }));
  reflexo.rotation.x = -Math.PI / 2; reflexo.position.set(JX + 0.3, 0.013, JZ + 1.4); root.add(reflexo);

  let M = {}, C0 = { inicio: 0 };
  const flashes = () => { const l = [C0.inicio + 0.35, 9.5, 31, 58, 96, 131]; for (const [k, v] of Object.entries(M)) if (k.startsWith("raio")) l.push(v); return l; };
  const atual0 = base.atualizar;
  function atualizar(t, o = {}) {
    if (o.marcos) M = { ...M, ...o.marcos }; if (o.inicio !== undefined) C0 = { inicio: o.inicio };
    atual0(t, o);
    let f = 0; for (const t0 of flashes()) { const d = t - t0; if (d >= 0 && d < 0.7) f = Math.max(f, (d < 0.08 ? 1 : d < 0.16 ? 0.3 : d < 0.26 ? 0.85 : Math.max(0, 1 - (d - 0.26) / 0.44) * 0.5)); }
    vidroMat.color.setRGB(0.094 + 0.8 * f, 0.14 + 0.78 * f, 0.29 + 0.68 * f);
    raio.intensity = 14 * f; reflexo.material.opacity = 0.06 + 0.3 * f; arvMat.opacity = 0.85 + 0.15 * f;
    arvore.rotation.z = Math.sin(t * 1.3) * 0.06 + Math.sin(t * 3.1) * 0.02;
    for (const m of fora) { const u = (m.userData.f + t * m.userData.v / JH) % 1; m.position.set(m.userData.x + 0.1 * u, JY + JH / 2 - u * JH, JZ + 0.02); m.visible = m.position.y > JY - JH / 2 + 0.1; }
    for (const m of escorre) { const u = (m.userData.f + t * m.userData.v / JH) % 1; m.position.set(m.userData.x + 0.02 * Math.sin(t + m.userData.f * 9), JY + JH / 2 - 0.05 - u * (JH - 0.1), JZ + 0.03); }
  }
  atualizar(0);
  return { ...base, atualizar, planos: undefined };
}

// chuva o tempo todo + trovão a cada relâmpago (volume baixo, só no plano dele)
export function sons(m, c) {
  if (!c) return [];
  const l = [{ som: "tempestade", t: c.inicio, vol: 0.22, dur: Math.max(1, c.fim - c.inicio) }];
  return l;
}
