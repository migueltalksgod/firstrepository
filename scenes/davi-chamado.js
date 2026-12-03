// Ep13: "Ele nem tinha sido chamado ainda, porque as pessoas viam só um menino fraco que cuidava de ovelhas.
// Mas Eu o conhecia e sabia quem ele era."
// Na frente da casa de Jessé: os irmãos esperam; Davi chega correndo do campo com o cajado.
// Os irmãos cruzam os braços e dão de ombros; Samuel sorri, vai até ele e derrama o óleo do chifre
// na cabeça do menino — faíscas douradas caem sobre ele e Davi sorri.
import { montarFazenda, criar, plano } from "./_fazenda.js";
import { planosProporcionais } from "../engine/lib/cenario.js";
import { chifre } from "./samuel-irmaos.js";
import { cajado } from "./davi-pastor.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "davi-chamado", nome: "Davi é ungido", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.68, vol: 0.35 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const F = montarFazenda(THREE, kit, { tarde: true });
  const root = F.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const samuel = criar(THREE, kit, "elias");
  const davi = criar(THREE, kit, "davi");
  const irmaos = ["eliabe", "irmao2", "irmao3"].map((n) => criar(THREE, kit, n));
  root.add(samuel.root, davi.root, ...irmaos.map((b) => b.root));
  const horn = chifre(THREE, kit); root.add(horn);
  const caj = cajado(THREE, kit); root.add(caj);
  const tex = textoGlow(THREE, "rgba(255,250,220,1)", "rgba(255,200,80,0.55)");
  const faiscas = [];
  for (let i = 0; i < 22; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); root.add(s); faiscas.push({ s, a: i * 2.4, r: 0.2 + (i % 5) * 0.12, v: 0.6 + (i % 3) * 0.3 }); }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); root.add(halo);
  const X = [2.2, 4.0, 5.8], Z = 4.2;
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // Davi vem correndo do campo (esquerda) até a frente de Samuel
    const vem = ease.out(smooth(0.0, 0.36, u));
    const dx = -9 + vem * 8.6, dz = 7.5 - vem * 1.3;
    davi.root.position.set(dx, 0, dz);
    davi.root.rotation.y = vem < 0.98 ? Math.PI / 2 - 0.1 : 0.5;
    const unge = smooth(0.55, 0.68, u) * (1 - smooth(0.86, 0.94, u));
    const brilho = smooth(0.62, 0.8, u);
    davi.pose(t, {
      andar: vem < 0.98 ? 1.3 : 0, fase: vem * 9,
      bracos: { lx: -0.2, lz: 0.12, le: 0.5, rx: -0.2, rz: -0.12, re: 0 },
      cabeca: { pitch: 0.25 * unge - 0.1 * brilho },
      expr: { smile: 0.6 + 0.4 * brilho, fechados: unge * 0.8 },
    });
    caj.position.copy(davi.root.position).add(v3(0.5, 0, 0.3)); caj.rotation.set(0, 0, vem < 0.98 ? -0.3 : -0.08);
    // Samuel: espera, sorri ao vê-lo, vai até ele e unge
    const vai = ease.inOut(smooth(0.38, 0.55, u));
    samuel.root.position.set(1.6 - vai * 0.6, 0, 6.2 + vai * 0.0);
    samuel.root.rotation.y = -Math.PI / 2 - 0.3;
    samuel.pose(t, {
      andar: vai > 0.02 && vai < 0.98 ? 1 : 0, fase: vai * 3,
      bracos: { lx: -0.25, lz: 0.1, le: 0, rx: -0.5 - 2.0 * unge, rz: -0.1, re: 0.2 },
      cabeca: { pitch: 0.3 * unge }, expr: { smile: 0.4 + 0.5 * smooth(0.25, 0.4, u) },
    });
    const ms = samuel.root.position.clone().add(v3(-0.55, 1.9 + 1.25 * unge, 0.35));
    horn.position.copy(ms); horn.rotation.set(0, 0, 1.2 + 1.4 * unge);
    // faíscas douradas caindo sobre a cabeça do Davi
    const cab = davi.ancoras.cabeca();
    faiscas.forEach((f, i) => {
      const k = ((t * f.v + i * 0.13) % 1);
      f.s.position.set(cab.x + Math.cos(f.a + t) * f.r, cab.y + 0.9 - k * 1.6, cab.z + Math.sin(f.a + t) * f.r);
      f.s.scale.setScalar(0.16 * brilho * (1 - k * 0.5)); f.s.material.opacity = brilho;
    });
    halo.position.copy(cab); halo.scale.setScalar(2.8 * brilho); halo.material.opacity = 0.5 * brilho;
    // irmãos: braços cruzados no começo ("só um menino"), depois surpresos
    const surpresa = smooth(0.65, 0.78, u);
    irmaos.forEach((b, i) => {
      b.root.position.set(X[i], 0, Z); b.root.rotation.y = -0.6;
      b.pose(t, {
        bracos: surpresa < 0.5 ? { lx: -1.2, lz: -0.6, le: 1.4, rx: -1.2, rz: 0.6, re: 1.4 } : { lx: -0.3, lz: 0.4, le: 0, rx: -0.3, rz: -0.4, re: 0 },
        cabeca: { yaw: -0.3, pitch: 0.05 },
        expr: { smile: 0.2 * (1 - surpresa), susto: surpresa, aberta: 0.2 * surpresa },
      });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // Davi chegando correndo do campo, os irmãos de braços cruzados
      { de: 0, fn: plano(THREE, [-1.5, 4.0, 19], [-1.0, 3.6, 16.5], [-2.0, 1.8, 5.5], [0.5, 1.9, 5.5], 44) },
      // a unção: Samuel derrama o óleo, faíscas douradas
      { de: 0.5, fn: plano(THREE, [-5.2, 2.6, 12.0], [-4.7, 2.6, 11.2], [0.1, 2.4, 6.2], [0.1, 2.5, 6.2], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
