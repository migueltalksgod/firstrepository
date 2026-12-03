// Bola de luz (símbolo de Deus nas cenas encenadas — pedido do usuário no ep. 6).
// Núcleo branco + halo dourado (sprite) + luz pontual + um rastro de faíscas.
export function textoGlow(THREE, c0 = "rgba(255,255,255,1)", c1 = "rgba(255,226,150,0.55)") {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d"); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, c0); gr.addColorStop(0.25, c0); gr.addColorStop(0.5, c1); gr.addColorStop(1, "rgba(255,210,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}
export function criarOrbe(THREE, kit, { tamanho = 1, luz = 3.5, alcance = 5 } = {}) {
  const g = new THREE.Group();
  const tex = textoGlow(THREE);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  halo.scale.setScalar(1.3 * tamanho); g.add(halo);
  const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.13 * tamanho, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  g.add(nucleo);
  const pl = new THREE.PointLight(0xffe2a0, luz, alcance, 1.4); g.add(pl);
  // rastro: faíscas que seguem as posições passadas
  const rastro = [];
  const trilha = new THREE.Group();
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.55 * (1 - i / 14) }));
    s.scale.setScalar(0.35 * tamanho * (1 - i / 16)); trilha.add(s); rastro.push(s);
  }
  return {
    root: g, trilha, luz: pl,
    // caminho(t) -> Vector3 ; posiciona a bola e as faíscas atrás dela
    mover(caminho, t, { visivel = 1, pulso = true } = {}) {
      g.position.copy(caminho(t));
      const k = visivel * (pulso ? 1 + Math.sin(t * 6) * 0.06 : 1);
      halo.scale.setScalar(1.3 * tamanho * k); nucleo.scale.setScalar(Math.max(0.001, visivel));
      halo.material.opacity = visivel; pl.intensity = luz * visivel;
      rastro.forEach((s, i) => { s.position.copy(caminho(t - (i + 1) * 0.05)); s.material.opacity = 0.55 * (1 - i / 14) * visivel; });
      g.visible = trilha.visible = visivel > 0.01;
    },
  };
}
