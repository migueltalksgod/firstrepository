// "You went back to your room, wrote a note, took your Christmas list off the fridge… and left the note in its place."
// 1) Quarto à noite: o Miguel (sentado, pernas esticadas sob a mesinha) escreve o bilhete com o lápis.
// 2) Cozinha escura: o Miguel (em pé) vai na ponta dos pés até a geladeira, tira a lista colorida e prende o bilhete.
import { montarQuarto } from "./_quarto.js";
import { montarCozinha, criar, planosProporcionais, plano, papelDobrado, papelRabisco } from "./_cozinha.js";
export const perfil = { id: "k-bilhete", nome: "O bilhete no lugar da lista", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.18, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "determinacao" }]; }
export function construir(THREE, kit) {
  const { box, smooth, clamp01 } = kit;
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const Q = montarQuarto(THREE, kit, { mesa: true, tarde: false, pufe: [0, 0], luz: 0.55 });
  root.add(Q.root);
  const abajur = new THREE.PointLight(0xffd08a, 6, 6, 1.4); abajur.position.set(1.2, 2.4, 1.2); root.add(abajur);
  const folha = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.54), new THREE.MeshStandardMaterial({ map: papelRabisco(THREE), roughness: 0.9 }));
  folha.rotation.x = -Math.PI / 2; folha.position.set(0, 1.04, 0.85); root.add(folha);
  const lapis = box(0.05, 0.05, 0.45, 0xf2c230, { radius: 0.01 }); root.add(lapis);
  // cozinha (longe, em x = 80)
  const K = montarCozinha(THREE, kit, {}); K.root.position.x = 80; root.add(K.root);
  K.luzLamp.intensity = 6;
  // nesta cena o bilhete fica DOBRADO na geladeira: o texto só aparece no último plano (k-final)
  K.bilhete.material = K.bilhete.material.clone(); K.bilhete.material.map = papelDobrado(THREE);
  K.bilhete.scale.set(0.62, 0.5, 1);
  const mig = criar(THREE, kit, "miguelPe"); K.root.add(mig.root);
  const listaMao = K.lista.clone(); listaMao.scale.setScalar(0.7); K.root.add(listaMao);
  let C = { inicio: 0, fim: 10 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // lápis escrevendo
    lapis.position.set(0.12 + Math.sin(t * 7) * 0.12, 1.12, 0.8 + Math.sin(t * 2.3) * 0.08); lapis.rotation.set(0.5, -0.5, 0);
    // cozinha: anda até a geladeira (0.45–0.62), tira a lista (0.62–0.72), prende o bilhete (0.72–0.82), sai (0.85–1)
    const vai = smooth(0.45, 0.62, u), tira = smooth(0.62, 0.7, u), poe = smooth(0.72, 0.8, u), sai = smooth(0.86, 1.0, u);
    mig.root.position.set(-1.5 + 6.2 * vai - 6.0 * sai, 0, 2.6 - 5.4 * vai + 4.5 * sai);
    mig.root.rotation.y = sai > 0.01 ? 2.2 : vai < 0.98 ? Math.PI * 0.85 : Math.PI;
    const alcanca = Math.max(Math.sin(Math.PI * tira), Math.sin(Math.PI * poe));
    mig.pose(t, { andar: (vai > 0.02 && vai < 0.98) || sai > 0.02 ? 1 : 0, fase: t * 2.2, bracos: { lx: -0.2 - 2.2 * alcanca, lz: 0.15, le: 0, rx: -0.6, rz: -0.15, re: 0.3 },
      cabeca: { yaw: 0, pitch: -0.25 * alcanca }, expr: { smile: 0.1, triste: 0.5 } });
    K.lista.visible = tira < 0.5;
    listaMao.visible = tira >= 0.5 && u < 0.99; listaMao.position.copy(mig.root.position).add(v3(0.35, 1.6, 0.25)); listaMao.rotation.set(0, mig.root.rotation.y, 0);
    K.bilhete.visible = poe > 0.5;
    if (u < 0.45) return { miguel: { pos: v3(0, 0.62, 0), rot: [0, 0, 0], pose: { bracos: { lx: -0.75, lz: 0.2, le: 0, rx: -0.85 + Math.sin(t * 7) * 0.05, rz: -0.18, re: 0 }, lean: 0.16 }, olhar: { yaw: 0.05, pitch: 0.42 } } };
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.4, 2.6, 5.6], [-2.0, 2.5, 5.0], [0, 1.7, 0.5], [0, 1.6, 0.5], 46) },
      { de: 0.45, fn: plano(THREE, [80 + 6.8, 4.4, 6.8], [80 + 6.4, 4.2, 6.0], [80 + 2.0, 2.4, -1.0], [80 + 4.8, 2.6, -3.6], 48) },
      { de: 0.7, fn: plano(THREE, [80 + 7.6, 4.0, 1.8], [80 + 7.4, 3.9, 1.3], [80 + 5.6, 2.4, -3.8], [80 + 5.8, 2.4, -4.0], 48) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0.62, 0], rotY: 0 } }, exposicao: 1.0 };
}
