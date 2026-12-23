// Personagem: VOVÔ do Elam (Elam 13, 24/dez/2026) — só VOZ (lembrança), aparece em cena pelo figurino "vovoElam".
// Voz do ElevenLabs: "Grandpa Spuds Oxley" (senhor americano simpático), 3ª voz do vídeo.
export const perfil = {
  id: "vovo",
  nome: "Vovô",
  nomes: { pt: "Vovô", en: "Grandpa" },
  aliases: ["Grandpa", "Vovo", "Vovô", "Avô"],
  corLegenda: "#D8F2DC",
  etiqueta: { fundo: "#3FA36B", texto: "#FFFFFF" },
  voz: { provedor: "elevenlabs", voice_id: "NOpBlnGInO9m6vDvFkFC", modelo: "eleven_v4", idioma: "en", estabilidade: 0.45, similaridade: 0.85, lang: "en", ritmo: 1.0 },
  tipo: "voz",
};
export function construir(THREE) { return { root: new THREE.Group(), atualizar() {}, ancoras: {} }; }
