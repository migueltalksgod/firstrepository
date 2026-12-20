// ELAM 07 "A mão no escuro" (20/dez/2026): o QUARTO DA MÃE do Elam, usado por 4 cenas de lembrança
// (elam-telefone, elam-telefone2, elam-mao, elam-ora). Liso, com texturas, luz de abajur quente e luar azul.
// A mãe fica sentada na cama, encostada nos travesseiros, pernas sob o cobertor.
//   modo "telefone"  : vista pela FRESTA da porta (do corredor); ela chora com o celular no ouvido
//   modo "desliga"   : ela abaixa o celular e olha pra porta (pro quarto do Elam)
//   modo "mao"       : o Elam sentado ao lado dela segurando a mão; ela de olhos fechados
//   modo "ora"       : escuro; ela ora de mãos juntas no peito -> [acao: mao] a mão do Elam segura a dela
//                      -> [acao: luz] a luz de Deus (bola de luz) envolve as duas mãos
import { criar, planosProporcionais, plano as plano0 } from "../engine/lib/cenario.js";
import { pecas } from "./_redondo.js";
import { criarOrbe } from "./_luz.js";
import { matTex, vagalumes, ESTILO_NOITE } from "./_elam-mundos.js";

const K_CAM = 1.0;
const afasta = (p, a) => p.map((v, i) => a[i] + (v - a[i]) * K_CAM);
const plano = (T, p0, p1, a0, a1, fov) => plano0(T, afasta(p0, a0), afasta(p1, a1), a0, a1, fov);

export function quartoMae(THREE, kit, modo) {
  const { smooth, clamp01 } = kit;
  const { rb, bola, cil, capsula, em } = pecas(THREE, kit);
  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const escuro = modo === "ora";
  const parede = (w, h, mat, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); return m; };

  // ---- quarto ----
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), matTex(THREE, "madeira", [6, 7], { corTex: "#7a5a40" }));
  piso.rotation.x = -Math.PI / 2; piso.position.set(0, 0, 3); piso.receiveShadow = true; root.add(piso);
  const matP = matTex(THREE, "reboco", [4, 3], { corTex: "#b8a490" });
  parede(14, 7, matP, 0, 3.5, -2.8, 0); parede(16, 7, matP, -5.2, 3.5, 3, Math.PI / 2); parede(16, 7, matP, 5.2, 3.5, 3, -Math.PI / 2);
  root.add(em(rb(14, 0.22, 0.06, 0xf2ede2, 0.02), 0, 0.11, -2.76));
  // quadros na parede (família) e uma cruz simples de madeira acima da cama
  for (const [x, y, w, h, c] of [[-3.2, 3.6, 0.9, 0.7, 0xe8d0a0], [-2.1, 3.9, 0.6, 0.8, 0xa8c8d8], [3.0, 3.7, 1.0, 0.75, 0xd8b8c8]]) { root.add(em(rb(w + 0.12, h + 0.12, 0.05, 0x6a4a2a, 0.03), x, y, -2.76)); root.add(em(rb(w, h, 0.04, c, 0.02), x, y, -2.72)); }
  root.add(em(rb(0.12, 0.8, 0.06, 0x8a5a36, 0.03), 0, 3.95, -2.74)); root.add(em(rb(0.5, 0.12, 0.06, 0x8a5a36, 0.03), 0, 4.1, -2.74));

  // ---- cama de casal ----
  const mad = 0x7a5232;
  root.add(em(rb(3.2, 0.5, 3.9, mad, 0.1), 0, 0.25, -0.5));
  root.add(em(rb(3.0, 0.28, 3.7, 0xf4efe6, 0.12), 0, 0.62, -0.5)); // topo ≈ 0.76
  root.add(em(rb(3.4, 2.1, 0.24, mad, 0.14), 0, 1.05, -2.5));
  for (const x of [-0.75, 0.75]) root.add(em(rb(1.2, 0.55, 0.6, 0xffffff, 0.24), x, 1.1, -2.1, -0.4, 0, 0));
  // cobertor sobre as pernas (corpo dela some embaixo)
  const cob = em(rb(3.05, 0.34, 2.4, 0xc87a6a, 0.14), 0, 0.88, 0.3); root.add(cob);
  root.add(em(rb(3.05, 0.08, 0.3, 0xe8b0a0, 0.04), 0, 1.06, -0.82));

  // ---- criado-mudo, abajur, celular ----
  root.add(em(rb(0.9, 0.9, 0.8, mad, 0.08), -2.25, 0.45, -1.9));
  root.add(em(cil(0.12, 0.18, 0.18, 0xe8e2d4), -2.25, 0.99, -1.9));
  const cup = em(cil(0.26, 0.38, 0.42, 0xfff0c8, { emissive: 0xffc870, emissiveIntensity: escuro ? 0 : 1.0 }), -2.25, 1.3, -1.9); root.add(cup);
  root.add(em(rb(0.42, 0.06, 0.32, 0x5a3a6a, 0.03), -2.05, 0.93, -1.65, 0, 0.3, 0)); // Bíblia dela
  const celMesa = em(rb(0.22, 0.03, 0.42, 0x1e1e2a, 0.03), -2.4, 0.92, -1.6); root.add(celMesa);

  // ---- janela à direita com a lua ----
  root.add(em(rb(0.12, 2.3, 2.4, 0xf2ede2, 0.05), 5.14, 3.4, 0.2));
  root.add(em(rb(0.04, 2.0, 2.1, 0x14204a, 0.03, { emissive: 0x1a2a6a, emissiveIntensity: 0.6 }), 5.1, 3.4, 0.2));
  root.add(em(bola(0.02, 0.3, 0.3, 0xf4f2e0, { emissive: 0xfff8e0, emissiveIntensity: 1.4 }), 5.06, 3.95, -0.3));
  const cortinas = [];
  for (const s of [-1, 1]) { const c = new THREE.Group(); for (let k = 0; k < 3; k++) c.add(em(capsula(0.12, 2.5, 0xe8d8c0), 0, 0, k * 0.22)); c.position.set(4.95, 3.3, 0.2 + s * 1.4 - 0.22); root.add(c); cortinas.push(c); }

  // ---- a mãe ----
  const mae = criar(THREE, kit, "mamaeElam");
  mae.root.position.set(-0.55, 0.76, -1.75); root.add(mae.root);
  const braceE = mae.bracos.find((b) => b.lado === 1), braceD = mae.bracos.find((b) => b.lado === -1);
  const cel = em(rb(0.2, 0.4, 0.05, 0x1e1e2a, 0.04), 0, 0, 0.14); cel.add(em(rb(0.16, 0.33, 0.01, 0x4a6aa8, 0.02, { emissive: 0x3a5aa0, emissiveIntensity: 0.8 }), 0, 0, 0.03));
  braceD.segura.add(cel);

  // ---- o Elam (cenas "mao" e "ora") e a luz de Deus ----
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.55, luz: 2.2, alcance: 3.5 }); root.add(orbe.root, orbe.trilha);
  const maosPos = v3(0.15, 1.05, -1.35);

  // ---- vista da porta (modo telefone): batentes escuros em primeiro plano formando a fresta ----
  if (modo === "telefone" || modo === "desliga") {
    root.add(em(rb(2.6, 7, 0.14, 0x5a4636, 0.04), -2.15, 3.5, 6.0));  // folha da porta (encostada)
    root.add(em(rb(2.6, 7, 0.3, 0x4a3828, 0.04), 2.05, 3.5, 6.0));    // parede/batente do outro lado
    root.add(em(rb(0.16, 7, 0.34, 0x6a5240, 0.03), 0.8, 3.5, 6.0));
  }

  // ---- luzes ----
  root.add(new THREE.HemisphereLight(0x7a8ad8, 0x3a2a2a, escuro ? 0.45 : 0.7));
  const abaj = new THREE.PointLight(0xffb868, escuro ? 0 : 8, 8, 1.4); abaj.position.set(-2.0, 1.8, -1.3); abaj.castShadow = true; abaj.shadow.mapSize.set(1024, 1024); root.add(abaj);
  const lua = new THREE.DirectionalLight(0x8aa8ff, escuro ? 1.3 : 0.8); lua.position.set(8, 6, 3); lua.target.position.set(0, 1, -1); root.add(lua, lua.target);
  const rosto = new THREE.PointLight(0xffd8b0, escuro ? 1.6 : 3, 8, 1.6); rosto.position.set(0.3, 2.6, 2.4); root.add(rosto);
  const luzCel = new THREE.PointLight(0x7aa0ff, 0, 2.5, 1.5); root.add(luzCel);
  const poeira = vagalumes(THREE, kit, root, { n: 18, centro: [-0.6, 2.3, -0.8], raio: [2.2, 1.0, 1.4], cor: 0xffe2b0, tam: 0.016, semente: 81 });

  let C = { inicio: 0, fim: 8 };
  const M = { mao: null, luz: null };

  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    if (marcos) { M.mao = marcos.mao ?? M.mao; M.luz = marcos.luz ?? M.luz; }
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const soluco = Math.max(0, Math.sin(t * 5.2)) * 0.035;
    cortinas.forEach((c, i) => (c.rotation.x = Math.sin(t * 0.7 + i) * 0.05));
    poeira.atualizar(t, { forca: escuro ? 0.5 : 0.8 });
    cel.visible = modo === "telefone" || modo === "desliga";
    celMesa.visible = !cel.visible;
    let elam = { visivel: false };
    let orbeV = 0;

    if (modo === "telefone") {
      // celular no ouvido, cabeça baixa, chorando; ombros tremendo
      mae.pose(t, { sentado: true, lean: -0.22 + soluco, bracos: { lx: -0.5, lz: 0.25, le: 0.6, rx: -2.55, rz: 0.3, re: 2.55 },
        cabeca: { pitch: 0.28, yaw: -0.15 }, expr: { smile: 0, triste: 1, lagrima: 0.9, fechados: 0.45 } });
      luzCel.intensity = 0.8; luzCel.position.copy(mae.ancoras.rosto()).add(v3(-0.4, 0, 0.3));
    } else if (modo === "desliga") {
      // abaixa o celular devagar e olha pra porta (pro quarto do Elam)
      const k = smooth(0.08, 0.3, u), olha = smooth(0.35, 0.55, u);
      mae.pose(t, { sentado: true, lean: -0.2 + soluco * (1 - k), bracos: { lx: -0.5, lz: 0.25, le: 0.6, rx: -2.55 + 1.45 * k, rz: 0.3 - 0.45 * k, re: 2.55 - 1.3 * k },
        cabeca: { pitch: 0.25 - 0.3 * olha, yaw: -0.15 + 0.25 * olha }, expr: { smile: 0, triste: 1 - 0.3 * olha, lagrima: 0.8, fechados: 0.2 * (1 - olha) } });
      luzCel.intensity = 0.8 * (1 - k * 0.6); luzCel.position.copy(mae.ancoras.peito()).add(v3(0, 0.2, 0.4));
    } else {
      // "mao" / "ora": deitada nos travesseiros, olhos fechados
      const tM = M.mao ?? (modo === "mao" ? -1e9 : C.inicio + (C.fim - C.inicio) * 0.62);
      const tL = M.luz ?? 1e9;
      const segura = modo === "mao" ? 1 : smooth(tM - 0.2, tM + 0.9, t);
      const ora = modo === "ora" ? 1 - segura : 0;
      mae.pose(t, { sentado: true, lean: -0.42 + soluco * 0.5 * (1 - segura),
        bracos: { lx: -0.35 - 0.5 * ora, lz: 0.28 - 0.62 * ora + 0.12 * segura, le: 0.2 + 0.85 * ora, rx: -0.3 - 0.55 * ora, rz: -0.12 + 0.5 * ora, re: 0.2 + 0.9 * ora },
        cabeca: { pitch: 0.1, yaw: 0.25 * segura }, expr: { smile: 0.25 * segura, triste: 0.7 * (1 - segura), lagrima: 0.6, fechados: 1 } });
      // o Elam sentado ao lado, segurando a mão dela
      const entra = modo === "mao" ? 1 : smooth(tM - 0.5, tM + 0.3, t);
      if (entra > 0.01) {
        const olhar = { yaw: -0.45, pitch: 0.08 };
        elam = { visivel: true, pos: v3(0.95, 0.76, -1.45), rot: [0, -0.32, 0], pose: { bracos: { lx: -0.15, lz: 0.12, le: 0, rx: -0.45, rz: -0.32, re: 0 }, lean: 0.06 }, olhar };
      }
      orbeV = smooth(tL, tL + 1.0, t);
      abaj.intensity = escuro ? 3.5 * smooth(tL + 0.4, tL + 2.0, t) : 5;
      cup.material.emissiveIntensity = escuro ? 0.9 * smooth(tL + 0.4, tL + 2.0, t) : 0.6;
    }
    orbe.mover((tt) => maosPos.clone().add(v3(Math.sin(tt * 1.3) * 0.12, 0.25 + Math.sin(tt * 2.1) * 0.06, Math.cos(tt * 1.3) * 0.12)), t, { visivel: orbeV });
    return { miguel: elam };
  }

  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    if (marcos) { M.mao = marcos.mao ?? null; M.luz = marcos.luz ?? null; }
    if (modo === "telefone") return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.1, 2.3, 10.5], [0.0, 2.2, 8.4], [-0.4, 1.9, -1.6], [-0.5, 2.0, -1.7], 38) },
    ], inicio, fim);
    if (modo === "desliga") return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.0, 2.2, 8.6], [-0.1, 2.1, 7.4], [-0.5, 1.9, -1.7], [-0.5, 2.0, -1.7], 36) },
      { de: 0.5, fn: plano(THREE, [-0.3, 2.4, 6.6], [-0.35, 2.35, 5.8], [-0.55, 2.0, -1.7], [-0.55, 2.05, -1.7], 36) },
    ], inicio, fim);
    if (modo === "mao") return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.3, 2.5, 8.6], [0.25, 2.4, 7.6], [0.2, 1.75, -1.6], [0.2, 1.7, -1.55], 40) },
      { de: 0.55, fn: plano(THREE, [0.6, 2.1, 6.4], [0.5, 2.0, 5.6], [0.2, 1.5, -1.4], [0.2, 1.5, -1.4], 38) },
    ], inicio, fim);
    // "ora": mãe orando no escuro -> a mão chega -> a luz
    const D = Math.max(0.5, fim - inicio);
    const fM = M.mao != null ? clamp01((M.mao - inicio) / D) : 0.62;
    const fL = M.luz != null ? clamp01((M.luz - inicio) / D) : 1;
    const lista = [
      { de: 0, fn: plano(THREE, [-0.4, 2.4, 7.2], [-0.5, 2.3, 6.2], [-0.5, 1.9, -1.7], [-0.5, 1.95, -1.7], 38) },
      { de: Math.max(0.05, fM - 0.08), fn: plano(THREE, [0.6, 2.1, 6.4], [0.5, 2.0, 5.6], [0.2, 1.5, -1.4], [0.2, 1.5, -1.4], 38) },
    ];
    if (fL < 0.98) lista.push({ de: Math.max(fM + 0.05, fL - 0.02), fn: plano(THREE, [0.4, 2.2, 7.0], [0.3, 2.9, 9.4], [0.2, 1.6, -1.5], [0.2, 1.9, -1.5], 40) });
    return planosProporcionais(lista, inicio, fim);
  }

  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x141a36, densidade: 0.006 }, ancoras: { centro: () => v3(0, 1, -1) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.05 };
}
