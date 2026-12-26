// 首屏：胶片 → 被积米鲨吃掉 → 镜头推进它的身体，屏幕变成稿纸。全程一个镜头，跟着滚动走
import { Film, anchor, reach, spot, VY, FW, REEL } from './film.js';
import { MARK } from './mark.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t), span = (y, a, b) => clamp((y - a) / (b - a)), out = (t) => 1 - Math.pow(1 - t, 3);
const mixAll = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
export const CREAM = '#f1e8d8', LIPS = 11, SHUT = .035; // LIPS：嘴唇在标志里的横坐标；SHUT：闭上嘴还留多宽的缝

export class Stage {
  constructor({ film, bite, onTag, calm, quick }) {
    this.film = new Film(film); this.fc = film; this.bc = bite; this.g = bite.getContext('2d'); this.onTag = onTag; this.calm = calm; this.quick = quick; this.clear = .56;
    this.body = new Path2D(MARK.body); this.lips = new Path2D(MARK.lips); this.play = new Path2D(MARK.play); this.big = new Path2D(MARK.big);
    this.at = 0; this.vel = 0; this.goal = 0; this.eye = [0, 0]; this.look = [0, 0]; this.y = 0; this.bits = []; this.open = 1.2; this.hold = false; this.ratio = Math.min(1.75, Math.max(1, devicePixelRatio || 1));
    this.t0 = performance.now(); this.cut = 0; this.close = 0; this.next = Infinity;
  }
  // 画面都到齐了才开场：快切 6 张，再拉远成胶片
  begin() { this.t0 = performance.now(); this.next = this.t0 + (this.quick || this.calm ? 3200 : 7000); if (this.quick || this.calm) return; this.cut = 6; this.close = 1; this.at = 6; }
  // 每个滚动位置上，镜头在哪儿、积米鲨在哪儿。y 的单位是屏幕高
  plan(y, W, H) {
    const wide = clamp((W / H - .62) / .85), P = W / H < .9;
    const hero = {
      pose: mixAll([.15, .1, .1, .05], [.20, .16, .07, .06], wide), bend: mixAll([.72, 1.15, 1., 2.6], [1.75, 1.8, 3.2, 3.4], wide),
      place: mixAll([.06, -1.0 - (this.clear - .43) * 4.3, -.05], [1.18, -1.02 - (this.clear - .56) * 4.3, -.1], wide), zoom: mix(1, 1.22, wide), len: mixAll([3.7, 4.2], [6.4, 7.4], wide),
    };
    // 积米鲨多大、嘴唇在哪儿
    const k = P ? Math.min(W * .62 / 83, H * .34 / 94) : Math.min(H * .60 / 94, W * .36 / 83), lx = P ? W * .42 : W * .53, ly = P ? H * .55 : H * .57;
    const view = [VY * W / H, VY], feed = { pose: P ? [-.10, .80, 0, .08] : [.10, .92, 0, .10], bend: [9, 3, 9, 3], pin: 1.2, arc: P ? mix(.085, .04, clamp((W - 390) / 400)) : 0, len: [12, 14] };
    Object.assign(feed, anchor(feed, -1.6, lx / W * 2 - 1, 1 - ly / H * 2, k * 24.5 * 1.12 / H, view));
    return { hero, feed, k, lx, ly, wide, P, view };
  }
  size() {
    const c = this.bc, r = this.ratio, W = c.clientWidth, H = c.clientHeight, w = Math.round(W * r), h = Math.round(H * r); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } this.g.setTransform(w / W, 0, 0, h / H, 0, 0); return [W, H];
  }
  shark(x, y, k, open, rot = 0) {
    const g = this.g, ax = MARK.ax; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.translate(-LIPS, -ax); g.fillStyle = CREAM; g.fill(this.body, 'evenodd');
    if (open > 0) {
      // 嘴分两块挖：嘴唇之间的缝，和里面的播放键。快闭上时里面那块多压一点，最后剩一条从嘴唇收到嘴角的线
      const e = Math.min(1, open / .6), inner = open * (.35 + .65 * e * e * (3 - 2 * e)), cut = (p, s) => { g.save(); g.translate(0, ax); g.scale(1, s); g.translate(0, -ax); g.fill(p); g.restore(); };
      g.save(); g.globalCompositeOperation = 'destination-out'; cut(this.lips, open); cut(this.play, inner); g.restore();
      // 喉咙：越往里越黑，垫在身体后面
      const d = g.createLinearGradient(20, 0, 58, 0); d.addColorStop(0, 'rgba(13,12,10,0)'); d.addColorStop(1, 'rgba(13,12,10,.96)'); g.globalCompositeOperation = 'destination-over';
      if (this.film.gl) { g.fillStyle = d; g.fillRect(20, ax - 23 * inner, 39, 46 * inner); } else { g.translate(0, ax); g.scale(1, inner); g.translate(0, -ax); g.fillStyle = '#dcaa62'; g.fill(this.play); } // 画不了胶片时，嘴里咬的是播放键
    } g.restore();
  }
  // 弹簧：把胶片拉到 to。分成小步算，掉帧时也不会乱跳
  pull(to, k, c, dt) { const n = Math.ceil(dt / .012); for (let i = 0; i < n; i++) { const h = dt / n; this.vel += ((to - this.at) * k - this.vel * c) * h; this.at += this.vel * h; } }
  frame(t, dt) {
    const y = this.y, [W, H] = this.size(), g = this.g, p = this.plan(y, W, H), age = t - this.t0, calm = this.calm; g.clearRect(0, 0, W, H);
    const m = ease(span(y, .12, .95)), enter = out(span(y, .34, 1.05)), feeding = span(y, .8, 1.1), zoom = span(y, 1.75, 2.3);
    // 胶片走到第几格
    if (this.cut && age > 0) { const i = Math.floor(age / 150); if (i < this.cut) { this.at = 6 - i; this.punch = 1 - (age % 150) / 150; } else { this.cut = 0; this.at = 0; this.goal = -1; this.outAt = t; } }
    else if (!this.drag) {
      if (calm) this.at = this.goal;
      else if (m > .02) { this.feedAt ??= this.at; const want = this.feedAt - (y - .12) * 5.2 - (this.drift = (this.drift || 0) + dt * .55 * feeding); this.pull(want, 26, 10, dt); this.goal = Math.round(this.at); this.next = t + 1600; }
      else { if (this.feedAt !== undefined) { this.feedAt = undefined; this.drift = 0; this.goal = Math.round(this.at); } this.pull(this.goal, 15, 6.6, dt); }
    }
    if (this.close && !this.cut) { const q = Math.min(1, (t - this.outAt) / 1250); this.close = q < 1 ? 1 - (1 - Math.pow(1 - q, 4)) : 0; }
    if (!calm && !this.hold && !this.drag && m < .02 && t > this.next) { this.goal -= 4; this.next = t + 5600; }
    const tag = ((Math.round(this.at) % REEL.length) + REEL.length) % REEL.length; if (tag !== this.tag && !this.cut) { this.tag = tag; this.onTag?.(REEL[tag].name); }
    for (const i of [0, 1]) this.eye[i] += (this.look[i] - this.eye[i]) * Math.min(1, dt * 5);
    const lean = this.lean = (this.lean || 0) + (clamp(-this.vel / 9, -1, 1) - (this.lean || 0)) * Math.min(1, dt * 9), now = calm ? 0 : age / 1000, sway = Math.sin(now * .55) * .012, [ex, ey] = this.eye, K = this.close;
    const A = p.hero, B = p.feed;
    const main = { pose: mixAll([A.pose[0] - lean * .09 + sway, A.pose[1] + ex * .14, A.pose[2] - lean * .08, A.pose[3] + Math.abs(lean) * .08], B.pose, m), bend: mixAll(A.bend, B.bend, m), place: mixAll([A.place[0] + ex * .05, A.place[1] - ey * .06, A.place[2] - Math.abs(lean) * .3], B.place, m), zoom: mix(A.zoom, B.zoom, m), len: mixAll(A.len, B.len, m), at: this.at, flow: now * .5 * m, pin: mix(9, B.pin, m), arc: B.arc * m, smear: Math.min(.07, Math.abs(this.vel) * .0045) };
    if (K) { const f = (a, b) => mix(a, b, K), fill = VY / .735 * mix(1.02, .94, p.wide); // 一格铺满整个屏幕高
       main.pose = mixAll(main.pose, [0, 0, 0, 0], K); main.bend = mixAll(main.bend, [9, 6, 9, 6], K); main.place = mixAll(main.place, [0, 0, 0], K); main.zoom = f(main.zoom, fill + .16 * (this.punch || 0)); }
    const sx = p.lx + (1 - enter) * (W - p.lx + 60); // 嘴唇现在在哪儿
    if (enter > 0 && !K) { const b = main.bend[2] + main.bend[3] * 1.2, X = (x) => x / W * 2 - 1; main.stop = reach(main, X(sx + 46 * p.k), p.view, -2, b); main.fade = Math.max(.01, main.stop - reach(main, X(sx + 2 * p.k), p.view, -2, b)); }
    const far = 1 - span(y, .08, .5), strips = far > .02 ? [
      { pose: [-.26 + sway, .1, .1, .05], bend: [1.4, 2.2, 4.5, 3], place: [mix(.6, 3.1, p.wide) + ex * .1, mix(1.1, 1.75, p.wide) + m * 2, -2.6], len: [7, 9], at: this.at * .6 + 2.3, dim: .5 * far, blur: 1, smear: Math.min(.05, Math.abs(this.vel) * .003) },
      { pose: [-.20 - sway, -.1, -.08, .05], bend: [5, 2.2, 5, 2], place: [mix(.3, .4, p.wide) + ex * .12, mix(-2.2, -2.6, p.wide) - (this.clear - .56) * 5 - m * 2, -2.4], len: [9, 9], at: this.at * .6 + 7.1, dim: .42 * far, blur: 1, smear: Math.min(.05, Math.abs(this.vel) * .003) }] : [];
    const ls = reach(A, mix(-.45, .30, p.wide), p.view, -2, 5), lamp = spot(A, ls, .86).slice(0, 2); // 灯藏在胶片上沿后面，只漏出一圈光
    if (zoom < 1) this.film.draw({ now, at: this.at, strips: [...strips, main], lampAt: mixAll(lamp, [(p.lx / W * 2 - 1) * VY * W / H - .2, .1], m), power: mix(.8, .55, m), close: K, ratio: this.ratio });
    // 积米鲨
    if (enter > 0) {
      // 每过一格咬一口：格缝走到嘴唇时合上
      const beat = ((-(this.at + B.pin / FW) + .5) % 1 + 1) % 1, snap = beat < .16 ? 1 - ease(beat / .16) : beat > .80 ? ease((beat - .80) / .20) : 0; // 1 是合上
      const n1 = Math.floor(-(this.at + B.pin / FW) + .5); if (n1 !== this.bitten) { if (this.bitten !== undefined && n1 > this.bitten && feeding > .5 && zoom <= 0 && !calm) this.crumbs(p); this.bitten = n1; }
      const wideOpen = 1.12, o = calm ? 1.12 : mix(mix(1.35, wideOpen, feeding), .10, snap * feeding);
      const hx = sx - snap * feeding * p.k * .5, sy = p.ly + Math.sin(now * 1.1) * 2 * feeding * (1 - zoom), rot = (1 - enter) * .10;
      if (zoom > 0) { // 推进身体：以肚子上一块实心的地方为中心，一路放大到铺满
        const e = Math.pow(zoom, 1.0), R = Math.hypot(W, H) / 2 / 12.5 / p.k * 1.08, S = Math.exp(Math.log(R) * ease(span(e, .06, 1))), bx = hx + (73 - LIPS) * p.k, by = sy + (74 - MARK.ax) * p.k, c = ease(span(e, .06, .9)), cx = mix(bx, W / 2, c), cy = mix(by, H / 2, c), k = p.k * S;
        if (e >= .999) { g.fillStyle = CREAM; g.fillRect(0, 0, W, H); } else this.shark(cx - (73 - LIPS) * k, cy - (74 - MARK.ax) * k, k, mix(o, SHUT / S, ease(clamp(zoom / .14))), 0); // 闭上嘴再推进，嘴缝的粗细不跟着放大
      } else this.shark(hx, sy, p.k, o, rot);
    }
    // 咬下来的碎屑：都是齿孔的形状
    if (this.bits.length) { g.save(); this.bits = this.bits.filter((b) => (b.t += dt) < b.life); for (const b of this.bits) { b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.globalAlpha = clamp((b.life - b.t) / .25) * (1 - zoom * 4 > 0 ? 1 : 0); g.fillStyle = b.c; g.beginPath(); g.roundRect(-b.s * .6, -b.s * .45, b.s * 1.2, b.s * .9, b.s * .22); g.fill(); g.restore(); } g.restore(); }
    this.state = { m, feeding, zoom, enter }; if (!this.film.gl) this.fc.parentNode.style.setProperty('--m', m);
  }
  crumbs(p) { for (let i = 0; i < 5; i++) this.bits.push({ x: p.lx + p.k * 2, y: p.ly + (Math.random() - .5) * p.k * 6, vx: -(60 + Math.random() * 190), vy: -(60 + Math.random() * 240), a: Math.random() * 6, w: (Math.random() - .5) * 14, s: p.k * (.9 + Math.random() * .9), c: i % 3 ? '#dcaa62' : CREAM, t: 0, life: .55 + Math.random() * .4 }); }
}
