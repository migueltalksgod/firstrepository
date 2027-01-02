// Câmeras: cada plano é uma função do progresso u (0..1) dentro do plano.
// Devolve { pos, alvo, fov }. As posições são relativas às âncoras do
// personagem principal e do cenário, então servem para qualquer cenário.
//
// Para criar um plano novo, adicione uma entrada em PLANOS.
// No roteiro, use [camera: nome] antes de uma fala para forçar o plano.

const v = (THREE, x, y, z) => new THREE.Vector3(x, y, z);

// (14/dez) Elam: todos os planos da conversa são DE FRENTE para ele (ele está virado −0,38 rad), só aproximando
const FR = (THREE, a, D, up, alvoY) => ({ pos: a.rosto.clone().add(new THREE.Vector3(-0.37 * D, up, 0.93 * D)), alvo: a.rosto.clone().add(new THREE.Vector3(0, alvoY, 0)) });

// (19/dez) ELAM DE FRENTE (`frente: sim`): o Elam fica virado para a frente (+z) e olha para a frente, um pouco à
// ESQUERDA da tela e para cima (Deus), NUNCA para a lente. Todas as câmeras ficam no centro ou à DIREITA da tela (+x),
// fora da linha do olhar. Distâncias próprias (não passam pelo ELAM_CAM).
const R = (THREE, a, x, y, z) => a.rosto.clone().add(new THREE.Vector3(x, y, z));
export const PLANOS_FRENTE = {
  // abertura: corpo inteiro centrado e simétrico, vindo num zoom contínuo até o retrato
  frGancho: (THREE, a, u) => { const k = u * (0.6 + 0.4 * u * (3 - 2 * u));
    return { pos: R(THREE, a, 0.15 + 0.2 * k, -0.55 + 0.6 * k, 11.5 - 6.2 * k), alvo: R(THREE, a, 0, -0.75 + 0.35 * k, 0), fov: 40 - 2 * k }; },
  // (26/dez) abertura um pouco MAIS RÁPIDA (Elam 18): mesma distância, mas o zoom sai mais depressa e chega perto mais cedo
  // (02/jan, Elam 24, ref. do usuário) abertura de LONGE com o Elam BAIXO no quadro (céu e ilha em cima) e zoom contínuo até perto
  frAbreBaixo: (THREE, a, u) => { const k = u * u * (3 - 2 * u) * 0.75 + u * 0.25;
    return { pos: R(THREE, a, 0.1 + 0.15 * k, -0.2 + 0.0 * k, 16.5 - 11.0 * k), alvo: R(THREE, a, 0, 1.9 - 2.45 * k, 0), fov: 44 - 5 * k }; },
  frGanchoRapido: (THREE, a, u) => { const k = 1 - Math.pow(1 - Math.min(1, u * 1.15), 2.2);
    return { pos: R(THREE, a, 0.15 + 0.2 * k, -0.55 + 0.6 * k, 11.5 - 6.6 * k), alvo: R(THREE, a, 0, -0.75 + 0.35 * k, 0), fov: 40 - 2 * k }; },
  // (20/dez) abertura FRONTAL reta (referência do usuário): câmera bem de frente, na altura do peito, olhando reto;
  // corpo inteiro centralizado na metade de baixo da tela e o céu livre em cima para o título-gancho; aproxima bem devagar
  frAbertura: (THREE, a, u) => ({ pos: R(THREE, a, -0.5 + 1.0 * u, -0.9, 10.5 - 1.2 * u), alvo: R(THREE, a, 0, -0.1, 0), fov: 40 }),
  // (20/dez) close de frente (referência do usuário): do peito pra cima, câmera um pouco abaixo do rosto olhando de leve
  // pra cima, o rosto grande no meio da tela; a câmera desliza devagar pro lado o tempo todo
  frClose: (THREE, a, u) => ({ pos: R(THREE, a, -0.5 + 1.0 * u, -0.8, 6.0 - 0.4 * u), alvo: R(THREE, a, 0, -0.45, 0), fov: 38 }),
  // (21/dez) pedido do usuário: os cortes no Elam alternam um take na DISTÂNCIA NORMAL aproximando e outro com o ZOOM JÁ APLICADO (parado)
  frAproxima: (THREE, a, u) => ({ pos: R(THREE, a, 0.1, -0.7, 8.2 - 2.6 * u), alvo: R(THREE, a, 0, -0.55 + 0.1 * u, 0), fov: 40 }),
  frFixo: (THREE, a, u) => ({ pos: R(THREE, a, 0.15, -0.45, 4.9), alvo: R(THREE, a, 0, -0.3, 0), fov: 38 }),
  // a piada: começa um pouco mais longe e chega no rosto num zoom constante e mais rápido
  // (21/dez) abertura do Elam 08: começa um pouco mais longe e vem aproximando durante a 1ª fala inteira
  frAbre: (THREE,a,u)=>({ pos: R(THREE,a,0.1,-0.8,10.2-4.6*u), alvo: R(THREE,a,0,-0.6+0.25*u,0), fov:40 }),
  frPiada: (THREE, a, u) => ({ pos: R(THREE, a, 0.1, -0.75, 9.5 - 6.0 * u), alvo: R(THREE, a, 0, -0.55 + 0.3 * u, 0), fov: 40 }),
  // retrato frontal (da barriga pra cima), quase na altura dos olhos
  frRetrato: (THREE, a, u) => ({ pos: R(THREE, a, 0.05 + 0.8 * u, 0.1, 5.3 - u * 0.7), alvo: R(THREE, a, 0, -0.4, 0), fov: 38 }),
  // retrato um pouco mais baixo e mais perto (variação)
  frRetrato2: (THREE, a, u) => ({ pos: R(THREE, a, 1.3 - u * 0.25, -0.8, 6.3 - u * 0.5), alvo: R(THREE, a, 0, -0.6, 0), fov: 38 }),
  // herói: câmera baixa olhando pra cima — rosto com a Via Láctea atrás
  frHeroi: (THREE, a, u) => ({ pos: R(THREE, a, 1.1 - 0.8 * u, -2.3, 6.4 - u * 0.5), alvo: R(THREE, a, 0, 0.1, 0), fov: 44 }),
  // simétrico: corpo inteiro centralizado, ilha e céu em volta
  frSimetrico: (THREE, a, u) => ({ pos: R(THREE, a, -0.5 + 1.0 * u, -0.5, 11.0 - u * 1.3), alvo: R(THREE, a, 0, -1.5, 0), fov: 38 }),
  // 3/4: câmera à direita da tela; ele olha pra frente/esquerda, o olhar atravessa o quadro
  frTresQuartos: (THREE, a, u) => ({ pos: R(THREE, a, 3.9 - u * 0.3, 0.1, 5.0 - u * 0.5), alvo: R(THREE, a, 0, -0.6, 0), fov: 38 }),
  // de cima: Deus olhando para ele (ele continua olhando pra frente/cima, fora da lente)
  frAlto: (THREE, a, u) => ({ pos: R(THREE, a, 1.7, 3.6 - u * 0.3, 5.6 - u * 0.4), alvo: R(THREE, a, 0, -0.8, 0), fov: 40 }),
  // perfil contra o céu (lado esquerdo do corpo dele)
  frPerfil: (THREE, a, u) => ({ pos: R(THREE, a, 8.0 - u * 0.6, -0.9, 1.0), alvo: R(THREE, a, -0.3, -0.7, 0.2), fov: 40 }),
  // final: se afasta de frente e sobe até mostrar a ilha inteira no céu
  frAfastar: (THREE, a, u) => { const k = u * u * (3 - 2 * u);
    return { pos: R(THREE, a, 0.45 + 1.0 * k, 0.1 + 4.5 * k, 5.0 + 13 * k), alvo: R(THREE, a, 0, -0.4 - 1.6 * k, 0), fov: 38 + 6 * k }; },
  // por trás do ombro: o que ele está olhando (o céu à frente dele)
  // (24/dez) cenas com parede atrás do Elam (varanda, quarto…): `sem_costas: sim` troca o "por trás" por um de frente, de baixo, que mostra ele e o céu
  frCostas: (THREE, a, u) => (typeof window !== "undefined" && window.ELAM_SEM_COSTAS)
    ? { pos: R(THREE, a, -1.4 + u * 0.3, -1.2, 4.6 - u * 0.5), alvo: R(THREE, a, 0.2, 0.4, 0), fov: 44 }
    : { pos: R(THREE, a, 3.2, 3.4, -9.5 + u * 0.6), alvo: R(THREE, a, -1.6, 0.2, 8.0), fov: 50 },
};

export const PLANOS = {
  ...PLANOS_FRENTE,
  // Abertura/gancho: rosto em destaque desde o quadro 0, aproximação lenta.
  // Abertura: começa LONGE (a ilha inteira no espaço) e vem num zoom lento
  // até ficar bem pertinho do rosto do Miguel.
  gancho: (THREE, a, u) => {
    // pedido do usuário: começa já PERTO do Miguel (meio corpo) e faz um zoom curto e mais rápido até o rosto
    // pedido do usuário (2ª versão): começa mais longe (não tanto) e vem num zoom rápido até o Miguel
    // pedido do usuário (versão final, a partir do vídeo 15): começa na MESMA distância do vídeo 5 (Miguel de corpo
    // inteiro, já perto) e faz um zoom LENTO e progressivo que dura a 1ª fala inteira — chega perto do Miguel quando
    // ele termina a frase; na resposta de Deus troca o ângulo.
    const u2 = Math.min(1, u * 1.08);
    const k = u2 * (0.6 + 0.4 * u2 * (3 - 2 * u2)) ;
    const de = v(THREE, -1.5, 0.5, 7.4), ate = v(THREE, -0.75, 0.15, 4.3);
    const alvoDe = v(THREE, 0.15, 0.05, 0), alvoAte = v(THREE, 0, -0.5, 0);
    return {
      pos: a.rosto.clone().add(de.lerp(ate, k)),
      alvo: a.rosto.clone().add(alvoDe.lerp(alvoAte, k)),
      fov: 42 - k * 4,
    };
  },
  // Plano médio 3/4 (corpo inteiro sentado + parte da ilha)
  medio: (THREE, a, u) => ({
    pos: a.corpo.clone().add(v(THREE, -2.7 + u * 0.5, 1.1 - u * 0.1, 8.6 - u * 1.4)),
    alvo: a.corpo.clone().add(v(THREE, 0, 0.75, 0)),
    fov: 42,
  }),
  // Close no rosto, do lado para onde ele olha (lado direito do rosto dele)
  close: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -1.8 + u * 0.25, 0.3 - u * 0.05, 6.4 - u * 0.9)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.45, 0)),
    fov: 40,
  }),
  // Close quase de frente (para variar entre falas seguidas)
  close2: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -0.75 + u * 0.2, 0.45 - u * 0.05, 6.3 - u * 0.9)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.45, 0)),
    fov: 40,
  }),
  // ELAM: distância média vindo devagar até perto do rosto (quase de frente)
  aproxima: (THREE, a, u) => {
    const k = u * u * (3 - 2 * u) * 0.7 + u * 0.3;
    return {
      pos: a.rosto.clone().add(v(THREE, -1.3, 0.45, 8.6).lerp(v(THREE, -0.55, 0.12, 5.0), k)),
      alvo: a.rosto.clone().add(v(THREE, 0, -0.75, 0).lerp(v(THREE, 0, -0.4, 0), k)),
      fov: 40,
    };
  },
  // ELAM: close parado (só um respiro mínimo), foco nas expressões
  closeFixo: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -0.95 + u * 0.3, 0.25 - u * 0.04, 2.6 - u * 0.25)), // (12/dez) da barriga pra cima
    alvo: a.rosto.clone().add(v(THREE, 0, -0.45, 0)),
    fov: 40,
  }),
  closeFixo2: (THREE, a, u) => ({ ...FR(THREE, a, 2.8 - u * 0.45, 0.05, -0.45), fov: 40 }),
  // ELAM: de baixo, do queixo pra cima (ele olhando pra cima) — perto, mas sem o rosto encher a tela
  queixo: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -1.5 + u * 0.55, -1.25 + u * 0.1, 4.9 - u * 0.3)), // gira um pouco em volta
    alvo: a.rosto.clone().add(v(THREE, 0, 0.05, 0)),
    fov: 42,
  }),
  // ELAM: mais próximo mostrando ele e o corpo (braços), parado — foco nas expressões e nos braços
  corpoFixo: (THREE, a, u) => ({ ...FR(THREE, a, 6.6 - u * 1.1, 0.0, -0.95), fov: 42 }),
  // ELAM: câmera vindo pelo LADO dele (perfil 3/4 do lado esquerdo, para onde ele está virado)
  ladoElam: (THREE, a, u) => ({ // (14/dez) 3/4 fixo, só aproximando (sem girar de lado)
    pos: a.rosto.clone().add(v(THREE, -3.9, 0.1, 2.2).multiplyScalar(1 - u * 0.15)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.45, 0)),
    fov: 40,
  }),
  // ELAM: close BEM perto do rosto (zoom lento e curto até o corte)
  closePerto: (THREE, a, u) => ({ ...FR(THREE, a, 3.05 - u * 0.45, 0.25, -0.22), fov: 40 }),
  // ELAM: close de reação (😯) — de frente, um pouco abaixo, encostando devagar
  closeUau: (THREE, a, u) => ({ ...FR(THREE, a, 5.4 - u * 0.4, -0.1, -0.3), fov: 40 }),
  // ELAM: a mesma aproximação, de um ângulo um pouco mais baixo e mais de lado
  aproxima2: (THREE, a, u) => {
    const k = u * u * (3 - 2 * u) * 0.7 + u * 0.3;
    return {
      pos: a.rosto.clone().add(v(THREE, -2.3, -0.35, 8.2).lerp(v(THREE, -1.0, -0.05, 5.1), k)),
      alvo: a.rosto.clone().add(v(THREE, 0, -0.7, 0).lerp(v(THREE, 0, -0.38, 0), k)),
      fov: 40,
    };
  },
  // ---- (14/dez) ÂNGULOS NOVOS DO ELAM (valem para todos os vídeos dele) ----
  // Abertura: começa um POUCO mais longe e vem num zoom DEVAGAR até chegar bem perto (da barriga pra cima)
  ganchoElam: (THREE, a, u) => { // abertura: de FRENTE, um pouco mais longe, zoom devagar até bem perto
    const k = u * u * (3 - 2 * u) * 0.65 + u * 0.35;
    const c = FR(THREE, a, 8.0 + (3.0 - 8.0) * k, 0.35 + (0.2 - 0.35) * k, -0.55 + 0.25 * k);
    return { ...c, fov: 42 - k * 2 };
  },
  // de BAIXO pra CIMA: ele e o céu atrás (câmera baixa, à frente dele)
  baixoCeu: (THREE, a, u) => ({ ...FR(THREE, a, 4.0 - u * 0.55, -1.45, -0.2), fov: 44 }), // de baixo pra cima, de frente
  // de CIMA pra BAIXO, bem perto: ele olhando pra Deus (cabeça virada pro lado e pra cima) e o chão atrás.
  // p.lado (+1/−1) alterna o lado da cabeça e da câmera a cada vez que o plano aparece
  altoDeus: (THREE, a, u, p) => { // (14/dez) de cima, mas focado no ROSTO e no CORPO (pouco chão)
    const l = (p && p.lado) || 1;
    return {
      pos: a.rosto.clone().add(v(THREE, -0.75 - l * 0.3, 1.15, 2.6).multiplyScalar(1 - u * 0.15)),
      alvo: a.rosto.clone().add(v(THREE, 0, -0.3, 0)),
      fov: 40,
    };
  },
  // FRONTAL: começa com o Elam no CANTO da tela e a câmera vai chegando pro lado dele (velocidade média, ver runtime)
  deslizaFrente: (THREE, a, u) => ({ ...FR(THREE, a, 4.2 - u * 0.8, 0.1, -0.45), fov: 40 }),
  // Plano de Deus: câmera atrás do Miguel, olhando para a luz no céu.
  deus: (THREE, a, u) => {
    const alvo = a.cabeca.clone().lerp(a.fonte, 0.42 + u * 0.04);
    return { pos: a.cabeca.clone().add(v(THREE, 3.6 - u * 0.4, 0.2, -6.8 + u * 0.5)), alvo, fov: 50 };
  },
  // Contra-plongée frontal: Miguel olhando para cima, céu atrás
  contraplongee: (THREE, a, u) => ({
    pos: a.cabeca.clone().add(v(THREE, -1.9 + u * 0.4, -1.2, 5.8 - u * 0.9)),
    alvo: a.cabeca.clone().add(v(THREE, 0, -0.75, 0)), // rosto no terço de cima (longe da legenda)
    fov: 44,
  }),
  // Perfil 3/4 mais baixo, do lado para onde ele olha (para variar nas respostas de Deus)
  perfil: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -3.8 + u * 0.5, 0.0, 5.2 - u * 0.8)),
    alvo: a.rosto.clone().add(v(THREE, -0.55, -0.55, 0.3)),
    fov: 38,
  }),
  // Plongée suave: câmera um pouco acima, Miguel ouvindo
  alto: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -1.9 + u * 0.35, 2.1 - u * 0.25, 6.0 - u * 1.0)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.95, 0)), // rosto no terço de cima (longe da legenda)
    fov: 40,
  }),
  // Plano aberto: a ilha inteira flutuando no espaço
  aberto: (THREE, a, u) => {
    const ang = 0.4 - u * 0.15;
    const c = a.centro;
    return { pos: c.clone().add(v(THREE, Math.sin(ang) * 14, 3.4 + u * 0.4, Math.cos(ang) * 14)), alvo: c.clone().add(v(THREE, 0, 0.6, 0)), fov: 44 };
  },
  // Aproximação dramática e lenta no rosto (fim, lembranças, revelações)
  lento: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -0.9 + u * 0.3, 0.15, 6.6 - u * 2.4)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.55 + u * 0.08, 0)),
    fov: 38,
  }),
  // Final: a câmera se afasta devagar até mostrar a ilha inteira no espaço
  afastar: (THREE, a, u) => {
    const k = u * u * (3 - 2 * u);
    const de = v(THREE, -0.75, 0.15, 4.3), ate = v(THREE, -4.2, 4.6, 18.5);
    const alvoDe = v(THREE, 0, -0.5, 0), alvoAte = v(THREE, 0.6, -1.4, -0.3);
    return { pos: a.rosto.clone().add(de.lerp(ate, k)), alvo: a.rosto.clone().add(alvoDe.lerp(alvoAte, k)), fov: 38 + k * 6 };
  },
};

// Diretor automático: escolhe os planos quando o roteiro não diz.
// Regras (pedido do usuário: NENHUM plano parado muito tempo, isso perde retenção):
//  - Miguel fala/pergunta -> foco nele (close / close2, alternando);
//  - Deus responde (só voz) -> TROCA de ângulo, sempre no Miguel ouvindo (medio / contraplongee / perfil / alto);
//  - nunca dois planos iguais seguidos;
//  - fala longa (> FALA_LONGA s) é dividida em 2+ planos, cortando de preferência quando a legenda troca de frase;
//  - abertura: zoom lento (gancho); última fala: termina no "lento" e depois "afastar".
const FALA_LONGA = 4.0, PLANO_MAX = 3.6, PLANO_MIN = 1.6;
const CICLO_MIGUEL_PADRAO = ["close", "close2"];
const CICLO_DEUS_PADRAO = ["medio", "contraplongee", "perfil", "alto"];
// ELAM (12/dez/2026): foco em closes nele e em planos de distância média que vêm aproximando (zoom pra perto)
const ELAM = () => typeof window !== "undefined" && window.ELAM_MOV;
let CICLO_MIGUEL = CICLO_MIGUEL_PADRAO, CICLO_DEUS = CICLO_DEUS_PADRAO;

// tempos de corte dentro de uma fala [s, e]
function cortesDaFala(f, s, e) {
  const dur = e - s;
  if (dur <= FALA_LONGA) return [];
  const n = Math.ceil(dur / PLANO_MAX);
  const bons = (f.cortes || []).filter((c) => c > s + PLANO_MIN && c < e - PLANO_MIN);
  const out = [];
  let ultimo = s;
  for (let k = 1; k < n; k++) {
    const alvo = s + (k * dur) / n;
    let c = alvo;
    let melhor = Infinity;
    for (const b of bons) if (b - ultimo >= PLANO_MIN && Math.abs(b - alvo) < Math.min(melhor, 1.2)) { melhor = Math.abs(b - alvo); c = b; }
    if (c - ultimo < PLANO_MIN || e - c < PLANO_MIN) continue;
    out.push(c);
    ultimo = c;
  }
  return out;
}

export function dirigir(falas, fim, { inicio = 0, abertura = true, ultimaGeral = null } = {}) {
  // (v4, 12/dez) closes parados, plano de baixo (queixo, ele olhando pra cima) e plano próximo com o corpo — sem zoom
  // (12/dez) frente → lado → de baixo pra cima (rosto + céu) → close bem perto → corpo
  // (14/dez) 7 ângulos do Elam: close de frente, frontal deslizando, de baixo (céu), de cima (olhando Deus, chão),
  // corpo, lado 3/4 e close 2 — alternando para nunca repetir em seguida
  // (14/dez, PREVALECE) só ângulos DE FRENTE na conversa (sem lado, sem de cima) — o resto do vídeo é flashback/outros cenários
  CICLO_MIGUEL = ELAM() ? ["closePerto", "deslizaFrente", "baixoCeu", "corpoFixo", "closeFixo2"] : CICLO_MIGUEL_PADRAO;
  CICLO_DEUS = ELAM() ? ["baixoCeu", "closePerto", "corpoFixo", "deslizaFrente", "closeFixo2"] : CICLO_DEUS_PADRAO;
  const FRENTE = typeof window !== "undefined" && window.ELAM_DEFRENTE;
  if (FRENTE) {
    // (19/dez) o usuário reprovou o três-quartos (frTresQuartos) e o de cima (frAlto): fora dos ciclos
    CICLO_MIGUEL = ["frClose", "frRetrato", "frRetrato2", "frHeroi"];
    CICLO_DEUS = ["frClose", "frHeroi", "frSimetrico", "frRetrato", "frCostas", "frRetrato2"];
  }
  // (20/dez) o roteiro pode escolher os ângulos da conversa (`planos: frClose, frRetrato, ...`) — ex.: dentro do carro
  if (typeof window !== "undefined" && window.ELAM_CICLO) { CICLO_MIGUEL = window.ELAM_CICLO.split(",").map((x) => x.trim()); CICLO_DEUS = [...CICLO_MIGUEL.slice(1), CICLO_MIGUEL[0]]; }
  if (!falas.length) return [{ tipo: FRENTE ? "frSimetrico" : "lento", inicio, fim }];
  const out = [];
  const idx = { miguel: 0, deus: 0 };
  const anterior = () => out[out.length - 1]?.tipo;
  const proximo = (ciclo, chave) => {
    for (let k = 0; k < ciclo.length; k++) {
      const t = ciclo[idx[chave]++ % ciclo.length];
      if (t !== anterior()) return t;
    }
    return ciclo[0];
  };
  const add = (tipo, ini) => {
    if (out.length && anterior() === tipo) return;
    if (out.length && ini - out[out.length - 1].inicio < 0.5) out.pop(); // evita plano "piscando"
    out.push({ tipo, inicio: ini });
  };

  falas.forEach((f, i) => {
    const chave = f.presenca ? "deus" : "miguel";
    const ciclo = f.presenca ? CICLO_DEUS : CICLO_MIGUEL;
    // o plano começa um pouco antes da fala (o corte antecipa a voz)
    const ini = i === 0 ? inicio : Math.max(inicio, f.inicio - 0.25);
    const ultima = f.id === ultimaGeral;
    let cortes = cortesDaFala(f, f.inicio, f.fim);
    // ELAM: quando ele conclui uma FRASE, a câmera troca de ângulo na hora (mesmo no meio da fala)
    if (ELAM()) { const cs = []; let ult = f.inicio; for (const c of f.cortes || []) if (c - ult >= 1.2 && f.fim - c >= 1.0) { cs.push(c); ult = c; } if (cs.length) cortes = cs; }

    if (f.camera) { add(f.camera, ini); return; }
    // abertura: o zoom cobre só a 1ª fala. Pedido do usuário (todos os vídeos): quando Deus dá a
    // 1ª resposta a câmera SEMPRE troca de ângulo (não fica parada onde o zoom terminou).
    if (abertura && i === 0) { add(FRENTE ? (typeof window !== "undefined" && window.ELAM_ABERTURA) || "frGancho" : ELAM() ? "ganchoElam" : "gancho", ini); return; }
    if (ultima) {
      // última fala: troca de ângulo nos primeiros trechos e termina na aproximação lenta
      if (cortes.length) {
        add(proximo(ciclo, chave), ini);
        cortes.slice(0, -1).forEach((c) => add(proximo(ciclo, chave), c));
        add(FRENTE ? "frRetrato" : "lento", cortes[cortes.length - 1]);
      } else add(FRENTE ? "frRetrato" : "lento", ini);
      return;
    }
    add(proximo(ciclo, chave), ini);
    // fala longa: mais ângulos. Miguel continua em foco (close/close2/perfil), Deus segue o ciclo dele.
    const cicloLongo = f.presenca || ELAM() ? (f.presenca ? CICLO_DEUS : CICLO_MIGUEL) : [...CICLO_MIGUEL, "perfil"];
    cortes.forEach((c) => add(proximo(cicloLongo, chave), c));
    // pedido do usuário (Elam, 12/dez/2026): TODA fala que termina troca o ângulo. Se houver silêncio
    // depois dela (reação/pausa), o corte vem logo no fim da fala, num plano de reação.
    const prox = falas[i + 1];
    if (prox && prox.inicio - 0.25 - (f.fim + 0.1) >= 1.0) add(proximo(CICLO_DEUS, "deus"), f.fim + 0.1);
  });

  // última fala do episódio: depois dela, a câmera se afasta até o fim
  const ultima = falas.find((f) => f.id === ultimaGeral);
  if (ultima && ultima.fim + 0.3 < fim) out.push({ tipo: FRENTE ? "frAfastar" : "afastar", inicio: ultima.fim + 0.3 });
  out.forEach((p, i) => (p.fim = i + 1 < out.length ? out[i + 1].inicio : fim));
  let nAlto = 0; out.forEach((p) => { if (p.tipo === "altoDeus") p.lado = nAlto++ % 2 ? -1 : 1; });
  return out;
}

// Pequeno "respiro" de câmera na mão, determinístico
export function tremor(t, k = 1) {
  const s = (a, b) => Math.sin(t * a + b);
  return { x: (s(0.7, 1) + s(1.9, 4) * 0.4) * 0.012 * k, y: (s(0.9, 2) + s(2.3, 7) * 0.3) * 0.01 * k };
}
