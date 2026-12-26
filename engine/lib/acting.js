// Atuação: catálogo de expressões e gestos + interpolação no tempo.
// Uma expressão é um conjunto de números; trocar de expressão = interpolar
// os números (nunca "pular" de um rosto para outro).
import { ease, clamp01, lerp, noise1 } from "./kit.js";

// b = sobrancelha (y: altura, r: inclinação; r>0 = pontas internas sobem = preocupado)
// eye: abertura 0..1, happy: olhos em "^", wide: olhos arregalados
// smile: -1 (triste) .. 1 (sorriso W), open: boca aberta base, blush: rubor
// tear: lágrimas (SÓ tristeza de verdade), shine: olhos brilhando (emoção boa, revelações de Deus)
const BASE = {
  gota: 0, seco: 0, // (20/dez) gota de suor de nervoso / rosto 😑
  bLy: 0, bRy: 0, bLr: 0, bRr: 0,
  eye: 1, happy: 0, wide: 0,
  smile: 0, open: 0, mouthW: 1,
  blush: 0, tear: 0, shine: 0,
  tilt: 0, nod: 0, turn: 0,
  eyeL: 1, eyeR: 1, mx: 0, olhoY: 0, bocaQuad: 0, ladoSorriso: 0, onda: 0,
  brX: 0, brY: 0, bocaV: 0, olhoTam: 1, olhoTamX: 1, olhoTamY: 1, bocaVW: 0.085, bocaVH: 0.15, bocaVY: -0.01, bocaVA: 0, // (14/dez, Elam) brilho branco do olho deslocado (olhar pensando) e boca retângulo EM PÉ // abertura de cada olho (assimetria) e boca de lado (sorriso de canto)
};

export const EXPRESSOES = {
  neutro: {},
  atento: { bLy: 0.02, bRy: 0.02 },
  sorriso: { smile: 0.8, bLy: 0.02, bRy: 0.02 },
  alegria: { smile: 1, happy: 1, bLy: 0.04, bRy: 0.04, open: 0.15 },
  risada: { smile: 1, happy: 1, open: 0.5, bLy: 0.05, bRy: 0.05, tilt: 0.06 },
  surpresa: { bLy: 0.09, bRy: 0.09, wide: 0.6, open: 0.35, mouthW: 0.6, nod: -0.05 },
  espanto: { bLy: 0.12, bRy: 0.12, wide: 1, open: 0.6, mouthW: 0.7, nod: -0.08 },
  tristeza: { bLr: 0.3, bRr: 0.3, bLy: 0.01, bRy: 0.01, smile: -0.6, eye: 0.85, nod: 0.08, onda: 0.35 },
  preocupacao: { bLr: 0.28, bRr: 0.28, bLy: 0.03, bRy: 0.03, smile: -0.3, mouthW: 0.8, onda: 0.5 },
  medo: { bLr: 0.35, bRr: 0.35, bLy: 0.08, bRy: 0.08, wide: 0.8, open: 0.25, smile: -0.5, mouthW: 0.8 },
  curioso: { bLy: 0.07, bRy: 0.0, bRr: -0.08, tilt: -0.08, mouthW: 0.8 },
  pensativo: { bLy: -0.01, bRy: 0.05, bLr: -0.1, bRr: 0.12, eye: 0.85, smile: -0.1, mouthW: 0.8, tilt: 0.05 },
  esperto: { bLy: 0.08, bRy: -0.02, bRr: -0.18, smile: 0.65, eye: 0.82, tilt: 0.07, ladoSorriso: 0.6 },
  confuso: { bLy: 0.08, bRy: -0.02, bLr: 0.15, bRr: -0.15, smile: -0.2, tilt: -0.1, onda: 0.7, mouthW: 0.75 },
  determinacao: { bLr: -0.25, bRr: -0.25, bLy: -0.02, bRy: -0.02, smile: -0.1 },
  paz: { happy: 1, smile: 0.6, bLy: 0.01, bRy: 0.01 },
  // (23/dez) Elam 11, final: olhos fechados em paz (sem sorriso) e depois o sorriso de olhos fechados
  // (23/dez) Elam 12: careta 😬 de olhos fechados (vergonha do "you too")
  el_careta: { eye: 0.0, smile: 0.15, open: 0.3, bocaQuad: 1, bLr: 0.25, bRr: 0.25, bLy: 0.03, bRy: 0.03, blush: 0.35 },
  el_olhos_fechados: { eye: 0.0, smile: 0.05, bLy: 0.0, bRy: 0.0 },
  el_fechados_sorri: { eye: 0.0, smile: 0.7, bLy: 0.02, bRy: 0.02 },
  vergonha: { bLr: 0.2, bRr: 0.2, blush: 1, smile: 0.2, eye: 0.85, nod: 0.06 },
  lembrando: { bLr: 0.12, bRr: 0.18, bLy: 0.03, bRy: 0.05, eye: 0.9, smile: -0.15, turn: 0.12, nod: -0.06 },
  choro: { bLr: 0.38, bRr: 0.38, bLy: 0.02, bRy: 0.02, smile: -0.7, eye: 0.6, tear: 1, mouthW: 0.8, open: 0.12 },
  // comovido = revelação BOA: olhos brilhando, sem lágrimas (pedido do usuário)
  comovido: { bLr: 0.2, bRr: 0.2, bLy: 0.03, bRy: 0.03, smile: 0.55, shine: 1, wide: 0.25 },
  brilho: { bLy: 0.04, bRy: 0.04, smile: 0.4, shine: 1, wide: 0.3 },
  bravo: { bLr: -0.35, bRr: -0.35, bLy: 0.0, bRy: 0.0, smile: -0.45, mouthW: 0.85, eye: 0.9 },
  // (24/dez) Elam BRAVO de verdade: sobrancelhas bem franzidas e baixas (mandando o Theo sentar)
  el_bravo: { bLr: -0.62, bRr: -0.62, bLy: -0.035, bRy: -0.035, smile: -0.5, mouthW: 0.7, eye: 0.82 },
  // ---- novas (pedido do usuário: mais gestos de rosto) ----
  desconfiado: { bLy: 0.06, bRy: -0.03, bLr: 0.05, bRr: -0.25, eye: 0.62, eyeR: 0.8, mx: 0.03, smile: -0.12, mouthW: 0.7, ladoSorriso: -0.5 },
  ironico: { bLy: 0.09, bRy: -0.01, bRr: -0.12, smile: 0.5, mx: -0.035, eye: 0.78, mouthW: 0.85, tilt: 0.05, ladoSorriso: 0.9 },
  emburrado: { bLr: -0.32, bRr: -0.32, bLy: 0.0, bRy: 0.0, smile: -0.55, mouthW: 0.55, eye: 0.88, blush: 0.25, nod: 0.03 },
  duvida: { bLy: 0.12, bRy: -0.02, bRr: -0.1, mx: 0.035, mouthW: 0.6, smile: -0.15, eyeL: 1.08, eyeR: 0.85, tilt: -0.06, ladoSorriso: -0.6 },
  admirado: { bLy: 0.1, bRy: 0.1, wide: 0.6, open: 0.45, mouthW: 0.5, shine: 0.55, smile: 0.2, nod: -0.05 },
  aliviado: { happy: 0.85, smile: 0.55, bLr: 0.18, bRr: 0.18, bLy: 0.02, bRy: 0.02, nod: 0.05 },
  timido: { smile: 0.5, blush: 0.75, eye: 0.82, bLr: 0.15, bRr: 0.15, mx: -0.015, nod: 0.05 },
  indignado: { bLr: -0.3, bRr: -0.3, bLy: 0.03, bRy: 0.03, wide: 0.35, open: 0.28, mouthW: 0.8, smile: -0.45 },
  assustado: { bLr: 0.35, bRr: 0.35, bLy: 0.1, bRy: 0.1, wide: 1, open: 0.3, smile: -0.4, mouthW: 0.75, nod: -0.04 },
  // ---- ELAM (perfil novo, 12/dez/2026): rostos das 15 reações próprias dele ----
  el_fofura: { smile: 0.9, happy: 0.6, shine: 0.9, wide: 0.2, bLy: 0.05, bRy: 0.05 },
  el_testa: { smile: 0.35, eye: 0.15, bLr: 0.15, bRr: 0.15, mx: 0.02, nod: 0.08 },
  el_vitoria: { smile: 1, happy: 1, open: 0.55, bLy: 0.08, bRy: 0.08, nod: -0.12 },
  el_seila: { bLy: 0.12, bRy: 0.06, smile: -0.1, mx: 0.035, mouthW: 0.6, tilt: -0.12 },
  el_pedindo: { bLr: 0.3, bRr: 0.3, bLy: 0.06, bRy: 0.06, wide: 0.35, smile: 0.1, shine: 0.6, nod: -0.08 },
  el_queixo: { bLy: 0.1, bRy: 0.0, bRr: -0.1, eye: 0.8, smile: -0.05, mouthW: 0.7, turn: -0.15, nod: -0.12 },
  el_aconchego: { happy: 1, smile: 0.7, bLy: 0.02, bRy: 0.02, tilt: 0.1, nod: 0.06 },
  el_atento: { wide: 0.7, bLy: 0.1, bRy: 0.1, smile: 0.25, mouthW: 0.6, nod: 0.02, tilt: -0.1 },
  el_oi: { smile: 0.95, happy: 0.4, bLy: 0.06, bRy: 0.06, open: 0.25, tilt: 0.08 },
  el_desanimo: { bLr: 0.32, bRr: 0.32, smile: -0.5, eye: 0.7, mouthW: 0.7, nod: 0.1 },
  el_cabeca: { wide: 0.9, bLr: 0.3, bRr: 0.3, bLy: 0.1, bRy: 0.1, open: 0.45, mouthW: 0.8, smile: -0.4 },
  el_eu: { bLy: 0.13, bRy: 0.13, wide: 0.45, smile: 0.05, mouthW: 0.55, open: 0.15, tilt: -0.06 },
  el_piscadinha: { smile: 0.85, mx: -0.03, eyeL: 1.0, eyeR: 0.05, bLy: 0.07, bRy: -0.02, tilt: 0.08 },
  el_coracao: { smile: 0.6, shine: 1, bLr: 0.2, bRr: 0.2, bLy: 0.03, bRy: 0.03, nod: 0.04 },
  // "levei vantagem" (sorriso de canto, olhos meio fechados, uma sobrancelha erguida, queixo pra cima) — com braços cruzados
  el_vantagem: { bLy: 0.11, bRy: -0.03, bRr: -0.16, eye: 0.68, smile: 0.5, mx: -0.03, ladoSorriso: 1, tilt: 0.07, nod: -0.09 },
  // vergonha (bochechas coradas, olhos pra baixo, boquinha ondulada)
  el_vergonha: { bLr: 0.26, bRr: 0.26, bLy: 0.02, bRy: 0.02, blush: 1, eye: 0.8, smile: 0.1, onda: 1, mouthW: 0.7, olhoY: -0.035, nod: 0.12 },
  // pose em "V" (braços pra frente, mãos juntas no colo) olhando pra baixo — referência enviada pelo usuário
  el_baixo: { nod: 0.28, eye: 0.82, bLr: 0.08, bRr: 0.08, smile: -0.05, mouthW: 0.75, olhoY: -0.03 },
  // triste do Elam: olhos lacrimejados, cabeça baixa (os braços em V e ombros pra frente vêm do gesto)
  // (23/dez, Elam 11) triste SEM lágrimas: sobrancelhas e rosto tristes, braços em V
  el_triste_seco: { bLr: 0.34, bRr: 0.34, bLy: 0.02, bRy: 0.02, smile: -0.55, eye: 0.8, nod: 0.2, onda: 0.4, olhoY: -0.02 },
  el_triste_rosto: { bLr: 0.34, bRr: 0.34, bLy: 0.02, bRy: 0.02, smile: -0.55, eye: 0.85, nod: 0.12, onda: 0.4 },   // (26/dez) só o rosto triste (sem lágrima, sem brilho, sem mudar os braços)
  el_triste: { bLr: 0.34, bRr: 0.34, bLy: 0.02, bRy: 0.02, smile: -0.55, eye: 0.8, tear: 0.45, shine: 0.5, nod: 0.24, onda: 0.4, olhoY: -0.02 },
  // 😯 olhos um pouco pra cima e boca quadradinha aberta (close de reação do Elam)
  el_uau: { bocaQuad: 1, open: 0.95, mouthW: 0.85, wide: 0.3, bLy: 0.09, bRy: 0.09, olhoY: 0.045, smile: -0.05, nod: -0.06 },
  // (14/dez) PERGUNTA do Elam: olha pra frente com o brilho branco no canto ESQUERDO SUPERIOR dos olhos (pensando),
  // boca = retângulo EM PÉ e sobrancelhas em "/ \" (pontas de dentro mais altas)
  el_pensa: { bLr: -0.07, bRr: -0.07, bLy: 0.045, bRy: 0.045, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 }, // ✅ escolhido (14/dez): variação 4 da nº 3
  // (14/dez) pergunta SÉRIA: brilho no lado esquerdo, no meio do olho; boca = traço reto horizontal; sobrancelhas retas
  el_serio: { brX: -0.08, brY: -0.05, bLr: 0, bRr: 0, bLy: 0.0, bRy: 0.0, eye: 0.92, smile: 0, mouthW: 1.25 },
  // (14/dez) 5 opções de rosto "tô tentando entender isso" (olhos BEM abertos, boca bloquinho em pé) — o usuário escolhe uma
  el_entende1: { olhoTam: 0.8, wide: 0.2, bLy: 0.045, bRy: 0.045, bLr: 0, bRr: 0, brX: -0.08, brY: 0.03, bocaV: 1 },
  el_entende2: { olhoTam: 0.8, wide: 0.2, bLy: 0.03, bRy: 0.085, bLr: 0, bRr: -0.1, brX: -0.08, brY: 0.03, bocaV: 1 },
  el_entende3: { olhoTam: 0.8, wide: 0.15, bLy: 0.035, bRy: 0.035, bLr: -0.16, bRr: -0.16, brX: -0.08, brY: 0.03, bocaV: 1 },
  el_entende4: { olhoTam: 0.8, wide: 0.35, bLy: 0.08, bRy: 0.08, bLr: 0, bRr: 0, brX: -0.08, brY: 0.035, bocaV: 1, olhoY: 0.01 },
  el_entende5: { olhoTam: 0.8, wide: 0.2, bLy: 0.045, bRy: 0.045, bLr: 0.04, bRr: -0.04, brX: -0.09, brY: -0.035, bocaV: 1 },
  // (14/dez, v3) "tô tentando entender" como a referência: olhos ESTREITOS e altos, brilho no canto de cima à esquerda,
  // sobrancelhas RETAS e BAIXAS (perto dos olhos — sobrancelha alta = espanto), boca bloquinho pequeno em pé
  el_entende6: { olhoTamX: 0.62, olhoTamY: 0.8, bLy: 0.0, bRy: 0.0, bLr: 0, bRr: 0, brX: -0.075, brY: 0.045, bocaV: 1, bocaVW: 0.06, bocaVH: 0.1, bocaVY: 0.0 },
  el_entende7: { olhoTamX: 0.62, olhoTamY: 0.8, bLy: 0.0, bRy: 0.0, bLr: -0.07, bRr: -0.07, brX: -0.075, brY: 0.045, bocaV: 1, bocaVW: 0.06, bocaVH: 0.1, bocaVY: 0.0 },
  el_entende8: { olhoTamX: 0.62, olhoTamY: 0.8, bLy: 0.0, bRy: 0.0, bLr: 0, bRr: 0, brX: -0.075, brY: 0.045, bocaV: 1, bocaVW: 0.07, bocaVH: 0.12, bocaVY: 0.0 },
  // (14/dez, v4) variações do 1º rosto de pergunta (o mais próximo, segundo o usuário): muda sobrancelha e brilho
  el_perg1: { bLr: 0.22, bRr: 0.22, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg2: { bLr: 0.12, bRr: 0.12, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg3: { bLr: 0, bRr: 0, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg4: { bLr: 0.22, bRr: 0.05, bLy: 0.03, bRy: 0.075, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg5: { bLr: 0.22, bRr: 0.22, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: -0.04, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg6: { bLr: 0.22, bRr: 0.22, bLy: 0.05, bRy: 0.05, brX: -0.035, brY: 0.02, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg7: { bLr: 0.22, bRr: 0.22, bLy: 0.05, bRy: 0.05, brX: 0, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg8: { bLr: 0.12, bRr: 0.12, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: -0.04, bocaVA: 1, eye: 0.95, smile: 0 },
  el_perg9: { bLr: 0, bRr: 0, bLy: 0.03, bRy: 0.03, brX: -0.08, brY: -0.04, bocaVA: 1, eye: 0.95, smile: 0 },
  // (14/dez, v5) variações da nº 3 (sobrancelhas retas) — escolhida pelo usuário
  el_p3v1: { bLr: 0, bRr: 0, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v2: { bLr: 0, bRr: 0, bLy: 0.03, bRy: 0.03, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v3: { bLr: 0, bRr: 0, bLy: 0.075, bRy: 0.075, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v4: { bLr: -0.07, bRr: -0.07, bLy: 0.045, bRy: 0.045, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v5: { bLr: 0.07, bRr: 0.07, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: 0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v6: { bLr: 0, bRr: 0, bLy: 0.05, bRy: 0.05, brX: -0.084, brY: 0.022, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v7: { bLr: 0, bRr: 0, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: -0.015, bocaVA: 1, eye: 0.95, smile: 0 },
  el_p3v8: { bLr: 0, bRr: 0, bLy: 0.05, bRy: 0.05, brX: -0.08, brY: 0.015, bocaVA: 1.35, eye: 0.95, smile: 0 },
  el_p3v9: { bLr: 0, bRr: 0, bLy: 0.04, bRy: 0.04, brX: -0.08, brY: 0.015, olhoTam: 0.88, bocaVA: 1, eye: 0.95, smile: 0 },
  // (14/dez) rosto NORMAL/padrão do Elam (sorrisinho tranquilo) — para onde ele volta depois de cada reação
  el_normal: { smile: 0.5, bLy: 0.02, bRy: 0.02 },
  // (20/dez) Elam 08: riso de NERVOSO (sobrancelhas preocupadas + sorriso amarelo + gota de suor) e o "😑" (olhos e boca em traço reto)
  el_nervoso: { bLr: 0.3, bRr: 0.3, bLy: 0.04, bRy: 0.04, smile: 0.55, mouthW: 1.15, wide: 0.15, gota: 1 },
  el_seco: { eye: 0.16, smile: 0, mouthW: 1.1, bLy: -0.01, bRy: -0.01, bLr: 0, bRr: 0, olhoTamX: 1.25, seco: 1 },
  // (20/dez, EM TESTE) 8 rostos de "garoto curioso" com a MESMA estrutura do Elam (folha: SO=cur node tools/imagens.mjs)
  el_cur1: { bLy: 0.1, bRy: 0.0, bRr: -0.08, wide: 0.45, open: 0.28, mouthW: 0.5, bocaQuad: 1, brY: 0.02 },              // uma sobrancelha sobe + boquinha "o"
  el_cur2: { olhoTamX: 1.12, olhoTamY: 1.25, shine: 0.7, bLy: 0.06, bRy: 0.06, smile: 0.35 },                               // olhões brilhando
  el_cur3: { bLy: 0.09, bRy: 0.09, wide: 0.5, olhoY: 0.03, open: 0.4, mouthW: 0.45, bocaQuad: 1 },                          // "ooh!" encantado
  el_cur4: { bLy: 0.1, bRy: 0.01, smile: 0.45, ladoSorriso: 0.7, tilt: 0.08, wide: 0.2 },                                    // sorrisinho de canto, desconfiando que entendeu
  el_cur5: { bLy: 0.05, bRy: 0.05, brX: -0.06, brY: 0.035, olhoY: 0.03, mouthW: 0.55, smile: 0.05, tilt: 0.1 },             // olhando pra cima, pensando
  el_cur6: { smile: 0.75, open: 0.22, wide: 0.35, shine: 0.45, bLy: 0.08, bRy: 0.08 },                                      // animado, "conta mais!"
  el_cur7: { olhoTamX: 0.92, olhoTamY: 1.3, bLr: 0.16, bRr: 0.16, bLy: 0.06, bRy: 0.06, mouthW: 0.5, smile: 0.1 },         // olhos altos, pergunta sincera
  el_cur8: { wide: 0.6, bLy: 0.11, bRy: 0.07, bLr: -0.05, smile: 0.25, mouthW: 0.6, tilt: -0.08, shine: 0.3 },              // atento, cabeça inclinada
  el_preguica: { happy: 1, open: 0.6, mouthW: 0.7, smile: 0.1, bLy: 0.07, bRy: 0.07, nod: -0.15 },
};
// sinônimos aceitos no roteiro
const ALIAS = {
  feliz: "alegria", rindo: "risada", risos: "risada", triste: "tristeza", preocupado: "preocupacao",
  "preocupação": "preocupacao", curiosidade: "curioso", pensando: "pensativo", pensamento: "pensativo",
  "confusão": "confuso", "determinação": "determinacao", "determinado": "determinacao", espantado: "espanto",
  surpreso: "surpresa", medroso: "medo", lembrar: "lembrando", "lembrança": "lembrando",
  sapeca: "esperto", chorando: "choro", "emoção": "comovido", emocionado: "comovido", malandro: "esperto", envergonhado: "vergonha", calmo: "paz", neutralidade: "neutro",
  "irônico": "ironico", sarcastico: "ironico", "sarcástico": "ironico", "dúvida": "duvida", bicudo: "emburrado", "tímido": "timido", desconfianca: "desconfiado",
  pergunta: "el_pensa", pensando2: "el_pensa", serio: "el_serio", "sério": "el_serio", seria: "el_serio",
};
// ELAM (12/dez/2026): o usuário REMOVEU estas expressões do Elam — viram uma parecida que ele aprovou
// (12/dez, último pedido) o Elam usa TODAS as expressões do Miguel — nada é trocado; el_triste/el_baixo só quando o roteiro pedir pelo nome
// (14/dez) o Elam não usa mais o rosto "atento" de boca reta horizontal: volta sempre ao rosto NORMAL dele (sorrisinho)
// (14/dez) também REMOVIDOS: o 😯 (el_uau) e os rostos de surpresa/espanto — viram o rosto normal
const ELAM_REMOVIDAS = { atento: "el_normal", neutro: "el_normal", el_uau: "el_normal", surpresa: "el_normal", espanto: "el_normal", admirado: "el_normal", assustado: "el_normal" };
export function nomeExpressao(n) {
  if (!n) return null;
  const k0 = n.toLowerCase().trim();
  const k = EXPRESSOES[k0] ? k0 : ALIAS[k0] || null;
  if (k && typeof window !== "undefined" && (window.ELAM_BONECO || "c") !== "miguel" && window.ELAM_COMO_MIGUEL === false && ELAM_REMOVIDAS[k]) return ELAM_REMOVIDAS[k];
  return k;
}
export function expressao(nome) {
  return { ...BASE, ...(EXPRESSOES[nome] || {}) };
}

// Gestos: ângulos dos braços (ombro x/z, cotovelo) e do tronco.
// L = braço esquerdo do personagem.
// Braços RETOS (pedido do usuário): cotovelo esticado (le/re = 0) em TODOS os gestos, sem exceção.
// ly/ry: giro do ombro (aponta para onde o cotovelo dobra; usado nos braços cruzados).
const G0 = { lx: 0, lz: 0.08, le: 0, ly: 0, rx: 0, rz: -0.08, re: 0, ry: 0, lean: 0, shrug: 0 };
const RETO = { lx: -0.15, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0 };
export const GESTOS = {
  repouso: { ...RETO },
  queixo: { ...RETO, lean: 0.06 },
  surpresa: { lx: -0.35, lz: 0.4, le: 0, rx: -0.35, rz: -0.4, re: 0, lean: -0.06, shrug: 0.04 },
  esperto: { ...RETO, rx: -0.75, rz: -0.2, lean: 0.04 },
  explicar: { ...RETO, rx: -0.65, rz: -0.3 },
  rir: { lx: -0.3, lz: 0.18, le: 0, rx: -0.3, rz: -0.18, re: 0, lean: 0.08 },
  encolher: { lx: -0.2, lz: 0.3, le: 0, rx: -0.2, rz: -0.3, re: 0, shrug: 0.07 },
  peito: { ...RETO, lean: 0.03 },
  medo: { lx: -0.5, lz: 0.22, le: 0, rx: -0.5, rz: -0.22, re: 0, lean: -0.08, shrug: 0.06 },
  // ---- novos gestos (pedido do usuário). Exceções à regra dos braços retos, pedidas por ele:
  // braços cruzados (pergunta mais ácida para Deus) e coçar a cabeça.
  cruzados: { lx: -0.62, lz: -0.04, le: 1.6, ly: -1.45, rx: -0.92, rz: 0.04, re: 1.55, ry: 1.45, lean: -0.05, shrug: 0.03 },
  cocar: { ...RETO, rx: -2.55, rz: -0.3, re: 1.75, lean: 0.03 },
  // (19/dez) Elam coçando a cabeça: mão do LADO da cabeça grande (visível), cotovelo aberto pra fora
  el_cocar: { ...RETO, rx: -2.5, rz: -0.75, re: 1.6, ry: 0.6, lean: 0.02, soUm: 1 },
  // braços retos:
  abrir: { lx: -0.45, lz: 0.8, le: 0, rx: -0.45, rz: -0.8, re: 0, lean: -0.03, shrug: 0.04 },
  apontar: { ...RETO, rx: -3.0, rz: -0.18 },
  protesto: { lx: -0.95, lz: 0.08, le: 0, rx: -0.95, rz: -0.08, re: 0, lean: 0.06 },
  // ---- ELAM: gestos com cotovelo dobrado (só dele; o Miguel continua com braços retos) ----
  // braços pra frente formando um "V" (mãos se encontrando à frente, no colo)
  el_v: { lx: -0.72, lz: -0.3, le: 0.6, ly: -0.78, rx: -0.72, rz: 0.3, re: 0.6, ry: 0.78, lean: 0.08, soUm: 1 },
  // triste: o mesmo V, ombros e tronco mais pra frente, encolhido
  el_v_triste: { lx: -0.62, lz: -0.28, le: 0.55, ly: -0.78, rx: -0.62, rz: 0.28, re: 0.55, ry: 0.78, lean: 0.2, shrug: -0.02, soUm: 1 },
  // 1ª pergunta do Elam: levanta UM braço (mão aberta à frente, cotovelo levemente dobrado); soUm = o outro não espelha
  // (14/dez) como o Miguel: na pergunta UM braço sobe RETO (cotovelo esticado) e depois abaixa
  el_pergunta: { ...RETO, rx: -1.15, rz: -0.22, re: 0, soUm: 1 },
  el_fofura: { lx: -1.0, lz: -0.32, le: 2.2, ly: -0.3, rx: -1.0, rz: 0.32, re: 2.2, ry: 0.3, lean: 0.02 },
  el_testa: { ...RETO, rx: -2.2, rz: 0.25, re: 1.9, lean: 0.06 },
  el_vitoria: { lx: -2.9, lz: 0.35, le: 0.2, rx: -2.9, rz: -0.35, re: 0.2, lean: -0.08, shrug: 0.03 },
  el_seila: { lx: -0.35, lz: 0.75, le: 1.2, ly: 0.9, rx: -0.35, rz: -0.75, re: 1.2, ry: -0.9, shrug: 0.08 },
  el_pedindo: { lx: -0.75, lz: -0.15, le: 2.0, ly: -0.85, rx: -0.75, rz: 0.15, re: 2.0, ry: 0.85, lean: 0.05 },
  el_queixo: { lx: -0.6, lz: -0.05, le: 1.4, ly: -1.3, rx: -0.55, rz: 0.3, re: 2.3, lean: 0.06 },
  el_aconchego: { lx: -0.62, lz: -0.04, le: 1.9, ly: -1.45, rx: -0.85, rz: 0.04, re: 1.85, ry: 1.45, shrug: 0.05 },
  el_atento: { lx: -0.55, lz: -0.12, le: 0.35, rx: -0.55, rz: 0.12, re: 0.35, lean: 0.22 },
  el_oi: { ...RETO, rx: -2.5, rz: -0.55, re: 0.7 },
  el_desanimo: { lx: 0.05, lz: 0.05, le: 0, rx: 0.05, rz: -0.05, re: 0, lean: 0.18, shrug: -0.04 },
  el_cabeca: { lx: -2.5, lz: 0.2, le: 1.9, rx: -2.5, rz: -0.2, re: 1.9, lean: -0.03 },
  el_eu: { ...RETO, rx: -0.75, rz: 0.15, re: 1.9, ry: 1.2 },
  el_voce: { ...RETO, rx: -1.5, rz: 0.08, re: 0.05, lean: 0.05, soUm: 1 },   // (25/dez) aponta pra pessoa (pra câmera), braço reto pra frente
  el_piscadinha: { ...RETO, rx: -1.2, rz: -0.2, re: 0.9, lean: 0.04 },
  el_coracao: { lx: -0.5, lz: -0.15, le: 1.7, ly: -0.9, rx: -0.5, rz: 0.15, re: 1.7, ry: 0.9, lean: 0.05 },
  // (14/dez) ESPANTO/UAU do Elam: só UM braço sobe (até a altura do peito) e o corpo vai pra TRÁS
  el_espanto: { ...RETO, rx: -1.1, rz: -0.3, re: 0, lean: -0.2, shrug: 0.05, soUm: 1 },
  el_vitoria1: { ...RETO, rx: -2.6, rz: -0.4, re: 0.3, lean: -0.06, soUm: 1 },
  el_preguica: { lx: -3.0, lz: 0.15, le: 0.15, rx: -3.0, rz: -0.15, re: 0.15, lean: -0.1, shrug: 0.06 },
};
// expressão -> gesto padrão (o roteiro pode sobrescrever)
export const GESTO_DA_EXPRESSAO = {
  curioso: "explicar", surpresa: "surpresa", espanto: "surpresa", esperto: "esperto",
  pensativo: "queixo", lembrando: "queixo", risada: "rir", medo: "medo", assustado: "medo",
  confuso: "encolher", vergonha: "peito",
  emburrado: "cruzados", desconfiado: "cruzados", el_vantagem: "cruzados", el_vergonha: "encolher", el_baixo: "el_v", el_triste: "el_v_triste", el_triste_seco: "el_v_triste", indignado: "protesto", duvida: "cocar", admirado: "surpresa",
};
// (14/dez) o Elam nunca levanta os DOIS braços lá em cima: espanto/uau = um braço + corpo pra trás
export const ELAM_GESTO = { surpresa: "el_espanto", medo: "el_espanto", el_vitoria: "el_vitoria1", el_cabeca: "el_espanto", el_preguica: "repouso", abrir: "el_espanto", cocar: "el_pergunta" }; // coçar a cabeça some atrás da cabeça grande
export const ELAM_GESTO_EXPR = { el_uau: "el_espanto", espanto: "el_espanto", surpresa: "el_espanto", admirado: "el_espanto", assustado: "el_espanto", el_eu: "el_espanto" };
// (20/dez) `sentado: joelhos` no roteiro: o Elam senta com os joelhos dobrados e os pés no chão, e no repouso
// os braços ficam retos com as mãos apoiadas em cima das coxas, perto dos joelhos
const REPOUSO_JOELHOS = { lx: -0.22, lz: 0.17, le: 0, rx: -0.22, rz: -0.17, re: 0 };
export function gesto(nome) {
  const joelhos = typeof window !== "undefined" && window.ELAM_SENTADO === "joelhos";
  if (joelhos && (!GESTOS[nome] || nome === "repouso")) return { ...G0, ...REPOUSO_JOELHOS };
  return { ...G0, ...(GESTOS[nome] || GESTOS.repouso) };
}

// Trilha de estados: [{t, v:{...}}] ordenada; devolve o estado interpolado em t.
export function amostrar(trilha, t, transicao = 0.35) {
  if (!trilha.length) return null;
  if (t <= trilha[0].t) return trilha[0].v;
  let i = 0;
  while (i + 1 < trilha.length && trilha[i + 1].t <= t) i++;
  return estadoNoIndice(trilha, i, t, transicao);
}
function estadoNoIndice(trilha, i, t, transicao) {
  const cur = trilha[i];
  if (i === 0) return cur.v;
  // de onde partimos = estado exato no instante em que esta chave começou
  const de = estadoNoIndice(trilha, i - 1, cur.t, transicao);
  const dur = cur.transicao ?? transicao;
  const k = ease.inOut(clamp01((t - cur.t) / dur));
  const out = {};
  for (const key in cur.v) out[key] = lerp(de[key] ?? cur.v[key], cur.v[key], k);
  return out;
}

// Piscadas determinísticas: devolve 0 (aberto) .. 1 (fechado)
export function piscar(t, seed = 3) {
  const periodo = 3.4;
  const n = Math.floor(t / periodo);
  const off = noise1(n * 1.7, seed) * 2.2;
  const local = t - n * periodo - off;
  if (local < 0 || local > 0.16) return 0;
  return Math.sin((local / 0.16) * Math.PI);
}

// Envelope de fala (lipsync) amostrado a `fps` por fala.
export function amplitude(fala, t) {
  if (!fala || t < fala.inicio || t > fala.fim) return 0;
  const env = fala.envelope;
  const x = (t - fala.inicio) * fala.envFps;
  const i = Math.floor(x), f = x - i;
  const a = env[i] ?? 0, b = env[i + 1] ?? 0;
  return a + (b - a) * f;
}

// ---------------- Olhar do Miguel nas cenas de diálogo ----------------
// Pedido do usuário: o Miguel NÃO fica o tempo todo com o rosto virado para cima (onde Deus está).
// Ele alterna: fala com Deus olhando para cima; às vezes responde olhando para frente, um pouco de lado
// (nunca direto para a câmera — as câmeras ficam do lado -x, então "frente" vira para +x ou para baixo);
// com vergonha olha para baixo, cora e leva a mão perto da boca; pensando, olha para o lado/alto.
// O vídeo sempre termina com ele olhando para Deus.
// deus: peso do olhar para Deus (0..1); yaw/pitch: olhar quando não é para Deus (pitch>0 = para baixo);
// ex/ey: desvio dos olhos no rosto; mao: mão direita perto da boca (0..1); vai: balanço lateral da cabeça.
const O0 = { deus: 0, yaw: 0, pitch: 0, ex: 0, ey: 0, mao: 0, vai: 0, fica: 0 };
export const OLHARES = {
  deus: { ...O0, deus: 1, ex: -0.02, ey: 0.015 },
  frente: { ...O0, yaw: 0.34, pitch: 0.06, ex: 0.022, ey: -0.005, vai: 1 },
  frente2: { ...O0, yaw: 0.27, pitch: 0.17, ex: 0.024, ey: -0.018, vai: 1 },
  lado: { ...O0, yaw: 0.42, pitch: 0.02, ex: 0.028, ey: 0, vai: 0.7 },
  pensando: { ...O0, yaw: 0.36, pitch: -0.2, ex: 0.028, ey: 0.028, vai: 0.5 },
  baixo: { ...O0, yaw: 0.18, pitch: 0.3, ex: 0.012, ey: -0.03, vai: 0.6 },
  // (26/dez) Elam de frente, pergunta que ele puxa lá do fundo: olha pro OUTRO lado (oposto a Deus), um pouco pra baixo, e volta (como o Miguel)
  outro: { ...O0, yaw: 0.5, pitch: 0.22, ex: 0.02, ey: -0.01, vai: 0.35, fica: 1 },
  vergonha: { ...O0, yaw: -0.2, pitch: 0.24, ex: -0.015, ey: -0.03, mao: 0, vai: 0.4 }, // sem a mão no rosto (pedido do usuário)
};
const ALIAS_OLHAR = { god: "deus", ceu: "deus", cima: "deus", ahead: "frente", forward: "frente", down: "baixo", shy: "vergonha", thinking: "pensando" };
export function olharModo(n) {
  const k = ALIAS_OLHAR[n] || n;
  return { ...(OLHARES[k] || OLHARES.deus) };
}

// Monta a trilha de olhar a partir das falas. `ehDele(f)` = a fala é do personagem.
export function trilhaOlhar(falas, id) {
  const tr = [{ t: 0, v: olharModo("deus") }];
  let alterna = 0;
  const frente = () => (alterna++ % 2 ? "frente2" : "frente");
  const seq = (ini, fim, modos, transicao = 0.55) =>
    modos.forEach(([m, frac]) => tr.push({ t: ini + (fim - ini) * frac, v: olharModo(m), transicao }));
  falas.forEach((f, i) => {
    const prox = falas[i + 1];
    const ultima = !prox;
    const dur = f.fim - f.inicio;
    const ini = Math.max(0.001, f.inicio - 0.2);
    // direção explícita no roteiro: [olhar: frente>deus] (dividida igualmente no tempo da fala)
    if (f.olhar) {
      const ms = f.olhar.split(">").map((x) => x.trim().toLowerCase());
      ms.forEach((m, k) => tr.push({ t: k === 0 ? ini : f.inicio + (dur * k) / ms.length, v: olharModo(m), transicao: 0.55 }));
      return;
    }
    if (ultima) { tr.push({ t: ini, v: olharModo("deus"), transicao: 0.6 }); return; }
    // (26/dez, usuário) ELAM DE FRENTE: pergunta pensada = olha pra Deus → pro outro lado, um pouco pra baixo → volta pra Deus
    //   (inclusive na 1ª pergunta); pergunta aflita (triste/preocupado) = só o rosto triste, olhando pra Deus
    const defrente = typeof window !== "undefined" && window.ELAM_DEFRENTE;
    if (defrente && f.personagem === id && /\?\s*["”']?$/.test(f.texto.trim())) {
      const e0 = nomeExpressao(f.emocao) || "neutro";
      if (["tristeza", "preocupacao", "medo", "el_triste_seco", "el_triste_rosto", "el_triste"].includes(e0) || dur < 1.6) { tr.push({ t: ini, v: olharModo("deus"), transicao: 0.6 }); return; }
      seq(ini, f.fim, [["deus", 0], ["outro", 0.28], ["deus", 0.7]], 0.5); return;
    }
    // pedido do usuário: na primeira pergunta o Miguel olha só para Deus
    if (i === 0 && f.personagem === id) { tr.push({ t: ini, v: olharModo("deus"), transicao: 0.6 }); return; }
    if (f.personagem === id) {
      const e = nomeExpressao(f.emocao) || "neutro";
      const pergunta = /\?\s*$/.test(f.texto);
      if (e === "vergonha") seq(ini, f.fim, [["vergonha", 0]]);
      else if (["surpresa", "espanto", "comovido", "brilho", "alegria", "admirado"].includes(e)) seq(ini, f.fim, [["deus", 0]]);
      else if (e === "pensativo" || e === "lembrando") seq(ini, f.fim, dur > 2.5 ? [["pensando", 0], ["deus", 0.62]] : [["pensando", 0]]);
      else if (e === "tristeza") seq(ini, f.fim, pergunta || dur > 3 ? [["baixo", 0], ["deus", 0.5]] : [["baixo", 0]]);
      else if (e === "emburrado") seq(ini, f.fim, dur > 2 ? [["lado", 0], ["deus", 0.6]] : [["lado", 0]]);
      else if (e === "bravo" || e === "determinacao" || e === "indignado") seq(ini, f.fim, dur > 2.2 ? [["lado", 0], ["deus", 0.55]] : [[alterna++ % 2 ? "deus" : "lado", 0]]);
      else if (["esperto", "ironico", "desconfiado", "duvida"].includes(e)) seq(ini, f.fim, dur > 2 ? [["frente", 0], ["deus", 0.55]] : [["frente", 0]]);
      else if (pergunta) seq(ini, f.fim, dur > 3.2 ? [[frente(), 0], ["deus", 0.45]] : [["deus", 0]]);
      else seq(ini, f.fim, dur > 3 ? [[frente(), 0], ["deus", 0.6]] : [[frente(), 0]]);
    } else {
      // Deus fala: o Miguel escuta olhando para cima; a reação muda o olhar
      const r = f.reacao?.[id] ? nomeExpressao(f.reacao[id]) : null;
      const tr0 = f.reacaoT?.[id] ?? f.inicio + 0.35;
      tr.push({ t: ini, v: olharModo("deus"), transicao: 0.6 });
      if (r === "vergonha") tr.push({ t: tr0 + 0.3, v: olharModo("vergonha"), transicao: 0.6 });
      else if (r === "tristeza") tr.push({ t: Math.max(tr0, f.inicio + dur * 0.35), v: olharModo("baixo"), transicao: 0.7 });
      else if (r === "bravo" || r === "emburrado") tr.push({ t: Math.max(tr0, f.inicio + dur * 0.4), v: olharModo("lado"), transicao: 0.6 });
      else if (r === "pensativo" && dur > 3) {
        tr.push({ t: f.inicio + dur * 0.42, v: olharModo(alterna++ % 2 ? "pensando" : "frente2"), transicao: 0.7 });
        if (dur > 5.5) tr.push({ t: f.inicio + dur * 0.8, v: olharModo("deus"), transicao: 0.7 });
      } else if (!r && dur > 6) {
        // fala longa de Deus: ele desvia o olhar um pouco (pensando) e volta a olhar para cima
        tr.push({ t: f.inicio + dur * 0.4, v: olharModo(alterna++ % 2 ? "frente2" : "pensando"), transicao: 0.7 });
        tr.push({ t: f.inicio + dur * 0.75, v: olharModo("deus"), transicao: 0.7 });
      }
    }
  });
  tr.sort((a, b) => a.t - b.t);
  return tr;
}

// Pedido do usuário: o corte de câmera NÃO pode "engolir" um movimento de cabeça ou uma reação.
// Se um corte cai logo antes, durante ou logo depois do começo de uma mudança, a mudança é
// empurrada para começar um pouco DEPOIS do corte, inteira dentro do plano novo.
export function respeitarCortes(trilha, cortes, { antes = 0.3, padrao = 0.45 } = {}) {
  for (let i = 1; i < trilha.length; i++) {
    const k = trilha[i];
    const d = k.transicao ?? padrao;
    // troca marcada para o corte (k.corte): acontece EXATAMENTE no corte, escondida pela troca de ângulo
    if (k.corte) { const c = cortes.find((c) => Math.abs(c - k.t) < 0.35); if (c !== undefined) k.t = c + 0.01; continue; }
    // corte logo antes do começo ou no meio da transição -> a transição começa depois do corte
    for (const c of cortes) if (c > k.t - antes && c < k.t + d) k.t = c + antes;
  }
  trilha.sort((a, b) => a.t - b.t);
  // duas mudanças empurradas para o mesmo instante: fica só a mais nova
  return trilha.filter((k, i) => !(trilha[i + 1] && trilha[i + 1].t - k.t < 0.05));
}
