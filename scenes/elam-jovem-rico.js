// ELAM 06: o jovem rico (Marcos 10). Vila lisa ao fim da tarde: o jovem chega com a bolsa de ouro e se ajoelha
// diante de Jesus ("Eu quero a vida eterna"). [acao: recusa] Jesus aponta para os pobres sentados na beira da estrada
// e estende a mão: "segue a Mim". O jovem balança a cabeça, segura a bolsa e vai embora; Jesus fica olhando, triste.
import { criar, plano as plano0 } from "../engine/lib/cenario.js";
import { vilaElam, casinha, palmeira, luzVila, adereçosVila } from "./_elam-vila.js";
import { pecas } from "./_redondo.js";

// (19/dez) os personagens do universo do Elam são grandes: as câmeras ficam mais longe do alvo (K)
const K_CAM = 1.45;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export const perfil = { id: "elam-jovem-rico", nome: "O jovem rico (Elam)", tipo: "acao", biblica: true };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.4, vol: 0.12 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const V = vilaElam(THREE, kit); const root = V.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, bola, em } = pecas(THREE, kit);
  for (const [x, z, ry, c] of [[-8.5, -8, 0.5, 0xe8cfa4], [8.8, -9, -0.4, 0xf0d8b0], [-12.5, 1.5, 1.2, 0xe0c498], [13, 0.5, -1.2, 0xe8d0a8]]) { const k = casinha(THREE, kit, { cor: c }); k.g.position.set(x, 0, z); k.g.rotation.y = ry; root.add(k.g); }
  for (const [x, z, e] of [[-4.2, -12, 1.1], [4.4, -13.5, 1.2], [-14, -7, 1.0], [14, -5, 0.9]]) root.add(palmeira(THREE, kit, x, z, e));
  adereçosVila(THREE, kit, root, [["poco", -7.5, -2.5], ["caixas", 5.5, -2.5, -0.4], ["jarros", -6.0, 2.8, 0.6], ["mureta", 4.0, 4.2, -0.2], ["tapete", 6.4, 1.0, 0.3], ["caixas", -10.5, -3.5, 0.5]]);
  const jesus = criar(THREE, kit, "jesusElam"); const jovem = criar(THREE, kit, "jovemRico");
  const disc = [0, 1].map((i) => { const b = criar(THREE, kit, "paiElam", { semente: 410 + i, pele: i ? "media" : "clara", barba: [0x3e2311], roupa: { tunica: true, tronco: i ? 0x8aa07a : 0xb88a5a, cinto: 0x5a3a20, sandalia: 0x7a4a26 } }); root.add(b.root); return b; });
  const pobres = [0, 1, 2].map((i) => { const b = criar(THREE, kit, i === 2 ? "filhoElam" : "voElam", { semente: 420 + i, oculos: null, roupa: { tunica: true, tronco: [0xb8a888, 0xa89878, 0xc8b898][i], cinto: 0x6a5a40, sandalia: 0x6a4a2a } }); root.add(b.root); return b; });
  root.add(jesus.root, jovem.root);
  const bolsa = new THREE.Group(); bolsa.add(bola(0.26, 0.3, 0.22, 0xb8862a)); bolsa.add(em(bola(0.12, 0.06, 0.12, 0x8a5a1a), 0, 0.3, 0));
  jovem.bracos[0].segura.add(bolsa); bolsa.position.set(0, -0.25, 0);
  luzVila(THREE, root);
  let M = { recusa: null }, C = { inicio: 0, fim: 10 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    V.atualizar(t);
    const tr = marcos?.recusa ?? M.recusa ?? C.inicio + (C.fim - C.inicio) * 0.4;
    const q = clamp01((t - tr) / Math.max(1, C.fim - tr));
    const chega = ease.inOut(clamp01((t - C.inicio) / Math.max(0.5, (tr - C.inicio) * 0.55)));
    const ajoelha = smooth(C.inicio + (tr - C.inicio) * 0.55, C.inicio + (tr - C.inicio) * 0.75, t) * (1 - smooth(0.28, 0.38, q));
    const aponta = smooth(0.0, 0.12, q) * (1 - smooth(0.42, 0.52, q));
    const chama = smooth(0.14, 0.26, q) * (1 - smooth(0.5, 0.6, q));
    const nega = smooth(0.3, 0.38, q) * (1 - smooth(0.5, 0.56, q));
    const vai = ease.inOut(smooth(0.5, 1, q));
    jesus.root.position.set(0, 0, -1); jesus.root.rotation.y = 0.12 - 0.25 * vai;
    jesus.pose(t, { bracos: { lx: -0.1 - 1.25 * aponta, lz: 0.15 + 0.65 * aponta, le: 0, rx: -0.15 - 1.1 * chama, rz: -0.12, re: 0 },
      cabeca: { pitch: 0.2 * ajoelha, yaw: 0.5 * aponta - 0.25 * vai }, expr: { smile: 0.6 - 0.35 * vai, triste: 0.55 * vai } });
    disc.forEach((b, i) => { b.root.position.set(-2.6 - i * 0.6, 0, -2.2 - i * 0.6); b.root.rotation.y = 0.55; b.pose(t + i, { expr: { smile: 0.45 } }); });
    const z0 = 7 - 4.6 * chega;
    jovem.root.position.set(0.3 + vai * 1.4, -0.55 * ajoelha, z0 + vai * 9);
    jovem.root.rotation.y = vai > 0.02 ? 0.12 : Math.PI + 0.1;
    jovem.pose(t, { andar: (chega > 0.01 && chega < 0.99) || (vai > 0.02 && vai < 0.98) ? 0.8 : 0, fase: t * 1.0, lean: 0.3 * ajoelha,
      bracos: { lx: -0.4 - 0.6 * ajoelha, lz: 0.1, le: 0, rx: -0.2 - 0.9 * ajoelha, rz: -0.1, re: 0 },
      cabeca: { yaw: Math.sin(t * 9) * 0.3 * nega, pitch: -0.25 * ajoelha + 0.35 * vai }, expr: { smile: 0.6 * (1 - q), triste: smooth(0.3, 0.45, q) } });
    pobres.forEach((b, i) => { b.root.position.set(-3.4 - i * 1.0, 0, 1.0 + i * 0.8); b.root.rotation.y = 1.2;
      b.pose(t + i, { sentado: true, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * aponta, rz: -0.1, re: 0 }, cabeca: { pitch: -0.1 }, expr: { smile: 0.2 + 0.4 * aponta, triste: 0.3 } }); });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; M = { recusa: marcos?.recusa ?? null };
    const tr = M.recusa ?? inicio + (fim - inicio) * 0.4, D2 = fim - tr;
    return [
      { inicio, fim: inicio + (tr - inicio) * 0.5, fn: plano(THREE, [-6.5, 4.2, 11], [-5.6, 3.8, 9.6], [0.5, 1.8, 2], [0.5, 1.9, 1.2], 44) },
      { inicio: inicio + (tr - inicio) * 0.5, fim: tr, fn: plano(THREE, [5.4, 4.6, 8.2], [4.9, 4.4, 7.6], [-0.1, 2.2, 0.2], [-0.1, 2.3, 0.2], 40) },
      { inicio: tr, fim: tr + D2 * 0.5, fn: plano(THREE, [4.6, 3.0, 6.4], [4.1, 2.9, 5.8], [-0.6, 1.8, 0.6], [-0.6, 1.9, 0.6], 44) },
      { inicio: tr + D2 * 0.5, fim, fn: plano(THREE, [2.4, 3.8, -2.4], [2.3, 3.7, -2.1], [1.0, 1.6, 7], [1.4, 1.6, 9], 46) },
    ];
  }
  return { root, atualizar, planos, estilo: V.estilo, nevoa: V.nevoa, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
