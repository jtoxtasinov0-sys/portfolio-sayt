"use client";

import { useEffect, useRef } from "react";

/*
 * Hero foni: qovurg‘ali (fluted) shisha ortidan shaftoli nur.
 * Shader bir marta chiziladi (o‘lcham o‘zgarganda qayta), natija oddiy 2D canvas’ga ko‘chiriladi
 * va WebGL konteksti darhol bo‘shatiladi — animatsiya yo‘q, telefonni yuklamaydi, rasm yuklab olinmaydi.
 * WebGL bo‘lmasa — .hero-card’dagi CSS gradient (zaxira) ko‘rinib turadi.
 */

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 res;   // CSS px
uniform float dpr;
uniform float rib;  // qovurg‘a eni, CSS px
uniform float mob;  // 1 — telefon/planshet joylashuvi

float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float blob(vec2 p, vec2 c, vec2 r){ vec2 d=(p-c)/r; return exp(-dot(d,d)); }
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }

vec3 field(vec2 p){
  vec3 cream = lin(vec3(0.933,0.949,0.918));
  vec3 sage  = lin(vec3(0.64,0.74,0.62));
  vec3 apr   = lin(vec3(0.98,0.64,0.44));
  vec3 coral = lin(vec3(1.0,0.50,0.40));
  vec3 butter= lin(vec3(1.0,0.87,0.68));
  float hx = res.x*0.5; // portret ekran o‘rtasida
  vec3 c = cream;
  c = mix(c, sage, 0.6*blob(p, vec2(-0.04*res.x, 0.12*res.y), vec2(0.32*res.x, 0.55*res.y)));
  c = mix(c, sage, 0.5*blob(p, vec2(1.04*res.x, 0.30*res.y), vec2(0.28*res.x, 0.50*res.y)));
  vec2 gc = mob > 0.5 ? vec2(hx, res.y*0.64) : vec2(hx + 0.02*res.x, res.y*0.98);
  vec2 gr = mob > 0.5 ? vec2(0.62*res.x, 0.27*res.y) : vec2(0.30*res.x, 0.52*res.y);
  c = mix(c, butter, clamp(blob(p, gc - vec2(0., gr.y*0.45), gr*1.3)*0.85, 0., 1.));
  c = mix(c, apr, clamp(blob(p, gc, gr), 0., 1.));
  c = mix(c, coral, clamp(blob(p, gc + vec2(0., gr.y*0.3), gr*0.5)*0.85, 0., 1.));
  float streak = sin(p.x*0.045 + sin(p.y*0.004)*2.0) * sin(p.x*0.013 + 1.7);
  c *= 1.0 + 0.035*streak;
  return c;
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y*dpr - gl_FragCoord.y) / dpr;
  float idx = floor(p.x/rib);
  float t = fract(p.x/rib);
  float nx = (t - 0.5)*2.0;                      // silindr normali
  float sx = (idx + 0.5)*rib - nx*rib*1.35;     // sinish: ag‘darilgan, kattalashgan tasvir
  float sy = p.y + (h1(idx) - 0.5)*rib*2.0 + nx*nx*rib*0.6;
  vec3 c = mix(field(vec2(sx, sy)), field(p), 0.2);
  float shade = 1.0 + 0.07*(-nx) - 0.13*pow(abs(nx), 7.0);
  float spec = exp(-pow((t - 0.24)*9.0, 2.0));
  c = c*shade + spec*0.05*(0.25 + c*1.6);
  c = pow(max(c, 0.0), vec3(1.0/2.2));
  c += (h2(gl_FragCoord.xy + 0.37) - 0.5)*(3.0/255.0); // tasma (banding) bo‘lmasin
  gl_FragColor = vec4(c, 1.0);
}`;

/** Shader’ni w×h (CSS px) o‘lchamda chizadi; natija — WebGL canvas (yoki null) */
function renderGlass(w: number, h: number, dpr: number) {
  const cv = document.createElement("canvas");
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  const gl = cv.getContext("webgl", { antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const pr = gl.createProgram()!;
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const mobile = w < 1024;
  gl.uniform2f(gl.getUniformLocation(pr, "res"), cv.width / dpr, cv.height / dpr);
  gl.uniform1f(gl.getUniformLocation(pr, "dpr"), dpr);
  gl.uniform1f(gl.getUniformLocation(pr, "rib"), mobile ? 13 : 22);
  gl.uniform1f(gl.getUniformLocation(pr, "mob"), mobile ? 1 : 0);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return { cv, gl };
}

export default function HeroGlass() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let drawn = "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      // manzil paneli yig‘ilishi kabi kichik balandlik o‘zgarishlarida qayta chizilmaydi
      const [pw, ph] = drawn.split("x").map(Number);
      if (pw === w && Math.abs(ph - h) < h * 0.08) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = renderGlass(w, h, dpr);
      if (!r) return;
      canvas.width = r.cv.width;
      canvas.height = r.cv.height;
      canvas.getContext("2d")?.drawImage(r.cv, 0, 0);
      r.gl.getExtension("WEBGL_lose_context")?.loseContext();
      drawn = `${w}x${h}`;
      canvas.classList.add("on");
    };

    draw();
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(draw, 150);
    });
    ro.observe(canvas);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="hero-glass pointer-events-none absolute inset-0 h-full w-full" />;
}
