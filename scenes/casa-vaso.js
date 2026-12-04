// Ep16: "2 weeks ago I broke it playing ball in the living room. When Mom asked, I said it was the cat."
// Sala: o Miguel no pufe brincando de jogar a bola para cima; a bola escapa, bate no vaso azul do aparador,
// o vaso cai e quebra. A mãe chega, olha os cacos; o Miguel aponta para o gato no tapete.
import { montarSala, vasoAzul, gato, criar, planosProporcionais, plano } from "./_casa.js";

export const perfil = { id: "casa-vaso", nome: "O vaso azul quebrado", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "batida", t: fr(c, 0.4), vol: 0.35 }, { som: "queda", t: fr(c, 0.47), vol: 0.3 }]; }
export function expressoes(m, c) {
  return [{ t: c.inicio, expr: "alegria" }, { t: fr(c, 0.42), expr: "espanto", transicao: 0.2 }, { t: fr(c, 0.62), expr: "preocupacao", transicao: 0.3 }, { t: fr(c, 0.8), expr: "tristeza", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01, box, ease } = kit;
  const S = montarSala(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pufe = box(1.0, 0.62, 1.0, 0x5a9ad8, { radius: 0.2 }); pufe.position.set(0.8, 0.31, 0.6); root.add(pufe);
  const V = vasoAzul(THREE, kit); root.add(V.g); V.cacos.forEach((k) => root.add(k));
  const G = gato(THREE, kit); root.add(G.g); G.g.position.set(-2.4, 0, -0.6); G.g.rotation.y = 0.5;
  const bola = box(0.42, 0.42, 0.42, 0xe84a3a, { radius: 0.2 }); root.add(bola);
  const listra = box(0.44, 0.08, 0.44, 0xffffff, { radius: 0.03 }); bola.add(listra);
  const mae = criar(THREE, kit, "mae2"); root.add(mae.root);
  const VASO = v3(4.3, 1.56, -4.5);
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    G.mexer(t);
    // bola: sobe e desce nas mãos até 0.33; depois voa até o vaso (0.33–0.4) e cai no chão
    const maos = v3(0.75, 2.05, 1.35);
    if (u < 0.33) { const ph = (u / 0.33) * 3; const k = ph - Math.floor(ph); bola.position.copy(maos).add(v3(0, Math.sin(k * Math.PI) * 1.6, 0)); }
    else if (u < 0.4) { const k = (u - 0.33) / 0.07; bola.position.copy(maos.clone().lerp(VASO.clone().add(v3(0, 0.5, 0)), k)).add(v3(0, Math.sin(k * Math.PI) * 2.2, 0)); }
    else { const k = clamp01((u - 0.4) / 0.12); bola.position.set(4.3 - 1.4 * k, 0.21 + Math.abs(Math.sin(k * 7)) * 0.9 * (1 - k), -4.5 + 2.2 * k); }
    bola.rotation.set(t * 5, t * 3, 0);
    // vaso: tomba e cai (0.4–0.47) e vira cacos
    const tomba = smooth(0.4, 0.46, u), quebrou = u > 0.47;
    V.g.visible = !quebrou;
    V.g.position.set(VASO.x + 0.5 * tomba, VASO.y - VASO.y * ease.in(tomba), VASO.z + 0.4 * tomba); V.g.rotation.z = -1.4 * tomba;
    V.cacos.forEach((k, i) => { k.visible = quebrou; const a = i * 0.9; const sp = 0.4 + (i % 3) * 0.35; k.position.set(VASO.x + 0.5 + Math.cos(a) * sp, 0.05, VASO.z + 0.6 + Math.sin(a) * sp); k.rotation.y = a; });
    // mãe entra pela direita (0.5–0.66), mãos na cintura; depois olha o gato (0.82+)
    const entra = smooth(0.5, 0.66, u), gira = smooth(0.8, 0.9, u);
    mae.root.position.set(7.5 - 3.6 * entra, 0, -1.4 + 0.2 * entra);
    mae.root.rotation.y = -Math.PI / 2 + 0.9 * entra - 0.9 * gira;
    mae.pose(t, { andar: entra > 0.02 && entra < 0.98 ? 1 : 0, fase: entra * 6, bracos: { lx: 0.2, lz: 0.55 * entra, le: 1.9 * entra, rx: 0.2, rz: -0.55 * entra, re: 1.9 * entra }, cabeca: { yaw: -0.3 * (1 - gira) + 0.4 * gira, pitch: 0.25 * entra }, expr: { bravo: 0.55 * entra * (1 - gira * 0.4), smile: 0 } });
    // Miguel: brinca (braços para cima), leva susto, depois aponta para o gato
    const brinca = 1 - smooth(0.33, 0.38, u), aponta = smooth(0.78, 0.86, u);
    const quica = brinca * Math.sin((u / 0.33) * 3 * Math.PI * 2) * 0.2;
    return { miguel: { pos: v3(0.8, 0.62, 0.6), rot: [0, 0.45 - 0.9 * aponta, 0],
      pose: { bracos: { lx: -2.2 * brinca + quica - 1.4 * aponta, lz: 0.15, le: 0, rx: -2.2 * brinca + quica, rz: -0.15, re: 0 } },
      olhar: { yaw: brinca > 0.5 ? 0 : 0.9 - 1.8 * aponta, pitch: brinca > 0.5 ? 0.5 : u < 0.62 ? 0.1 : 0.3 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.6, 3.4, 8.4], [-1.2, 3.2, 7.6], [1.8, 1.9, -1.6], [2.0, 1.8, -1.8], 46) },
      { de: 0.5, fn: plano(THREE, [-0.6, 4.0, 8.4], [-0.4, 3.8, 7.8], [1.6, 1.8, -1.8], [1.2, 1.8, -1.6], 52) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0.8, 0.62, 0.6], rotY: 0 } }, exposicao: 1.0 };
}
