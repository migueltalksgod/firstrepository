// Personagem: Deus
// Deus é SÓ A VOZ: não aparece em cena (sem corpo, sem luz, sem efeito visual).
// Enquanto ele fala, a câmera mostra o Miguel ouvindo/reagindo, ou a cena
// que ele descreve.
// Voz: grave, marcante e gentil (mistura de vozes Kokoro pt-BR, tom mais baixo,
// corpo nos graves e um leve espaço/reverberação).

export const perfil = {
  id: "deus",
  nome: "Deus",
  nomes: { pt: "Deus", en: "God" },
  aliases: ["God", "Father", "Pai"],
  corLegenda: "#FFE7A3",
  // Etiqueta do nome na legenda (aprovado pelo usuário): fundo amarelo + texto preto.
  etiqueta: { fundo: "#F2C230", texto: "#000000" },
  // Voz do ElevenLabs (escolhida pelo usuário).
  voz: {
    provedor: "elevenlabs",
    voice_id: "CstacWqMhJQlnfLPxRG4", // "Will" (confirmada pelo usuário em 9/dez/2026, depois de testar Clyde, Quentin, Declan, Adam e Oliver)
    modelo: "eleven_multilingual_v2",
    idioma: "pt",
    estabilidade: 0.72, // base; cada fala pode ajustar com [voz: ...] no roteiro
    similaridade: 0.8,
    estilo: 0.12,
    velocidade: 0.88, // um pouco mais lento que o normal (1.0)
    lang: "pt-br",
    // 11/dez/2026 (pedido do usuário): estilo "Pai misericordioso" com a FALA ~10% mais rápida e as pausas iguais
    // (tools/voz.py acelera só os trechos de fala; a legenda é reajustada no build)
    ritmo: 1.0, // velocidade NORMAL (12/dez: o usuário achou melhor sem acelerar)
  },
  // Reserva offline (Kokoro), usada se trocar provedor por "kokoro":
  vozKokoro: {
    // am_onyx dá o corpo grave; pm_santa mantém a pronúncia em português. Alvo ~85-90 Hz.
    mistura: [["pm_santa", 0.55], ["am_onyx", 0.45]],
    lang: "pt-br",
    velocidade: 0.88,
    tom: 0.74,
    efeitos:
      "equalizer=f=100:t=q:w=1:g=4,equalizer=f=2600:t=q:w=1.5:g=-1," +
      "aecho=0.8:0.4:45|95:0.12|0.06",
  },
  tipo: "voz", // só voz: nada é desenhado
};

export function construir(THREE) {
  return { root: new THREE.Group(), atualizar() {}, ancoras: {} };
}
