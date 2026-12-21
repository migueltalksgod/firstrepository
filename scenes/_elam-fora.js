// ELAM 08 "O farol": o CARRO visto de FORA, na estrada da floresta à noite.
//   "partida": 2,2 s de abertura — o carro parado no acostamento; o motor liga (lanternas e faróis acendem, o carro treme)
//              e sai uma baforada de fumaça do escapamento
//   "estrada": vista de cima — o carro andando; o farol ilumina só um pedaço da estrada, o resto é escuro
//   "final"  : o Elam feliz e emocionado olhando pela janela; a câmera se afasta, sobe acima da floresta e mostra a lua e as estrelas
import { pecas } from "./_redondo.js";
import { noite, carro, VEL } from "./_elam-carro.js";
import { ESTILO_NOITE } from "./_elam-mundos.js";

export function fora(THREE, kit, modo) {
  const { bola } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mundo = noite(THREE, kit, root, { arvores: 160, semente: modo === "final" ? 11 : 7 });
  const C = carro(THREE, kit, { interior: modo === "final" });
  const carroG = new THREE.Group(); carroG.add(C.root); root.add(carroG);
  if (modo === "partida") carroG.position.set(0, 0, 0);
  // fumaça do escapamento (bolinhas que crescem, sobem e somem)
  const fumaca = [];
  const fMat = () => new THREE.MeshStandardMaterial({ color: 0x7a7a84, emissive: 0x2a2a30, transparent: true, opacity: 0, roughness: 1, depthWrite: false }); // fumaça PRETA (cinza-escura pra aparecer na noite)
  for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.35, 14, 10), fMat()); root.add(b); fumaca.push(b); }
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x2a3a30, modo === "final" ? 1.8 : modo === "partida" ? 1.2 : 1.0));
  const luar = new THREE.DirectionalLight(0xaabfff, 2.2); luar.position.set(-30, 40, 30); root.add(luar);
  const traseira = new THREE.PointLight(0xff3a3a, 0, 6, 1.6); traseira.position.set(0, 1.8, -6.6);
  const luzEsc = new THREE.PointLight(0xc8d0ff, modo === "partida" ? 6 : 0, 6, 1.4); luzEsc.position.set(3.2, 2.2, -8.5); root.add(luzEsc); // ilumina o escapamento e a fumaça carroG.add(traseira);
  const rostoLuz = new THREE.PointLight(0xffd8b0, 0, 8, 1.5); rostoLuz.position.set(-4.5, 3.6, -1.2); root.add(rostoLuz);
  let C0 = { inicio: 0, fim: 3 };

  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tl = t - C0.inicio;
    let liga = 1, vel = VEL;
    if (modo === "partida") {
      liga = kit.smooth(0.0, 0.18, tl); vel = 0;
      const treme = Math.sin(tl * 70) * 0.04 * Math.max(0.25, 1 - tl / 1.2);
      carroG.position.y = treme;
    } else {
      carroG.position.y = Math.sin(t * 7.3) * 0.015;
      C.rodas.forEach((w) => (w.rotation.x = t * VEL / 1.1));
    }
    C.farois.forEach((f) => (f.intensity = 900 * liga));
    traseira.intensity = 3 * liga;
    mundo.atualizar(modo === "partida" ? 0 : t, { vel });
    // baforada de fumaça
    fumaca.forEach((b, i) => {
      const k = tl + 0.15 - i * 0.06;
      const vis = modo === "partida" && k > 0;
      const u = Math.max(0, k) / 1.1;
      // (v2) sai pelo ESCAPAMENTO (traseira, lado direito) em baforadas escuras que crescem, vão pra trás e sobem
      b.position.set(1.9 + Math.sin(i * 2.3) * 0.5 * u, 0.6 + u * 1.6 + u * u * 0.8, -6.25 - u * 2.6 - (i % 3) * 0.12);
      b.scale.setScalar(0.22 + u * 1.3);
      b.material.opacity = vis ? Math.max(0, 0.85 * (1 - u)) : 0;
    });
    let elam = { visivel: false };
    if (modo === "final") {
      // o Elam no banco de trás do lado esquerdo, virado pra janela, sorrindo e emocionado
      rostoLuz.intensity = 5;
      elam = { visivel: true, pos: v3(-1.45, 1.0 + carroG.position.y, -1.7), rot: [0, -1.05, 0],
        pose: { bracos: { lx: -0.9, lz: 0.2, le: 0.6, rx: -0.25, rz: -0.12, re: 0.2, soUm: 1 }, lean: 0.12 },
        olhar: { yaw: 0.1 + Math.sin(t * 0.4) * 0.05, pitch: -0.32 } };
    }
    return { miguel: elam };
  }
  const P = (p0, p1, a0, a1, fov) => (tt, u) => ({ pos: v3(...p0).lerp(v3(...p1), u), alvo: v3(...a0).lerp(v3(...a1), u), fov });
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim };
    if (modo === "partida") return [{ inicio, fim, fn: P([4.2, 1.0, -10.0], [3.5, 0.9, -9.0], [1.6, 0.9, -6.6], [1.7, 0.95, -6.8], 46) }]; // (v2) o ESCAPAMENTO de perto: traseira do carro vermelho, lanternas acendendo, fumaça escura saindo
    if (modo === "estrada") {
      const m = inicio + (fim - inicio) * 0.5;
      return [
        { inicio, fim: m, fn: P([0, 30, -14], [0, 28, -9], [0, 0, 14], [0, 0, 17], 50) },          // de cima e de trás: o cone de luz e a escuridão à frente
        { inicio: m, fim, fn: P([10, 7, 9], [8, 6.5, 14], [0, 1, 20], [0, 1, 26], 46) },          // de lado, rente: a luz acaba e o resto é breu
      ];
    }
    // final: perto da janela (o rosto do Elam) -> afasta e sobe acima da floresta, lua e estrelas
    const k1 = inicio + Math.min(2.6, (fim - inicio) * 0.35);
    return [
      { inicio, fim: k1, fn: P([-8.4, 3.5, 1.6], [-7.8, 3.6, 1.0], [-1.7, 3.2, -1.6], [-1.7, 3.25, -1.65], 38) },
      { inicio: k1, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(-7.8 - 34 * e, 3.6 + 20 * e, 1.0 - 30 * e), alvo: v3(-1.7 - 60 * e, 3.2 + 62 * e, -1.6 + 200 * e), fov: 38 + 20 * e }; } },
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: modo === "final" ? 0x2a3468 : 0x0a1024, densidade: modo === "estrada" ? 0.018 : 0.008 }, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
