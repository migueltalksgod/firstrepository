// "Lembra do vídeo do médico que tratou a menina com câncer?" -> quarto de hospital:
// o médico examina a menina (gorrinho), pais preocupados.
// [acao: cura] -> ela se levanta curada; pais, enfermeira e médico aplaudem e
// choram de alegria; balões e confete.
import { ceu, luzes, criar, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "hospital", nome: "Hospital: a menina curada", tipo: "acao" };
export function sons(m, c) { return m.cura ? [{ som: "brilho", t: m.cura + 0.4, vol: 0.4 }] : []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, ease, box } = kit;
  const root = new THREE.Group();
  const r = rng(808);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x9cc8ec, horizonte: 0xe8f4ff }));

  const q = new Batch({ radius: 0.04 });
  for (let x = -6; x <= 6; x++) for (let z = -4; z <= 6; z++) q.add(x, -0.25, z, 1, 0.5, 1, (x + z) % 2 ? 0xe8eef2 : 0xd8e2ea);
  for (let x = -6; x <= 6; x++) for (let y = 0; y < 6; y++) {
    const jan = x >= 1 && x <= 3 && y >= 2 && y <= 3;
    q.add(x, y + 0.5, -4.5, 1, 1, 1, jan ? 0xbfe4ff : y === 0 ? 0x9ab8c8 : jitter(0xdbeef0, r, 0.02));
  }
  for (let z = -4; z <= 6; z++) for (let y = 0; y < 6; y++) q.add(-6.5, y + 0.5, z, 1, 1, 1, y === 0 ? 0x9ab8c8 : jitter(0xd6eaee, r, 0.02));
  // cama hospitalar
  q.add(-1.2, 0.35, -2.2, 3.2, 0.2, 1.6, 0xb8c4cc);
  for (const [x, z] of [[-2.6, -2.9], [0.2, -2.9], [-2.6, -1.5], [0.2, -1.5]]) q.add(x, 0.15, z, 0.12, 0.3, 0.12, 0x8a9aa8);
  q.add(-1.2, 0.6, -2.2, 3.0, 0.3, 1.5, 0xffffff);
  q.add(-2.6, 0.9, -2.2, 0.15, 0.9, 1.6, 0xb8c4cc);
  q.add(-2.3, 0.85, -2.2, 0.6, 0.2, 1.0, 0xf6f6f6);
  // monitor e soro
  q.add(1.4, 0.8, -3.6, 0.3, 1.6, 0.3, 0x8a9aa8);
  q.add(1.4, 1.9, -3.5, 1.0, 0.7, 0.2, 0x2a3440);
  q.add(1.4, 1.9, -3.38, 0.8, 0.5, 0.05, 0x2a8a5a);
  q.add(-3.4, 1.2, -2.6, 0.1, 2.4, 0.1, 0x8a9aa8);
  q.add(-3.4, 2.3, -2.6, 0.3, 0.4, 0.15, 0xd8f0ff);
  root.add(q.build());
  // balões (aparecem na cura)
  const baloes = new THREE.Group();
  [0xe0605a, 0xf2c94a, 0x5a9ae0, 0x8ad86a, 0xf08ab8].forEach((c, i) => {
    const b = box(0.5, 0.6, 0.5, c, { radius: 0.2 });
    b.position.set(-4.5 + i * 0.45, 3.2 + (i % 2) * 0.4, -3.6 + (i % 3) * 0.2);
    const fio = box(0.02, 1.4, 0.02, 0xffffff, { radius: 0.005 });
    fio.position.set(b.position.x, b.position.y - 1.0, b.position.z);
    baloes.add(b, fio);
  });
  root.add(baloes);
  // confete
  const conf = new Batch({ radius: 0.005 });
  for (let i = 0; i < 120; i++) conf.add((r() - 0.5) * 8, r() * 5, -3 + r() * 6, 0.08, 0.02, 0.06, [0xe0605a, 0xf2c94a, 0x5a9ae0, 0x8ad86a, 0xf08ab8][i % 5], r() * 3);
  const confM = conf.build();
  root.add(confM);

  const menina = criar(THREE, kit, "paciente");
  const medico = criar(THREE, kit, "medico");
  const enf = criar(THREE, kit, "enfermeira");
  const pai = criar(THREE, kit, "pai");
  const mae = criar(THREE, kit, "mae2");
  root.add(menina.root, medico.root, enf.root, pai.root, mae.root);
  // prancheta do médico
  const prancheta = box(0.4, 0.55, 0.05, 0x8a5a34, { radius: 0.02 });
  root.add(prancheta);

  luzes(THREE, root, { ceuCor: 0xf4faff, chaoCor: 0xc8d4dc, hemi: 1.35, solCor: 0xfff6e8, sol: 2.0, pos: [3, 8, 8], area: 9 });

  let M = {};
  let C = { inicio: 0, fim: 10 };
  const palmas = (t, k, f = 12) => {
    const s = Math.abs(Math.sin(t * f));
    return { lx: -1.25 * k - 0.05, lz: 0.1 - k * (0.32 - 0.22 * s), le: 0, rx: -1.25 * k - 0.05, rz: -0.1 + k * (0.32 - 0.22 * s), re: 0 };
  };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tc = marcos?.cura ?? M.cura ?? C.inicio + (C.fim - C.inicio) * 0.5;
    const k = smooth(tc - 0.2, tc + 0.6, t); // curada
    const festa = smooth(tc + 0.5, tc + 1.2, t);

    // menina: sentada na cama -> desce e fica em pé, braços para cima
    const desce = ease.inOut(smooth(tc, tc + 1.0, t));
    if (desce < 0.5) {
      menina.root.position.set(-1.4, 0.72, -2.2);
      menina.root.rotation.y = 0.15;
      menina.pose(t, { sentado: true, lean: -0.35 * (1 - k), bracos: { lx: -0.1, lz: 0.1, le: 0, rx: -0.1, rz: -0.1, re: 0 }, expr: { triste: 0.4 * (1 - k), smile: 0.2 + 0.8 * k } });
    } else {
      menina.root.position.set(-1.0 + (desce - 0.5) * 0.6, Math.max(0, Math.sin(t * 6)) * 0.12 * festa, -0.6);
      menina.root.rotation.y = 0.1;
      menina.pose(t, { bracos: { lx: -0.1 - 2.7 * festa, lz: 0.2 + 0.3 * festa, le: 0, rx: -0.1 - 2.7 * festa, rz: -0.2 - 0.3 * festa, re: 0 }, expr: { smile: 1, aberta: 0.4 } });
    }
    // médico: examina com a prancheta; na cura, sorri e aplaude
    medico.root.position.set(0.9, 0, -0.9);
    medico.root.rotation.y = -1.0 - 0.6 * k;
    medico.pose(t, {
      bracos: festa > 0.3 ? palmas(t, festa) : { lx: -0.9, lz: 0.2, le: 0, rx: -0.15, rz: -0.12, re: 0 },
      cabeca: { pitch: 0.2 * (1 - k) },
      expr: { smile: 0.4 + 0.6 * k },
    });
    prancheta.visible = festa < 0.3;
    prancheta.position.copy(medico.bracos[0].segura.getWorldPosition(new THREE.Vector3()));
    prancheta.rotation.set(-0.6, -0.4, 0);
    // pais e enfermeira: preocupados -> aplaudem, choram de alegria
    const familia = (b, x, z, ry, sem) => {
      b.root.position.set(x, 0, z);
      b.root.rotation.y = ry;
      b.pose(t + sem, {
        bracos: festa > 0.2 ? palmas(t + sem * 0.3, festa, 11 + sem) : { lx: -0.6 * (1 - k), lz: -0.2, le: 0, rx: -0.6 * (1 - k), rz: 0.2, re: 0 },
        expr: { triste: 0.7 * (1 - k), smile: k, aberta: 0.3 * festa, lagrima: 0.7 * festa },
      });
    };
    familia(mae, -3.4, 0.4, 0.9, 1);
    familia(pai, -4.3, -0.6, 1.1, 2);
    familia(enf, 2.4, 0.6, -1.3, 3);
    baloes.visible = k > 0.02;
    baloes.position.y = (1 - k) * -3 + Math.sin(t * 1.2) * 0.1;
    confM.visible = festa > 0.05;
    confM.position.y = -((t - tc) * 0.8 % 5);
    return { miguel: { visivel: false } };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { cura: marcos?.cura ?? null };
    const tc = M.cura ?? inicio + (fim - inicio) * 0.5;
    const D1 = tc - inicio, D2 = fim - tc;
    return [
      { inicio, fim: inicio + D1 * 0.5, fn: plano(THREE, [3.6, 4.6, 7.6], [3.0, 4.2, 6.8], [-1.0, 1.4, -1.4], [-1.0, 1.5, -1.6], 44) },
      { inicio: inicio + D1 * 0.5, fim: tc, fn: plano(THREE, [2.2, 3.0, 4.2], [1.9, 2.9, 3.7], [-0.6, 1.7, -1.8], [-0.6, 1.8, -1.8], 40) },
      { inicio: tc, fim: tc + D2 * 0.45, fn: plano(THREE, [0.4, 2.6, 6.2], [0.3, 2.6, 5.4], [-0.9, 1.7, -0.8], [-0.8, 1.9, -0.6], 42) },
      { inicio: tc + D2 * 0.45, fim, fn: plano(THREE, [3.2, 4.0, 8.4], [2.6, 3.6, 7.6], [-1.4, 1.8, -0.6], [-1.4, 1.9, -0.6], 46) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
