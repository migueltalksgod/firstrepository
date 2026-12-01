// Câmeras: cada plano é uma função do progresso u (0..1) dentro do plano.
// Devolve { pos, alvo, fov }. As posições são relativas às âncoras do
// personagem principal e do cenário, então servem para qualquer cenário.
//
// Para criar um plano novo, adicione uma entrada em PLANOS.
// No roteiro, use [camera: nome] antes de uma fala para forçar o plano.

const v = (THREE, x, y, z) => new THREE.Vector3(x, y, z);

export const PLANOS = {
  // Abertura/gancho: rosto em destaque desde o quadro 0, aproximação lenta.
  // Abertura: começa LONGE (a ilha inteira no espaço) e vem num zoom lento
  // até ficar bem pertinho do rosto do Miguel.
  gancho: (THREE, a, u) => {
    const k = u * u * (3 - 2 * u);
    const de = v(THREE, -3.4, 3.4, 16.5), ate = v(THREE, -0.75, 0.15, 4.3);
    const alvoDe = v(THREE, 0.6, -1.5, -0.3), alvoAte = v(THREE, 0, -0.5, 0);
    return {
      pos: a.rosto.clone().add(de.lerp(ate, k)),
      alvo: a.rosto.clone().add(alvoDe.lerp(alvoAte, k)),
      fov: 44 - k * 6,
    };
  },
  // Plano médio 3/4 (corpo inteiro sentado + parte da ilha)
  medio: (THREE, a, u) => ({
    pos: a.corpo.clone().add(v(THREE, -2.6 + u * 0.4, 1.0, 7.6 - u * 0.5)),
    alvo: a.corpo.clone().add(v(THREE, 0, 0.75, 0)),
    fov: 42,
  }),
  // Close no rosto, do lado para onde ele olha (lado direito do rosto dele)
  close: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -1.5 + u * 0.15, 0.2, 4.7 - u * 0.35)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.45, 0)),
    fov: 40,
  }),
  // Close quase de frente (para variar entre falas seguidas)
  close2: (THREE, a, u) => ({
    pos: a.rosto.clone().add(v(THREE, -0.55 + u * 0.1, 0.35, 4.6 - u * 0.35)),
    alvo: a.rosto.clone().add(v(THREE, 0, -0.45, 0)),
    fov: 40,
  }),
  // Plano de Deus: câmera atrás do Miguel, olhando para a luz no céu.
  deus: (THREE, a, u) => {
    const alvo = a.cabeca.clone().lerp(a.fonte, 0.42 + u * 0.04);
    return { pos: a.cabeca.clone().add(v(THREE, 3.6 - u * 0.4, 0.2, -6.8 + u * 0.5)), alvo, fov: 50 };
  },
  // Contra-plongée frontal: Miguel olhando para cima, céu atrás
  contraplongee: (THREE, a, u) => ({
    pos: a.cabeca.clone().add(v(THREE, -1.8 + u * 0.3, -1.4, 4.8 - u * 0.3)),
    alvo: a.cabeca.clone().add(v(THREE, 0, 0.3, 0)),
    fov: 44,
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

// Diretor automático: escolhe o plano de cada fala quando o roteiro não diz.
// Regras simples: abre no gancho (corpo inteiro + espaço para o título);
// Deus (só voz) -> câmera continua no Miguel (close/médio); falas seguidas do Miguel alternam
// close/médio/close2; a última fala do episódio -> lento. Trecho sem falas
// (ex.: volta do flashback) -> lento.
export function dirigir(falas, fim, { inicio = 0, abertura = true, ultimaGeral = null } = {}) {
  const planos = [];
  let ultimoMiguel = 0;
  let deusCount = 0;
  const ciclo = ["close", "medio", "close2"];
  if (!falas.length) return [{ tipo: "lento", inicio, fim }];
  falas.forEach((f, i) => {
    let tipo = f.camera;
    if (!tipo) {
      if (i === 0 && abertura) tipo = "gancho";
      else if (f.id === ultimaGeral) tipo = "lento";
      // Deus é só voz: a câmera continua no Miguel, que ouve e reage.
      // Logo depois da abertura, Deus responde sem corte (o zoom lento continua).
      else if (f.presenca && i === 1 && abertura) tipo = "gancho";
      else if (f.presenca) tipo = ["close2", "medio", "close"][deusCount++ % 3];
      else tipo = ciclo[ultimoMiguel++ % ciclo.length];
    }
    // o plano começa um pouco antes da fala (o corte antecipa a voz)
    const ini = i === 0 ? inicio : Math.max(inicio, f.inicio - 0.25);
    planos.push({ tipo, inicio: ini });
  });
  const out = [];
  for (const p of planos) {
    if (out.length && out[out.length - 1].tipo === p.tipo) continue;
    out.push(p);
  }
  // última fala do episódio: depois dela, a câmera se afasta até o fim
  const ultima = falas.find((f) => f.id === ultimaGeral);
  if (ultima && ultima.fim + 0.3 < fim) out.push({ tipo: "afastar", inicio: ultima.fim + 0.3 });
  out.forEach((p, i) => (p.fim = i + 1 < out.length ? out[i + 1].inicio : fim));
  return out;
}

// Pequeno "respiro" de câmera na mão, determinístico
export function tremor(t, k = 1) {
  const s = (a, b) => Math.sin(t * a + b);
  return { x: (s(0.7, 1) + s(1.9, 4) * 0.4) * 0.012 * k, y: (s(0.9, 2) + s(2.3, 7) * 0.3) * 0.01 * k };
}
