// Ep7b: "every time you'd argue with your parents and slam your bedroom door"
// Sala de casa: a porta do quarto do Miguel (placa "MIGUEL") está aberta; ela bate com força. O pai e a
// mãe, no meio da sala, levam um susto, depois se olham, bem tristes (a mãe põe a mão no peito).
import { montarSala, criar, planosProporcionais, plano } from "./_casa.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "porta-pais", nome: "A porta batida e os pais tristes", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "queda", t: fr(c, 0.18), vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box, Batch } = kit;
  const S = montarSala(THREE, kit, { parede: 0xd8c8a8 });
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // porta do quarto na parede do fundo, à direita do aparador
  const DX = 6.9, DZ = -5.78, W = 1.5, H = 3.2;
  const b = new Batch({ radius: 0.03 });
  b.add(DX - W / 2 - 0.12, H / 2, DZ, 0.24, H + 0.2, 0.3, 0xf4f0e8); b.add(DX + W / 2 + 0.12, H / 2, DZ, 0.24, H + 0.2, 0.3, 0xf4f0e8);
  b.add(DX, H + 0.12, DZ, W + 0.48, 0.24, 0.3, 0xf4f0e8);
  b.add(DX, H / 2, DZ - 0.12, W, H, 0.06, 0x3a3046); // o quarto escuro atrás da porta
  root.add(b.build());
  const dobra = new THREE.Group(); dobra.position.set(DX - W / 2, 0, DZ + 0.05); root.add(dobra);
  const folha = box(W, H, 0.12, 0x8a5a34, { radius: 0.03 }); folha.position.set(W / 2, H / 2, 0); dobra.add(folha);
  const mac = box(0.1, 0.1, 0.16, 0xd4a640, { radius: 0.03 }); mac.position.set(W - 0.18, 1.5, 0.08); dobra.add(mac);
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 96;
  const g = cv.getContext("2d"); g.fillStyle = "#f2c230"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#2f6bc8"; g.font = "bold 50px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MIGUEL", 128, 52);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const placa = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.34), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }));
  placa.position.set(W / 2, 2.4, 0.07); dobra.add(placa);
  const pai = criar(THREE, kit, "pai"), mae = criar(THREE, kit, "mae2"); root.add(pai.root, mae.root);
  // a luz (Jesus) observando a cena, no alto do quadro (pedido do usuário)
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.9, luz: 2.5, alcance: 6 });
  root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 3 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // a porta bate: aberta (1.25 rad) -> fecha rápido em u≈0.18, com um tremidinho
    const bate = smooth(0.08, 0.18, u);
    const trem = u > 0.18 && u < 0.3 ? Math.sin((u - 0.18) * 160) * 0.03 * (1 - (u - 0.18) / 0.12) : 0;
    dobra.rotation.y = 1.25 * (1 - bate) + trem;
    const susto = smooth(0.17, 0.22, u) * (1 - smooth(0.32, 0.45, u));
    const olham = smooth(0.4, 0.55, u);
    pai.root.position.set(6.0, 0, 0.5); pai.root.rotation.y = 3.0 + 1.0 * olham;
    pai.pose(t, { bracos: { lx: -0.15, lz: 0.08, le: 0, rx: -0.15, rz: -0.08, re: 0 }, cabeca: { pitch: 0.25 * olham, yaw: 0.4 * olham },
      expr: { susto: susto, triste: 0.85 * olham, smile: 0, fechados: 0.15 * olham } });
    mae.root.position.set(5.0, 0, 1.6); mae.root.rotation.y = 2.89 - 0.5 * olham;
    mae.pose(t, { bracos: { lx: -0.15, lz: 0.1, le: 0, rx: -0.15 - 1.0 * olham, rz: 0.35 * olham, re: 1.2 * olham }, cabeca: { pitch: 0.1 * olham, yaw: -0.3 * olham },
      expr: { susto: susto, triste: 0.9 * olham, smile: 0 } });
    const P0 = u < 0.4 ? [3.4, 5.4, -2.6] : [6.9, 4.6, 3.2];
    orbe.mover((tt) => v3(P0[0] + Math.sin(tt * 0.9) * 0.15, P0[1] + Math.sin(tt * 1.3) * 0.1, P0[2]), t, { visivel: 1 });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // a porta e os pais de costas, no meio da sala
      { de: 0, fn: plano(THREE, [1.2, 3.0, 6.6], [1.6, 2.9, 6.0], [5.8, 2.0, -3.6], [6.0, 2.0, -3.8], 44) },
      // os rostos dos pais, tristes
      { de: 0.4, fn: plano(THREE, [4.4, 2.9, -2.6], [4.5, 2.85, -2.2], [5.5, 2.45, 1.0], [5.5, 2.45, 1.0], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
