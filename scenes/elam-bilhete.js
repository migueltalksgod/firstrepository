// ELAM 11: o bilhete do pai na lancheira — "I'm proud of you, son." (inteiro e legível desde o 1º quadro)
import { pecas } from "./_redondo.js";
export const perfil = { id: "elam-bilhete", nome: "Bilhete do pai na lancheira", tipo: "acao" };
export function sons(m, c) { return [{ som: "paginas", t: c.inicio + 0.1, vol: 0.4 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mesa = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: 0xc89a6a, roughness: 0.8 })); mesa.rotation.x = -Math.PI / 2; root.add(mesa);
  // lancheira azul aberta
  root.add(em(rb(4.2, 0.9, 3.0, 0x4a7ac8, 0.15), 0, 0.45, 0)); root.add(em(rb(3.9, 0.7, 2.7, 0xeef2f8, 0.1), 0, 0.62, 0));
  const tampa = em(rb(4.2, 0.18, 3.0, 0x4a7ac8, 0.12), 0, 1.9, -1.6); tampa.rotation.x = -1.35; root.add(tampa);
  root.add(em(rb(1.5, 0.45, 1.3, 0xf2d8a0, 0.2), -1.3, 1.0, -0.8)); root.add(em(bola(0.42, 0.4, 0.42, 0xd83a3a), 1.5, 1.0, -0.8)); root.add(em(cil(0.05, 0.05, 0.25, 0x5a3a20), 1.5, 1.45, -0.8));
  // o bilhete
  const c = document.createElement("canvas"); c.width = 1024; c.height = 640; const g = c.getContext("2d");
  g.fillStyle = "#fffbe8"; g.fillRect(0, 0, 1024, 640); g.strokeStyle = "#c8d8f0"; g.lineWidth = 4; for (let y = 140; y < 640; y += 110) { g.beginPath(); g.moveTo(40, y); g.lineTo(984, y); g.stroke(); }
  g.fillStyle = "#0a1236"; g.font = "italic 900 118px 'Comic Sans MS', 'Segoe Print', cursive"; g.textAlign = "center";
  g.fillText("I'm proud of", 512, 250); g.fillText("you, son.", 512, 400); g.font = "bold 90px Arial"; g.fillStyle = "#d83a3a"; g.fillText("♥  Dad", 600, 560);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const nota = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.62), new THREE.MeshBasicMaterial({ map: tex, color: 0xd8d8d8, fog: false })); nota.rotation.set(-Math.PI / 2 + 0.12, 0, 0.06); nota.position.set(0.0, 1.3, 0.35); root.add(nota);
  root.add(new THREE.HemisphereLight(0xfff4e0, 0x8a6a4a, 1.3)); const s = new THREE.DirectionalLight(0xffe8c8, 1.6); s.position.set(3, 8, 5); root.add(s);
  return { root, atualizar() { return { miguel: { visivel: false } }; },
    planos(m, fim, inicio) { return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.0, 6.2 - 0.25 * u, 1.6 - 0.1 * u), alvo: v3(0.0, 1.1, 0.2), fov: 40 }) }]; },
    estilo: { grade: { contraste: 1.04, saturacao: 1.05, vinheta: 0.2 } }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, nevoa: { cor: 0xc89a6a, densidade: 0.0005 } };
}
