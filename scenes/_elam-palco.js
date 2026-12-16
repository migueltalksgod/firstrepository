// Base comum dos cenários novos do Elam (16/dez/2026): reaproveita da ilha do Elam SÓ o "mundo visual"
// (céu real, estrelas, planetas, estrelas cadentes, partículas amarelas, luzes e acabamento de imagem),
// para nenhum cenário parecer outra animação. A ilha (chão, pedra, baú, flores, cristais…) é escondida
// e cada cenário monta o seu próprio chão e objetos, no mesmo estilo LISO e arredondado.
// O Elam senta sempre com o topo do assento em y = 0.62, em (0, 0.62, -0.42).
import { construir as construirIlha } from "./ilha-elam.js";

export function palcoElam(THREE, kit, { ceu } = {}) {
  const w = typeof window !== "undefined" ? window : {};
  const ceuAntes = w.ELAM_CEU;
  if (ceu && !w.ELAM_CEU) w.ELAM_CEU = ceu; // céu próprio do cenário (só se o roteiro não escolheu outro)
  const base = construirIlha(THREE, kit);
  w.ELAM_CEU = ceuAntes;
  // esconde tudo o que é da ilha; fica: luzes, céu/estrelas (renderOrder ≤ −9), coisas bem longe (planetas, Terra,
  // estrelas cadentes) e as partículas amarelas flutuando
  for (const o of base.root.children) {
    const longe = o.position.length() > 15;
    const particulas = o.isInstancedMesh && o.material?.color?.getHex?.() === 0xffd27a;
    const manter = o.isLight || o.renderOrder <= -9 || longe || particulas || (!o.isMesh && !o.isGroup && !o.isInstancedMesh && !o.isPoints);
    if (!manter) o.visible = false;
  }
  const luzes = base.root.children.filter((o) => o.isLight);
  const chave = luzes.find((l) => l.isDirectionalLight && l.castShadow);
  return { base, root: base.root, luzes, chave };
}

// material liso padrão dos cenários do Elam
export const liso = (THREE, cor, extra = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.85, ...extra });
