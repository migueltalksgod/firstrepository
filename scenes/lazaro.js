// Jesus chama Lázaro para fora do túmulo (João 11). Pedra rola, Lázaro sai,
// Marta e Maria se alegram. Coreografia proporcional à duração da fala.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "lazaro", nome: "Lázaro sai do túmulo", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) {
  return [{ som: "queda", t: fr(c, 0.22), vol: 0.35 }, { som: "brilho", t: fr(c, 0.5), vol: 0.3 }];
}
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(55);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6aa6e8, horizonte: 0xf6e2c0 }));
  root.add(chao(kit, { de: -16, ate: 16, deZ: -12, ateZ: 12, s: 1, f: (x, z, rr) => (rr() < 0.15 ? 0xbfa47a : z < -5 ? 0xc8b088 : 0xd4bc90) }));

  // encosta de pedra com o túmulo
  const pedra = new Batch({ radius: 0.05 });
  for (let x = -12; x <= 12; x++)
    for (let y = 0; y < 7; y++)
      for (let z = -11; z <= -7; z++) {
        const alt = 5 + Math.round(Math.sin(x * 0.5) * 1.2 + (12 - Math.abs(x)) * 0.12);
        if (y >= alt - (z + 11) * 0.6) continue;
        const abertura = Math.abs(x) <= 1 && y < 3 && z >= -8;
        if (abertura) continue;
        pedra.add(x, y + 0.5, z, 1, 1, 1, jitter(y > 3 ? 0xb8a07a : 0xa89070, r, 0.08));
      }
  // escuro dentro do túmulo
  pedra.add(0, 1.5, -8.6, 3, 3, 0.4, 0x1a1410);
  // arbustos e oliveiras
  for (let i = 0; i < 12; i++) {
    const x = -14 + r() * 28, z = -6 + r() * 4;
    if (Math.abs(x) < 4) continue;
    pedra.add(x, 0.4, z, 0.9, 0.8, 0.9, jitter(0x6a8a4a, r, 0.1));
  }
  root.add(pedra.build());

  // a pedra redonda que fecha o túmulo
  const roda = new THREE.Group();
  const disco = new Batch({ radius: 0.05 });
  for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) if (Math.hypot(a, b) <= 4.2) disco.add(a * 0.36, b * 0.36, 0, 0.36, 0.36, 0.6, jitter(0x9a8a72, r, 0.06));
  roda.add(disco.build());
  roda.position.set(0, 1.55, -6.6);
  root.add(roda);

  const jesus = criar(THREE, kit, "jesus");
  const lazaro = criar(THREE, kit, "lazaro");
  const marta = criar(THREE, kit, "marta");
  const maria = criar(THREE, kit, "maria");
  const homem = criar(THREE, kit, "adao", { semente: 41 });
  root.add(jesus.root, lazaro.root, marta.root, maria.root, homem.root);

  const L = luzes(THREE, root, { ceuCor: 0xfff2dc, chaoCor: 0x8a7a5a, hemi: 1.25, solCor: 0xffe8c8, sol: 2.4, pos: [-4, 10, 10], area: 14 });

  let C = { inicio: 0, fim: 8 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const D = Math.max(0.5, C.fim - C.inicio);
    const u = clamp01((t - C.inicio) / D);
    const rola = ease.inOut(smooth(0.14, 0.34, u));
    roda.position.x = rola * 3.1;
    roda.rotation.z = -rola * 3.1 / 1.5;
    const chama = smooth(0.32, 0.4, u) * (1 - smooth(0.78, 0.86, u));
    const sai = ease.inOut(smooth(0.42, 0.72, u));
    const alegria = smooth(0.6, 0.72, u);

    jesus.root.position.set(0.9, 0, 1.6);
    jesus.root.rotation.y = Math.PI - 0.12;
    jesus.pose(t, {
      bracos: { lx: -0.05, lz: 0.12, le: 0, rx: -1.45 * chama - 0.05, rz: -0.12, re: 0 },
      cabeca: { pitch: 0.05 },
      expr: { smile: 0.4 + 0.5 * alegria },
    });
    lazaro.root.position.set(0, 0, -8.0 + sai * 4.4);
    lazaro.root.rotation.y = 0;
    lazaro.pose(t, {
      andar: sai > 0.01 && sai < 0.99 ? 0.6 : 0, fase: t * 0.8,
      bracos: { lx: -0.2 - 0.9 * alegria, lz: 0.2, le: 0, rx: -0.2 - 0.9 * alegria, rz: -0.2, re: 0 },
      expr: { susto: 0.6 * (1 - alegria), smile: 0.2 + 0.8 * alegria },
    });
    const festa = (b, x, z, ry, fase) => {
      b.root.position.set(x, Math.max(0, Math.sin(t * 7 + fase)) * 0.12 * alegria, z);
      b.root.rotation.y = ry;
      b.pose(t, {
        bracos: { lx: -0.1 - 2.6 * alegria, lz: 0.2 + 0.3 * alegria, le: 0, rx: -0.1 - 2.6 * alegria, rz: -0.2 - 0.3 * alegria, re: 0 },
        expr: { susto: smooth(0.42, 0.5, u) * (1 - alegria), smile: alegria, aberta: 0.3 * alegria, triste: 0.6 * (1 - smooth(0.3, 0.45, u)) },
      });
    };
    festa(marta, -3.3, 0.6, Math.PI + 0.5, 0);
    festa(maria, -4.4, 1.7, Math.PI + 0.6, 1);
    festa(homem, 3.2, 1.6, Math.PI - 0.5, 2);
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // 1. aberto: as pessoas diante do túmulo fechado
      { de: 0, fn: plano(THREE, [5.5, 5.2, 13], [4.5, 4.4, 11.5], [0, 2.2, -4], [0, 2.2, -4.5], 44) },
      // 2. Jesus chama (de frente, perto)
      { de: 0.3, fn: plano(THREE, [-3.2, 3.8, -3.4], [-2.8, 3.7, -2.8], [0.9, 2.9, 1.6], [0.9, 2.9, 1.6], 40) },
      // 3. Lázaro sai do túmulo
      { de: 0.44, fn: plano(THREE, [5.0, 3.3, -0.6], [4.6, 3.2, -1.0], [0, 2.4, -6], [0, 2.6, -4.6], 42) },
      // 4. alegria: Marta, Maria e Lázaro
      { de: 0.72, fn: plano(THREE, [-5.8, 3.6, 1.3], [-5.2, 3.5, 0.9], [0, 2.3, -3.6], [0, 2.4, -3.6], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
