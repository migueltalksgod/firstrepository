// Cena de AÇÃO: "o último segundo".
// Reaproveita a rua do flashback, mas congela o instante em que o carro passa
// colado no Miguel (tempo quase parado), com um clima mais escuro e frio.
// A câmera se aproxima devagar do rosto dele. Usa os mesmos marcos da
// cena rua-bicicleta ([acao: queda], [acao: carro-passa]).
import * as Rua from "./rua-bicicleta.js";

export const perfil = { id: "rua-ultimo-segundo", nome: "Rua — o último segundo", tipo: "acao" };

export function sons(m, cena) {
  const t0 = cena?.inicio ?? 0;
  return [
    { som: "batida", t: t0 + 0.1, vol: 0.9 },
    { som: "passagem-lenta", t: t0 - 0.2, vol: 0.45 },
  ];
}

export function expressoes(m, cena) {
  const t0 = cena?.inicio ?? 0;
  return [{ t: t0, expr: "espanto" }, { t: t0 + 1.6, expr: "medo", transicao: 0.8 }];
}

export function construir(THREE, kit) {
  const base = Rua.construir(THREE, kit);
  let inicio = 0;
  // tempo "congelado": o carro alinhado com o Miguel, andando muito devagar
  const congelado = (t, marcos) => {
    const T = Rua.tempos(marcos);
    return T.tpass - 0.12 + Math.max(0, t - inicio) * 0.035;
  };
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  let xF = null;
  return {
    ...base,
    atualizar(t, { marcos, inicio: ini }) {
      if (ini !== undefined) inicio = ini;
      const poses = base.atualizar(congelado(t, marcos), { marcos });
      if (xF === null) xF = poses.miguel.pos.x;
      return poses;
    },
    planos(marcos, fimCena, ini) {
      inicio = ini;
      const p = base.atualizar(congelado(ini, marcos), { marcos }).miguel.pos;
      const x = p.x, z = p.z;
      return [
        // baixo, entre o carro e o Miguel, aproximando devagar do rosto dele
        { inicio: ini, fim: fimCena, fn: (t, u) => ({
          pos: v3(x + 4.4 - u * 1.0, 1.15 + u * 0.3, 3.6),
          alvo: v3(x - 0.4, 1.1, 1.75 + u * 0.4),
          fov: 46 - u * 4,
        }) },
      ];
    },
    nevoa: { cor: 0x7d8aa3, densidade: 0.03 },
    exposicao: 0.78,
  };
}
