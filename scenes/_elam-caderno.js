// ELAM 08 "O farol": as LISTAS.
//   "lista": close no caderninho aberto no colo do Elam, dentro do carro; a câmera desce pela lista enquanto ele lê os itens e
//            a mão dele escreve o item 13 ("The camp catches on fire") no instante em que ele fala ([acao: escreve])
//   "kai"  : outro carro, outro banco de trás: o Kai (colega do ônibus) com o caderninho dele; em [acao: catorze] ele escreve
//            o item 14: "What if Elam doesn't like me?"
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { noite, carro, livro, ITENS_KAI, VEL } from "./_elam-carro.js";
import { ESTILO_NOITE } from "./_elam-mundos.js";

function caderno(THREE, L, corCapa = 0xc8452e) {
  // caderno com CAPA de verdade: página da direita (a lista) fixa; a "aba" (página da esquerda + metade da capa + a capa
  // de fora) gira na lombada (x = 0): aba.rotation.y = PI -> fechado (a capa "WHAT COULD GO WRONG" por cima), 0 -> aberto
  const g = new THREE.Group();
  const papel = new THREE.MeshStandardMaterial({ map: L.paginaTex, roughness: 0.85 });
  const dir = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), papel); dir.position.x = 0.77; g.add(dir);
  const atras = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.1, 0.04), new THREE.MeshStandardMaterial({ color: corCapa, roughness: 0.7 })); atras.position.set(0.8, 0, -0.03); g.add(atras);
  const aba = new THREE.Group(); g.add(aba);
  const esq = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), new THREE.MeshStandardMaterial({ color: 0xfff6e6, roughness: 0.9 })); esq.position.set(-0.77, 0, 0.005); aba.add(esq);
  const meia = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.1, 0.04), new THREE.MeshStandardMaterial({ color: corCapa, roughness: 0.7 })); meia.position.set(-0.8, 0, -0.03); aba.add(meia);
  const fora = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.08), new THREE.MeshStandardMaterial({ map: L.capaTex, roughness: 0.7 })); fora.position.set(-0.8, 0, -0.055); fora.rotation.y = Math.PI; aba.add(fora);
  g.userData.aba = aba;
  return g;
}
function maoLapis(THREE, kit, corManga, corPele, { lapis = true, pontaFrente = false } = {}) {
  const { rb, cil, em } = pecas(THREE, kit);
  const m = new THREE.Group();
  m.add(em(rb(0.42, 0.34, 1.2, corManga, 0.12), 0.05, 0.12, -0.75));   // manga do moletom
  m.add(em(rb(0.36, 0.3, 0.42, corPele, 0.12), 0, 0.05, 0));         // mão
  const ponta = new THREE.Object3D();
  if (lapis) {
    const lap = new THREE.Group();
    if (pontaFrente) { lap.position.set(-0.1, 0.02, 0.22); lap.rotation.set(-0.9, 0, 0.5); }
    else { lap.position.set(-0.12, 0.05, 0.12); lap.rotation.set(0.9, 0, 0.5); }
    lap.add(em(cil(0.04, 0.04, 0.9, 0xf2c230), 0, 0.42, 0));
    lap.add(em(cil(0.0, 0.04, 0.12, 0x3a2a1a), 0, -0.07, 0));
    lap.add(em(cil(0.045, 0.045, 0.1, 0xe88aa0), 0, 0.9, 0));
    ponta.position.set(0, -0.13, 0); lap.add(ponta);
    m.add(lap);
  } else ponta.position.set(0, -0.08, 0.15), m.add(ponta);
  m.userData.ponta = ponta;
  return m;
}
// põe a mão de forma que a PONTA (do lápis / dos dedos) fique no ponto alvo (mundo)
function poeMao(THREE, mao, alvo) {
  mao.updateMatrixWorld(true);
  const pt = new THREE.Vector3(); mao.userData.ponta.getWorldPosition(pt);
  const d = alvo.clone().sub(pt);
  mao.parent.updateMatrixWorld(true);
  const inv = mao.parent.matrixWorld.clone().invert();
  const p0 = mao.getWorldPosition(new THREE.Vector3()).add(d).applyMatrix4(inv);
  mao.position.copy(p0);
}

export function cadernoCena(THREE, kit, modo) {
  const { rb, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ehKai = modo === "kai";
  // Elam: caderno no colo, legível do ponto de vista DELE (topo da página pra frente do carro) -> câmera "por cima do ombro";
  // Kai: caderno mais baixo e mais deitado (antes atravessava o rosto dele), legível pela câmera do para-brisa
  const CP = ehKai ? [0.1, 1.9, -0.5] : [0, 1.98, -0.55], S = ehKai ? 0.42 : 0.72;
  const ROTE = ehKai ? [-1.25, 0, 0] : [-Math.PI / 2, 0, Math.PI];
  const mundo = noite(THREE, kit, root, { semente: ehKai ? 21 : 7 });
  const C = carro(THREE, kit, { cor: ehKai ? 0x3a6ab0 : 0xb8302a, semFrente: true });
  const carroG = new THREE.Group(); carroG.add(C.root); root.add(carroG);
  const L = livro(THREE, ehKai ? { itens: ITENS_KAI, autor: "Kai", capa1: "#2a7a5a", capa2: "#3aa87a" } : {});
  const cad = caderno(THREE, L, ehKai ? 0x2a7a5a : 0xc8452e);
  const aba = cad.userData.aba;
  const segura = new THREE.Group(); segura.add(cad); carroG.add(segura);       // transformação do caderno inteiro
  const ref = new THREE.Object3D(); carroG.add(ref);                            // pose FINAL (aberto no colo) p/ as contas
  ref.position.set(...CP); ref.rotation.set(...ROTE); ref.scale.setScalar(S);
  const mao = maoLapis(THREE, kit, ehKai ? 0x3aa87a : 0x8a6ad0, ehKai ? 0xc8946a : 0xf6c49e, { pontaFrente: true });
  const maoE = maoLapis(THREE, kit, 0x8a6ad0, 0xf6c49e, { lapis: false });
  // pernas no colo (calça), embaixo do caderno
  const colo = new THREE.Group();
  for (const s of [-1, 1]) colo.add(em(rb(0.95, 0.6, 2.4, ehKai ? 0x3a4a6a : 0x2c3f7c, 0.22), s * 0.52, 0, 0));
  // barriga/moletom do Elam (aparece embaixo da tela no plano por cima do ombro)
  const barriga = em(rb(2.0, 1.3, 0.9, 0x8a6ad0, 0.35), 0, 2.2, -1.8);
  let kai = null, maeKai = null;
  if (ehKai) {
    kai = criar(THREE, kit, "kai"); kai.root.position.set(0, 1.0, -1.7); carroG.add(kai.root);
    maeKai = criar(THREE, kit, "mamaeElam", { semente: 401 }); maeKai.root.position.set(1.75, 1.05, 1.55); carroG.add(maeKai.root);
    segura.position.set(...CP); segura.rotation.set(...ROTE); segura.scale.setScalar(S); aba.rotation.y = 0;
    mao.scale.setScalar(S * 0.9); carroG.add(mao); // (v3) braço de escrita maior; só aparece na hora de escrever
  } else {
    colo.position.set(0, 1.55, -0.75); carroG.add(colo); carroG.add(barriga);
    mao.scale.setScalar(0.3); carroG.add(mao);
    maoE.scale.setScalar(0.3); carroG.add(maoE);
  }
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x2a2a34, 1.1));
  const luar = new THREE.DirectionalLight(0x9ab0ff, 0.8); luar.position.set(-30, 40, 30); root.add(luar);
  const leitura = new THREE.PointLight(0xffe2b8, ehKai ? 5 : 3.2, 10, 1.2); leitura.position.set(ehKai ? 0.4 : -0.8, ehKai ? 3.6 : 4.4, ehKai ? 0.8 : -1.6); carroG.add(leitura); // luz de teto acesa (v3: mais suave e atrás, sem ofuscar o topo da lista)
  if (!ehKai) { const pre = new THREE.DirectionalLight(0xfff0dc, 0.9); pre.position.set(-2, 8, -6); pre.target.position.set(0, 2, -0.5); carroG.add(pre, pre.target); }
  const painel = new THREE.PointLight(0x5ab0ff, 1.6, 7, 1.5); painel.position.set(0, 2.9, 2.3); carroG.add(painel);

  let C0 = { inicio: 0, fim: 4 }, M = {};
  // ponto da página (x de 0..1 na linha, linha 0..13) -> mundo, na pose final
  const ptPagina = (u, linha) => {
    const lx = 0.15 + u * 1.25, ly = 1.0 - (62 + linha * 44 - 8) / 680 * 2.0; // página: 1.5 x 2.0, centro em x=0.77
    carroG.updateMatrixWorld(true);
    return ref.localToWorld(v3(lx, ly, 0.02));
  };
  // tempos do Elam: fechado no colo -> as mãos chegam e levantam -> abre -> pousa aberto -> escreve o 13
  const tempos = () => {
    const tA = M.abre ?? C0.inicio + 1.8;
    const t0 = Math.max(C0.inicio + 0.5, tA - 1.6);
    return { pega: t0, abre0: t0 + 0.75, abre1: t0 + 1.35, pousa: t0 + 1.7 };
  };
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (marcos) M = { ...M, ...marcos };
    mundo.atualizar(t);
    carroG.position.y = Math.sin(t * 7.3) * 0.012;
    C.rodas.forEach((w) => (w.rotation.x = t * VEL / 1.1));
    let escreveK = 0, linha = 12, n14 = 0;
    if (!ehKai) {
      const T = tempos();
      const lev = kit.smooth(T.pega, T.pega + 0.6, t) * (1 - kit.smooth(T.abre1, T.pousa, t));   // levanta e inclina
      const ab = kit.smooth(T.abre0, T.abre1, t);                                                  // abre a capa
      segura.position.set(CP[0], CP[1] + 0.32 * lev, CP[2] - 0.12 * lev); segura.scale.setScalar(S);
      segura.rotation.set(ROTE[0] - 0.42 * lev, 0, ROTE[2]);
      aba.rotation.y = Math.PI * (1 - ab);
      cad.position.x = -0.77 * (1 - ab);                                                           // fechado: centralizado no colo
      const tE = M.escreve ?? C0.inicio + 3.5;
      escreveK = kit.clamp01((t - tE) / 1.3); // (v4) termina junto com a fala ("…on fire")
      L.pagina(escreveK, 13);
      // mãos: fora da tela (embaixo) -> pegam as bordas do caderno -> a esquerda segura o canto e a direita vai escrever
      segura.updateMatrixWorld(true);
      const chega = kit.smooth(T.pega - 0.5, T.pega + 0.1, t);
      const borda = (x, y) => cad.localToWorld(v3(x, y, 0.06));
      const fora = v3(0, -0.2, -1.0);
      const pE = borda(ab > 0.5 ? -1.35 : 0.05, -0.75), pD0 = borda(1.55, -0.75);
      poeMao(THREE, maoE, pE.clone().add(fora.clone().multiplyScalar(1 - chega)).add(v3(0, 0.06, 0)));
      maoE.rotation.set(0, -1.1, 0);
      const pEsc = ptPagina(Math.min(0.92, (escreveK > 0 ? escreveK : 0) * 0.95), 12);
      const ond = escreveK > 0 && escreveK < 1 ? Math.sin(t * 38) * 0.02 : 0;
      const kEsc = kit.smooth(T.pousa, T.pousa + 0.5, t);
      const pD = pD0.clone().lerp(pEsc.clone().add(v3(0, 0.03 + ond + 0.12 * (1 - kit.smooth(tE - 0.3, tE, t)), 0)), kEsc);
      poeMao(THREE, mao, pD.add(fora.clone().multiplyScalar(1 - chega)));
      mao.rotation.set(0, 1.1, 0);
      return { miguel: { visivel: false } };
    }
    const tC = M.catorze ?? 1e9;
    n14 = kit.clamp01((t - tC - 0.15) / 1.3); // (v4) escreve em 1,3 s e o item 14 fica inteiro na tela antes do corte
    L.pagina(1, 13, n14); linha = 13; escreveK = n14;
    // Kai sentado escrevendo, olhando o caderno; a mãe dele dirigindo
    kai.pose(t, { sentado: true, lean: 0.05, bracos: { lx: -0.75, lz: -0.2, le: 0.5, rx: -0.9, rz: 0.25, re: 0.8 }, cabeca: { pitch: 0.18, yaw: 0.05 + Math.sin(t * 0.8) * 0.05 }, expr: { smile: 0.2 + 0.3 * n14 } });
    maeKai.pose(t, { sentado: true, lean: 0.05, bracos: { lx: -1.15, lz: -0.05, le: 0.35, rx: -1.15, rz: 0.05, re: 0.35 }, cabeca: { pitch: -0.05, yaw: 0 }, expr: { smile: 0.4 } });
    const u = escreveK > 0 && escreveK < 1 ? escreveK : escreveK >= 1 ? 1 : 0;
    const p = ptPagina(Math.min(0.92, u * 0.95), linha);
    const ond = escreveK > 0 && escreveK < 1 ? Math.sin(t * 38) * 0.02 : 0;
    mao.visible = t > tC - 0.5 && t < tC + 2.1;
    // (v3) a mão do Kai vem DE BAIXO (lado da câmera), igual à do Elam: o braço sai pela parte de baixo da tela à direita
    const sai = kit.smooth(tC + 1.5, tC + 2.0, t), entra = 1 - kit.smooth(tC - 0.5, tC - 0.1, t);
    const nrmK = v3(0, 0, 1).applyEuler(new THREE.Euler(...ROTE));
    mao.rotation.set(0, Math.PI + 0.65, 0);
    poeMao(THREE, mao, p.clone().add(nrmK.multiplyScalar(0.015 + ond * 0.3)).add(v3(0.25, -0.1, 0.45).multiplyScalar(Math.max(sai, entra))));
    return { miguel: { visivel: false } };
  }
  const P = (p0, p1, a0, a1, fov) => (tt, u) => ({ pos: v3(...p0).lerp(v3(...p1), u), alvo: v3(...a0).lerp(v3(...a1), u), fov });
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(marcos || {}) };
    root.updateMatrixWorld(true);
    if (!ehKai) {
      // por cima do ombro do Elam: 1) o caderno FECHADO no colo; 2) ele pega e abre; 3) a câmera chega na lista e desce até o 13
      const T = tempos(), tE = M.escreve ?? inicio + 3.5;
      const centroF = v3(CP[0], CP[1], CP[2]);
      const camF = { pos: centroF.clone().add(v3(0.25, 2.25, -1.75)), alvo: centroF.clone().add(v3(0, 0, 0.1)) }; // (v3) mais longe: o caderno fechado no colo + as pernas
      const topo = ptPagina(0.5, 4), l13 = ptPagina(0.5, 9.5);
      const vista = (a, k) => ({ pos: a.clone().add(v3(0.02, 2.2 - 0.35 * k, -0.78 + 0.1 * k)), alvo: a.clone().add(v3(0, 0, 0.05)) }); // (v3) mais longe ao abrir, aproxima devagar
      return [{ inicio, fim, fn: (tt) => {
        const kA = kit.smooth(T.abre0, T.pousa + 0.3, tt);                 // vai do fechado para a página
        const kD = kit.smooth(T.pousa + 0.3, tE + 1.2, tt);                 // desce pela lista até o 13
        const a = topo.clone().lerp(l13, kD), V = vista(a, kD);
        const push = kit.clamp01((tt - inicio) / Math.max(0.5, T.abre0 - inicio)) * 0.25;
        const pF = camF.pos.clone().lerp(camF.alvo, push * 0.35);
        return { pos: pF.lerp(V.pos, kA), alvo: camF.alvo.clone().lerp(V.alvo, kA), fov: 42 + 8 * kA };
      } }];
    }
    // Kai: plano de frente (pelo para-brisa) -> close no caderno dele (o item 14)
    const tC = M.catorze;
    const lista = [{ inicio, fim, fn: P([0.9, 2.9, 6.6], [0.6, 2.8, 5.4], [0, 2.4, -1.4], [0, 2.35, -1.3], 40) }];
    const nrm = v3(0, 0, 1).applyEuler(new THREE.Euler(...ROTE)).normalize();
    const close = (pg, d, du) => (tt, u) => ({ pos: pg.clone().add(nrm.clone().multiplyScalar(d - du * u)).add(v3(0, 0.08, 0.06)), alvo: pg.clone(), fov: 40 });
    if (tC && tC < fim && tC - 0.4 <= inicio + 0.3) {
      // (v4) o "catorze" cai logo no começo do trecho: o trecho inteiro é o close da página (o item 14 sendo escrito)
      return [{ inicio, fim, fn: close(ptPagina(0.5, 12.5), 1.6, 0.15) }];
    } else if (tC && tC < fim) {
      lista[0].fim = tC - 0.4;
      lista.push({ inicio: tC - 0.4, fim, fn: close(ptPagina(0.5, 12.5), 1.6, 0.15) });
    } else if (!tC || tC > fim) {
      // 1ª aparição do Kai (fala19): no fim, aproxima do caderno dele
      const m = inicio + (fim - inicio) * 0.6;
      lista[0].fim = m;
      lista.push({ inicio: m, fim, fn: close(ptPagina(0.5, 7), 1.6, 0.15) });
    }
    return lista;
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x0c1226, densidade: 0.012 }, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
