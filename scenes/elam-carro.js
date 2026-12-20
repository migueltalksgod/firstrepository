// ELAM 08 "O farol" (20/dez/2026): a CONVERSA acontece no banco de trás do carro, à noite, com o PAI do Elam dirigindo.
// Cena de DIÁLOGO (câmeras de frente do Elam): o mundo passa (estrada, floresta, faixas, vaga-lumes), o carro balança de leve,
// o painel brilha, os faróis iluminam só um pedaço da estrada e, de vez em quando, a luz de um carro que vem na outra pista
// passa pelo rosto do Elam. Do começo até [acao: guarda] o Elam segura o caderninho "WHAT COULD GO WRONG" (pose parcial).
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { noite, carro, livro, ASSENTO_ELAM, MOTORISTA, VEL } from "./_elam-carro.js";
import { ESTILO_NOITE } from "./_elam-mundos.js";

export const perfil = { id: "elam-carro", nome: "Banco de trás do carro, à noite (o pai dirigindo)" };
// barulho baixinho do carro andando, o trecho inteiro
export function sons(m, c) { const l = []; for (let t = c.inicio; t < c.fim; t += 14) l.push({ som: "carro-dentro", t, vol: 0.2 }); return l; }

// mãos do Elam segurando o caderno (pose medida com tools/elam-maos.mjs)
const BR_LIVRO = { lx: -0.95, lz: -0.3, le: 0.25, rx: -0.95, rz: 0.3, re: 0.25, soUm: 1 };
const LIVRO_POS = [0, 2.05, -0.62];

export function construir(THREE, kit) {
  const { rb, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mundo = noite(THREE, kit, root);
  const C = carro(THREE, kit, { semFrente: true });
  const carroG = new THREE.Group(); carroG.add(C.root); root.add(carroG);
  // o pai dirigindo
  const pai = criar(THREE, kit, "papaiElam");
  pai.root.position.set(...MOTORISTA); carroG.add(pai.root);
  // o caderninho
  const L = livro(THREE);
  const cad = new THREE.Group();
  const capa = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.82, 0.06), [
    new THREE.MeshStandardMaterial({ color: 0xc8452e }), new THREE.MeshStandardMaterial({ color: 0xc8452e }),
    new THREE.MeshStandardMaterial({ color: 0xfff6e8 }), new THREE.MeshStandardMaterial({ color: 0xfff6e8 }),
    new THREE.MeshStandardMaterial({ map: L.capaTex, roughness: 0.7 }), new THREE.MeshStandardMaterial({ color: 0xa8382a })]);
  cad.add(capa); cad.position.set(...LIVRO_POS); cad.rotation.x = -0.55; carroG.add(cad);

  // luzes: luar azul, painel, um preenchimento quente no rosto do Elam, luz de carro passando
  root.add(new THREE.HemisphereLight(0x7a8ac8, 0x2a2a34, 1.05));
  const luar = new THREE.DirectionalLight(0x9ab0ff, 1.0); luar.position.set(-30, 40, 40); root.add(luar);
  const painelLuz = new THREE.PointLight(0x5ab0ff, 2.2, 7, 1.5); painelLuz.position.set(0, 2.9, 2.3); carroG.add(painelLuz);
  const rosto = new THREE.PointLight(0xffd8b0, 9, 10, 1.3); rosto.position.set(0.5, 3.9, 1.4); carroG.add(rosto); // luz de teto quente no rosto
  const frenteLuz = new THREE.PointLight(0xc8d8ff, 4, 12, 1.4); frenteLuz.position.set(-0.6, 3.2, 4.5); carroG.add(frenteLuz);
  const contra = new THREE.PointLight(0x8aa8ff, 2.0, 7, 1.5); contra.position.set(-1.5, 4.2, -3.4); carroG.add(contra);
  const passa = new THREE.PointLight(0xfff2d0, 0, 14, 1.2); root.add(passa);

  let M = {};
  function atualizar(t, o = {}) {
    if (o.marcos) M = o.marcos;
    mundo.atualizar(t);
    // o carro balança de leve (estrada) e as rodas giram
    carroG.position.y = Math.sin(t * 7.3) * 0.015 + Math.sin(t * 2.1) * 0.02;
    carroG.rotation.z = Math.sin(t * 1.7) * 0.006;
    C.rodas.forEach((w) => (w.rotation.x = t * VEL / 1.1));
    // pai dirigindo: mãos no volante, olhando a estrada; às vezes olha o retrovisor (o filho)
    const espia = Math.max(0, Math.sin(t * 0.31 - 1.2)) ** 6;
    const curva = Math.sin(t * 0.45) * 0.06;
    pai.pose(t, { sentado: true, lean: 0.05, bracos: { lx: -1.15, lz: -0.05 + curva, le: 0.35, rx: -1.15, rz: 0.05 + curva, re: 0.35 },
      cabeca: { pitch: -0.05 - 0.12 * espia, yaw: 0.25 * espia }, expr: { smile: 0.35 + 0.2 * espia } });
    if (C.volante) C.volante.rotation.z = curva * 2;
    // luz de um carro vindo na outra pista: varre o interior a cada ~11 s
    const ciclo = (t % 11) / 11;
    passa.intensity = ciclo > 0.8 ? 14 * Math.sin(((ciclo - 0.8) / 0.2) * Math.PI) : 0;
    passa.position.set(-6, 2.2, 40 - (ciclo - 0.8) * 5 * 60);
    painelLuz.intensity = 2.0 + Math.sin(t * 3.1) * 0.15;
    // o caderninho: do começo até "guarda" ele segura na frente do peito; depois fica no colo
    const tL = M.livro ?? -1e9, tG = M.guarda ?? 1e9;
    const seg = kit.smooth(tL - 0.3, tL + 0.3, t) * (1 - kit.smooth(tG - 0.2, tG + 0.5, t));
    cad.visible = true;
    cad.position.set(LIVRO_POS[0], kit.lerp ? kit.lerp(1.25, LIVRO_POS[1], seg) : 1.25 + (LIVRO_POS[1] - 1.25) * seg, -0.95 + (LIVRO_POS[2] + 0.95) * seg);
    cad.rotation.x = -1.45 + (-0.55 + 1.45) * seg;
    const resp = Math.sin(t * 1.7) * 0.02;
    const pose = seg > 0.01 ? { bracos: Object.fromEntries(Object.entries(BR_LIVRO).map(([k, v]) => [k, k === "soUm" ? v : (k[1] === "x" ? -0.12 : k[1] === "z" ? (k[0] === "l" ? 0.12 : -0.12) : 0) + (v - (k[1] === "x" ? -0.12 : k[1] === "z" ? (k[0] === "l" ? 0.12 : -0.12) : 0)) * seg])), lean: 0.04 + resp } : null;
    return pose ? { miguel: { pose, olhar: { yaw: 0, pitch: 0.3 }, olharPeso: 0.35 * seg } } : null;
  }
  atualizar(0);

  const V = (x, y, z) => () => v3(x, y, z);
  return {
    root, atualizar,
    ancoras: { assento: V(...ASSENTO_ELAM), ceu: V(-3, 9, 12), centro: V(0, 2, 0), estrela: V(0, 2.6, 3), lanterna: V(0, 2.6, 3) },
    lugares: { principal: { pos: ASSENTO_ELAM, rotY: 0 } },
    nevoa: { cor: 0x0c1226, densidade: 0.012 },
    estilo: ESTILO_NOITE,
    exposicao: 1.1,
  };
}
