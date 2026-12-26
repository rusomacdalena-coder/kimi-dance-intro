// 官网的交互。首屏的镜头在 stage.js，这里管滚动、样例、演示视频、价格和下载
import { Stage } from './stage.js';
const IMG = {"img/reel-city.webp": "/home/img/reel-city.webp", "img/reel-couple.webp": "/home/img/reel-couple.webp", "img/reel-fox.webp": "/home/img/reel-fox.webp", "img/reel-frontier.webp": "/home/img/reel-frontier.webp", "img/reel-frost.webp": "/home/img/reel-frost.webp", "img/reel-girl.webp": "/home/img/reel-girl.webp", "img/reel-immortal.webp": "/home/img/reel-immortal.webp", "img/reel-koi.webp": "/home/img/reel-koi.webp", "img/reel-luopan.webp": "/home/img/reel-luopan.webp", "img/reel-store.webp": "/home/img/reel-store.webp", "img/reel-uncle.webp": "/home/img/reel-uncle.webp", "img/reel-village.webp": "/home/img/reel-village.webp", "img/shot-001.webp": "/home/img/shot-001.webp", "img/shot-002.webp": "/home/img/shot-002.webp", "img/shot-003.webp": "/home/img/shot-003.webp", "img/shot-004.webp": "/home/img/shot-004.webp", "img/shot-005.webp": "/home/img/shot-005.webp", "img/shot-006.webp": "/home/img/shot-006.webp", "img/shot-007.webp": "/home/img/shot-007.webp", "img/shot-008.webp": "/home/img/shot-008.webp", "img/shot-009.webp": "/home/img/shot-009.webp", "img/shot-010.webp": "/home/img/shot-010.webp", "img/shot-011.webp": "/home/img/shot-011.webp"};
const imgSrc = (key) => IMG[key] || key;
document.querySelectorAll('[data-src]').forEach((n) => { n.src = imgSrc(n.dataset.src); });
{// 官网的交互。首屏的镜头在 stage.js，这里管滚动、样例、演示视频、价格和下载
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, EXPO = 'cubic-bezier(.16,1,.3,1)', PAUSE = 'M4 3h3v10H4zM9 3h3v10H9z', PLAY = 'M4.500 2.500 13 8l-8.500 5.500z';
const press = (b, paused, a, c) => { $('path', b).setAttribute('d', paused ? PLAY : PAUSE); b.setAttribute('aria-label', paused ? a : c); };
const toast = (t) => { const n = $('[data-toast]'); n.textContent = t; n.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => n.classList.remove('on'), 2200); };

/* 按访客的系统，把对的下载按钮排在前面 */
{
  const win = root.dataset.os === 'win';
  if (win) for (const [m, w] of [['.get [data-for="mac"]', '.get [data-for="win"]'], ['[data-card="mac"] .btn', '[data-card="win"] .btn']]) { $(m).classList.replace('btn--p', 'btn--d'); $(w).classList.replace('btn--d', 'btn--p'); }
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => { const url = new URL(b.dataset.copy, 'https://kimidance.com').href; try { await navigator.clipboard.writeText(url); toast('已复制，发到电脑上打开'); } catch { toast(url); } }));
}

/* 首屏 */
{
  const reel = $('[data-reel]'), film = $('[data-film]'), bite = $('[data-bite]'), nav = $('[data-nav]'), half = $('[data-half]'), paper = $('.paper'), price = $('.price'), words = $$('.hero h1 span, .hero > :not(h1)'), tag = $('.tag');
  let seen = false; try { seen = sessionStorage.kd === '1'; sessionStorage.kd = '1'; } catch {}
  const st = new Stage({ film, bite, calm, quick: seen || scrollY > 40, onTag: (t) => { $('[data-tag]').textContent = t; } });
  if (!st.film.gl) reel.classList.add('nogl');
  let raf = 0, last = 0, live = true, slow = 0, n = 0;
  const where = () => calm ? 0 : Math.max(0, (scrollY - reel.offsetTop) / innerHeight); st.y = where();
  const loop = (t) => { raf = 0; if (!live) return; const dt = Math.min(.2, Math.max(.001, (t - last) / 1000)); if (last && t - last < 200) { slow += t - last; if (++n === 45) { if (slow / n > 24 && st.ratio > .8) st.ratio = Math.max(.75, st.ratio * .8); slow = n = 0; } } last = t; // 跟不上就降一点清晰度，先保住顺滑
    const w = where(), d = w - st.y; st.y = Math.abs(d) < .0004 ? w : st.y + d * (1 - Math.exp(-dt * 16)); // 滚轮一格一格的，让镜头平滑地跟上
    st.frame(t, dt); bar(); if (!calm || !st.film.ready || st.drag) wake(); };
  const wake = () => { if (!raf && live) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { live = e.isIntersecting; last = 0; if (live) wake(); else { st.y = where(); bar(); } }).observe(reel);
  const fit = () => { st.clear = Math.min(.8, ($('.note').getBoundingClientRect().bottom + scrollY - reel.offsetTop) / innerHeight); wake(); }; fit(); document.fonts?.ready.then(fit); addEventListener('resize', fit); 
  // 开场：画面到得快，就先快切再出字；到得慢，先出字，画面到了再淡进来
  const words1 = calm || st.quick ? [] : [...$$('.hero h1 b, .hero .lead, .hero .get, .hero .note, .tag'), nav].map((e, i) => { const a = e.animate(i < 2 ? [{ transform: 'translateY(112%)' }, { transform: 'none' }] : (e === nav ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }]), { duration: 900, easing: EXPO, fill: 'backwards' }); a.pause(); return a; });
  const rise = (wait) => words1.splice(0).forEach((a, i) => { a.effect.updateTiming({ delay: wait + i * 90 }); a.play(); });
  const late = setTimeout(() => { st.quick = true; rise(0); }, 1500);
  st.film.load('/home/img/', innerWidth * devicePixelRatio > 1500).then(() => { clearTimeout(late); if (!st.quick) reel.classList.add('cut'); reel.classList.add('ready'); st.begin(); rise(1000); wake(); });
  // 顶栏的颜色跟着底下的颜色走；「放进来的是视频，」在吃胶片那一段出现
  const bar = () => { const y = st.y;
    const probe = 34;
    let theme = 'dark';
    document.querySelectorAll('section[data-theme], footer[data-theme]').forEach((sec) => { const b = sec.getBoundingClientRect(); if (b.top <= probe && b.bottom > probe) theme = sec.dataset.theme; });
    const cream = theme === 'light' || theme === 'gold';
    nav.dataset.theme = theme;
    nav.classList.toggle('mix', !calm && y > 1.72 && y < 2.29); nav.classList.toggle('on', y >= 2.29 || (calm && scrollY > 24) || theme !== 'dark' || scrollY > 24); nav.classList.toggle('ink', cream);
    for (const e of words) { const b = e.getBoundingClientRect(); e.style.opacity = calm ? '' : Math.min(1, Math.max(0, (b.bottom - 58) / 70)); } tag.style.opacity = calm ? '' : Math.max(0, 1 - y * 5); tag.style.visibility = !calm && y > .2 ? 'hidden' : '';
    const o = calm ? 0 : Math.min(1, Math.max(0, (y - .92) / .16)) * (1 - Math.min(1, Math.max(0, (y - 1.78) / .12))); half.style.opacity = o; half.style.visibility = o > 0 ? 'visible' : 'hidden'; half.style.transform = `translateY(${(1 - Math.min(1, Math.max(0, (y - .92) / .2))) * 26}px)`; };
  addEventListener('scroll', () => { if (!live) st.y = where(); bar(); }, { passive: true }); addEventListener('resize', bar); bar();
  $('[data-hold]').addEventListener('click', (e) => { st.hold = !st.hold; press(e.currentTarget, st.hold, '继续播放', '暂停播放'); });
  // 胶片可以拖
  let g = null; const X = (e) => e.clientX / innerHeight * 4.32;
  film.addEventListener('pointermove', (e) => { st.look = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; if (!g) return; const x = X(e), dt = Math.max(1, e.timeStamp - g.t); g.v = g.v * .6 + (x - g.x) / dt * 400; const was = st.at; st.at -= (x - g.x) / 1.55; st.vel = (st.at - was) / dt * 1000; g.x = x; g.t = e.timeStamp; });
  film.addEventListener('pointerdown', (e) => { if (st.state?.m > .02 || e.button) return; g = { x: X(e), t: e.timeStamp, v: 0 }; st.drag = true; film.setPointerCapture(e.pointerId); });
  const up = () => { if (!g) return; st.goal = Math.round(st.at - g.v / 1.55 * .55); st.drag = false; st.next = performance.now() + 5600; g = null; }; film.addEventListener('pointerup', up); film.addEventListener('pointercancel', up); film.addEventListener('pointerleave', () => { st.look = [0, 0]; });
  window.__stage = st;
}

/* v2：真人短剧 / AI 漫剧 双标签，文学剧本 / 分镜速查表 / 叙事节奏分析 */
{
  const panels = $$('.genre');
  const gbtns = $$('[data-genre-btn]');
  const calm2 = calm;
  const state = {};
  panels.forEach((g) => {
    const k = g.dataset.genre;
    const sheet = $('[data-sheet]', g), L = $$('p', sheet), still = $('[data-still]', g), no = $('[data-no]', g), info = $('[data-info]', g);
    const colsNow = () => (innerWidth <= 680 ? 12 : innerWidth <= 860 ? 14 : innerWidth <= 1208 ? 16 : 20);
    const padSheet = () => {
      const cols = colsNow();
      L.forEach((p) => {
        p.querySelectorAll('.pad').forEach((n) => n.remove());
        let n = 0;
        p.querySelectorAll('.ch').forEach((ch) => { n += ch.classList.contains('ch2') ? 2 : 1; });
        for (let i = (cols - (n % cols)) % cols; i > 0; i--) {
          const s = document.createElement('span');
          s.className = 'ch pad';
          s.setAttribute('aria-hidden', 'true');
          p.appendChild(s);
        }
      });
    };
    padSheet();
    addEventListener('resize', padSheet);
    const rows = $$('.shots tbody tr', g), meta = rows.map((r) => [r.cells[2].textContent, r.cells[3].textContent]);
    const imgs = rows.map((r) => r.querySelector('img').dataset.src);
    const st = state[k] = { on: null, auto: !calm2, timer: 0, now: 1 };
    const show = (p) => { if (!p || p === st.on) return; st.on?.classList.remove('on'); st.on = p; p.classList.add('on'); const n = +p.dataset.shot; if (n === st.now && still.getAttribute('src')) return; st.now = n; still.src = imgSrc(imgs[n - 1]); if (!calm2) still.animate([{ filter: 'brightness(1.7)', transform: 'scale(1.03)' }, { filter: 'none', transform: 'none' }], { duration: 420, easing: EXPO }); no.textContent = '镜头 ' + String(n).padStart(3, '0'); info.textContent = meta[n - 1].join(' · '); };
    st.show = show; st.L = L;
    const step = () => { const V = L.filter((p) => !p.hidden), i = V.indexOf(st.on); show(V[(i + 1) % V.length]); };
    st.step = step;
    sheet.addEventListener('pointerover', (e) => { const p = e.target.closest('p'); if (p && e.pointerType === 'mouse') { st.auto = false; show(p); } });
    sheet.addEventListener('click', (e) => { const p = e.target.closest('p'); if (p) { st.auto = false; show(p); } });
    const slide = (fn) => { const a = new Map(L.map((p) => [p, p.hidden ? null : p.offsetTop])); fn(); if (calm2) return; L.forEach((p) => { if (p.hidden) return; const t = a.get(p), d = t === null ? 0 : t - p.offsetTop; p.animate(t === null ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.32,.72,0,1)' }); }); };
    $('[data-cast]', g).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; sheet.style.minHeight = sheet.offsetHeight + 'px'; $$('button', e.currentTarget).forEach((x) => x.setAttribute('aria-pressed', x === b)); slide(() => L.forEach((p) => { p.hidden = !!b.dataset.who && p.dataset.who !== b.dataset.who; })); st.auto = false; st.on = null; show(L.find((p) => !p.hidden)); });
    addEventListener('resize', () => { sheet.style.minHeight = ''; });
    const tabs = $$('.views button', g), seg = $('.views', g);
    const pick = (b, f) => { tabs.forEach((x) => { const y = x === b; x.setAttribute('aria-selected', y); x.tabIndex = y ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !y; if (y && !calm2) p.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: EXPO }); }); seg.dataset.idx = tabs.indexOf(b); if (f) b.focus(); };
    seg.dataset.idx = 0;
    tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }); });
  });
  let active = 'live';
  const startAuto = () => { panels.forEach((g) => { const st = state[g.dataset.genre]; clearInterval(st.timer); if (g.dataset.genre !== active || g.hidden) return; if (!st.on) st.show(st.L[0]); st.timer = setInterval(() => st.auto && st.step(), 1900); }); };
  new IntersectionObserver(() => startAuto(), { rootMargin: '-25% 0px' }).observe($('#sample'));
  const pickGenre = (b, f) => {
    active = b.dataset.genreBtn;
    gbtns.forEach((x) => { const y = x === b; x.setAttribute('aria-selected', y); x.tabIndex = y ? 0 : -1; });
    panels.forEach((g) => { const y = g.dataset.genre === active; g.hidden = !y; if (y && !calm2) g.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: EXPO }); });
    startAuto(); if (f) b.focus();
  };
  gbtns.forEach((b, i) => { b.addEventListener('click', () => pickGenre(b)); b.addEventListener('keydown', (e) => { if (/Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); pickGenre(gbtns[1 - i], true); } }); });
}

/* 软件演示：一段视频，三个章节 */
{
  const v = $('[data-demo]'), B = $$('[data-steps] button'), at = B.map((b) => +b.dataset.at), hold = $('[data-demo-hold]'); let raf = 0, stop = calm, cur = -1; v.loop = true;
  const draw = () => { raf = 0; const t = v.currentTime, i = at.findLastIndex((x) => t >= x - .02), end = at[i + 1] ?? (v.duration || 24.8); if (i !== cur) { cur = i; B.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); } B[i].style.setProperty('--p', Math.min(1, (t - at[i]) / (end - at[i]))); if (!v.paused) raf = requestAnimationFrame(draw); };
  const go = () => { v.play().catch(() => {}); }; v.addEventListener('play', () => { if (!raf) draw(); press(hold, false, '', '暂停演示'); }); v.addEventListener('pause', () => press(hold, true, '播放演示', '')); v.addEventListener('seeked', () => { if (!raf) draw(); });
  hold.addEventListener('click', () => { stop = !v.paused; stop ? v.pause() : go(); }); if (calm) press(hold, true, '播放演示', '');
  B.forEach((b, i) => b.addEventListener('click', () => { const f = () => { v.currentTime = at[i] + .001; stop = false; go(); }; if (v.readyState) f(); else { v.addEventListener('loadedmetadata', f, { once: true }); v.load(); } }));
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!stop) go(); } else if (!v.paused) v.pause(); }, { threshold: .35 }).observe(v);
}

/* 案例：一个齿孔 25 个镜头，进到眼前时依次亮起来 */
{
  const io = new IntersectionObserver((E) => E.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); if (!calm) [...e.target.children].forEach((b, i) => b.animate([{ opacity: 0, transform: 'scaleY(.2)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: i * 5, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' })); }), { rootMargin: '0px 0px -8% 0px' });
  $$('.holes').forEach((h) => { h.append(...Array.from({ length: +h.dataset.n }, () => document.createElement('b'))); io.observe(h); });
}

/* 下载：鼠标碰到按钮，积米鲨咬一口 */
{
  const m = $('.maw'); let t = 0; const bite = () => { if (calm) return; clearTimeout(t); m.classList.add('bite'); t = setTimeout(() => m.classList.remove('bite'), 420); };
  $$('[data-down] .btn').forEach((b) => { b.addEventListener('pointerenter', bite); b.addEventListener('click', bite); });
  new IntersectionObserver(([e]) => { if (e.isIntersecting) setTimeout(bite, 700); }, { threshold: .5 }).observe(m);
}

/* 大标题和主要内容进到眼前时轻轻升上来 */
if (!calm) {
  const io = new IntersectionObserver((E) => E.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); if (e.boundingClientRect.top > innerHeight * .4) e.target.animate([{ opacity: 0, transform: 'translateY(34px)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: EXPO }); }));
  $$('.soft h2, .soft ol, .win video, .price h2, .price-in > *, .cases h2, .faq h2, .faq details, .down h2, .card').forEach((n) => io.observe(n));
}
}

/* v4 右上角客服挂件：价格区进入视口后显示，之前隐藏 */
(function () {
  var box = document.querySelector('[data-wx-float]'), price = document.getElementById('price');
  if (!box || !price) return;
  var fold = box.querySelector('[data-wx-fold]'), pill = box.querySelector('[data-wx-pill]');
  var mq = window.matchMedia('(max-width: 680px)');
  function setShown(on) {
    box.classList.toggle('show', on);
    box.setAttribute('aria-hidden', on ? 'false' : 'true');
    box.querySelectorAll('button').forEach(function (b) { b.tabIndex = on ? 0 : -1; });
  }
  function check() {
    var r = price.getBoundingClientRect();
    var foot = document.querySelector('[data-foot-wx]');
    var faqWx = document.querySelector('[data-faq-wx]');
    var inView = function (el) {
      if (!el) return false;
      var b = el.getBoundingClientRect();
      return b.top < window.innerHeight && b.bottom > 0;
    };
    var otherQr = inView(foot) || inView(faqWx);
    setShown(r.top < window.innerHeight * 0.6 && !otherQr);
    box.classList.toggle('hide-for-foot', otherQr);
  }
  function syncPill() {
    pill.setAttribute('aria-expanded', mq.matches ? (box.classList.contains('open') ? 'true' : 'false') : (box.classList.contains('folded') ? 'false' : 'true'));
  }
  function syncMode() {
    if (mq.matches) box.classList.remove('folded');
    else box.classList.remove('open');
    syncPill();
  }
  fold.addEventListener('click', function () {
    if (mq.matches) { box.classList.remove('open'); }
    else { box.classList.add('folded'); }
    syncPill(); pill.focus();
  });
  pill.addEventListener('click', function () {
    if (mq.matches) { box.classList.remove('folded'); box.classList.toggle('open'); }
    else { box.classList.remove('folded'); }
    syncPill();
  });
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  mq.addEventListener('change', syncMode);
  var footWx = document.querySelector('[data-foot-wx]');
  var faqWx = document.querySelector('[data-faq-wx]');
  if (footWx) new IntersectionObserver(check, { threshold: 0.01 }).observe(footWx);
  if (faqWx) new IntersectionObserver(check, { threshold: 0.01 }).observe(faqWx);
  if (mq.matches) { box.classList.remove('open'); box.classList.add('folded'); }
  check(); syncMode();
})();
