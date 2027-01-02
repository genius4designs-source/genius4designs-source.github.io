/* GENIUS — محمد جنيدي / portfolio engine.
   Same motion language as the reference site: Lenis smooth scroll, sticky pinned
   scenes whose progress drives every transform, pointer parallax, magnetic
   controls, a rolling hover label and a velocity-squashing cursor. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => clamp((p - a) / (b - a));
const out = t => 1 - Math.pow(1 - t, 4), io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, sm = t => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const MQ = matchMedia('(max-width:600px),(max-width:820px) and (orientation:portrait)');
let P = MQ.matches, lite = !fine || P, FL = -1;

const setT = (el, v) => { if (el && el.__t !== v) { el.__t = v; el.style.transform = v; } };
const setO = (el, v) => { v = Math.round(v * 1000) / 1000; if (el && el.__o !== v) { el.__o = v; el.style.opacity = v; } };

const D = window.SITE, ALL = D.works;
const bySec = s => ALL.filter(w => w.s === s);

/* ---------------- copy ---------------- */
const COPY = {
  ar: {
    lang: 'ar', name: 'محمد جنيدي', role: 'مصمم جرافيك وهوية بصرية',
    kicker: 'شغل من الفكرة للتنفيذ', heroLine: 'هوية بصرية · سوشيال ميديا · لافتات · مطبوعات',
    menuLbl: 'الفهرس', langBtn: 'EN',
    say: 'الشغل مش بيخلص بلوجو.',
    aside: 'لوجو، سوشيال ميديا، لافتات ومطبوعات. من أول الفكرة لحد ما الشغل يطلع على الأرض — ملفات مفتوحة، ومتابعة مع المطبعة والمقاول.',
    aboutKicker: 'نبذة', aboutBig: 'نبذة',
    aboutLine: 'بصمّم الهوية، وبتابعها لحد ما تتنفّذ.',
    aboutBody: 'الملفات بتوصل مفتوحة وجاهزة للطبع، والمقاسات على مقاس الخامة، والمتابعة مع المطبعة لحد التنفيذ.',
    facts: [['الملفات', 'مفتوحة + PDF جاهز للطبع'], ['المقاسات', 'على مقاس الخامة'], ['المتابعة', 'مع المطبعة والتنفيذ']],
    cta: 'شوف الشغل',
    sec: {
      identity: { no: '02', title: 'الهوية البصرية', line: 'لوجو بيقعد على أي خامة: ورق، أكريليك، معدن، أو شاشة.' },
      social: { no: '03', title: 'السوشيال ميديا', line: 'بوستات مبنية على الهوية، مش صور ماشية لوحدها.' },
      signage: { no: '04', title: 'الدعاية واللافتات', line: 'من الملف للحيطة — تصميم بيتنفّذ زي ما هو.' },
      print: { no: '05', title: 'المطبوعات والخط العربي', line: 'ورق بيتلمس، وخط عربي بيتّقري.' }
    },
    endLine: 'هوية بصرية من أول الفكرة لحد التنفيذ — لوجو، سوشيال ميديا، لافتات، ومطبوعات.',
    endMark: 'GENIUS4DESIGNS', contact: 'اتكلم معايا', gallery: 'كل الشغل', close: 'قفل', count: 'عمل'
  },
  en: {
    lang: 'en', name: 'Mohammed Gnedy', role: 'Graphic designer, visual identity',
    kicker: 'From the idea to install', heroLine: 'Visual identity · Social · Signage · Print',
    menuLbl: 'Index', langBtn: 'عربي',
    say: 'The job does not end with a logo.',
    aside: 'Logo, social, signage and print. From the first idea until the work is on the ground — open files, and follow-up with the printer and the contractor.',
    aboutKicker: 'About', aboutBig: 'About',
    aboutLine: 'I design the identity, and follow it until it is built.',
    aboutBody: 'Files arrive open and print-ready, sizes are set to the material, and I stay with the printer through install.',
    facts: [['Files', 'Open + print-ready PDF'], ['Sizes', 'Matched to the material'], ['Follow-up', 'With the printer and the site']],
    cta: 'See the work',
    sec: {
      identity: { no: '02', title: 'Visual identity', line: 'A logo that sits on any material: paper, acrylic, metal or screen.' },
      social: { no: '03', title: 'Social media', line: 'Posts built on the identity, not images running on their own.' },
      signage: { no: '04', title: 'Signage & outdoor', line: 'From file to wall — design that installs as drawn.' },
      print: { no: '05', title: 'Print & Arabic type', line: 'Paper you can touch, Arabic type you can read.' }
    },
    endLine: 'Visual identity from the first idea to install — logo, social, signage and print.',
    endMark: 'GENIUS4DESIGNS', contact: 'Get in touch', gallery: 'All the work', close: 'Close', count: 'works'
  }
};
let L = 'ar', T = COPY[L];

/* ---------------- hero layout data ---------------- */
const THUMBS = [
  { x: .075, y: .545, r: -6, s: 1.04, d: .58 },
  { x: .205, y: .395, r: 5, s: .78, d: .44 },
  { x: .795, y: .395, r: -5, s: .78, d: .44 },
  { x: .925, y: .545, r: 6, s: 1.04, d: .58 },
  { x: .155, y: .745, r: 3, s: .90, d: .72 },
  { x: .845, y: .745, r: -3, s: .90, d: .72 }
];

let W = 0, H = 0, S = {}, hero = {}, thumbs = [], runW = 0;
let nx = 0, ny = 0, mode = '', fr = 0;

/* ---------------- builders ---------------- */
function buildHero() {
  const nm = $('#heroName'); nm.innerHTML = '';
  T.name.split(' ').forEach(w => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; nm.append(s); });
  const st = $('#heroStage'); st.innerHTML = '';
  const fig = document.createElement('img'); fig.className = 'figure'; fig.src = 'assets/char/char_a_standing.webp'; fig.alt = ''; fig.decoding = 'async'; st.append(fig);
  thumbs = bySec('identity').slice(0, 6).map((w, i) => {
    const t = THUMBS[i % THUMBS.length];
    const im = document.createElement('img'); im.className = 'thumb'; im.src = 'assets/works/' + w.f;
    im.alt = ''; im.width = w.w; im.height = w.h; im.loading = i < 4 ? 'eager' : 'lazy'; im.decoding = 'async';
    st.append(im); return { el: im, ...t };
  });
  $('#heroRole').textContent = T.role;
  $('#heroKicker').textContent = T.kicker;
  $('#heroLine').textContent = T.heroLine;
}

function buildIdea() {
  const say = $('#say'); say.innerHTML = '';
  T.say.split(/\s+/).forEach(w => { const s = document.createElement('span'); s.textContent = w; say.append(s, ' '); });
  $('#aside').textContent = T.aside;
}

function buildAbout() {
  $('#aboutKicker').textContent = T.aboutKicker;
  $('#aboutBig').textContent = T.aboutBig;
  const n = $('#aboutNote'); n.innerHTML = '';
  const b = document.createElement('b'); b.textContent = T.aboutLine;
  const p = document.createElement('p'); p.textContent = T.aboutBody;
  n.append(b, p);
  const f = $('#aboutFacts'); f.innerHTML = '';
  T.facts.forEach(([k, v]) => {
    const d = document.createElement('div');
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    d.append(dt, dd); f.append(d);
  });
}

function buildSection(key) {
  const c = T.sec[key];
  $('#' + key + 'Big').textContent = c.title;
  const n = $('#' + key + 'Note'); n.innerHTML = '';
  const b = document.createElement('b'); b.textContent = c.line;
  const a = document.createElement('a'); a.className = 'go'; a.href = '#'; a.textContent = T.cta + ' (' + bySec(key).length + ')';
  a.addEventListener('click', ev => { ev.preventDefault(); openGallery(key); });
  n.append(b, a);
}

function buildIdentity() {
  const host = $('#identityFan'); host.innerHTML = '';
  bySec('identity').slice(0, 7).forEach((w, i) => {
    const f = document.createElement('figure'); f.className = 'card';
    const im = document.createElement('img'); im.src = 'assets/works/' + w.f; im.alt = ''; im.width = w.w; im.height = w.h; im.loading = 'lazy';
    f.append(im); host.append(f);
  });
}

function buildSocial() {
  const host = $('#socialWall'); host.innerHTML = '';
  const ws = bySec('social'), cols = P ? 2 : 3, per = P ? 5 : 5;
  for (let c = 0; c < cols; c++) {
    const col = document.createElement('div'); col.className = 'col';
    ws.slice(c * per, c * per + per).forEach(w => {
      const im = document.createElement('img'); im.src = 'assets/works/' + w.f; im.alt = ''; im.width = w.w; im.height = w.h; im.loading = 'lazy';
      col.append(im);
    });
    host.append(col);
  }
}

function buildSignage() {
  const host = $('#signageRun'); host.innerHTML = '';
  bySec('signage').slice(0, 7).forEach(w => {
    const f = document.createElement('figure');
    const im = document.createElement('img'); im.src = 'assets/works/' + w.f; im.alt = ''; im.width = w.w; im.height = w.h; im.loading = 'lazy';
    f.append(im); host.append(f);
  });
}

function buildPrint() {
  const host = $('#printDeck'); host.innerHTML = '';
  bySec('print').slice(0, 7).forEach(w => {
    const f = document.createElement('figure'); f.className = 'card';
    const im = document.createElement('img'); im.src = 'assets/works/' + w.f; im.alt = ''; im.width = w.w; im.height = w.h; im.loading = 'lazy';
    f.append(im); host.append(f);
  });
}

function buildEnd() {
  const host = $('#endIn'); host.innerHTML = '';
  const name = document.createElement('p'); name.className = 'endName'; name.textContent = T.name;
  const line = document.createElement('p'); line.className = 'endLine'; line.textContent = T.endLine;
  const acts = document.createElement('div'); acts.className = 'acts';
  const mail = document.createElement('a'); mail.className = 'pill solid'; mail.href = 'mailto:genius4designs@gmail.com';
  mail.innerHTML = '<span>' + (L === 'ar' ? 'ابعت إيميل' : 'Send an email') + '</span>';
  const hub = document.createElement('a'); hub.className = 'pill'; hub.href = 'https://linktr.ee/geniusdesigns'; hub.target = '_blank'; hub.rel = 'noopener';
  hub.innerHTML = '<span>linktr.ee/geniusdesigns</span>';
  acts.append(mail, hub);
  const mark = document.createElement('div'); mark.className = 'endMark'; mark.textContent = T.endMark;
  host.append(name, line, acts, mark);
}

function buildMenu() {
  const links = $('#menuLinks'); links.innerHTML = '';
  const items = [['top', T.name], ['about', T.aboutBig], ['identity', T.sec.identity.title], ['social', T.sec.social.title], ['signage', T.sec.signage.title], ['print', T.sec.print.title], ['end', T.contact]];
  items.forEach(([id, label], i) => {
    const a = document.createElement('a'); a.href = '#' + id; a.dataset.go = id;
    const s = document.createElement('span'); s.className = 'roll'; s.dataset.t = label; s.textContent = label;
    const n = document.createElement('small'); n.textContent = String(i).padStart(2, '0');
    a.append(s, n); links.append(a);
  });
  const out = $('#menuOut'); out.innerHTML = '';
  [['genius4designs@gmail.com', 'mailto:genius4designs@gmail.com'], ['linktr.ee/geniusdesigns', 'https://linktr.ee/geniusdesigns']].forEach(([t, h]) => {
    const a = document.createElement('a'); a.href = h; a.textContent = t; if (h[0] !== 'm') { a.target = '_blank'; a.rel = 'noopener'; } out.append(a);
  });
  bindGo();
}

/* ---------------- layout ---------------- */
function layout() {
  P = MQ.matches; lite = !fine || P; FL = root.dir === 'rtl' ? -1 : 1;
  W = root.clientWidth; H = innerHeight;
  root.classList.toggle('lite', lite);
  for (const s of $$('.scene')) s.style.height = (s.dataset.h / 100 * H) + 'px';
  S = {};
  for (const el of $$('.scene')) S[el.id] = { el, top: el.offsetTop, h: el.offsetHeight, pin: el.querySelector('.pin') };
  fitGiant(); const ab = $('#aboutBig'); if (ab) fitBig(ab);
  // hero thumbs
  thumbs.forEach(t => { t.el.style.left = (t.x * 100) + '%'; t.el.style.top = (t.y * 100) + '%'; });
  runW = $('#signageRun').scrollWidth || W * 3;
  lenis && lenis.resize();
  tick(performance.now(), true);
}

function fitGiant() {
  const el = $('#heroName'); if (!el) return;
  const ws = [...el.querySelectorAll('.w')]; if (!ws.length) return;
  const pad = Math.max(16, W * .028), avail = W - pad * 2, gapEm = .45;
  let fs = Math.min(H * (P ? .17 : .34), avail / 3.2);
  el.style.fontSize = fs + 'px';
  for (let k = 0; k < 4; k++) {
    const a = ws[0].getBoundingClientRect().width, b = (ws[1] || ws[0]).getBoundingClientRect().width;
    const total = a + b + (ws[1] ? gapEm * fs : 0);
    if (total <= avail || fs <= 12) break;
    fs = Math.max(12, fs * (avail / total) * .995);
    el.style.fontSize = fs + 'px';
  }
  el.style.insetBlockStart = (P ? Math.max(64, H * .13) : Math.max(40, H * .07)) + 'px';
  el.style.insetInline = Math.max(16, W * .028) + 'px';
}

function fitBig(el) {
  const centred = getComputedStyle(el).textAlign === 'center';
  const avail = centred ? W * .90 : W - Math.max(28, W * .045) * 2;
  let fs = H * (P ? .15 : .26);
  const measure = () => { const r = document.createRange(); r.selectNodeContents(el); const b = r.getBoundingClientRect(); return b.width || 1; };
  el.style.fontSize = fs + 'px';
  for (let k = 0; k < 5; k++) {
    const w = measure();
    if (w <= avail || fs <= 12) break;
    fs = Math.max(12, fs * (avail / w) * .99);
    el.style.fontSize = fs + 'px';
  }
  el.style.fontSize = Math.max(22, fs) + 'px';
}

/* ---------------- scenes ---------------- */
function sHero(p) {
  const z = sm(seg(p, .03, .78));
  const stage = $('#heroStage'), nm = $('#heroName');
  setT(stage, `translate3d(0,${-z * 2}vh,0) scale(${1 + z * (P ? 1.4 : 2.2)})`);
  setT(nm, `translate3d(${-nx * 10}px,${-ny * 5 - z * 9}vh,0) scale(${1 + z * .16})`);
  setO(nm, 1 - sm(seg(z, .45, .82)));
  thumbs.forEach(t => {
    const par = t.d * 28;
    const dx = nx * par + (t.x - .5) * z * (P ? 46 : 140);
    const dy = ny * par * .5 - z * 26 * t.d;
    setT(t.el, `translate3d(calc(-50% + ${dx}px),calc(-50% + ${dy}px),0) rotate(${t.r + z * 10}deg) scale(${1 + z * .35})`);
    setO(t.el, 1 - sm(seg(z, .12, .62)));
  });
  const fig = stage.querySelector('.figure');
  setT(fig, `translateX(-50%) translateY(${-z * 3}vh) scale(${1 + z * .12})`);
  setO($('.hero-l'), 1 - seg(p, .02, .14));
  setO($('.hero-r'), 1 - seg(p, .02, .14));
  $('#heroVoid').style.opacity = sm(seg(p, .72, .97));
}

function sIdea(y) {
  const sec = $('#idea'), ws = $$('#say span');
  const r = seg(y, sec.offsetTop - H * .55, sec.offsetTop + sec.offsetHeight - H * 1.15) * (ws.length + 1.4);
  ws.forEach((w, i) => setO(w, mix(.12, 1, sm(clamp(r - i)))));
}

function sAbout(p, e) {
  const o = out(clamp(e));
  setT($('#aboutBig'), `translate3d(${nx * 10}px,${mix(34, 0, o) * H / 100}px,0)`);
  setT($('#aboutSelf'), `translate3d(${nx * 16}px,${mix(26, 0, o) * H / 100}px,0) scale(${mix(.94, 1, o)})`);
  $$('#aboutFacts div').forEach((d, i) => {
    const a = out(clamp(e * 1.4 - i * .22));
    setO(d, a); setT(d, `translate3d(0,${(1 - a) * 40}px,0)`);
  });
  const n = $('#aboutNote'), a2 = out(clamp(e * 1.3 - .3));
  setO(n, a2); setT(n, `translate3d(0,${(1 - a2) * 36}px,0)`);
}

function sIdentity(p, e) {
  const cards = $$('#identityFan .card'), n = cards.length, mid = (n - 1) / 2, t = sm(seg(p, .02, .72)), o = out(clamp(e));
  setT($('#identityBig'), `translate3d(${-nx * 12}px,${mix(30, 0, o) * H / 100 - t * H * .03}px,0)`);
  cards.forEach((c, i) => {
    const d = i - mid, ad = Math.abs(d);
    const x = d * (P ? W * .16 : W * .115) * t + nx * (10 + ad * 6);
    const y = (ad * H * .035 * t) + ny * (6 + ad * 3) + (1 - o) * H * .28;
    const z = mix(-420, -ad * 190, t);
    const ry = mix(34 * Math.sign(d || 1), -d * 11, t);
    const rz = d * 1.6;
    const sc = mix(.78, 1, t) * (1 - ad * .02);
    setT(c, `translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),${z}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`);
    c.style.zIndex = String(20 - Math.round(ad * 2));
    setO(c, clamp(1 - ad * .08) * mix(.0, 1, clamp(e * 2)));
  });
  const nt = $('#identityNote'), a = out(clamp(e * 1.2 - .2));
  setO(nt, a); setT(nt, `translate3d(0,${(1 - a) * 30}px,0)`);
}

function sSocial(p, e) {
  const o = out(clamp(e));
  setT($('#socialBig'), `translate3d(${nx * 14}px,${mix(28, 0, o) * H / 100}px,0)`);
  const wall = $('#socialWall');
  setT(wall, `translate3d(${nx * 14}px,${ny * 10 - (1 - o) * H * .12}px,0)`);
  $$('#socialWall .col').forEach((c, i) => {
    const dir = i % 2 ? 1 : -1;
    const y = mix(dir * 8, -dir * 26, sm(p)) * (P ? .55 : 1);
    setT(c, `translate3d(0,${y}%,0)`);
  });
  const nt = $('#socialNote'), a = out(clamp(e * 1.2 - .2));
  setO(nt, a); setT(nt, `translate3d(0,${(1 - a) * 30}px,0)`);
}

function sSignage(p, e) {
  const o = out(clamp(e));
  setT($('#signageBig'), `translate3d(${-nx * 12}px,${mix(26, 0, o) * H / 100}px,0)`);
  const run = $('#signageRun');
  const x0 = W * .60, x1 = -(runW - W * .26);
  setT(run, `translate3d(${mix(x0, x1, sm(seg(p, .04, .96))) + nx * 16}px,${ny * 8 + (1 - o) * H * .06}px,0)`);
  $$('#signageRun figure').forEach((f, i) => {
    const a = io(seg(p, .02 + i * .07, .32 + i * .07));
    const im = f.querySelector('img');
    const cut = (1 - a) * 100;
    const v = `inset(0 ${cut}% 0 0)`;
    if (im.__c !== v) { im.__c = v; im.style.clipPath = v; }
    setT(f, `translate3d(0,${(1 - a) * 40}px,0)`);
  });
  const nt = $('#signageNote'), a = out(clamp(e * 1.2 - .2));
  setO(nt, a); setT(nt, `translate3d(0,${(1 - a) * 30}px,0)`);
}

function sPrint(p, e) {
  const o = out(clamp(e));
  setT($('#printBig'), `translate3d(${nx * 12}px,${mix(26, 0, o) * H / 100}px,0)`);
  const cards = $$('#printDeck .card'), n = cards.length;
  const f = sm(seg(p, .05, .95)) * (n - 1);
  cards.forEach((c, i) => {
    const d = i - f, ad = Math.abs(d);
    const x = Math.sign(d) * (1 - Math.exp(-ad * 1.15)) * (P ? 30 : 20) * W / 100 + nx * (16 - ad * 4);
    const y = (1 - o) * H * .22 + ny * 8;
    setT(c, `translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),${-ad * 430}px) rotateY(${clamp(-d * 38, -52, 52)}deg) scale(${1 - ad * .05})`);
    c.style.zIndex = String(30 - Math.round(ad * 4));
    const b = clamp(1.04 - ad * .30, .34, 1).toFixed(2);
    if (c.__b !== b) { c.__b = b; c.style.filter = `brightness(${b})`; }
  });
  const nt = $('#printNote'), a = out(clamp(e * 1.2 - .2));
  setO(nt, a); setT(nt, `translate3d(0,${(1 - a) * 30}px,0)`);
}

function sEnd(p, e) {
  const o = out(clamp(e));
  const els = $$('#endIn > *');
  els.forEach((c, i) => {
    const a = out(clamp(e * 1.3 - i * .16));
    setO(c, a); setT(c, `translate3d(0,${(1 - a) * 46}px,0)`);
  });
  setT($('#endIn'), `translate3d(0,${-seg(p, 0, 1) * 6}vh,0)`);
}

/* ---------------- loop ---------------- */
let lenis = null;
const near = (s, y, m = .3) => y > s.top - H * (1 + m) && y < s.top + s.h + H * m;
const show = (s, v) => { if (s.v !== v) { s.v = v; (s.pin || s.el).style.visibility = v ? '' : 'hidden'; } };

function tick(now, force) {
  if (fr++ % 20 === 0 && !force) { /* keep the page length honest on mobile chrome */ }
  lenis && lenis.raf(now);
  const y = lenis ? lenis.scroll : scrollY;
  nx += (((M.x / W) - .5) * 2 - nx) * .06;
  ny += (((M.y / H) - .5) * 2 - ny) * .06;
  for (const id in S) {
    const s = S[id];
    if (id === 'idea') continue;
    const v = near(s, y, .05); show(s, v); if (!v) continue;
    const p = clamp((y - s.top) / Math.max(1, s.h - H)), e = (y - s.top) / H + 1;
    if (id === 'top') sHero(p);
    else if (id === 'about') sAbout(p, e);
    else if (id === 'identity') sIdentity(p, e);
    else if (id === 'social') sSocial(p, e);
    else if (id === 'signage') sSignage(p, e);
    else if (id === 'print') sPrint(p, e);
    else if (id === 'end') sEnd(p, e);
  }
  sIdea(y);
  // page colour follows the scene at the top of the viewport
  let k = 'top'; for (const id in S) if (S[id].top <= y + 2 && S[id].top >= S[k].top) k = id;
  const pin = S[k] && S[k].pin;
  let bg = pin ? getComputedStyle(pin).backgroundColor : 'rgb(11,11,12)';
  const dark = isDark(bg);
  if (dark !== (mode === 'dark')) { mode = dark ? 'dark' : 'light'; root.classList.remove('dark', 'light'); root.classList.add(mode); }
  root.style.backgroundColor = bg;
  if (fine) drop();
}

function isDark(rgb) {
  const m = rgb.match(/\d+/g); if (!m) return true;
  return (+m[0] * .299 + +m[1] * .587 + +m[2] * .114) < 128;
}

/* ---------------- pointer ---------------- */
const M = { x: innerWidth / 2, y: innerHeight / 2, seen: false };
addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; M.x = e.clientX; M.y = e.clientY; M.seen = true; }, { passive: true });
const Dp = { x: 0, y: 0, k: 0, kv: 0, s: 1, sv: 0, on: false, a: 0 };
const dropEl = $('#drop'), dot = $('#dot');
let press = 0, overUI = null;
addEventListener('pointerdown', () => press = 1); addEventListener('pointerup', () => press = 0);
document.addEventListener('pointerover', e => overUI = e.target.closest('a,button,.pill,.card'));
document.addEventListener('pointerleave', () => { dropEl.style.opacity = dot.style.opacity = 0; });
document.addEventListener('pointerenter', () => { dropEl.style.opacity = dot.style.opacity = ''; });
if (fine && !calm) { root.classList.add('glass'); }
function drop() {
  if (!M.seen) return;
  const ox = Dp.x, oy = Dp.y;
  if (!Dp.on) { Dp.on = true; Dp.x = M.x; Dp.y = M.y; }
  Dp.x += (M.x - Dp.x) * .2; Dp.y += (M.y - Dp.y) * .2;
  const vx = Dp.x - ox, vy = Dp.y - oy, v = Math.hypot(vx, vy);
  if (v > .6) { let a = Math.atan2(vy, vx), d = a - Dp.a; d = Math.atan2(Math.sin(d * 2), Math.cos(d * 2)) / 2; Dp.a += d * .35; }
  const want = Math.min(.34, v * .012);
  Dp.kv = (Dp.kv + (want - Dp.k) * .16) * .78; Dp.k += Dp.kv;
  const size = (overUI ? .55 : 1) * (press ? .86 : 1);
  Dp.sv = (Dp.sv + (size - Dp.s) * .14) * .74; Dp.s += Dp.sv;
  dropEl.style.transform = `translate3d(${Dp.x}px,${Dp.y}px,0) rotate(${Dp.a}rad) scale(${Dp.s * (1 + Dp.k)},${Dp.s * (1 - Dp.k * .62)})`;
  dot.style.transform = `translate3d(${M.x}px,${M.y}px,0)`;
}

/* ---------------- magnetic controls ---------------- */
const mags = (fine && !calm) ? $$('[data-mag]').map(e => ({ e, x: 0, y: 0, tx: 0, ty: 0 })) : [];
mags.forEach(m => {
  m.e.addEventListener('pointermove', ev => { const r = m.e.getBoundingClientRect(); m.tx = (ev.clientX - r.left - r.width / 2) * .28; m.ty = (ev.clientY - r.top - r.height / 2) * .34; });
  m.e.addEventListener('pointerleave', () => { m.tx = m.ty = 0; });
});
function magTick() {
  for (const g of mags) {
    if (!g.tx && !g.ty && !g.x && !g.y) continue;
    g.x += (g.tx - g.x) * .16; g.y += (g.ty - g.y) * .16;
    g.e.style.transform = `translate3d(${g.x}px,${g.y}px,0)`;
  }
}

/* ---------------- navigation ---------------- */
let veil = null;
function bindGo() {
  $$('[data-go]').forEach(a => {
    if (a.__b) return; a.__b = 1;
    a.addEventListener('click', ev => { ev.preventDefault(); go(a.dataset.go); });
  });
}
function go(id) {
  closeMenu();
  const s = S[id] || (id === 'top' ? S.top : null); if (!s) return;
  const target = id === 'top' ? 0 : s.top + (id === 'idea' ? 0 : 0);
  const far = Math.abs(target - (lenis ? lenis.scroll : scrollY));
  if (!lenis) { scrollTo(0, target); return; }
  if (far < H * 1.6) return lenis.scrollTo(target, { duration: clamp(far / H * .6, .8, 1.6), easing: io });
  const v = $('#veil');
  v.style.background = getComputedStyle(root).backgroundColor;
  v.style.opacity = 1;
  setTimeout(() => {
    lenis.scrollTo(target, { immediate: true, force: true });
    setTimeout(() => { v.style.opacity = 0; }, 80);
  }, 420);
}

/* ---------------- menu ---------------- */
const menu = $('#menu'), menuBtn = $('#menuBtn');
function openMenu() { menu.classList.add('on'); menu.removeAttribute('inert'); menuBtn.setAttribute('aria-expanded', 'true'); lenis && lenis.stop(); }
function closeMenu() { menu.classList.remove('on'); menu.setAttribute('inert', ''); menuBtn.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); }
menuBtn.addEventListener('click', () => menu.classList.contains('on') ? closeMenu() : openMenu());
addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeGallery(); } });

/* ---------------- theme ---------------- */
const themeBtn = $('#themeBtn'), themeIco = $('#themeIco');
let theme = 'auto';
try { theme = localStorage.getItem('g-theme') || 'auto'; } catch (e) { }
function applyTheme() {
  const sysLight = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches;
  root.dataset.theme = theme === 'auto' ? (sysLight ? 'light' : 'dark') : theme;
  themeIco.textContent = theme === 'light' ? '◐' : '☀';
  try { localStorage.setItem('g-theme', theme); } catch (e) { }
}
themeBtn.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme();
});

/* ---------------- language ---------------- */
const langBtn = $('#langBtn');
function applyLang(next) {
  L = next; T = COPY[L];
  root.lang = T.lang; root.dir = L === 'ar' ? 'rtl' : 'ltr';
  const lt = $('#langTxt'); lt.textContent = T.langBtn; lt.dataset.t = T.langBtn;
  $('#menuLbl').textContent = T.menuLbl;
  document.title = L === 'ar' ? 'محمد جنيدي — مصمم جرافيك وهوية بصرية' : 'Mohammed Gnedy — graphic designer';
  buildHero(); buildIdea(); buildAbout();
  ['identity', 'social', 'signage', 'print'].forEach(buildSection);
  buildIdentity(); buildSocial(); buildSignage(); buildPrint(); buildEnd(); buildMenu();
  layout();
}
langBtn.addEventListener('click', () => applyLang(L === 'ar' ? 'en' : 'ar'));

/* ---------------- gallery ---------------- */
let lb = null;
function openGallery(key) {
  const ws = bySec(key), c = T.sec[key];
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<div class="lbBar"><b id="lbTitle"></b><span id="lbCount"></span><button id="lbX" type="button"></button></div><div class="lbGrid" id="lbGrid"></div>';
    document.body.append(lb);
    lb.querySelector('#lbX').addEventListener('click', closeGallery);
    lb.addEventListener('click', ev => { if (ev.target === lb) closeGallery(); });
  }
  lb.querySelector('#lbTitle').textContent = c.title;
  lb.querySelector('#lbCount').textContent = ws.length + ' ' + T.count;
  lb.querySelector('#lbX').textContent = '✕';
  const g = lb.querySelector('#lbGrid'); g.innerHTML = '';
  ws.forEach(w => {
    const f = document.createElement('figure');
    const im = document.createElement('img'); im.src = 'assets/works/' + w.f; im.alt = ''; im.loading = 'lazy'; im.width = w.w; im.height = w.h;
    const cap = document.createElement('figcaption'); cap.textContent = (L === 'ar' ? w.ce : w.ce) || '';
    f.append(im, cap); g.append(f);
  });
  lb.classList.add('on'); lenis && lenis.stop();
  lb.scrollTop = 0;
}
function closeGallery() { if (lb) { lb.classList.remove('on'); lenis && lenis.start(); } }

/* debug hook for local screenshots */
window.__go = y => { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); return Math.round(lenis ? lenis.scroll : scrollY); };
window.__state = () => ({ y: Math.round(lenis ? lenis.scroll : scrollY), h: document.documentElement.scrollHeight, mode, lite, lang: L, theme });

/* ---------------- boot ---------------- */
function boot() {
  applyTheme();
  if (!calm && window.Lenis) lenis = new Lenis({ lerp: .095, wheelMultiplier: .95 });
  applyLang('ar');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layout());
  addEventListener('resize', () => { clearTimeout(boot._r); boot._r = setTimeout(layout, 120); });
  addEventListener('orientationchange', () => setTimeout(layout, 220));
  MQ.addEventListener && MQ.addEventListener('change', layout);
  if (calm) { root.classList.add('calm'); }
  const raf = now => { requestAnimationFrame(raf); tick(now); if (fr % 2 === 0) magTick(); };
  requestAnimationFrame(raf);
}
boot();
})();
