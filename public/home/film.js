// 胶片：一条用 WebGL2 画的、会流动的胶片。只管画，不管时间线（时间线在 site.js）
// 换画面：换掉 img/reel-*.webp（竖图 9:16），并在 REEL 里改题材名和灯光颜色。y 是取景高低，0 贴着图的顶边，不写就是 .42
export const REEL = [
  { f: 'koi', name: '锦鲤萌宝', tone: [1., .44, .20] }, { f: 'city', name: '都市豪门', tone: [.62, .36, .96] },
  { f: 'uncle', name: '小店日常', tone: [.92, .58, .28], y: .12 }, { f: 'luopan', name: '民俗悬疑', tone: [.96, .60, .16], y: .25 },
  { f: 'frost', name: '末世寒潮', tone: [.38, .62, .86] }, { f: 'couple', name: '雨夜相遇', tone: [.34, .62, .66] },
  { f: 'immortal', name: '仙侠', tone: [.45, .72, .66] }, { f: 'store', name: '都市治愈', tone: [.98, .52, .20], y: .20 },
  { f: 'girl', name: '温情短剧', tone: [.90, .50, .24] }, { f: 'fox', name: '唐风妖狐', tone: [.90, .26, .52] },
  { f: 'village', name: '年代渔村', tone: [.94, .56, .50] }, { f: 'frontier', name: '古代边关', tone: [.98, .38, .14] },
];
const N = REEL.length, FOCUS = 5.2, TILT = -.12;
export const VY = 2.16, FW = 1.17;

const VERT = `#version 300 es
in vec2 p; uniform vec2 view; uniform vec4 pose, bend; uniform vec3 place; uniform vec2 len; uniform float zoom, pin, flow, arc;
out vec2 uv; out vec3 nrm, pos;
// 胶片中心线：中段平，两头绕着圆柱往后卷。pin 是被咬住的位置，越靠近它越不晃
vec3 line(float s){ float a = bend.x, r = bend.y, b = bend.z, q = bend.w; vec3 c = vec3(s, 0., 0.);
  if (s < -a){ float t = (-a - s) / r; c.x = -a - r * sin(min(t, 2.6)); c.z = -r * (1. - cos(min(t, 2.6))); }
  if (s > b){ float t = (s - b) / q; c.x = b + q * sin(min(t, 2.6)); c.z = -q * (1. - cos(min(t, 2.6))); }
  float k = pose.w * clamp((pin - s) / 2.6, 0., 1.);
  c.y += k * sin(s * 1.15 + .5 + flow); c.z += k * 1.6 * cos(s * .9 + flow * .7); float e = max(0., pin - s); c.y += arc * e * e; return c; }
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
void main(){ float s = mix(-len.x, len.y, p.x * .5 + .5), v = p.y; vec3 c = line(s), d = normalize(line(s + .01) - line(s - .01));
  float tw = pose.z * s; vec3 up = normalize(vec3(0., cos(tw), sin(tw)) - d * dot(d, vec3(0., cos(tw), sin(tw))));
  mat3 m = rz(pose.x) * rx(${TILT.toFixed(2)}) * ry(pose.y); vec3 w = m * (c + up * v); nrm = m * cross(d, up); w += place; pos = w;
  float f = ${FOCUS.toFixed(1)}, z = f - w.z; uv = vec2(s, v); gl_Position = vec4(w.x * f * zoom / view.x, w.y * f * zoom / view.y, -w.z * .02 * z, z); }`;

const FRAG = `#version 300 es
precision highp float; in vec2 uv; in vec3 nrm, pos; out vec4 o;
uniform sampler2D tex; uniform float at, fw, dim, blur, smear, close, stop, res, fade; uniform float gain[${N}]; uniform vec3 lamp; uniform vec2 lampAt; uniform float count;
float box(vec2 q, vec2 h, float r){ vec2 d = abs(q) - h + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
float cut(float d){ float w = fwidth(d) + blur * .02; return 1. - smoothstep(-w, w, d); }
void main(){
  if (uv.x > stop) discard;
  float s = uv.x / fw + at, n = floor(s + .5), x = (s - n) * fw, y = uv.y;
  float near = exp(-1.15 * distance(pos.xy, lampAt)), facing = abs(normalize(nrm).z);
  vec3 film = vec3(.052, .045, .037) + lamp * near * .16;
  float pic = cut(box(vec2(x, y), vec2(fw * .5 - .035, .735), .045));
  float id = mod(mod(n, count) + count, count); vec2 g = vec2(mod(id, 4.), floor(id / 4.)), cell = vec2(x / (fw - .07) + .5, .5 - y / 1.47); vec3 c = vec3(0.);
  float lod = blur > 0. ? 2.1 : clamp(log2(max(fwidth(cell.x) * res, 1.)), 0., 4.);
  float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  if (smear < .0015) c = textureLod(tex, (g + clamp(cell, .006, .994)) / vec2(4., 3.), lod).rgb;
  else { for (int k = 0; k < 7; k++){ vec2 q = vec2(cell.x + (float(k) - 3. + j) * smear, cell.y); c += textureLod(tex, (g + clamp(q, .006, .994)) / vec2(4., 3.), lod).rgb; } c /= 7.; }
  c *= mix(1., gain[int(id + .5)], close);
  c *= .5 + .62 * facing; c += lamp * near * .1;
  float px = (fract(s * 7.) - .5) * fw / 7.; float hole = cut(box(vec2(px, abs(y) - .865), vec2(.052, .042), .016));
  vec3 col = mix(film, c, pic); float lit = smoothstep(.12, .95, near);
  float rim = smoothstep(.022, .0, 1. - abs(y)); col += lamp * rim * (.18 + 1.3 * near) + vec3(1., .94, .85) * rim * .10;
  float sheen = pow(max(0., 1. - abs(normalize(nrm).x * 1.9 + .55 + .12 * y)), 14.); col += (lamp * .55 + .25) * sheen * .3;
  vec3 thru = lamp * (.24 + 1.7 * lit) + vec3(1., .9, .75) * lit * lit * .8; col = mix(col, thru, hole * (1. - pic));
  col = mix(col, col * vec3(.42, .4, .4), clamp(blur, 0., 1.));
  float g1 = fade > 0. ? smoothstep(0., fade, stop - uv.x) : 1.; col *= g1; // 越往嘴里越暗，最后化进黑里
  o = vec4(col * dim, (dim > .9 ? 1. : .92) * smoothstep(0., .35, g1)); }`;

const BACK_V = `#version 300 es
in vec2 p; out vec2 q; void main(){ q = p; gl_Position = vec4(p, 0., 1.); }`;
const BACK_F = `#version 300 es
precision highp float; in vec2 q; out vec4 o; uniform vec2 view, lampAt; uniform vec3 lamp, base; uniform float now, power;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){ vec2 p = q * view; float d = distance(p * vec2(1., 1.12), lampAt * vec2(1., 1.12));
  vec3 c = base + lamp * (exp(-d * 1.7) * 1.0 + exp(-d * 4.6) * 1.1) * power;
  for (int i = 0; i < 3; i++){ float k = 5. + float(i) * 4.; vec2 a = p * k + vec2(now * .05 * (float(i) + 1.), now * .11); vec2 f = floor(a); vec2 r = vec2(h(f), h(f + 9.7)); float e = distance(fract(a), .2 + .6 * r);
    c += mix(lamp, vec3(1., .92, .8), .5) * smoothstep(.09, 0., e) * step(.82, h(f + 3.3)) * (.35 + .65 * sin(now * 1.3 + r.x * 40.)) * exp(-d * .9) * .7 * power; }
  c += (h(q * 917. + fract(now)) - .5) * .012; o = vec4(c, 1.); }`;

// 下面三个函数和 VERT 里的算法一致，用来反推位置
const line = (o, s) => { // 胶片中心线
  const [a, r, b, q] = o.bend, pin = o.pin ?? 99, fl = o.flow || 0; let x = s, y = 0, z = 0;
  if (s < -a) { const t = Math.min((-a - s) / r, 2.6); x = -a - r * Math.sin(t); z = -r * (1 - Math.cos(t)); }
  if (s > b) { const t = Math.min((s - b) / q, 2.6); x = b + q * Math.sin(t); z = -q * (1 - Math.cos(t)); }
  const k = o.pose[3] * Math.max(0, Math.min(1, (pin - s) / 2.6)), e = pin > 50 ? 0 : Math.max(0, pin - s);
  return [x, y + k * Math.sin(s * 1.15 + .5 + fl) + (o.arc || 0) * e * e, z + k * 1.6 * Math.cos(s * .9 + fl * .7)];
};
const spin = (pose, [x, y, z]) => { // 转动
  const cy = Math.cos(pose[1]), sy = Math.sin(pose[1]), ct = Math.cos(TILT), st = Math.sin(TILT), cz = Math.cos(pose[0]), sz = Math.sin(pose[0]);
  const X = x * cy + z * sy, z0 = -x * sy + z * cy, Y = ct * y - st * z0, Z = st * y + ct * z0; return [cz * X - sz * Y, sz * X + cz * Y, Z];
};
// 让被咬住的那一点（pin）落在画面的 (nx, ny)（-1 到 1）、离镜头 z，那里的胶片高 tall（占画面高的几分之几）
export function anchor(o, z, nx, ny, tall, view) {
  const q = spin(o.pose, line(o, o.pin)), depth = FOCUS - z, zoom = tall * VY * depth / FOCUS; // 胶片高 2，画面高 2×VY
  return { zoom, place: [nx * view[0] * depth / (FOCUS * zoom) - q[0], ny * view[1] * depth / (FOCUS * zoom) - q[1], z - q[2]] };
}
// 反过来：胶片上哪一点正好落在画面横坐标 nx。胶片从左往右走，二分就行
export function reach(o, nx, view, a, b) {
  for (let i = 0; i < 24; i++) { const s = (a + b) / 2, q = spin(o.pose, line(o, s)), x = (q[0] + o.place[0]) * FOCUS * o.zoom / ((FOCUS - q[2] - o.place[2]) * view[0]); if (x < nx) a = s; else b = s; } return a;
}

// 胶片上 (s, v) 这一点画在哪儿，单位和 view 一样；第三个数是那里的放大倍数
export function spot(o, s, v = 0) { const q = spin(o.pose, line(o, s)), k = FOCUS * o.zoom / (FOCUS - q[2] - o.place[2]); return [(q[0] + o.place[0]) * k, (q[1] + o.place[1] + v) * k, k]; }

export class Film {
  constructor(el, base = [.051, .047, .039]) {
    this.el = el; this.base = base; this.cell = 512;
    const gl = this.gl = el.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
    const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); } return { p, u }; };
    this.film = prog(VERT, FRAG); this.back = prog(BACK_V, BACK_F);
    const M = 320, strip = []; for (let i = 0; i <= M; i++) { const x = i / M * 2 - 1; strip.push(x, -1, x, 1); } this.count = strip.length / 2;
    const buf = (a) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); return b; };
    this.buf = buf(strip); this.full = buf([-1, -1, 3, -1, -1, 3]); gl.enableVertexAttribArray(0); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }
  // 12 张图拼成一张大图；顺手算出每张的平均亮度，快切时按它拉平，免得一闪一闪
  async load(dir, big) {
    const all = await Promise.all(REEL.map(({ f }) => new Promise((ok) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => ok(im)); im.onerror = () => ok(null); im.src = dir + 'reel-' + f + '.webp'; })));
    const gl = this.gl; if (!gl || gl.isContextLost()) return; const w = this.cell = big && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 3072 ? 768 : 512, h = Math.round(w * 683 / 512);
    const c = document.createElement('canvas'); c.width = w * 4; c.height = h * 3; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#1b1712'; g.fillRect(0, 0, c.width, c.height);
    const s = document.createElement('canvas'); s.width = 32; s.height = 43; const q = s.getContext('2d', { willReadFrequently: true });
    this.gain = all.map((im, i) => { if (!im) return 1; const iw = im.width, ih = iw * h / w, top = (im.height - ih) * (REEL[i].y ?? .42); g.drawImage(im, 0, top, iw, ih, (i % 4) * w, Math.floor(i / 4) * h, w, h);
      q.drawImage(im, 0, top, iw, ih, 0, 0, 32, 43); const d = q.getImageData(0, 0, 32, 43).data; let v = 0; for (let k = 0; k < d.length; k += 4) v += d[k] * .2126 + d[k + 1] * .7152 + d[k + 2] * .0722; return Math.max(.62, Math.min(1.7, .33 * 255 * 32 * 43 / Math.max(1, v))); });
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.ready = true;
  }
  tone(at) { const i = Math.floor(at), f = at - i, e = f * f * (3 - 2 * f), A = REEL[((i % N) + N) % N].tone, B = REEL[(((i + 1) % N) + N) % N].tone; return A.map((v, k) => v + (B[k] - v) * e); }
  // strips: 从后往前画的几条胶片；最后一条是主角，画它之前先补一层光
  draw({ now = 0, at, strips, lampAt, power = .8, close = 0, ratio = 1 }) {
    const { gl, el } = this; if (!gl || gl.isContextLost()) return; const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return;
    const w = Math.round(W * ratio), h = Math.round(H * ratio); if (el.width !== w || el.height !== h) { el.width = w; el.height = h; } gl.viewport(0, 0, w, h);
    const view = [VY * W / H, VY], lamp = this.tone(at), bind = (p, b) => { gl.useProgram(p.p); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); return p.u; };
    const light = (base, k, add) => { const u = bind(this.back, this.full); gl.uniform2f(u.view, ...view); gl.uniform2f(u.lampAt, ...lampAt); gl.uniform3f(u.lamp, ...lamp); gl.uniform3f(u.base, ...base); gl.uniform1f(u.now, now); gl.uniform1f(u.power, k); if (add) gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.TRIANGLES, 0, 3); if (add) gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); };
    light(this.base, power * (1 + .06 * Math.sin(now * .9))); if (!this.ready) return;
    strips.forEach((o, i) => { const main = i === strips.length - 1; if (main && strips.length > 1) light([0, 0, 0], power * .8, true); const u = bind(this.film, this.buf);
      gl.uniform2f(u.view, ...view); gl.uniform2f(u.lampAt, ...lampAt); gl.uniform3f(u.lamp, ...lamp); gl.uniform1f(u.count, N); gl.uniform1f(u.fw, FW); gl.uniform1f(u.res, this.cell); gl.uniform1fv(u.gain, this.gain); gl.uniform1f(u.close, main ? close : 0);
      gl.uniform4f(u.pose, ...o.pose); gl.uniform4f(u.bend, ...o.bend); gl.uniform3f(u.place, ...o.place); gl.uniform2f(u.len, ...o.len); gl.uniform1f(u.at, o.at); gl.uniform1f(u.dim, o.dim ?? 1); gl.uniform1f(u.blur, o.blur || 0); gl.uniform1f(u.zoom, o.zoom || 1); gl.uniform1f(u.smear, o.smear || 0); gl.uniform1f(u.stop, o.stop ?? 99); gl.uniform1f(u.pin, o.pin ?? 99); gl.uniform1f(u.fade, o.fade || 0); gl.uniform1f(u.arc, o.arc || 0); gl.uniform1f(u.flow, o.flow || 0); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.count); gl.disable(gl.DEPTH_TEST); });
  }
}
