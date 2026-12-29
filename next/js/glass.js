/* glass.html header: his video behind frosted glass. When his palm lands, a ripple with colour-split spreads from it,
   liquid-metal blobs form around the hand and follow the cursor. One WebGL2 shader over the video. */
(() => {
const box = document.querySelector("[data-glass]"); if (!box) return;
const cv = box.querySelector("canvas"), ui = box.querySelector(".gl-ui"), gl = cv.getContext("webgl2", { antialias: false, alpha: false });
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!gl) { box.style.background = `#e8731a url(${box.dataset.poster}) center/cover`; ui.classList.add("in"); return; }
const vid = document.createElement("video"); vid.muted = true; vid.playsInline = true; vid.preload = "auto"; vid.src = box.dataset.video;
const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;
const FS = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes, uPar; uniform float uT, uReveal, uHas, uAv;
uniform sampler2D uV; uniform vec3 uB[8]; uniform vec4 uR[8];
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
vec3 scene(vec2 p){
  float A = uRes.x/uRes.y; vec2 uv = A >= uAv ? vec2(p.x/A, p.y*uAv/A) : vec2(p.x/uAv, p.y);
  uv = uv*.985 + .5 + uPar;
  vec3 c = texture(uV, clamp(uv, .002, .998)).rgb;
  c = pow(c, vec3(.96, 1.22, 1.75)) * vec3(1.04, .93, .78);          /* deeper orange, like the reference */
  float g = length(p*vec2(.8,1.)); vec3 f = mix(vec3(1.,.62,.2), vec3(.9,.36,0.), smoothstep(0.,.9,g));
  return mix(f, c, uHas);
}
void main(){
  vec2 p = (gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec2 d = vec2(0.); float hl = 0.;
  for(int i=0;i<8;i++){
    float age = uT-uR[i].z; if(age<0.||age>5.||uR[i].w<=0.) continue;
    vec2 v = p-uR[i].xy; float r = length(v)+1e-4; float w = r-age*.5;
    float env = exp(-w*w*70.)*exp(-age*.85)*uR[i].w; float s = sin(w*62.);
    d += v/r*s*env*.02; hl += max(s,0.)*env;
  }
  vec3 col = vec3(scene(p+d*.7).r, scene(p+d).g, scene(p+d*1.35).b);
  col += vec3(1.,.82,.55)*hl*.16;
  vec2 pp = p+d*.6; float f = 0., fs = 0.; vec2 gr = vec2(0.);
  for(int i=0;i<8;i++){ float rr = uB[i].z; if(rr<=0.) continue; vec2 v = pp-uB[i].xy; float d2 = dot(v,v)+1e-6; f += rr*rr/d2; gr += -2.*rr*rr*v/(d2*d2);
    vec2 vs = v-vec2(.012,-.018); fs += rr*rr/(dot(vs,vs)+1e-6); }
  col *= 1.-.3*smoothstep(.55,1.1,fs);
  float aa = clamp((f-1.)/(fwidth(f)+1e-5),0.,1.);
  if(aa>0.){
    float z = sqrt(clamp(1.-1./f,0.,1.)); vec3 n = normalize(vec3(-normalize(gr+1e-6)*sqrt(1.-z*z), z+.02));
    vec3 r = reflect(vec3(0.,0.,-1.), n);
    vec3 e = vec3(.012,.008,.006);
    e += vec3(1.)*smoothstep(.5,.72,r.y)*smoothstep(.98,.8,r.y);
    e += vec3(1.)*smoothstep(.04,.0,abs(r.x+.5-.3*r.y)-.035)*smoothstep(-.6,.2,r.y)*.9;
    e += vec3(1.,.42,.04)*smoothstep(-.35,-.9,r.y)*.6;
    e = mix(e, vec3(1.,.6,.2), pow(1.-n.z,4.)*.5);
    col = mix(col, e, aa);
  }
  col *= uReveal; col += (hash(gl_FragCoord.xy+uT)-.5)*.02;
  o = vec4(col,1.);
}`;
const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
const la = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([232, 115, 26, 255]));
[gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR)); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
const U = (n) => gl.getUniformLocation(pr, n), AV = 16 / 9, PALM = [0.465, 0.47], TOUCH = 3.0;      /* where and when his palm meets the glass in the video */
let W = 1, H = 1, A = 1, FSC = 1, palm = [0, 0];
const size = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = cv.width = Math.round(cv.clientWidth * d); H = cv.height = Math.round(cv.clientHeight * d); A = W / H; gl.viewport(0, 0, W, H);
  const u = PALM[0] - .5, v = PALM[1] - .5; palm = A >= AV ? [u * A / .985, v * A / AV / .985] : [u * AV / .985, v / .985]; FSC = A >= AV ? Math.min(1.25, A / AV) : .82; };
new ResizeObserver(size).observe(cv); size();
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const HOME = [[.02,.03,.05],[.085,.085,.04],[.075,-.02,.036],[-.045,.075,.03],[.03,-.075,.034],[.135,.03,.024],[-.075,-.02,.022],[0,0,0]];
const B = HOME.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, s: 0 })), R = Array.from({ length: 8 }, () => [0, 0, -99, 0]); let ri = 0;
const ripple = (x, y, amp, t) => { R[ri] = [x, y, t, amp]; ri = (ri + 1) % 8; };
let t0 = performance.now(), touched = false, mouse = null, lastM = [9, 9], par = [0, 0], prev = 0, has = 0, vis = true, fresh = true;
const toP = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width - .5) * A, .5 - (e.clientY - r.top) / r.height]; };
box.addEventListener("pointermove", (e) => { mouse = toP(e); });
box.addEventListener("pointerleave", () => { mouse = null; });
box.addEventListener("pointerdown", (e) => { if (e.target.closest("a")) return; const m = toP(e); if (touched) ripple(m[0], m[1], 1.1, (performance.now() - t0) / 1000); });
vid.addEventListener("loadeddata", () => { fresh = true; });
const begin = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); };
if (reduce) vid.addEventListener("loadedmetadata", () => { vid.currentTime = Math.max(0, vid.duration - .05); }); else begin();
new IntersectionObserver(([en]) => { vis = en.isIntersecting; }).observe(box);
function frame(now) {
  requestAnimationFrame(frame); if (!vis) return;
  const t = (now - t0) / 1000, dt = Math.min(.05, t - prev > 0 ? t - prev : .016); prev = t;
  if (vid.readyState >= 2 && (!vid.paused || fresh || vid.seeking === false && has < 1)) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vid); fresh = false; has = Math.min(1, has + dt * 4); }
  const hx = palm[0], hy = palm[1];
  if (!touched && (vid.currentTime >= TOUCH || reduce && has >= 1 || t > 9)) { touched = true; ripple(hx, hy, 2.2, t); ui.classList.add("in"); B.forEach((b) => { b.x = hx; b.y = hy; b.vx = b.vy = 0; }); }
  const tx = mouse ? Math.max(-1, Math.min(1, mouse[0] / A * 2)) * .006 : 0, ty = mouse ? mouse[1] * .008 : 0;      /* the picture leans a little with the cursor */
  par[0] += (tx - par[0]) * Math.min(1, dt * 3); par[1] += (ty - par[1]) * Math.min(1, dt * 3);
  if (mouse && touched && Math.hypot(mouse[0] - lastM[0], mouse[1] - lastM[1]) > .11) { ripple(mouse[0], mouse[1], .32, t); lastM = mouse.slice(); }
  const flat = new Float32Array(24);
  B.forEach((b, i) => {
    const h = HOME[i]; if (touched) b.s += (1 - b.s) * Math.min(1, dt * (1.6 - i * .1));
    let gx = hx + (h[0] + .014 * Math.sin(t * (.5 + i * .13) + i * 2.1)) * FSC, gy = hy + (h[1] + .014 * Math.cos(t * (.42 + i * .11) + i)) * FSC, k = 26;
    if (mouse && touched) {
      if (i === 1) { gx = mouse[0]; gy = mouse[1]; k = 34; }
      else { const dx = b.x - mouse[0], dy = b.y - mouse[1], d = Math.hypot(dx, dy) + 1e-4; if (d < .2) { const f = (1 - d / .2) * 1.6; b.vx += dx / d * f * dt * 4; b.vy += dy / d * f * dt * 4; } }
    }
    b.vx += (gx - b.x) * k * dt; b.vy += (gy - b.y) * k * dt; const dmp = Math.exp(-dt * 5.2); b.vx *= dmp; b.vy *= dmp; b.x += b.vx * dt; b.y += b.vy * dt;
    flat[i * 3] = b.x; flat[i * 3 + 1] = b.y; flat[i * 3 + 2] = h[2] * FSC * b.s;
  });
  gl.uniform2f(U("uRes"), W, H); gl.uniform1f(U("uT"), t); gl.uniform1f(U("uReveal"), reduce ? 1 : ss(0, .6, t)); gl.uniform1f(U("uHas"), has); gl.uniform1f(U("uAv"), AV);
  gl.uniform2f(U("uPar"), par[0], par[1]); gl.uniform1i(U("uV"), 0); gl.uniform3fv(U("uB"), flat); gl.uniform4fv(U("uR"), new Float32Array(R.flat()));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
requestAnimationFrame(frame);
})();
