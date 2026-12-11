// en22 (parte 8): "…every morning, she reaches out… and finds a full glass."
// O que a MÃE vê (pedido do usuário, 11/dez/2026): a câmera é o olhar dela, deitada na cama, de manhã.
// O Miguel entra pela porta num trotezinho com o copo cheio, para do lado da cama, ergue o copo pra ela
// e OLHA PRA CÂMERA (pra mãe) com um sorriso pequeno. Depois a cena corta pros braços (d-maos).
import { criar } from "../engine/lib/cenario.js";
import { montarQuartoMae } from "./d-quarto-mae.js";

export const perfil = { id: "d-pov", nome: "O que a mãe vê", tipo: "acao" };
export function sons(m, c) { return [{ som: "passaro", t: c.inicio + 0.2, vol: 0.1 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "comovido" }]; }

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const Q = montarQuartoMae(THREE, kit, { dia: true });
  const E = 1.7, root = new THREE.Group(); Q.root.scale.setScalar(E); root.add(Q.root);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  Q.lua.color.set(0xffc880); Q.lua.intensity = 2.8; Q.lua.position.set(3, 5, -1);
  const sol = new THREE.PointLight(0xffd8a0, 7, 14, 1.4); sol.position.set(1.6, 3.6, -3.6); Q.root.add(sol);
  const frente = new THREE.PointLight(0xffe0b8, 4, 10, 1.5); frente.position.set(0.4, 3.0, -1.6); Q.root.add(frente); // luz no rosto dele
  Q.copo.visible = false;
  const copo = Q.copo.clone(); copo.visible = true; Q.root.add(copo);
  const mig = criar(THREE, kit, "miguelPe"); Q.root.add(mig.root); mig.root.scale.setScalar(1.3 / E);
  const PORTA = v3(-3.9, 0, 1.8), LADO = v3(-1.9, 0, -0.7), OLHO = v3(1.45, 2.3, -3.0);
  const rotPara = (de, para) => Math.atan2(para.x - de.x, para.z - de.z);

  let C = { inicio: 0, fim: 4.6 }; const SEGS = [];
  const estado = (t) => {
    const s = t - C.inicio, D = Math.max(2.5, C.fim - C.inicio);
    const vai = smooth(0.0, 0.5 * D, s), ergue = smooth(0.6 * D, 0.78 * D, s), olha = smooth(0.55 * D, 0.7 * D, s);
    const pos = PORTA.clone().lerp(LADO, vai);
    return { s, D, vai, ergue, olha, pos };
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((x) => Math.abs(x.inicio - inicio) < 0.01) || { ...C, inicio };
    const { s, D, vai, ergue, olha, pos } = estado(t);
    mig.root.position.copy(pos);
    const andando = vai > 0.01 && vai < 0.99;
    const rAnda = rotPara(PORTA, LADO), rOlha = rotPara(pos, OLHO);
    mig.root.rotation.y = rAnda + (rOlha - rAnda) * smooth(0.45 * D, 0.6 * D, s);
    // chegou do lado da cama: um "boing" rápido (parada de lado)
    const para = Math.exp(-Math.pow((s - 0.52 * D) / 0.12, 2));
    mig.pose(t, { andar: andando ? 1 : 0, fase: t * 3.4, vivo: true, squash: -0.05 * para,
      bracos: { lx: -0.6 - 0.95 * ergue, lz: 0.12 - 0.42 * ergue, le: 0.7 * (1 - ergue), rx: -0.6 - 0.95 * ergue, rz: -0.12 + 0.42 * ergue, re: 0.7 * (1 - ergue) },
      cabeca: { yaw: 0, pitch: -0.12 * olha }, expr: { smile: 0.15 + 0.45 * olha, triste: 0.2 * (1 - olha), brilho: olha } });
    // o copo nas duas mãos, na frente do peito; sobe quando ele oferece
    const f = v3(Math.sin(mig.root.rotation.y), 0, Math.cos(mig.root.rotation.y));
    copo.position.copy(pos).addScaledVector(f, 0.42 + 0.3 * ergue).add(v3(0, 1.08 + 0.3 * ergue, 0));
    Q.cortE.rotation.z = Math.sin(t * 1.3) * 0.04; Q.cortD.rotation.z = -Math.sin(t * 1.1 + 1) * 0.04;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    // o olhar da mãe: deitada, a cabeça no travesseiro; respira e acompanha o filho entrando
    return [{ inicio, fim, fn: (t) => {
      const { pos, ergue } = estado(t);
      const resp = Math.sin(t * 1.6) * 0.03;
      const cam = OLHO.clone().add(v3(Math.sin(t * 0.7) * 0.03, resp - 0.1 * ergue, 0)).multiplyScalar(E);
      const alvo = pos.clone().add(v3(0, 1.75 + 0.1 * ergue, 0)).multiplyScalar(E);
      return { pos: cam, alvo, fov: 48 - 3 * ergue };
    } }];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { abertura: 0.004, max: 0.012 }, quente: 0.5 } };
}
