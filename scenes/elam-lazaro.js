// ELAM 11: Jesus chora no túmulo do amigo (João 11:35) — sabendo que logo o traria de volta. Fim de tarde, colina de pedra,
// a gruta com a pedra redonda; dois amigos de luto ao lado. [acao: chora] = a câmera chega no rosto dEle, com lágrimas.
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { ceuGrad, matTex, luzDia, passaros, ESTILO_DIA } from "./_elam-mundos.js";
import { particulas } from "./_elam11.js";
export const perfil = { id: "elam-lazaro", nome: "Jesus chora no túmulo do amigo", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z); const r = kit.rng(1135);
  ceuGrad(THREE, root, [1.0, 0.78, 0.56], [0.52, 0.62, 0.86]);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matTex(THREE, "areia", [30, 30], { corTex: "#c8a878" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  // a colina de pedra com a gruta e a pedra redonda
  const pedraM = matTex(THREE, "pedra", [3, 3], { corTex: "#b8a68a" });
  const colina = new THREE.Mesh(new THREE.SphereGeometry(7, 32, 20), pedraM); colina.scale.set(1.4, 0.75, 0.9); colina.position.set(0.5, 0, -9); colina.castShadow = colina.receiveShadow = true; root.add(colina);
  const gruta = new THREE.Mesh(new THREE.CircleGeometry(1.5, 28), new THREE.MeshBasicMaterial({ color: 0x1a120c })); gruta.position.set(0.5, 1.5, -2.9); root.add(gruta);
  const roda = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.5, 32), pedraM); roda.rotation.x = Math.PI / 2; roda.position.set(2.6, 1.75, -2.75); roda.castShadow = true; root.add(roda);
  for (let i = 0; i < 18; i++) root.add(em(bola(0.3 + r() * 0.6, 0.2 + r() * 0.4, 0.3 + r() * 0.6, [0xa8987a, 0x988a6e][i % 2]), (r() - 0.5) * 22, 0.1, -1 - r() * 10));
  for (const [x, z] of [[-7, -6], [8, -5], [-10, -12]]) { root.add(em(cil(0.25, 0.35, 3.2, 0x6a5a40), x, 1.6, z)); root.add(em(bola(1.4, 1.1, 1.4, 0x6a8a4a), x, 3.6, z)); }
  const jesus = criar(THREE, kit, "jesusElam"); root.add(jesus.root);
  const a = criar(THREE, kit, "discipuloB"); root.add(a.root); const b = criar(THREE, kit, "discipuloC"); root.add(b.root);
  // a irmã do amigo (Maria), de manto, vem chorando até Jesus
  const maria = criar(THREE, kit, "mamaeElam", { cabelo: { estilo: "longo", cor: [0x3a2618] }, roupa: { tunica: true, tronco: 0x6a7ab0, faixa: 0xd8c8a8, calca: 0x6a7ab0, sapato: 0x7a5a3a } }); root.add(maria.root);
  const poeira = particulas(THREE, kit, root, { n: 40, cor: "rgba(255,236,200,1)", centro: [0, 1.8, 0], raio: [6, 1.6, 3], tam: 0.05, semente: 35 });
  luzDia(THREE, root, { sol: 2.2, hemi: 1.0, pos: [8, 9, 10] });
  const rosto = new THREE.PointLight(0xffd8b0, 4, 10, 1.4); rosto.position.set(-1.5, 4.0, 3.5); root.add(rosto);
  const ps = passaros(THREE, kit, root, { n: 4, y: 11, z: -24, dur: 16 });
  let C0 = { inicio: 0, fim: 8 }, M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    ps.atualizar?.(t);
    const tc = M.chora ?? C0.inicio + 2, ch = kit.smooth(tc - 0.5, tc + 0.8, t);
    // Jesus chega andando até o túmulo, para, olha a pedra; em "wept" leva a mão ao rosto e os ombros tremem no choro
    const tt = t - C0.inicio, anda = kit.clamp01(tt / 2.8), andaE = anda * anda * (3 - 2 * anda);
    jesus.root.position.set(-3.4 + 2.8 * andaE, 0, 2.2 - 1.6 * andaE); jesus.root.rotation.y = -0.45 + 0.25 * (1 - andaE);
    const soluco = Math.max(0, Math.sin(t * 9)) * 0.05 * ch;
    jesus.pose(t, { andar: anda < 1 ? 1 : 0, fase: t * 2, lean: 0.08 + 0.12 * ch + soluco, bracos: { lx: -0.2 - 1.9 * ch, lz: 0.1 + 0.15 * ch, le: 1.9 * ch, rx: -0.15 - 0.2 * ch, rz: -0.08, re: 0.3 * ch }, cabeca: { pitch: 0.12 + 0.1 * ch + soluco, yaw: 0.1 - 0.2 * ch }, expr: { triste: 0.6 + 0.4 * ch, lagrima: ch, smile: 0, fechados: 0.5 * ch } });
    const mv = kit.clamp01((tt - 1.2) / 3.0), mvE = mv * mv * (3 - 2 * mv);
    maria.root.position.set(3.8 - 2.6 * mvE, 0, 3.0 - 1.2 * mvE); maria.root.rotation.y = -1.2 + 0.4 * mvE;
    maria.pose(t + 3, { andar: mv > 0 && mv < 1 ? 1 : 0, fase: t * 2, lean: 0.15, bracos: { lx: -0.5 - 0.6 * mvE, lz: 0.05, le: 1.4, rx: -0.5, rz: -0.05, re: 1.4 }, cabeca: { pitch: 0.3, yaw: -0.2 }, expr: { triste: 0.9, lagrima: 0.8 } });
    poeira.atualizar(t, 0.6);
    a.root.position.set(2.0, 0, 1.6); a.root.rotation.y = -0.5; a.pose(t, { lean: 0.1 + Math.sin(t * 0.8) * 0.04, bracos: { lx: -0.3, lz: 0.05, le: 0.9, rx: -0.3, rz: -0.05, re: 0.9 }, cabeca: { pitch: 0.3, yaw: 0 }, expr: { triste: 0.8 } });
    b.root.position.set(3.4, 0, 0.7); b.root.rotation.y = -0.7; b.pose(t + 1, { lean: 0.05, bracos: { lx: 0, lz: 0.05, le: 0.2, rx: -0.6 - 0.4 * ch, rz: -0.1, re: 1.3 + 0.3 * Math.sin(t * 1.2) }, cabeca: { pitch: 0.25, yaw: 0 }, expr: { triste: 0.7 } });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(m || {}) }; const tc = M.chora && M.chora < fim ? M.chora : inicio + (fim - inicio) * 0.4;
    return [
      { inicio, fim: tc - 0.1, fn: (tt, u) => ({ pos: v3(-5.5 + 1.6 * u, 3.4, 11.5 - 1.6 * u), alvo: v3(-0.6 + 0.8 * u, 2.4, -0.6), fov: 44 }) },      // o túmulo e Jesus diante dele
      { inicio: tc - 0.1, fim, fn: (tt, u) => ({ pos: v3(-4.2 + 0.9 * u, 3.9 - 0.2 * u, 7.6 - 1.2 * u), alvo: v3(-0.6, 3.3, 0.6), fov: 42 }) },     // o rosto dEle, chorando (plano médio)
    ].filter((p) => p.fim > p.inicio + 0.2);
  }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf0d8b8, densidade: 0.006 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
