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
  // caderno aberto: página da esquerda (capa por dentro) e da direita (a lista)
  const g = new THREE.Group();
  const papel = new THREE.MeshStandardMaterial({ map: L.paginaTex, roughness: 0.85 });
  const dir = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), papel); dir.position.x = 0.77; g.add(dir);
  const esq = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), new THREE.MeshStandardMaterial({ color: 0xfff6e6, roughness: 0.9 })); esq.position.x = -0.77; esq.rotation.y = 0.12; g.add(esq);
  const capa = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.1, 0.04), new THREE.MeshStandardMaterial({ color: corCapa, roughness: 0.7 })); capa.position.z = -0.03; g.add(capa);
  return g;
}
function maoLapis(THREE, kit, corManga, corPele) {
  const { rb, cil, em } = pecas(THREE, kit);
  const m = new THREE.Group();
  m.add(em(rb(0.42, 0.34, 1.2, corManga, 0.12), 0.05, 0.12, -0.75));   // manga do moletom
  m.add(em(rb(0.36, 0.3, 0.42, corPele, 0.12), 0, 0.05, 0));         // mão
  const lap = new THREE.Group(); lap.position.set(-0.12, 0.05, 0.12); lap.rotation.set(0.9, 0, 0.5);
  lap.add(em(cil(0.04, 0.04, 0.9, 0xf2c230), 0, 0.42, 0));
  lap.add(em(cil(0.0, 0.04, 0.12, 0x3a2a1a), 0, -0.07, 0));
  lap.add(em(cil(0.045, 0.045, 0.1, 0xe88aa0), 0, 0.9, 0));
  m.add(lap);
  return m;
}

export function cadernoCena(THREE, kit, modo) {
  const { rb, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ehKai = modo === "kai";
  const CP = ehKai ? [0.1, 2.2, -0.8] : [0, 1.95, -0.6], ROT = ehKai ? -1.0 : -Math.PI / 2, S = ehKai ? 0.42 : 1;
  const mundo = noite(THREE, kit, root, { semente: ehKai ? 21 : 7 });
  const C = carro(THREE, kit, { cor: ehKai ? 0x3a6ab0 : 0xb8302a, semFrente: true });
  const carroG = new THREE.Group(); carroG.add(C.root); root.add(carroG);
  const L = livro(THREE, ehKai ? { itens: ITENS_KAI, autor: "Kai", capa1: "#2a7a5a", capa2: "#3aa87a" } : {});
  const cad = caderno(THREE, L, ehKai ? 0x2a7a5a : 0xc8452e);
  const mao = maoLapis(THREE, kit, ehKai ? 0x3aa87a : 0x8a6ad0, ehKai ? 0xc8946a : 0xf6c49e);
  // pernas no colo (calça), embaixo do caderno
  const colo = new THREE.Group();
  for (const s of [-1, 1]) colo.add(em(rb(0.95, 0.6, 2.4, ehKai ? 0x3a4a6a : 0x2c3f7c, 0.22), s * 0.52, 0, 0));
  let kai = null, maeKai = null;
  if (ehKai) {
    kai = criar(THREE, kit, "kai"); kai.root.position.set(0, 1.0, -1.7); carroG.add(kai.root);
    maeKai = criar(THREE, kit, "mamaeElam", { semente: 401 }); maeKai.root.position.set(1.75, 1.05, 1.55); carroG.add(maeKai.root);
    // o caderno do Kai no colo dele (no plano aberto o close mostra a página)
    cad.scale.setScalar(S); cad.position.set(...CP); cad.rotation.x = ROT; carroG.add(cad);
    mao.scale.setScalar(S * 0.6); carroG.add(mao);
  } else {
    // close: caderno grande no colo, dentro do carro
    colo.position.set(0, 1.55, -0.6); carroG.add(colo);
    cad.position.set(...CP); cad.rotation.x = ROT; carroG.add(cad);
    mao.scale.setScalar(0.6); carroG.add(mao);
  }
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x2a2a34, 1.1));
  const luar = new THREE.DirectionalLight(0x9ab0ff, 0.8); luar.position.set(-30, 40, 30); root.add(luar);
  const leitura = new THREE.PointLight(0xffe2b8, ehKai ? 9 : 7, 8, 1.4); leitura.position.set(0.4, ehKai ? 3.6 : 4.2, ehKai ? 0.8 : -0.3); carroG.add(leitura); // luz de teto acesa
  const painel = new THREE.PointLight(0x5ab0ff, 1.6, 7, 1.5); painel.position.set(0, 2.9, 2.3); carroG.add(painel);

  let C0 = { inicio: 0, fim: 4 }, M = {};
  // ponta do lápis numa linha da página (x de 0..1 na linha, linha 0..13) -> posição no mundo
  // (conta direta, sem matrizes: o caderno tem posição CP, rotação ROT em x e escala S fixas)
  const ptPagina = (u, linha) => {
    const lx = 0.15 + u * 1.25, ly = 1.0 - (62 + linha * 44 - 8) / 680 * 2.0; // página: 1.5 x 2.0, centro em x=0.77
    const c = Math.cos(ROT), sn = Math.sin(ROT), z0 = 0.02;
    return v3(CP[0] + S * lx, CP[1] + S * (ly * c - z0 * sn), CP[2] + S * (ly * sn + z0 * c));
  };
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    if (marcos) M = { ...M, ...marcos };
    mundo.atualizar(t);
    carroG.position.y = Math.sin(t * 7.3) * 0.012;
    C.rodas.forEach((w) => (w.rotation.x = t * VEL / 1.1));
    root.updateMatrixWorld(true);
    let escreveK = 0, linha = 12, n14 = 0;
    if (!ehKai) {
      const tE = M.escreve ?? C0.inicio + 3.5;
      escreveK = kit.clamp01((t - tE) / 2.0);
      L.pagina(escreveK, 13);
    } else {
      const tC = M.catorze ?? 1e9;
      n14 = kit.clamp01((t - tC) / 1.6);
      L.pagina(1, 13, n14); linha = 13; escreveK = n14;
      // Kai sentado escrevendo, olhando o caderno; a mãe dele dirigindo
      kai.pose(t, { sentado: true, lean: 0.12, bracos: { lx: -0.7, lz: -0.2, le: 0.6, rx: -0.85, rz: 0.25, re: 0.9 }, cabeca: { pitch: 0.22, yaw: 0.05 + Math.sin(t * 0.8) * 0.05 }, expr: { smile: 0.2 + 0.3 * n14 } });
      maeKai.pose(t, { sentado: true, lean: 0.05, bracos: { lx: -1.15, lz: -0.05, le: 0.35, rx: -1.15, rz: 0.05, re: 0.35 }, cabeca: { pitch: -0.05, yaw: 0 }, expr: { smile: 0.4 } });
    }
    // o lápis: ondula pela linha enquanto escreve; parado no fim da última palavra escrita
    const u = escreveK > 0 && escreveK < 1 ? escreveK : escreveK >= 1 ? 1 : 0;
    const p = ptPagina(Math.min(0.92, u * 0.95), linha);
    const ond = escreveK > 0 && escreveK < 1 ? Math.sin(t * 38) * 0.02 : 0;
    mao.position.set(p.x + 0.16 * mao.scale.x, p.y + (0.2 + ond) * mao.scale.x, p.z + 0.25 * mao.scale.x);
    return { miguel: { visivel: false } };
  }
  const P = (p0, p1, a0, a1, fov) => (tt, u) => ({ pos: v3(...p0).lerp(v3(...p1), u), alvo: v3(...a0).lerp(v3(...a1), u), fov });
  function planos(marcos, fim, inicio) {
    C0 = { inicio, fim }; M = { ...(marcos || {}) };
    root.updateMatrixWorld(true);
    if (!ehKai) {
      // de cima do caderno: começa no topo da lista e desce até o item 13 (que ele escreve)
      const topo = ptPagina(0.4, 1), fim13 = ptPagina(0.45, 12);
      return [{ inicio, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); const a = topo.clone().lerp(fim13, e); return { pos: a.clone().add(v3(0.1, 1.9 - 0.3 * e, 0.6)), alvo: a.clone().add(v3(0, 0, -0.1)), fov: 42 }; } }];
    }
    // Kai: plano de frente (pelo para-brisa) -> close no caderno dele (o item 14)
    const tC = M.catorze;
    const lista = [{ inicio, fim, fn: P([0.9, 2.9, 6.6], [0.6, 2.8, 5.4], [0, 2.4, -1.4], [0, 2.35, -1.3], 40) }];
    if (tC && tC - 0.4 > inicio && tC < fim) {
      const pg = ptPagina(0.5, 13);
      lista[0].fim = tC - 0.4;
      lista.push({ inicio: tC - 0.4, fim, fn: (tt, u) => ({ pos: pg.clone().add(v3(0.04, 0.55 - 0.06 * u, 0.55)), alvo: pg.clone(), fov: 40 }) });
    } else if (!tC || tC > fim) {
      // 1ª aparição do Kai (fala19): no fim, aproxima do caderno dele
      const m = inicio + (fim - inicio) * 0.6, pg = ptPagina(0.5, 8);
      lista[0].fim = m;
      lista.push({ inicio: m, fim, fn: (tt, u) => ({ pos: pg.clone().add(v3(0.05, 0.6 - 0.08 * u, 0.62)), alvo: pg, fov: 40 }) });
    }
    return lista;
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x0c1226, densidade: 0.012 }, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.1 };
}
