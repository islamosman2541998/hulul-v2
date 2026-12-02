// Hulul v2 — dark editorial direction. English at root (default), Arabic under /ar/
// Run: node tools/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as AR from './data.mjs';
import { ui as uiAr } from './ui.ar.mjs';
import * as EN from './data.en.mjs';

const { px, site, heroMedia, pageImages, partners, svcCategory } = AR;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pad = (n) => String(n).padStart(2, '0');

/* ---------- extra strings for this direction ---------- */
const v2 = {
  ar: {
    menu: 'القائمة', close: 'إغلاق', follow: 'تابعنا', menuWord: 'القائمة',
    heroEyebrow: 'أكثر من 10 سنوات في السوق السعودي والخليجي',
    weAre: 'نحن', brand: 'حلول',
    eyebrows: { services: 'خدماتنا', work: 'أعمالنا', clients: 'عملاؤنا', method: 'منهجيتنا', testi: 'آراء العملاء', contact: 'تواصل معنا', why: 'لماذا حلول؟', about: 'من نحن', story: 'قصتنا' },
    readMore: 'اقرأ المزيد', loadMore: 'عرض المزيد', viewAll: 'كل الأعمال', startNow: 'ابدأ مشروعك',
    story: 'قصتنا', bigWord: 'حلول',
    storyH: 'رحلة بدأت من أكثر من 10 سنوات… وما زالت تتطلع إلى أبعد.',
    nav: 'روابط', contactCol: 'تواصل', addressCol: 'العنوان',
  },
  en: {
    menu: 'Menu', close: 'Close', follow: 'Follow us', menuWord: 'MENU',
    heroEyebrow: '10+ years in the Saudi and Gulf markets',
    weAre: 'WE ARE', brand: 'HULUL',
    eyebrows: { services: 'Our services', work: 'Our work', clients: 'Our clients', method: 'Our method', testi: 'Testimonials', contact: 'Contact us', why: 'Why Hulul', about: 'About us', story: 'Our story' },
    readMore: 'Read more', loadMore: 'Load more', viewAll: 'View all work', startNow: 'Start your project',
    story: 'Our story', bigWord: 'HULUL',
    storyH: 'A journey that started more than 10 years ago… and still looks further.',
    nav: 'Navigation', contactCol: 'Contact', addressCol: 'Address',
  },
};

/* ---------- content per language ---------- */
const mapTesti = (lang) => AR.testimonials.map((t) => ({
  ...t, name: typeof t.name === 'string' ? t.name : t.name[lang], quote: t.quote[lang], work: t.work[lang],
}));
const content = {
  ar: {
    T: uiAr, V: v2.ar,
    nav: AR.nav,
    services: AR.services.map((s) => ({ ...s, name: s.ar })),
    cats: AR.workCategories,
    work: AR.work.map((w) => ({ ...w, cat: svcCategory[w.svc], title: w.ar })),
    numbers: AR.numbers, method: AR.method, why: AR.why, testimonials: mapTesti('ar'),
  },
  en: {
    T: EN.ui, V: v2.en,
    nav: AR.nav.map((n, i) => ({ ...n, label: EN.nav[i] })),
    services: AR.services.map((s) => ({ ...s, ...EN.services[s.slug] })),
    cats: AR.workCategories.map((c) => ({ key: c.key, label: EN.workCategories[c.key] })),
    work: AR.work.map((w) => ({ ...w, cat: svcCategory[w.svc], title: w.en })),
    numbers: AR.numbers.map((n, i) => ({ ...n, label: EN.numbers[i] })),
    method: EN.method, why: EN.why, testimonials: mapTesti('en'),
  },
};

/* ---------- icons ---------- */
const sv = (d, extra = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
const ln = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const icon = {
  arrow: sv(ln('M19 12H5m6-6-6 6 6 6')),
  arrowUp: sv(ln('M7 17 17 7M9 7h8v8')),
  close: sv(ln('M6 6l12 12M18 6 6 18')),
  menu: sv(ln('M4 8h16M9 13h11M13 18h7')),
  play: sv('<path d="M9 7.5v9l7.5-4.5z" fill="currentColor"/>'),
  plus: sv(ln('M12 5v14M5 12h14')),
  quote: '<svg class="i" viewBox="0 0 48 48" aria-hidden="true"><path d="M20 10C11 13 6 20 6 29v9h14V24h-7c0-6 3-9 8-11zm22 0c-9 3-14 10-14 19v9h14V24h-7c0-6 3-9 8-11z" fill="currentColor"/></svg>',
  chevL: sv(ln('m15 6-6 6 6 6')),
  chevR: sv(ln('m9 6 6 6-6 6')),
  globe: sv('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>' + ln('M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z')),
  check: sv(ln('m5 12.5 4.5 4.5L19 7.5')),
  whatsapp: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>',
  facebook: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>',
  instagram: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>',
  linkedin: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4z"/></svg>',
  youtube: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1z"/></svg>',
};
// line icons for the services (same order as services)
const svcIcon = {
  strategy: sv('<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/>' + ln('M12 12l7-7M16 5h3v3')),
  branding: sv(ln('M12 3 4 9l8 12 8-12-8-6zM4 9h16M9 9l3 12 3-12M8.5 3.8 9 9M15.5 3.8 15 9')),
  'digital-marketing': sv(ln('M4 10v4h3l6 4V6L7 10H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11')),
  'social-media': sv(ln('M5 5h11a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H11l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 10.5h.01M11.5 10.5h.01M15 10.5h.01')),
  'content-production': sv(ln('M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z') + '<circle cx="12" cy="12.5" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/>'),
  'web-development': sv(ln('M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6zM3 9h18M6.5 6.5h.01M9 6.5h.01M10 13l-2 2 2 2M14 13l2 2-2 2')),
  apps: sv(ln('M7 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 7 3zM10.5 18h3M9 8h2v2H9zM13 8h2v2h-2zM9 12h2v2H9zM13 12h2v2h-2z')),
  'ai-solutions': sv(ln('M8 8h8v8H8zM5 10h3M5 14h3M16 10h3M16 14h3M10 5v3M14 5v3M10 16v3M14 16v3')),
  'influencer-marketing': sv('<circle cx="10" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/>' + ln('M3.5 20a6.5 6.5 0 0 1 11.5-4.2M18 13.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z')),
  crm: sv('<circle cx="8.5" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="16.5" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/>' + ln('M3 19a5.5 5.5 0 0 1 11 0M13.5 18.5a4 4 0 0 1 7.5-1.5')),
};
const whyIcons = [
  sv(ln('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z')),
  sv('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.4"/>' + ln('M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z')),
  sv(ln('M12 3 3 8l9 5 9-5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5')),
  sv('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.4"/>' + ln('m15.5 8.5-2 5-5 2 2-5 5-2z')),
  sv(ln('M13 3 5 14h6l-1 7 8-11h-6l1-7z')),
  sv(ln('M8 12.5 11 15.5a1.5 1.5 0 0 0 2.1 0l4.4-4.4M3 9.5 7.5 5l3 1.5L14 5l3.5 1.5L21 9.5 13 17.5M3 9.5 9 15.5')),
];

/* ---------- helpers ---------- */
const img = (id, alt, w = 1200, cls = '', eager = false) =>
  `<img class="${cls}" src="${px(id, w)}" srcset="${px(id, Math.round(w / 2))} ${Math.round(w / 2)}w, ${px(id, w)} ${w}w" sizes="(max-width: 800px) 100vw, 50vw" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const eyebrow = (t) => `<p class="eyebrow">${t}</p>`;
const socials = (cls = '') => site.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">${icon[s.icon]}</a></li>`).join('');

/* ---------- layout ---------- */
const head = (x, { title, desc }) => `<!doctype html>
<html lang="${x.T.lang}" dir="${x.T.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0B0340">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:locale" content="${x.T.locale}">
<link rel="alternate" hreflang="ar" href="${x.R}ar/${x.file}">
<link rel="alternate" hreflang="en" href="${x.R}${x.file}">
<link rel="alternate" hreflang="x-default" href="${x.R}${x.file}">
<link rel="icon" type="image/png" href="${x.R}assets/img/favicon.png">
<link rel="preconnect" href="https://images.pexels.com">
<link rel="stylesheet" href="${x.R}assets/css/main.css">
</head>`;

const langSwitch = (x, cls = '') =>
  `<a class="lang ${cls}" href="${x.other}" lang="${x.T.switchLang}" hreflang="${x.T.switchLang}" aria-label="${x.T.switchAria}">${icon.globe}<span>${x.T.switchLabel}</span></a>`;

const header = (x, active) => `
<a class="skip" href="#main">${x.T.skip}</a>
<header class="hdr" data-header>
  <div class="wrap hdr__in">
    <a class="hdr__logo" href="${x.L}index.html" aria-label="${x.T.homeAria}"><img src="${x.R}assets/img/logo-white.png" alt="${x.T.logoAlt}" width="140" height="47"></a>
    <div class="hdr__end">
      ${langSwitch(x)}
      <button class="hdr__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-open>${icon.menu}<span>${x.V.menu}</span></button>
    </div>
  </div>
</header>
<div class="menu" id="menu" aria-hidden="true" inert data-menu>
  <span class="menu__word" aria-hidden="true">${x.V.menuWord}</span>
  <div class="wrap menu__top">
    <img src="${x.R}assets/img/logo-white.png" alt="${x.T.logoAlt}" width="120" height="40">
    <button class="menu__close" type="button" data-menu-close>${icon.close}<span>${x.V.close}</span></button>
  </div>
  <div class="wrap menu__body">
    <ol class="menu__nav">
      ${x.C.nav.map((n, i) => `<li style="--i:${i}"><a href="${x.L}${n.href}"${n.key === active ? ' aria-current="page"' : ''}><small dir="ltr">${pad(i + 1)}.</small>${n.label}</a></li>`).join('')}
    </ol>
    <div class="menu__side" style="--i:5">
      <a class="pill" href="${x.L}start-project.html">${x.T.startProject}</a>
      ${langSwitch(x)}
      <ul class="menu__contact">
        ${site.branches.map((b) => `<li><strong>${b.name[x.T.lang]}</strong><a href="${b.phones[0].href}" dir="ltr">${b.phones[0].label}</a><a href="mailto:${b.email}">${b.email}</a></li>`).join('')}
      </ul>
      <ul class="social">${socials()}</ul>
    </div>
  </div>
</div>
<aside class="rail" aria-label="${x.T.socialAria}">
  <ul>${socials()}</ul>
  <span class="rail__line" aria-hidden="true"></span>
  <span class="rail__txt">${x.V.follow}</span>
</aside>`;

const footer = (x) => `
<section class="big" aria-hidden="true">
  <div class="wrap big__in">
    <span class="big__word">${x.V.bigWord}</span>
    <p class="big__line">${x.T.footerText}</p>
  </div>
</section>
<footer class="ftr">
  <div class="wrap ftr__grid">
    <div class="ftr__brand">
      <img src="${x.R}assets/img/logo-white.png" alt="${x.T.logoAlt}" width="150" height="50" loading="lazy">
      <p>${x.T.footerTag}</p>
      <ul class="social">${socials()}</ul>
    </div>
    <div>
      <h2 class="ftr__h">${x.V.nav}</h2>
      <ul class="ftr__links">${x.C.nav.map((n) => `<li><a href="${x.L}${n.href}">${n.label}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="ftr__h">${x.T.servicesH}</h2>
      <ul class="ftr__links ftr__links--2">${x.C.services.map((s) => `<li><a href="${x.L}services/${s.slug}.html">${s.name}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="ftr__h">${x.V.contactCol}</h2>
      ${site.branches.map((b) => `<div class="ftr__branch"><strong>${b.name[x.T.lang]}</strong><span>${b.address[x.T.lang]}</span>${b.phones.map((p) => `<a href="${p.href}" dir="ltr">${p.label}</a>`).join('')}<a href="mailto:${b.email}">${b.email}</a></div>`).join('')}
    </div>
  </div>
  <div class="wrap ftr__bottom">
    <p>${x.T.rights(2026)}</p>
    <ul><li><a href="${x.L}privacy.html">${x.T.privacy}</a></li><li><a href="${x.L}terms.html">${x.T.terms}</a></li><li>${langSwitch(x)}</li></ul>
  </div>
</footer>
<dialog class="lb" data-lightbox aria-label="${x.T.lightbox}">
  <button class="lb__close" type="button" data-lightbox-close><span class="sr-only">${x.T.close}</span>${icon.close}</button>
  <div class="lb__stage" data-lightbox-stage></div>
  <p class="lb__title" data-lightbox-title></p>
</dialog>
<div class="wa" data-wa>
  <div class="wa__menu" id="wa-menu" hidden>
    <p>${x.T.waChoose}</p>
    ${site.branches.map((b) => `<a href="${b.whatsapp}" target="_blank" rel="noopener">${b.name[x.T.lang]}</a>`).join('')}
  </div>
  <div class="wa__row">
    <span class="wa__label">${x.T.contactH}</span>
    <button class="wa__btn" type="button" aria-expanded="false" aria-controls="wa-menu" aria-label="${x.T.waAria}" data-wa-toggle>${icon.whatsapp}</button>
  </div>
</div>
<div class="cursor" aria-hidden="true" data-cursor></div>
<script src="${x.R}assets/js/main.js" defer></script>
</body>
</html>`;

const page = (x, { title, desc, active, body, cls = '' }) => `${head(x, { title, desc })}
<body class="${cls}">
${header(x, active)}
<main id="main">
${body}
</main>
${footer(x)}`;

/* ---------- blocks ---------- */
const pageHero = (x, { eyebrowText, title, lead, crumbs, imgId }) => `
<section class="phero">
  ${imgId ? `<div class="phero__bg">${img(imgId, '', 1920, '', true)}</div>` : ''}
  <div class="wrap phero__in">
    <nav class="crumbs" aria-label="${x.T.crumbsAria}"><ol>
      <li><a href="${x.L}index.html">${x.T.home}</a></li>
      ${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${c.label}</li>` : `<li><a href="${x.L}${c.href}">${c.label}</a></li>`)).join('')}
    </ol></nav>
    ${eyebrowText ? eyebrow(eyebrowText) : ''}
    <h1 class="phero__title">${title}</h1>
    ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
    <a class="ring" href="${x.L}start-project.html"><span>${x.V.startNow}</span></a>
  </div>
</section>`;

const whyBand = (x) => `
<section class="why" aria-labelledby="why-h">
  <div class="wrap">
    <h2 class="why__h" id="why-h">${x.T.why.h2}</h2>
    <ul class="why__list">
      ${x.C.why.map((w, i) => `<li><span class="why__ic">${whyIcons[i]}</span><h3>${w.t}</h3><p>${w.d}</p></li>`).join('')}
    </ul>
  </div>
</section>`;

const weAre = (x, withCta = true) => `
<section class="we sec" id="about">
  <div class="wrap we__grid">
    <div class="we__text">
      <h2 class="we__title"><span class="outline">${x.V.weAre}</span><span class="solid">${x.V.brand}</span></h2>
      <p class="we__lead">${x.T.about.h2}</p>
      <p>${x.T.about.p1}</p>
      ${withCta ? `<a class="tlink" href="${x.L}about.html">${x.T.about.cta}</a>` : ''}
      <dl class="stats">
        ${x.C.numbers.map((n) => `<div><dd><span class="num" data-count="${n.value}" data-prefix="${n.prefix}" data-suffix="${n.suffix}">${n.prefix}${n.value.toLocaleString('en-US')}${n.suffix}</span></dd><dt>${n.label}</dt></div>`).join('')}
      </dl>
    </div>
    <div class="we__collage">
      <figure class="we__a">${img(7984734, x.T.about.imgAlt, 900)}</figure>
      <figure class="we__b">${img(8938280, x.T.why.imgAlt, 700)}</figure>
    </div>
  </div>
  <figure class="wrap we__wide">${img(39470846, '', 1920)}</figure>
</section>`;

const servicesBlock = (x, heading = true) => `
<section class="svcs sec" id="services">
  <div class="wrap">
    ${heading ? `<div class="head">${eyebrow(x.V.eyebrows.services)}<h2 class="h2">${x.T.svc.h2}</h2><p>${x.T.svc.p}</p></div>` : ''}
    <ul class="svcs__grid">
      ${x.C.services.map((s, i) => `<li class="svcs__card">
        <a href="${x.L}services/${s.slug}.html">
          <span class="svcs__ic">${svcIcon[s.slug]}</span>
          <span class="svcs__num">${pad(i + 1)}</span>
          <h3>${s.name}</h3>
          <p>${s.short}</p>
          <span class="more">${x.V.readMore}</span>
        </a>
      </li>`).join('')}
    </ul>
  </div>
</section>`;

const innovBlock = (x) => {
  const I = x.T.innov;
  return `
<section class="innov sec" aria-labelledby="innov-h">
  <div class="wrap">
    <h2 class="innov__h" id="innov-h"><span class="outline">${I.parts[0]}</span> <b>+</b> <span class="outline">${I.parts[1]}</span> <b>=</b> <span class="solid">${I.parts[2]}</span></h2>
    <div class="innov__row">
      <p>${I.lead}</p>
      <dl>${I.pillars.map((p) => `<div><dt>${p.t}</dt><dd>${p.d}</dd></div>`).join('')}</dl>
    </div>
    <a class="tlink" href="${x.L}services/ai-solutions.html">${I.cta}</a>
  </div>
</section>`;
};

const workCard = (x, w, i) => {
  const svc = x.C.services.find((v) => v.slug === w.svc);
  const isVideo = w.type === 'video';
  const media = isVideo
    ? `<video data-src="${w.src}" poster="${x.R}assets/img/work/posters/${w.src.split('/').at(-2)}.jpg" muted playsinline loop preload="none" aria-hidden="true" data-card-video></video>`
    : img(w.img, '', 900);
  const full = isVideo ? w.src : px(w.img, 1920);
  return `<li class="wcard" data-cat="${w.cat}" style="--n:${i}">
    <button type="button" class="wcard__btn" data-open="${w.type}" data-src="${full}" data-title="${w.title.replace(/"/g, '&quot;')}">
      <span class="wcard__media">${media}</span>
      <span class="wcard__shade" aria-hidden="true"></span>
      <span class="wcard__meta">
        <span class="wcard__cat">${svc.name}${isVideo ? ` · ${x.T.work.video}` : ''}</span>
        <span class="wcard__title">${w.title}</span>
      </span>
      <span class="wcard__go" aria-hidden="true">${isVideo ? icon.play : icon.arrowUp}</span>
    </button>
  </li>`;
};

const workBlock = (x, { limit = 6, heading = true, page = false } = {}) => {
  const W = x.T.work;
  const cats = x.C.cats.filter((c) => x.C.work.some((w) => w.cat === c.key));
  return `
<section class="work sec" id="work" data-work data-step="${page ? 9 : limit}">
  <div class="wrap">
    ${heading ? `<div class="head head--row"><div>${eyebrow(x.V.eyebrows.work)}<h2 class="h2">${W.h2}</h2></div><a class="tlink" href="${x.L}work.html">${x.V.viewAll}</a></div>` : ''}
    <div class="filter" role="group" aria-label="${W.filtersAria}" data-filters>
      <button type="button" class="is-on" data-filter="all" aria-pressed="true">${W.all}</button>
      ${cats.map((c) => `<span aria-hidden="true">/</span><button type="button" data-filter="${c.key}" aria-pressed="false">${c.label}</button>`).join('')}
    </div>
    <ul class="wgrid" data-grid>
      ${(page ? x.C.work : x.C.work.slice(0, limit)).map((w, i) => workCard(x, w, i)).join('')}
    </ul>
    <p class="work__empty" hidden data-empty>${W.empty}</p>
    ${page ? `<div class="work__more"><button type="button" class="box-btn" data-more>${x.V.loadMore}</button></div>` : ''}
  </div>
</section>`;
};

const clientsBlock = (x) => `
<section class="clients sec" aria-labelledby="clients-h">
  <div class="wrap">
    <div class="head head--center">${eyebrow(x.V.eyebrows.clients)}<h2 class="h2" id="clients-h">${x.T.clients.h2}</h2><p>${x.T.clients.p}</p></div>
    <ul class="logos">
      ${partners.map((p) => {
        const im = `<img src="${x.R}assets/img/partners/${p.file}" alt="${p.name}" loading="lazy" decoding="async">`;
        return `<li${p.color ? ' class="is-color"' : ''}>${p.href ? `<a href="${p.href}" target="_blank" rel="noopener">${im}</a>` : im}</li>`;
      }).join('')}
    </ul>
  </div>
</section>`;

const accordion = (items, open = 0) => `
<div class="acc" data-acc>
  ${items.map((it, i) => `<div class="acc__item${i === open ? ' is-open' : ''}">
    <h3><button type="button" class="acc__btn" aria-expanded="${i === open}" aria-controls="acc-${it.id}"><span class="acc__n">${i + 1}</span><span class="acc__t">${it.t}</span><span class="acc__ic">${icon.plus}</span></button></h3>
    <div class="acc__panel" id="acc-${it.id}"${i === open ? '' : ' hidden'}><div>${it.d}</div></div>
  </div>`).join('')}
</div>`;

const methodBlock = (x) => `
<section class="method sec" aria-labelledby="method-h">
  <div class="wrap split">
    <div class="split__aside">${eyebrow(x.V.eyebrows.method)}<h2 class="h2" id="method-h">${x.T.method.h2}</h2><p>${x.T.method.p}</p></div>
    ${accordion(x.C.method.map((m, i) => ({ id: `m${i}`, t: m.t, d: `<p>${m.d}</p>` })))}
  </div>
</section>`;

const storyBlock = (x) => `
<section class="method sec" aria-labelledby="story-h">
  <div class="wrap split">
    <div class="split__aside">${eyebrow(x.V.eyebrows.story)}<h2 class="h2" id="story-h">${x.V.storyH}</h2></div>
    ${accordion([
      { id: 's1', t: x.V.story, d: `<p>${x.T.about.p1}</p><p>${x.T.about.p2}</p>` },
      { id: 's2', t: x.T.about.mission, d: `<p>${x.T.about.missionText}</p>` },
      { id: 's3', t: x.T.about.vision, d: `<p>${x.T.about.visionText}</p>` },
    ])}
  </div>
</section>`;

const testiBlock = (x) => {
  const S = x.T.testi;
  const rtl = x.T.dir === 'rtl';
  return `
<section class="testi sec" aria-labelledby="testi-h">
  <div class="wrap">
    <div class="head head--row"><div>${eyebrow(x.V.eyebrows.testi)}<h2 class="h2" id="testi-h">${S.h2}</h2></div><p>${S.p}</p></div>
    <div class="tslider" data-tslider aria-roledescription="carousel" aria-label="${S.aria}">
      <ul class="tslider__track" data-track>
        ${x.C.testimonials.map((t, i) => `<li class="tcard" aria-roledescription="slide" aria-label="${S.of(i + 1, x.C.testimonials.length)}">
          <span class="tcard__q">${icon.quote}</span>
          <p class="tcard__text${t.quote ? '' : ' is-pending'}">${t.quote || S.pending(t.name)}</p>
          <div class="tcard__who"><strong>${t.name}</strong><span>${S.delivered} ${t.work}</span></div>
        </li>`).join('')}
      </ul>
      <div class="tslider__ctl">
        <button type="button" class="circle" data-prev aria-label="${S.prev}">${rtl ? icon.chevR : icon.chevL}</button>
        <span class="tslider__bar" aria-hidden="true"><span data-bar></span></span>
        <button type="button" class="circle" data-next aria-label="${S.next}">${rtl ? icon.chevL : icon.chevR}</button>
      </div>
    </div>
  </div>
</section>`;
};

const serviceOptions = (x) => x.C.services.map((s) => `<option value="${s.slug}">${s.name}</option>`).join('') + `<option value="other">${x.T.form.other}</option>`;

const contactBlock = (x) => {
  const K = x.T.contact; const F = x.T.form; const id = 'cf';
  return `
<section class="contact sec" id="contact" aria-labelledby="contact-h">
  <div class="wrap split">
    <div class="split__aside">
      ${eyebrow(x.V.eyebrows.contact)}
      <h2 class="h2" id="contact-h">${K.h2}</h2>
      <p>${K.p}</p>
      <div class="branches">
        ${site.branches.map((b) => `<div class="branch"><h3>${b.name[x.T.lang]}</h3><p>${b.address[x.T.lang]}</p>
          <ul><li>${b.phones.map((p) => `<a href="${p.href}" dir="ltr">${p.label}</a>`).join('<span aria-hidden="true"> / </span>')}</li><li><a href="mailto:${b.email}">${b.email}</a></li><li><a href="${b.whatsapp}" target="_blank" rel="noopener">${K.wa}</a></li></ul></div>`).join('')}
      </div>
    </div>
    <form class="form" novalidate data-form>
      <div class="form__row">
        <div class="field"><label for="${id}-name">${F.name}</label><input id="${id}-name" name="name" autocomplete="name" required><p class="err" hidden>${F.nameErr}</p></div>
        <div class="field"><label for="${id}-company">${F.company}</label><input id="${id}-company" name="company" autocomplete="organization"></div>
      </div>
      <div class="form__row">
        <div class="field"><label for="${id}-email">${F.email}</label><input id="${id}-email" name="email" type="email" dir="ltr" autocomplete="email" required><p class="err" hidden>${F.emailErr}</p></div>
        <div class="field"><label for="${id}-phone">${F.phone}</label><input id="${id}-phone" name="phone" type="tel" dir="ltr" autocomplete="tel" required><p class="err" hidden>${F.phoneErr}</p></div>
      </div>
      <div class="field"><label for="${id}-svc">${F.service}</label><select id="${id}-svc" name="service" required><option value="">${F.choose}</option>${serviceOptions(x)}</select><p class="err" hidden>${F.serviceErr}</p></div>
      <div class="field"><label for="${id}-msg">${F.msg}</label><textarea id="${id}-msg" name="message" rows="4"></textarea></div>
      <button class="pill pill--gold" type="submit">${F.send}</button>
      <div class="done" hidden tabindex="-1" data-done><strong>${F.doneT}</strong><p>${F.doneP}</p></div>
    </form>
  </div>
</section>`;
};

/* ---------- pages ---------- */
const routes = [];
const add = (file, render) => routes.push({ file, render });

add('index.html', (x) => {
  const H = x.T.hero;
  return page(x, {
    ...x.T.pages.home, active: 'home', cls: 'home',
    body: `
<section class="hero" aria-labelledby="hero-h">
  <video class="hero__video" muted loop playsinline preload="none" poster="${heroMedia.poster}" data-hero-video data-src-desktop="${heroMedia.desktop}" data-src-mobile="${heroMedia.mobile}"></video>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="wrap hero__in">
    ${eyebrow(x.V.heroEyebrow)}
    <h1 class="hero__h" id="hero-h"><span>${H.l1}</span> <span>${H.l2}</span></h1>
    <p class="hero__sub">${H.sub} ${H.body}</p>
    <div class="hero__cta">
      <a class="pill" href="${x.L}start-project.html">${H.cta2}</a>
      <a class="tlink tlink--light" href="#services">${H.cta1}</a>
    </div>
  </div>
</section>
${whyBand(x)}
${weAre(x)}
${servicesBlock(x)}
${workBlock(x)}
${clientsBlock(x)}
${methodBlock(x)}
${testiBlock(x)}
${contactBlock(x)}`,
  });
});

add('about.html', (x) => {
  const P = x.T.pages.about;
  return page(x, {
    title: P.title, desc: P.desc, active: 'about',
    body: `
${pageHero(x, { eyebrowText: x.V.eyebrows.about, title: P.lead, crumbs: [{ label: P.h1 }], imgId: pageImages.about })}
${weAre(x, false)}
${storyBlock(x)}
${whyBand(x)}
${clientsBlock(x)}
${testiBlock(x)}`,
  });
});

add('services.html', (x) => {
  const P = x.T.pages.services;
  return page(x, {
    title: P.title, desc: P.desc, active: 'services',
    body: `
${pageHero(x, { eyebrowText: x.V.eyebrows.services, title: x.T.svc.h2, lead: x.T.svc.p, crumbs: [{ label: P.h1 }], imgId: pageImages.services })}
${servicesBlock(x, false)}
${innovBlock(x)}
${testiBlock(x)}`,
  });
});

AR.services.forEach((_, i) => {
  add(`services/${AR.services[i].slug}.html`, (x) => {
    const list = x.C.services; const s = list[i];
    const others = list.filter((_, j) => j !== i).slice(0, 3);
    return page(x, {
      title: `${s.name}${x.T.pages.suffix}`, desc: s.intro, active: 'services',
      body: `
${pageHero(x, { eyebrowText: `${x.V.eyebrows.services} · ${pad(i + 1)}`, title: s.name, lead: s.intro, crumbs: [{ label: x.T.servicesH, href: 'services.html' }, { label: s.name }], imgId: s.img })}
<section class="sdetail sec">
  <div class="wrap split">
    <div class="split__aside"><span class="sdetail__ic">${svcIcon[s.slug]}</span><h2 class="h2">${x.T.svc.included(s.name)}</h2><a class="pill pill--gold" href="${x.L}start-project.html?service=${s.slug}">${s.cta}</a></div>
    <ol class="sdetail__list">${s.items.map((it, k) => `<li><span>${pad(k + 1)}</span>${it}</li>`).join('')}</ol>
  </div>
</section>
<section class="svcs sec svcs--more">
  <div class="wrap">
    <div class="head head--row"><div>${eyebrow(x.T.svc.otherAria)}</div><a class="tlink" href="${x.L}services.html">${x.T.svc.all}</a></div>
    <ul class="svcs__grid">${others.map((o) => `<li class="svcs__card"><a href="${x.L}services/${o.slug}.html"><span class="svcs__ic">${svcIcon[o.slug]}</span><h3>${o.name}</h3><p>${o.short}</p><span class="more">${x.V.readMore}</span></a></li>`).join('')}</ul>
  </div>
</section>
${methodBlock(x)}`,
    });
  });
});

add('work.html', (x) => {
  const P = x.T.pages.work;
  return page(x, {
    title: P.title, desc: P.desc, active: 'work',
    body: `
${pageHero(x, { eyebrowText: x.V.eyebrows.work, title: x.T.work.h2, lead: x.T.work.p, crumbs: [{ label: P.h1 }], imgId: pageImages.work })}
${workBlock(x, { heading: false, page: true })}
${clientsBlock(x)}`,
  });
});

add('contact.html', (x) => {
  const P = x.T.pages.contact;
  return page(x, {
    title: P.title, desc: P.desc, active: 'contact',
    body: `
${pageHero(x, { eyebrowText: x.V.eyebrows.contact, title: x.T.contact.h2, lead: P.lead, crumbs: [{ label: P.h1 }], imgId: pageImages.contact })}
${contactBlock(x)}`,
  });
});

add('start-project.html', (x) => {
  const S = x.T.start; const F = x.T.form;
  return page(x, {
    ...x.T.pages.start, active: '',
    body: `
${pageHero(x, { eyebrowText: x.V.eyebrows.contact, title: S.title, lead: S.lead, crumbs: [{ label: S.title }], imgId: pageImages.start })}
<section class="sec start">
  <div class="wrap start__wrap">
    <ol class="stepper" data-stepper-nav>${S.steps.map((t, i) => `<li${i === 0 ? ' class="is-current" aria-current="step"' : ''}><span>${pad(i + 1)}</span>${t}</li>`).join('')}</ol>
    <form class="form" novalidate data-stepper>
      <fieldset class="step is-current" data-step="0">
        <legend class="h3">${S.steps[0]}</legend>
        <div class="form__row">
          <div class="field"><label for="sp-company">${S.company}</label><input id="sp-company" name="company" autocomplete="organization" required><p class="err" hidden>${S.companyErr}</p></div>
          <div class="field"><label for="sp-sector">${S.sector}</label><input id="sp-sector" name="sector" placeholder="${S.sectorPh}" required><p class="err" hidden>${S.sectorErr}</p></div>
        </div>
        <div class="form__row">
          <div class="field"><label for="sp-name">${S.name}</label><input id="sp-name" name="name" autocomplete="name" required><p class="err" hidden>${S.nameErr}</p></div>
          <div class="field"><label for="sp-email">${F.email}</label><input id="sp-email" name="email" type="email" dir="ltr" autocomplete="email" required><p class="err" hidden>${F.emailErr}</p></div>
        </div>
        <div class="field"><label for="sp-phone">${F.phone}</label><input id="sp-phone" name="phone" type="tel" dir="ltr" autocomplete="tel" required><p class="err" hidden>${F.phoneErr}</p></div>
        <div class="step__nav"><button type="button" class="pill" data-next-step>${S.next1}</button></div>
      </fieldset>
      <fieldset class="step" data-step="1" hidden>
        <legend class="h3">${S.steps[1]}</legend>
        <p class="step__hint">${S.hint}</p>
        <div class="choices">${x.C.services.map((s) => `<label class="choice"><input type="checkbox" name="services" value="${s.slug}"><span>${s.name}</span></label>`).join('')}</div>
        <p class="err" hidden data-services-err>${S.servicesErr}</p>
        <div class="step__nav"><button type="button" class="pill pill--ghost" data-prev-step>${S.back}</button><button type="button" class="pill" data-next-step>${S.next2}</button></div>
      </fieldset>
      <fieldset class="step" data-step="2" hidden>
        <legend class="h3">${S.steps[2]}</legend>
        <div class="field"><label for="sp-details">${S.details}</label><textarea id="sp-details" name="details" rows="6" required></textarea><p class="err" hidden>${S.detailsErr}</p></div>
        <div class="step__nav"><button type="button" class="pill pill--ghost" data-prev-step>${S.back}</button><button type="submit" class="pill pill--gold">${S.send}</button></div>
      </fieldset>
      <div class="done" hidden tabindex="-1" data-done><strong>${F.doneT}</strong><p>${S.doneP}</p></div>
    </form>
  </div>
</section>`,
  });
});

const legal = (key) => (x) => {
  const title = x.T[key];
  return page(x, {
    title: `${title}${x.T.pages.suffix}`, desc: title, active: '',
    body: `${pageHero(x, { title, crumbs: [{ label: title }], imgId: pageImages.legal })}
<section class="sec"><div class="wrap legal"><p>${x.T.legalText(title)}</p></div></section>`,
  });
};
add('privacy.html', legal('privacy'));
add('terms.html', legal('terms'));

/* ---------- write ---------- */
let count = 0;
for (const lang of ['en', 'ar']) {
  const dir = lang === 'en' ? '' : 'ar/';
  for (const { file, render } of routes) {
    const full = dir + file;
    const R = '../'.repeat(full.split('/').length - 1);
    const x = { C: content[lang], T: content[lang].T, V: content[lang].V, file, R, L: R + dir, other: R + (lang === 'en' ? 'ar/' : '') + file };
    const out = join(root, full);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, render(x), 'utf8');
    count += 1;
  }
}
console.log(`Built ${count} pages (ar + en).`);
