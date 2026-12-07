/* ===================================================================
   Portfolio — Mohammad Altonji
   Edit the DATA section to update projects, jobs and skills.
   =================================================================== */
'use strict';

/* ------------------------------ DATA ------------------------------ */
const EMAIL = 'mouhammadaltonji@gmail.com';
const CAREER_START = new Date('2022-08-01'); // first full-time role (Simdco)

/*  Architecture: arch.stages = list of columns; each column = list of nodes.
    Every node in a column connects to every node in the next one.
    Only components from my real stack for the project are drawn. */
const PROJECTS = [
  {
    id: 'roya', title: 'Roya Institute System',
    roleShort: 'Co-founder · Full-stack', period: '2026', status: 'delivered',
    metric: 'Records · schedules · ops', client: 'Roya Institute, Rif Dimashq',
    summary: 'One platform for student records, course scheduling and administration.',
    points: ['Student registration and records in one place.', 'Course scheduling and timetables.', 'NestJS API on PostgreSQL, Next.js front end.'],
    stack: ['NestJS', 'Next.js', 'React', 'PostgreSQL', 'TypeScript'],
    links: [],
    arch: { stages: [
      [{ k: 'Client', t: 'Next.js · React', s: 'Web app' }],
      [{ k: 'API', t: 'NestJS', s: 'REST endpoints', core: 1 }],
      [{ k: 'Database', t: 'PostgreSQL', s: 'Students, courses' }]
    ] }
  },
  {
    id: 'qpon', title: 'Qpon',
    roleShort: 'Full-stack developer', period: '2026 – now', status: 'current',
    metric: 'Coupons · QR redemption', client: 'Qpon',
    summary: 'A bilingual platform where customers claim coupons, merchants manage campaigns, and branch staff redeem offers.',
    points: ['Role-based workspaces with Arabic RTL and English layouts.', 'Idempotent coupon claims and a two-step QR redemption flow.'],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL'],
    links: [
      { label: 'qpon.sy', href: 'https://qpon.sy/' },
      { label: 'Frontend code on GitHub', href: 'https://github.com/mhd-alto/frontend-qp' }
    ],
    website: 'https://qpon.sy/',
    arch: { stages: [
      [{ k: 'Web', t: 'Next.js', s: 'Arabic and English' }],
      [{ k: 'API', t: 'NestJS', s: 'Claims and redemption', core: 1 }],
      [{ k: 'Database', t: 'PostgreSQL', s: 'TypeORM' }]
    ] }
  },
  {
    id: 'doctors', title: 'doctors.sy — Healthcare Search',
    roleShort: 'Back-end developer', period: '2024 – 2025', status: 'live',
    metric: '45× faster search', client: 'DataMed',
    summary: 'The search backbone of a healthcare directory — indexed for speed, geo-aware by design.',
    points: ['I redesigned the core search queries and added PostgreSQL indexes.', 'I integrated Elasticsearch and GDAL for location-based search.', 'I standardized deployments across environments with Docker and Git-based CI/CD.'],
    stack: ['PostgreSQL', 'Elasticsearch', 'GDAL', 'Docker', 'CI/CD'],
    links: [{ label: 'doctors.sy', href: 'https://doctors.sy' }],
    website: 'https://doctors.sy/',
    arch: { stages: [
      [{ k: 'Client', t: 'doctors.sy', s: 'Search requests' }],
      [{ k: 'API', t: 'Search API', s: '45× faster', core: 1 }],
      [{ k: 'Search', t: 'Elasticsearch', s: '+ GDAL geo index' }, { k: 'Database', t: 'PostgreSQL', s: 'Indexed queries' }]
    ], caption: 'Docker + Git CI/CD standardise every environment.' }
  },
  {
    id: 'almarsa', title: 'Almarsa — Tourism Web App',
    roleShort: 'Full-stack developer', period: '2022 – 2023', status: 'live',
    metric: 'Production · CI/CD', client: 'Simdco',
    summary: 'A tourism web app, from stakeholder requirements to production.',
    points: ['Responsive, mobile-first UI.', 'Automated CI/CD on custom Linux servers.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Linux', 'CI/CD'],
    links: [{ label: 'almarsa.com', href: 'https://almarsa.com' }],
    arch: { stages: [
      [{ k: 'Source', t: 'Git', s: 'Version control' }],
      [{ k: 'Pipeline', t: 'CI/CD', s: 'Automated deploy', core: 1 }],
      [{ k: 'Server', t: 'Linux', s: 'Custom servers' }],
      [{ k: 'Client', t: 'Web app', s: 'HTML · CSS · JS' }]
    ], caption: 'Delivery pipeline, simplified.' }
  },
  {
    id: 'astronomy', title: 'Syrian Astronomy Association',
    roleShort: 'Volunteer developer', period: '2022 – 2025', status: 'live',
    metric: '3 yrs maintained', client: 'Syrian Astronomy Association',
    summary: 'A custom Django platform for public science outreach, maintained as a volunteer.',
    points: ['Maintained and improved it for three years.'],
    stack: ['Python', 'Django · 3 yrs'],
    links: [],
    arch: { stages: [
      [{ k: 'Visitors', t: 'Browser', s: 'Public outreach' }],
      [{ k: 'App', t: 'Django', s: 'Python platform', core: 1 }]
    ] }
  },
  {
    id: 'agile', title: 'Self-Hosted Agile Tooling',
    roleShort: 'Back-end developer', period: '2024 – 2025', status: 'live',
    metric: 'Self-hosted · Scrum', client: 'DataMed',
    summary: 'Self-hosted Jira and Taiga running an Agile Scrum team.',
    points: ['Deployed and maintained both instances.', 'Linux server administration.'],
    stack: ['Jira', 'Taiga', 'Linux'],
    links: [],
    arch: { stages: [
      [{ k: 'Team', t: 'Scrum team', s: 'Sprints, backlog' }],
      [{ k: 'Tools', t: 'Jira · Taiga', s: 'Self-hosted', core: 1 }],
      [{ k: 'Infra', t: 'Linux servers', s: 'Deployed + kept up' }]
    ] }
  }
];

const JOBS = [
  {
    date: '01/2026 — now', len: 'Current', role: 'Web Developer', org: 'HOPEX · Damascus', current: true,
    link: { label: 'hopexcompany.com', href: 'https://hopexcompany.com/' },
    points: ['Work with the HOPEX team on web and mobile applications.', "Built Roya Institute's management system.", 'NestJS APIs with Next.js, React and React Native front ends.'],
    stack: ['NestJS', 'Next.js', 'React', 'React Native', 'PostgreSQL']
  },
  {
    date: '01/2024 — 12/2025', len: '2 yrs', role: 'Back-End Developer', org: 'DataMed · Damascus',
    link: { label: 'doctors.sy', href: 'https://doctors.sy' },
    points: ['Search API 45× faster via PostgreSQL indexing and query redesign.', 'Docker + Git CI/CD pipelines across environments.', 'Elasticsearch + GDAL location search.', 'Self-hosted Jira & Taiga for the Scrum team.'],
    stack: ['PostgreSQL', 'Elasticsearch', 'GDAL', 'Docker', 'CI/CD']
  },
  {
    date: '09/2023 — 12/2023', len: '4 mo', role: 'Web Development Trainer', org: 'Freelance · Remote',
    points: ['Mentored students through Django capstone projects.'],
    stack: ['Python', 'Django']
  },
  {
    date: '08/2022 — 08/2023', len: '1 yr', role: 'Full-Stack Developer', org: 'Simdco · Damascus',
    link: { label: 'almarsa.com', href: 'https://almarsa.com' },
    points: ['Shipped a production tourism web app.', 'CI/CD on custom Linux servers.', 'Responsive, mobile-first UIs.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Linux']
  },
  {
    date: '2022 — 2025', len: '3 yrs · volunteer', role: 'Volunteer Web Developer', org: 'Syrian Astronomy Association',
    points: ['Maintained a Django platform for science outreach — 3 years of Django.'],
    stack: ['Python', 'Django']
  }
];

// now: 1 = in daily use right now
const SKILLS = {
  'Languages': [{ n: 'TypeScript', now: 1 }, { n: 'JavaScript', now: 1 }, { n: 'Python' }, { n: 'HTML' }, { n: 'CSS' }],
  'Front end & mobile': [{ n: 'React', now: 1 }, { n: 'Next.js', now: 1 }, { n: 'React Native', now: 1 }],
  'Back end & APIs': [{ n: 'NestJS', now: 1 }, { n: 'Node.js', now: 1 }, { n: 'Django', note: '3 yrs' }, { n: 'DRF' }, { n: 'REST API design', now: 1 }],
  'Data & search': [{ n: 'PostgreSQL', now: 1 }, { n: 'Elasticsearch' }, { n: 'Redis' }, { n: 'GDAL / spatial' }, { n: 'Indexing' }, { n: 'Query optimisation' }],
  'DevOps': [{ n: 'Docker' }, { n: 'Git CI/CD', now: 1 }, { n: 'Linux servers' }, { n: 'Nginx' }, { n: 'WireGuard VPN' }],
  'Workflow': [{ n: 'Agile Scrum' }, { n: 'Jira' }, { n: 'Taiga' }]
};

const TICKER = ['TypeScript', 'NestJS', 'Next.js', 'React', 'React Native', 'PostgreSQL', 'Elasticsearch', 'Django', 'Docker', 'CI/CD', 'Linux', 'REST APIs'];

/* ---------------------------- HELPERS ----------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = window.portfolioText?.(msg) ?? msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

$$('[data-kbd]').forEach(k => { k.textContent = isMac ? '⌘K' : 'Ctrl K'; });

/* --------------------------- NAV / SCROLL ------------------------- */
const menu = $('#menu'), burger = $('#burger');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.closest('a')) { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
});

const spyLinks = $$('.menu a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) spyLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['about', 'now', 'projects', 'experience', 'skills', 'contact'].forEach(id => spy.observe($('#' + id)));

// scroll progress + hero dot parallax (one rAF-throttled listener)
const progress = $('#progress'), dots = $('#heroDots');
let ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  if (!reduceMotion && y < innerHeight * 1.2) dots.style.transform = `translateY(${y * .18}px)`;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ------------------------ TEXT: SPLIT + SCRAMBLE ------------------ */
// Headline: every character rises out of a mask, staggered.
(function splitHeadline() {
  let i = 0, lastChar = null;
  $$('[data-split]').forEach(line => {
    const words = line.textContent.split(' ');
    line.setAttribute('aria-hidden', 'true');
    line.textContent = '';
    words.forEach((w, wi) => {
      const ws = document.createElement('span'); ws.className = 'w';
      [...w].forEach(ch => {
        const c = document.createElement('span'); c.className = 'c'; c.textContent = ch;
        c.style.setProperty('--i', i++); ws.append(c); lastChar = c;
      });
      line.append(ws); if (wi < words.length - 1) line.append(' ');
    });
  });
  if (lastChar) lastChar.classList.add('acc'); // final full stop in the signal colour
})();

// "Decode" effect for mono labels
const GLYPHS = '01<>/\\{}[]=+-#%$';
function scramble(el) {
  const final = el.dataset.final || el.textContent;
  el.dataset.final = final;
  if (reduceMotion) { el.textContent = final; return; }
  const len = final.length, steps = 26; let f = 0;
  (function tick() {
    const reveal = (f / steps) * len * 1.15;
    let out = '';
    for (let i = 0; i < len; i++) {
      const ch = final[i];
      out += (ch === ' ' || ch === '/' || ch === '—' || i < reveal) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (f++ < steps) setTimeout(tick, 26); else el.textContent = final;
  })();
}

/* ----------------------------- REVEALS ---------------------------- */
function observeReveals() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const t = en.target;
      if (t.matches('[data-scramble]')) scramble(t);
      if (t.matches('.sec')) t.classList.add('in');
      else t.classList.add('in');
      io.unobserve(t);
    });
  }, { threshold: .1, rootMargin: '0px 0px -4% 0px' });
  $$('.reveal:not(.in), .sec, [data-scramble]').forEach((n, i) => {
    if (n.classList.contains('reveal')) n.style.setProperty('--d', (i % 4) * .05 + 's');
    io.observe(n);
  });
}

/* ----------------- YEARS / CLOCK / FOOTER / COUNTERS -------------- */
const years = Math.max(1, Math.floor((Date.now() - CAREER_START) / (365.25 * 864e5)));
$('#yearsStat').dataset.count = years;
$('#year').textContent = new Date().getFullYear();

function clock() {
  const d = new Date();
  try {
    $('#localTime').textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Damascus' }).format(d);
    const tz = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Damascus', timeZoneName: 'shortOffset' }).formatToParts(d).find(p => p.type === 'timeZoneName');
    if (tz) $('#localTz').textContent = tz.value;
  } catch { $('#localTime').textContent = '—'; }
}
clock(); setInterval(clock, 15000);

const counterIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    counterIO.unobserve(en.target);
    $$('[data-count]', en.target).forEach(n => {
      const to = +n.dataset.count, suf = n.dataset.suffix || '';
      if (reduceMotion) { n.textContent = to + suf; return; }
      const t0 = performance.now(), dur = 1200;
      (function step(t) {
        const p = Math.min((t - t0) / dur, 1);
        n.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))) + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  });
}, { threshold: .4 });
counterIO.observe($('#metrics'));

/* --------------------------- TECH TICKER -------------------------- */
$('#ticker').innerHTML = [0, 1].map(() => TICKER.map(t => `<span>${esc(t)}</span><i>/</i>`).join('')).join('');

/* ------------------- POINTER: SPOTLIGHT + MAGNETIC ---------------- */
if (finePointer) {
  addEventListener('pointermove', e => {
    const t = e.target.closest('[data-spot], [data-spotgroup] > div, .proj__head');
    if (t) {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--sx', e.clientX - r.left + 'px');
      t.style.setProperty('--sy', e.clientY - r.top + 'px');
    }
  }, { passive: true });

  if (!reduceMotion) {
    $$('[data-magnet]').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.transform = `translate(${dx * .22}px, ${dy * .3}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }
}

/* ------------------------- 3D: CARD TILT -------------------------- */
if (finePointer && !reduceMotion) {
  let active = null;
  const reset = n => { if (n) { n.style.removeProperty('--tilt'); n.classList.remove('tilting'); } };
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const t = e.target.closest('[data-tilt]');
    if (active && active !== t) reset(active);
    active = t; if (!t) return;
    const r = t.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    const max = r.width > 520 ? 2.6 : 5;                       // wide surfaces tilt less
    t.style.setProperty('--tilt', `perspective(1100px) rotateX(${((.5 - py) * 2 * max).toFixed(2)}deg) rotateY(${((px - .5) * 2 * max).toFixed(2)}deg)`);
    t.classList.add('tilting');
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { reset(active); active = null; });
}

/* ----------------- 3D: HERO SYSTEM STACK (UI / API / DATA) -------- */
(function scene() {
  const sc = $('#scene'); if (!sc || reduceMotion) return;
  let mx = 0, my = 0, sy = 0, raf = 0;
  const apply = () => {
    raf = 0;
    sc.style.setProperty('--rz', (-38 + mx * 16 + sy * .05).toFixed(2) + 'deg');
    sc.style.setProperty('--rx', (60 - my * 9).toFixed(2) + 'deg');
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
  if (finePointer) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; queue(); }, { passive: true });
  addEventListener('scroll', () => { sy = Math.min(scrollY, 900); queue(); }, { passive: true });
  apply();
})();

/* --------------------------- COPY EMAIL --------------------------- */
const copyBtn = $('#copyEmail');
let copyTimer;
async function copyEmail() {
  try { await navigator.clipboard.writeText(EMAIL); }
  catch {
    const ta = Object.assign(document.createElement('textarea'), { value: EMAIL });
    document.body.append(ta); ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
  }
  copyBtn.classList.add('done');
  toast('Email copied to clipboard');
  clearTimeout(copyTimer); copyTimer = setTimeout(() => copyBtn.classList.remove('done'), 2000);
}
copyBtn.addEventListener('click', copyEmail);

/* ---------------------- ARCHITECTURE DIAGRAM ---------------------- */
let svgUid = 0;
function flowSVG(stages, dir) {
  const h = dir === 'h', id = 'ar' + (++svgUid);
  const along = h ? 168 : 58, cross = h ? 58 : 150, G = h ? 64 : 40, g = 14, pad = 14;
  const m = Math.max(...stages.map(s => s.length)), n = stages.length;
  const crossTotal = m * cross + (m - 1) * g, alongTotal = n * along + (n - 1) * G;
  const W = (h ? alongTotal : crossTotal) + pad * 2, H = (h ? crossTotal : alongTotal) + pad * 2;
  const pos = stages.map((st, i) => st.map((node, j) => {
    const co = pad + (crossTotal - (st.length * cross + (st.length - 1) * g)) / 2 + j * (cross + g);
    const ao = pad + i * (along + G);
    return { node, stage: i, x: h ? ao : co, y: h ? co : ao, w: h ? along : cross, h: h ? cross : along };
  }));
  let edges = '', nodes = '';
  for (let i = 0; i < n - 1; i++) {
    pos[i].forEach(a => pos[i + 1].forEach(b => {
      let d, head;
      if (h) {
        const sx = a.x + a.w, sy = a.y + a.h / 2, ex = b.x - 3, ey = b.y + b.h / 2, c = G / 2;
        d = `M${sx} ${sy} C${sx + c} ${sy} ${ex - c} ${ey} ${ex} ${ey}`; head = `M${ex} ${ey} l-7 -4 v8z`;
      } else {
        const sx = a.x + a.w / 2, sy = a.y + a.h, ex = b.x + b.w / 2, ey = b.y - 3, c = G / 2;
        d = `M${sx} ${sy} C${sx} ${sy + c} ${ex} ${ey - c} ${ex} ${ey}`; head = `M${ex} ${ey} l-4 -7 h8z`;
      }
      edges += `<g class="eg" style="--i:${a.stage + 1}"><path class="edge" d="${d}"/><path class="head" d="${head}"/></g>`;
    }));
  }
  pos.flat().forEach(({ node, stage, x, y, w, h: hh }) => {
    nodes += `<g class="ng" style="--i:${stage}"><rect class="node${node.core ? ' core' : ''}" x="${x}" y="${y}" width="${w}" height="${hh}" rx="6"/>
      ${node.core ? `<rect class="bar" x="${x}" y="${y + 10}" width="2" height="${hh - 20}"/>` : ''}
      <text class="k" x="${x + 14}" y="${y + 18}">${esc(node.k)}</text>
      <text class="t" x="${x + 14}" y="${y + 36}">${esc(node.t)}</text>
      ${node.s ? `<text class="s" x="${x + 14}" y="${y + 50}">${esc(node.s)}</text>` : ''}</g>`;
  });
  return `<svg class="arch__${dir}" viewBox="0 0 ${W} ${H}" role="img" aria-label="System flow diagram" style="max-width:${Math.round(W * 1.15)}px">${edges}${nodes}</svg>`;
}

/* ----------------------------- PROJECTS --------------------------- */
const list = $('#projectList');
const featuredProjects = ['doctors', 'qpon'].map(id => PROJECTS.find(project => project.id === id));
const projectOrder = [...featuredProjects, ...PROJECTS.filter(project => !featuredProjects.includes(project))];

function projectEvidence(project) {
  if (project.id === 'doctors') {
    return `<div class="case-evidence">
      <h3>Search performance</h3>
      <p>The reported 45× improvement applies to the core search API. Before-and-after timings and benchmark conditions are unavailable here.</p>
    </div>`;
  }
  if (project.id !== 'qpon') return '';

  return `<div class="case-evidence">
    <h3>From claim to redemption</h3>
    <p>As a full-stack developer, I worked on the coupon claim and redemption flows. The claim is designed to return the same result on retry. For redemption, staff validate the coupon before confirming its use.</p>
    <p class="fine">Illustrative screens with sample data.</p>
    <div class="workflow-grid">
      <figure class="workflow-screen">
        <figcaption>1. Customer claims an offer</figcaption>
        <div class="workflow-content">
          <div class="workflow-meta">Qpon · Customer</div>
          <strong>15% off at Cedar Studio</strong>
          <span class="workflow-status">Coupon claimed</span>
          <span class="workflow-code" dir="ltr">DEMO-1428</span>
        </div>
      </figure>
      <figure class="workflow-screen">
        <figcaption>2. Staff validate and redeem</figcaption>
        <div class="workflow-content">
          <div class="workflow-meta">Qpon · Branch staff</div>
          <strong>Valid coupon</strong>
          <span class="workflow-code" dir="ltr">DEMO-1428</span>
          <span class="workflow-status">Ready to confirm redemption</span>
        </div>
      </figure>
    </div>
  </div>`;
}

function websitePreview(title, url) {
  const safeUrl = esc(url);
  return `<details class="web-preview">
    <summary><bdi>${esc(title)}</bdi><span>Show preview</span></summary>
    <p class="preview-fallback"><span>Some websites restrict embedding.</span> <a href="${safeUrl}" target="_blank" rel="noopener">Open website in a new tab</a></p>
    <iframe title="${esc(title)}" data-src="${safeUrl}" loading="lazy"
      sandbox="allow-scripts allow-same-origin allow-forms" referrerpolicy="no-referrer"></iframe>
  </details>`;
}

function overviewHTML(p) {
  const links = p.links.length
    ? p.links.map(l => `<a class="btn" href="${l.href}" target="_blank" rel="noopener">${l.label} <span class="arr" aria-hidden="true">↗</span></a>`).join('')
    : '<p class="ov__note">Private project — happy to walk through it.</p>';
  return `<div class="ov">
    <div>
      <p class="ov__sum">${esc(p.summary)}</p>
      <ul class="dash">${p.points.map((x, i) => `<li style="--i:${i}">${esc(x)}</li>`).join('')}</ul>
    </div>
    <div>
      <dl class="facts">
        <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.roleShort)}</dd></div>
        <div><dt>Period</dt><dd>${esc(p.period)}</dd></div>
      </dl>
      <div class="tags">${p.stack.map((s, i) => `<span class="tag" style="--i:${i}">${esc(s)}</span>`).join('')}</div>
      <div class="ov__links">${links}</div>
      ${featuredProjects.includes(p) ? `<a class="case-link" href="#p-${p.id}">Link to this case study</a>` : ''}
    </div>
  </div>${projectEvidence(p)}`;
}

function renderProjects() {
  list.innerHTML = projectOrder.map((p, i) => `
    <article class="proj reveal" id="p-${p.id}" data-id="${p.id}">
      <button class="proj__head" type="button" id="ph-${p.id}" aria-expanded="false" aria-controls="pb-${p.id}">
        <span class="proj__n">${String(i + 1).padStart(2, '0')}</span>
        <span class="proj__t"><b>${esc(p.title)}</b><small>${esc(p.roleShort)} · ${esc(p.period)}${p.status === 'current' ? '<span class="live-tag"><i></i>Building now</span>' : ''}</small></span>
        <span class="metric">${esc(p.metric)}</span>
        <span class="arr" aria-hidden="true">→</span>
      </button>
      <div class="proj__body" id="pb-${p.id}" role="region" aria-labelledby="ph-${p.id}" inert>
        <div class="proj__inner">
          <div class="tabs" role="tablist" aria-label="${esc(p.title)} views">
            <button class="tab" role="tab" type="button" id="tab-ov-${p.id}" aria-selected="true" aria-controls="pn-ov-${p.id}" data-tab="ov">Overview</button>
            <button class="tab" role="tab" type="button" id="tab-ar-${p.id}" aria-selected="false" aria-controls="pn-ar-${p.id}" tabindex="-1" data-tab="ar">Architecture</button>
          </div>
          <div class="panel" role="tabpanel" id="pn-ov-${p.id}" aria-labelledby="tab-ov-${p.id}">${overviewHTML(p)}</div>
          <div class="panel" role="tabpanel" id="pn-ar-${p.id}" aria-labelledby="tab-ar-${p.id}" hidden>
            <div class="arch" data-tilt>${flowSVG(p.arch.stages, 'h')}${flowSVG(p.arch.stages, 'v')}</div>
            ${p.arch.caption ? `<p class="arch__cap">${esc(p.arch.caption)}</p>` : ''}
          </div>
        </div>
      </div>
    </article>`).join('');
}
renderProjects();
$('#websitePreviews').innerHTML = PROJECTS.filter(project => project.website)
  .map(project => websitePreview(project.links[0].label, project.website))
  .concat(websitePreview('HOPEX', 'https://hopexcompany.com/')).join('');
document.querySelectorAll('.web-preview').forEach(preview => {
  preview.addEventListener('toggle', () => {
    const frame = $('iframe', preview);
    if (preview.open && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
  });
});

function setOpen(art, open) {
  art.classList.toggle('open', open);
  $('.proj__head', art).setAttribute('aria-expanded', open);
  const body = $('.proj__body', art);
  if (open) body.removeAttribute('inert'); else body.setAttribute('inert', '');
}
function toggleProject(id, force) {
  const art = $('#p-' + id); if (!art) return;
  const open = force ?? !art.classList.contains('open');
  $$('.proj.open', list).forEach(o => { if (o !== art) setOpen(o, false); });
  setOpen(art, open);
}
function selectTab(art, which) {
  $$('.tab', art).forEach(t => {
    const on = t.dataset.tab === which;
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
  });
  $$('.panel', art).forEach(p => { p.hidden = !p.id.startsWith('pn-' + which); });
}
list.addEventListener('click', e => {
  const head = e.target.closest('.proj__head');
  if (head) return toggleProject(head.closest('.proj').dataset.id);
  const tab = e.target.closest('.tab');
  if (tab) selectTab(tab.closest('.proj'), tab.dataset.tab);
});
list.addEventListener('keydown', e => {
  const tab = e.target.closest('.tab'); if (!tab) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const art = tab.closest('.proj'), next = tab.dataset.tab === 'ov' ? 'ar' : 'ov';
    selectTab(art, next); $(`[data-tab="${next}"]`, art).focus();
  }
});

function openProject(id) {
  const art = $('#p-' + id);
  if (!art) return;
  toggleProject(id, true);
  selectTab(art, 'ov');
  if (location.hash !== '#' + art.id) history.pushState(null, '', '#' + art.id);
  setTimeout(() => art.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 60);
  $('.proj__head', art).focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open]');
  if (t) openProject(t.dataset.open);
});
function openProjectFromHash() {
  if (!location.hash.startsWith('#p-')) return;
  const fragment = location.hash.slice(3);
  const project = PROJECTS.find(item => item.id === (fragment === 'marketing' ? 'qpon' : fragment));
  if (project) openProject(project.id);
}
addEventListener('hashchange', openProjectFromHash);
toggleProject('doctors', true);
openProjectFromHash();

/* ---------------------------- EXPERIENCE -------------------------- */
$('#timeline').innerHTML = JOBS.map(j => `
  <li class="job reveal">
    <div class="job__d"><b>${esc(j.date)}</b>${esc(j.len)}</div>
    <div class="job__b">
      <h3>${esc(j.role)}${j.current ? '<span class="live"><i></i>Current</span>' : ''}</h3>
      <p class="job__org">${esc(j.org)}${j.link ? ` · <a href="${j.link.href}" target="_blank" rel="noopener">${esc(j.link.label)} ↗</a>` : ''}</p>
      <ul class="dash">${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="tags">${j.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>
    </div>
  </li>`).join('');

/* ------------------------------ STACK ----------------------------- */
$('#skillList').innerHTML = Object.entries(SKILLS).map(([cat, items]) => `
  <div class="reveal"><dt>${esc(cat)}</dt><dd>${items.map((s, i) => `<span class="sk" style="--i:${i}">${esc(s.n)}${s.note ? `<small>${esc(s.note)}</small>` : ''}${s.now ? '<i class="dot" title="In daily use"></i>' : ''}</span>`).join('')}</dd></div>`).join('');

/* ------------------------------ CONTACT --------------------------- */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, err = $('#formErr');
  const fn = f.elements['name'], fe = f.elements['email'], fm = f.elements['message'];
  const name = fn.value.trim(), email = fe.value.trim(), msg = fm.value.trim();
  [fn, fe, fm].forEach(x => x.classList.remove('bad'));
  let bad = null;
  if (!name) bad = fn; else if (!/^\S+@\S+\.\S+$/.test(email)) bad = fe; else if (msg.length < 10) bad = fm;
  if (bad) {
    bad.classList.add('bad'); bad.focus(); err.hidden = false;
    const message = bad === fn ? 'Please enter your name.' : bad === fe ? 'Please enter a valid email address.' : 'Please write a short message (10+ characters).';
    err.textContent = window.portfolioText?.(message) ?? message;
    return;
  }
  err.hidden = true;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio inquiry from ' + name)}&body=${encodeURIComponent(msg + '\n\n— ' + name + '\n' + email)}`;
  toast('Opening your email app…');
});

/* ------------------------- COMMAND PALETTE ------------------------ */
const palette = $('#palette'), pInput = $('#pInput'), pList = $('#pList');
const goto = id => () => document.getElementById(id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
const ext = url => () => window.open(url, '_blank', 'noopener');
const COMMANDS = [
  ...[['home', 'Top'], ['about', 'About'], ['now', 'Now'], ['projects', 'Work'], ['experience', 'Experience'], ['skills', 'Stack'], ['education', 'Education'], ['contact', 'Contact']]
    .map(([id, l]) => ({ g: 'Navigate', label: 'Go to ' + l, hint: '#' + id, run: goto(id) })),
  ...PROJECTS.map(p => ({ g: 'Projects', label: p.title, hint: p.period, run: () => openProject(p.id) })),
  { g: 'Actions', label: 'Copy email address', hint: EMAIL, run: copyEmail },
  { g: 'Actions', label: 'Open résumé / CV', hint: 'cv.html', run: ext('cv.html') },
  { g: 'Links', label: 'Open GitHub', hint: 'github.com/mhd-alto', run: ext('https://github.com/mhd-alto') },
  { g: 'Links', label: 'Open LinkedIn', hint: 'mohammad-altonji', run: ext('https://linkedin.com/in/mohammad-altonji-4b5511247') }
];
let results = [], sel = 0;

const fuzzy = (q, s) => { let i = 0; for (const c of s) if (c === q[i] && ++i === q.length) return true; return !q.length; };

function renderPalette() {
  const q = pInput.value.trim().toLowerCase();
  const localize = window.portfolioText ?? (value => value);
  results = COMMANDS.filter(c => {
    const hay = [c.label, c.g, localize(c.label), localize(c.g)].join(' ').toLowerCase();
    return hay.includes(q) || fuzzy(q.replace(/\s+/g, ''), hay.replace(/\s+/g, ''));
  });
  sel = Math.min(sel, Math.max(results.length - 1, 0));
  let html = '', last = '';
  results.forEach((c, i) => {
    if (c.g !== last) { html += `<li class="grp" role="presentation">${esc(localize(c.g))}</li>`; last = c.g; }
    html += `<li role="option" id="po-${i}" data-i="${i}" class="${i === sel ? 'sel' : ''}" aria-selected="${i === sel}">${esc(localize(c.label))}<small>${esc(c.hint)}</small></li>`;
  });
  pList.innerHTML = html || `<li class="empty" role="presentation">${esc(localize('No matches'))}</li>`;
  pInput.setAttribute('aria-activedescendant', results.length ? 'po-' + sel : '');
  const s = $('.sel', pList); if (s) s.scrollIntoView({ block: 'nearest' });
}
function openPalette() { pInput.value = ''; sel = 0; renderPalette(); if (!palette.open) palette.showModal(); pInput.focus(); }
function runSel(i = sel) { const c = results[i]; if (!c) return; palette.close(); setTimeout(c.run, 50); }
$('#openPalette').addEventListener('click', openPalette);
$('#openPalette2').addEventListener('click', openPalette);
pInput.addEventListener('input', () => { sel = 0; renderPalette(); });
pInput.addEventListener('keydown', e => {
  const n = Math.max(results.length, 1);
  if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % n; renderPalette(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + n) % n; renderPalette(); }
  else if (e.key === 'Enter') { e.preventDefault(); runSel(); }
});
pList.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) runSel(+li.dataset.i); });
pList.addEventListener('pointermove', e => {
  const li = e.target.closest('li[data-i]');
  if (li && +li.dataset.i !== sel) {
    sel = +li.dataset.i;
    $$('li[data-i]', pList).forEach(x => { const on = x === li; x.classList.toggle('sel', on); x.setAttribute('aria-selected', on); });
  }
});
palette.addEventListener('click', e => { if (e.target === palette) palette.close(); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.open ? palette.close() : openPalette(); }
});

/* ------------------------------- INIT ----------------------------- */
observeReveals();
if (!reduceMotion) {
  const entranceObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('entered');
      entranceObserver.unobserve(target);
    });
  }, { threshold: .12 });
  $$('.sec__label, .proj, .job, .preview-gallery').forEach(element => entranceObserver.observe(element));
}
requestAnimationFrame(() => document.body.classList.add('loaded'));
