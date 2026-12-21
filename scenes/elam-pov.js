// ELAM 08 "O farol" v2: o que o ELAM VÊ do banco de trás quando Deus diz "Look at the headlights": o para-brisa, o pai
// dirigindo, o painel aceso e a estrada à frente com o carro andando — os faróis iluminam só um PEDAÇO dela, o resto é breu.
import { criar } from "../engine/lib/cenario.js";
import { noite, carro, MOTORISTA, VEL } from "./_elam-carro.js";
import { ESTILO_NOITE } from "./_elam-mundos.js";

export const perfil = { id: "elam-pov", nome: "Ponto de vista do Elam: a estrada iluminada só em parte pelos faróis", tipo: "acao" };
export function sons(m, c) { return [{ som: "carro-dentro", t: c.inicio, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "curioso" }]; }

export function construir(THREE, kit) {
  const PAI = !!globalThis.POV_PAI; // (22/dez) visão do PAI no volante (elam-povpai)
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mundo = noite(THREE, kit, root, { semente: 7 });
  const C = carro(THREE, kit, {});
  const carroG = new THREE.Group(); carroG.add(C.root); root.add(carroG);
  const pai = criar(THREE, kit, "papaiElam"); pai.root.position.set(...MOTORISTA); carroG.add(pai.root); if (PAI) pai.root.visible = false;
  // pouca luz no resto: o que aparece da estrada é só o que os faróis alcançam
  root.add(new THREE.HemisphereLight(0x4a5a90, 0x101018, 0.35));
  const luar = new THREE.DirectionalLight(0x8aa0e8, 0.35); luar.position.set(-30, 40, 40); root.add(luar);
  const painelLuz = new THREE.PointLight(0x5ab0ff, 1.6, 5, 1.6); painelLuz.position.set(0.8, 2.4, 2.6); carroG.add(painelLuz);
  const nuca = new THREE.PointLight(0xffd8b0, 3.5, 5, 1.4); nuca.position.set(1.2, 3.6, -0.2); carroG.add(nuca);
  C.root.traverse((o) => { if (o.isMesh && o.material.emissive && o.material.emissive.getHex() === 0x2a8ac8) o.material.emissiveIntensity = 0.25; });
  C.farois.forEach((f) => { f.intensity = 1100; f.angle = 0.36; f.penumbra = 0.45; });

  let C0 = { inicio: 0, fim: 2 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    mundo.atualizar(t);
    carroG.position.y = Math.sin(t * 7.3) * 0.015 + Math.sin(t * 2.1) * 0.02;
    C.rodas.forEach((w) => (w.rotation.x = t * VEL / 1.1));
    const curva = Math.sin(t * 0.45) * 0.06;
    pai.pose(t, { sentado: true, lean: 0.05, bracos: { lx: -1.15, lz: -0.05 + curva, le: 0.35, rx: -1.15, rz: 0.05 + curva, re: 0.35 }, cabeca: { pitch: -0.05, yaw: 0 }, expr: { smile: 0.3 } });
    if (C.volante) C.volante.rotation.z = curva * 2;
    painelLuz.intensity = 1.5 + Math.sin(t * 3.1) * 0.12;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim };
    // olhos do Elam (banco de trás, um pouco à esquerda do pai), olhando pelo para-brisa; chega um pouquinho pra frente
    return [{ inicio, fim, fn: (tt, u) => {
      const b = Math.sin(tt * 7.3) * 0.015;
      if (PAI) return { pos: v3(1.75, 3.5 + b, 1.35 + 0.2 * u), alvo: v3(1.2, 1.2, 40), fov: 52 }; // olhos do pai: o farol mostra um pedaço, lá na frente é breu
      return { pos: v3(-0.35, 3.55 + b, -1.55 + 0.35 * u), alvo: v3(-0.2, 1.4, 30), fov: 50 };
    } }];
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x05070f, densidade: 0.02 }, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.05 };
}
