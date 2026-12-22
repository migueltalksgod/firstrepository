// ELAM 11: a TELA do tablet em primeira pessoa (POV do Elam): o feed descendo com as fotos felizes dos outros
// (amigos se casando, gente em Paris, festa em família). Modo "lily": o feed para na selfie da Lily sorrindo e a câmera chega perto.
// Desenho em canvas no estilo do Elam: rostos quadrados, olhos de bloco com brilho, sorrisos.
const W = 720, POST = 900;

function pessoa(g, x, y, s, o) {
  const { pele = "#f2c8a0", cabelo = "#5a3a24", roupa = "#7fcab4", longo = false, sorriso = 1, olhosFechados = false } = o;
  g.fillStyle = roupa; g.fillRect(x - s * 0.62, y + s * 0.55, s * 1.24, s * 1.1);                     // tronco
  if (longo) { g.fillStyle = cabelo; g.fillRect(x - s * 0.62, y - s * 0.55, s * 1.24, s * 1.3); }
  g.fillStyle = pele; g.fillRect(x - s * 0.5, y - s * 0.5, s, s);                                      // cabeça quadrada
  g.fillStyle = cabelo; g.fillRect(x - s * 0.56, y - s * 0.62, s * 1.12, s * 0.32);                     // franja
  for (let i = 0; i < 4; i++) g.fillRect(x - s * 0.5 + i * s * 0.25, y - s * 0.32, s * 0.2, s * (0.08 + (i % 2) * 0.06));
  g.fillStyle = "#1a1a1a";
  for (const dx of [-0.2, 0.2]) {
    if (olhosFechados) g.fillRect(x + dx * s - s * 0.08, y + s * 0.02, s * 0.16, s * 0.04);
    else { g.fillRect(x + dx * s - s * 0.07, y - s * 0.05, s * 0.14, s * 0.18); g.fillStyle = "#fff"; g.fillRect(x + dx * s - s * 0.03, y - s * 0.03, s * 0.05, s * 0.05); g.fillStyle = "#1a1a1a"; }
  }
  g.strokeStyle = "#5a2a2a"; g.lineWidth = s * 0.06; g.beginPath(); g.arc(x, y + s * 0.16, s * 0.16 * sorriso, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.fillStyle = "rgba(240,120,120,0.35)"; g.fillRect(x - s * 0.38, y + s * 0.14, s * 0.12, s * 0.06); g.fillRect(x + s * 0.26, y + s * 0.14, s * 0.12, s * 0.06);
}
function cabecalho(g, y, nome, cor) {
  g.fillStyle = "#ffffff"; g.fillRect(0, y, W, 90);
  g.fillStyle = cor; g.beginPath(); g.arc(52, y + 45, 28, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#222"; g.font = "bold 30px Arial"; g.fillText(nome, 96, y + 56);
  g.fillStyle = "#999"; g.fillText("•••", W - 80, y + 56);
}
function rodape(g, y, legenda, curtidas) {
  g.fillStyle = "#ffffff"; g.fillRect(0, y, W, 150);
  g.fillStyle = "#e0245e"; g.font = "44px Arial"; g.fillText("♥", 28, y + 56);
  g.fillStyle = "#333"; g.font = "40px Arial"; g.fillText("💬  ➤", 96, y + 56);
  g.fillStyle = "#222"; g.font = "bold 28px Arial"; g.fillText(curtidas + " likes", 28, y + 100);
  g.font = "28px Arial"; g.fillText(legenda, 28, y + 138);
}
export function feed(THREE, kit, modo) {
  const lily = modo === "lily", foto = modo === "foto";
  const posts = foto ? ["foto", "festa"] : lily ? ["festa", "lily"] : ["casamento", "paris", "festa", "casamento2"];
  const c = document.createElement("canvas"); c.width = W; c.height = POST * posts.length; const g = c.getContext("2d");
  g.fillStyle = "#f4f6fb"; g.fillRect(0, 0, W, c.height);
  posts.forEach((p, i) => {
    const y0 = i * POST, fy = y0 + 90, FH = 660;
    if (p === "casamento" || p === "casamento2") {
      cabecalho(g, y0, p === "casamento" ? "jake.and.emily" : "noah_and_grace", "#f2a6b8");
      g.fillStyle = "#cfe8f6"; g.fillRect(0, fy, W, FH); g.fillStyle = "#9ed08a"; g.fillRect(0, fy + FH * 0.7, W, FH * 0.3);
      g.fillStyle = "#ffffff"; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(120 + k * 160, fy + 140, 36, 0, Math.PI * 2); g.fill(); }   // arco de flores
      g.fillStyle = "#f7b8c8"; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(200 + k * 120, fy + 120, 24, 0, Math.PI * 2); g.fill(); }
      pessoa(g, 270, fy + 330, 120, { roupa: "#2a2a3a", cabelo: "#3a2618" });
      pessoa(g, 450, fy + 330, 120, { roupa: "#ffffff", cabelo: "#c8904a", longo: true });
      rodape(g, fy + FH, p === "casamento" ? "Best day of our lives 💍" : "Forever starts today ✨", p === "casamento" ? "1,284" : "962");
    } else if (p === "paris") {
      cabecalho(g, y0, "sophie.travels", "#a6c8f2");
      const gr = g.createLinearGradient(0, fy, 0, fy + FH); gr.addColorStop(0, "#ffb880"); gr.addColorStop(1, "#ffe2b8"); g.fillStyle = gr; g.fillRect(0, fy, W, FH);
      g.fillStyle = "#5a5a6a"; g.beginPath(); g.moveTo(560, fy + 40); g.lineTo(640, fy + FH * 0.85); g.lineTo(480, fy + FH * 0.85); g.closePath(); g.fill(); // torre
      g.fillStyle = "#ffe2b8"; g.beginPath(); g.moveTo(560, fy + 300); g.lineTo(600, fy + FH * 0.85); g.lineTo(520, fy + FH * 0.85); g.closePath(); g.fill();
      pessoa(g, 230, fy + 360, 130, { roupa: "#e85a5a", cabelo: "#2a1d16", longo: true });
      rodape(g, fy + FH, "Paris, you have my heart 🗼❤️", "2,031");
    } else if (p === "festa") {
      cabecalho(g, y0, "the.millers", "#f2d6a6");
      g.fillStyle = "#ffe8c8"; g.fillRect(0, fy, W, FH);
      for (let k = 0; k < 7; k++) { g.fillStyle = ["#e85a5a", "#5aa0e8", "#f2c94a", "#7fcab4"][k % 4]; g.beginPath(); g.ellipse(60 + k * 100, fy + 90 + (k % 2) * 30, 34, 42, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = "#b07a4a"; g.fillRect(40, fy + 470, W - 80, 60);                                                      // mesa
      [[150, "#5aa0e8", "#3a2618"], [290, "#e8a04a", "#c8904a"], [430, "#7fcab4", "#2a1d16"], [570, "#b89ae0", "#e8e4e0"]].forEach(([x, r, h]) => pessoa(g, x, fy + 300, 100, { roupa: r, cabelo: h, olhosFechados: true, sorriso: 1.3 }));
      rodape(g, fy + FH, "Family is everything 🎉", "547");
    } else if (p === "foto") {
      cabecalho(g, y0, "mrs.parker.class", "#f2c94a");
      g.fillStyle = "#cfe8f6"; g.fillRect(0, fy, W, FH); g.fillStyle = "#9ed08a"; g.fillRect(0, fy + FH * 0.62, W, FH * 0.38);
      g.fillStyle = "#c8a87a"; g.fillRect(60, fy + 60, 600, 160); g.fillStyle = "#fff"; g.font = "bold 44px Arial"; g.textAlign = "center"; g.fillText("CLASS PHOTO DAY", W / 2, fy + 160); g.textAlign = "left";
      [[110, "#f4a582", "#5a3420", true], [230, "#3aa87a", "#2a1d16", false], [490, "#7fcab4", "#5a3a24", true], [610, "#e86a5a", "#1a120c", false]].forEach(([x, r, h, l]) => pessoa(g, x, fy + 400, 82, { roupa: r, cabelo: h, longo: l }));
      pessoa(g, 360, fy + 380, 104, { roupa: "#8a6ad0", cabelo: "#c8a040", sorriso: 1.4 });   // o Elam, sorrindo
      rodape(g, fy + FH, "best class ever!! 📸", "23");
    } else if (p === "lily") {
      cabecalho(g, y0, "lily.rose", "#7fcab4");
      g.fillStyle = "#ffd8e0"; g.fillRect(0, fy, W, FH);
      for (let k = 0; k < 18; k++) { g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc((k * 97) % W, fy + ((k * 53) % FH), 10, 0, Math.PI * 2); g.fill(); }
      pessoa(g, W / 2, fy + 320, 230, { roupa: "#7fcab4", cabelo: "#5a3a24", longo: true, sorriso: 1.35 });
      rodape(g, fy + FH, "lol best day ever 😊", "88");
    }
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;

  const root = new THREE.Group();
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // quarto escuro atrás; o tablet ocupa a tela; os polegares do Elam nas bordas
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0x141a30 })); fundo.position.z = -3; root.add(fundo);
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(3.3, 5.0, 0.18), new THREE.MeshStandardMaterial({ color: 0x1e2230, roughness: 0.4 })); root.add(corpo);
  const ASP = 3.0 / 4.6, vis = W / (POST * posts.length) * (4.6 / 3.0) * (3.0 / 3.0);
  tex.repeat.set(1, 4.6 / 3.0 * W / (POST * posts.length)); tex.wrapT = THREE.ClampToEdgeWrapping;
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 4.6), new THREE.MeshBasicMaterial({ map: tex, color: 0xdadada })); tela.position.z = 0.095; root.add(tela);
  const pele = new THREE.MeshStandardMaterial({ color: 0xf2c8a0, roughness: 0.7 });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.75, 0.4), pele); p.position.set(s * 1.55, -1.4, 0.2); p.rotation.z = s * 0.25; root.add(p); }
  const luz = new THREE.AmbientLight(0xffffff, 0.8); root.add(luz);
  const fr = tex.repeat.y; // fração visível do canvas
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const D = Math.max(1, C0.fim - C0.inicio), u = kit.clamp01((t - C0.inicio) / D);
    // offset.y = 1 - fr mostra o topo; vai descendo. No modo lily, desce até a selfie e PARA.
    const max = 1 - fr, alvo = lily ? 0 + 0.02 : 0;
    if (foto) { tex.offset.y = max; return { miguel: { visivel: false } }; }
    const k = lily ? kit.smooth(0.0, 0.45, u) : u * u * (3 - 2 * u);
    tex.offset.y = max - (max - alvo) * k;
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    C0 = { inicio, fim };
    if (foto) return [
      { inicio, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(0.02 * e, 0.4 * e, 6.0 - 3.0 * e), alvo: v3(0.02 * e, 0.38 * e, 0), fov: 46 }; } },  // chega no sorriso do Elam na foto
    ];
    if (lily) return [
      { inicio, fim: inicio + (fim - inicio) * 0.45, fn: () => ({ pos: v3(0, 0, 6.2), alvo: v3(0, 0, 0), fov: 46 }) },
      { inicio: inicio + (fim - inicio) * 0.45, fim, fn: (tt, u) => ({ pos: v3(0, 0.35 + 0.1 * u, 4.4 - 1.4 * u), alvo: v3(0, 0.3, 0), fov: 44 }) },  // chega perto do sorriso dela
    ];
    return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.15 * Math.sin(tt * 0.4), -0.1, 6.0 - 0.6 * u), alvo: v3(0, 0, 0), fov: 46 }) }];
  }
  return { root, atualizar, planos, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, nevoa: { cor: 0x141a30, densidade: 0.001 } };
}
