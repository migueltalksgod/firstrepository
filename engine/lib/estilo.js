// Estilo de imagem por cena (referência de estilo do usuário, 10/dez/2026):
//   cena.estilo = { dof: { foco: <distância em m>, abertura: 0.0025, max: 0.008 }, pintura: 0..1, quente: 0..1 }
// - dof: profundidade de campo (fundo desfocado) nas cenas "reais".
// - pintura: visual de pintura a óleo (filtro Kuwahara + textura de tela) nas cenas de metáfora/exemplo.
// - quente: puxa a cor para o dourado do fim de tarde.
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";

// acabamento de cor (Elam, 12/dez/2026): contraste, saturação e vinheta suave
const GRADE = {
  uniforms: { tDiffuse: { value: null }, contraste: { value: 1.08 }, saturacao: { value: 1.06 }, vinheta: { value: 0.35 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
  fragmentShader: `uniform sampler2D tDiffuse; uniform float contraste; uniform float saturacao; uniform float vinheta; varying vec2 vUv;
    void main(){ vec4 o = texture2D(tDiffuse, vUv); vec3 c = o.rgb;
      float l = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(l), c, saturacao);
      c = (c - 0.5) * contraste + 0.5;
      vec2 d = (vUv - 0.5) * vec2(0.8, 1.0); c *= 1.0 - vinheta * smoothstep(0.25, 0.75, length(d));
      gl_FragColor = vec4(max(c, 0.0), o.a); }`,
};

const PINTURA = {
  uniforms: { tDiffuse: { value: null }, res: { value: null }, forca: { value: 1 }, quente: { value: 0 }, tempo: { value: 0 } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 res; uniform float forca; uniform float quente; uniform float tempo;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float ruido(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
    void main(){
      vec4 orig = texture2D(tDiffuse, vUv);
      vec3 cor = orig.rgb;
      if (forca > 0.001) {
        // pinceladas: o pixel é deslocado ao longo de um "fluxo" de ruído (traços longos e curvos)
        float ang = ruido(vUv * vec2(6.0, 11.0)) * 6.2831;
        vec2 dir = vec2(cos(ang), sin(ang)) / res;
        // Kuwahara de 4 setores (raio ~6 px): achata o detalhe em manchas de tinta
        const int R = 5;
        vec3 m[4]; vec3 s[4];
        for (int k = 0; k < 4; k++) { m[k] = vec3(0.0); s[k] = vec3(0.0); }
        float n = float((R + 1) * (R + 1));
        for (int j = 0; j <= R; j++) for (int i = 0; i <= R; i++) {
          vec2 o = vec2(float(i), float(j)) * 1.35 / res + dir * 2.0;
          vec3 c0 = texture2D(tDiffuse, vUv + vec2(-o.x, -o.y)).rgb; m[0] += c0; s[0] += c0 * c0;
          vec3 c1 = texture2D(tDiffuse, vUv + vec2( o.x, -o.y)).rgb; m[1] += c1; s[1] += c1 * c1;
          vec3 c2 = texture2D(tDiffuse, vUv + vec2( o.x,  o.y)).rgb; m[2] += c2; s[2] += c2 * c2;
          vec3 c3 = texture2D(tDiffuse, vUv + vec2(-o.x,  o.y)).rgb; m[3] += c3; s[3] += c3 * c3;
        }
        float menor = 1e9; vec3 pint = cor;
        for (int k = 0; k < 4; k++) {
          vec3 mu = m[k] / n; vec3 va = abs(s[k] / n - mu * mu);
          float v = va.r + va.g + va.b;
          if (v < menor) { menor = v; pint = mu; }
        }
        // textura de tela + relevo das pinceladas
        float tela = ruido(vUv * res * 0.5) * 0.5 + ruido(vUv * res * 0.13) * 0.5;
        float traco = ruido(vec2(dot(vUv * res, vec2(cos(ang), sin(ang))) * 0.09, dot(vUv * res, vec2(-sin(ang), cos(ang))) * 0.6));
        pint *= 0.9 + 0.12 * traco + 0.06 * (tela - 0.5);
        pint = mix(vec3(dot(pint, vec3(0.299,0.587,0.114))), pint, 1.12); // um pouco mais de cor
        cor = mix(cor, pint, forca);
      }
      if (quente > 0.001) cor = mix(cor, cor * vec3(1.08, 0.98, 0.84) + vec3(0.03, 0.015, 0.0), quente);
      gl_FragColor = vec4(cor, orig.a);
    }`,
};

// Acrescenta os passes de estilo ao composer (antes do OutputPass).
export function passesEstilo(THREE, composer, scene, cam, W, H, estilo = {}) {
  const out = { bokeh: null };
  if (estilo.ao) {
    // sombreamento de contato (oclusão ambiente): cantos, dobras e encostos ficam mais escuros, dá volume
    const ao = new GTAOPass(scene, cam, W, H);
    ao.updateGtaoMaterial({ radius: estilo.ao.raio ?? 0.5, distanceExponent: 1, thickness: 1, scale: 1, samples: 16 });
    ao.blendIntensity = estilo.ao.forca ?? 0.9;
    composer.addPass(ao);
  }
  if (estilo.dof) {
    const d = estilo.dof;
    out.bokeh = new BokehPass(scene, cam, { focus: d.foco ?? 5, aperture: d.abertura ?? 0.0025, maxblur: d.max ?? 0.008 });
    composer.addPass(out.bokeh);
  }
  if ((estilo.pintura ?? 0) > 0 || (estilo.quente ?? 0) > 0) {
    const p = new ShaderPass(PINTURA);
    p.uniforms.res.value = new THREE.Vector2(W, H);
    p.uniforms.forca.value = estilo.pintura ?? 0;
    p.uniforms.quente.value = estilo.quente ?? 0;
    composer.addPass(p);
  }
  if (estilo.grade) {
    const g = new ShaderPass(GRADE);
    for (const k of ["contraste", "saturacao", "vinheta"]) if (estilo.grade[k] !== undefined) g.uniforms[k].value = estilo.grade[k];
    composer.addPass(g);
  }
  return out;
}
