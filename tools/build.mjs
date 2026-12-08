// Hulul v2 — dark editorial direction. English at root (default), Arabic under /ar/
// Run: node tools/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as AR from './data.mjs';
import { ui as uiAr } from './ui.ar.mjs';
import * as EN from './data.en.mjs';
import { posts } from './blog.mjs';
import { faq } from './faq.mjs';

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
    story: 'قصتنا',
    storyH: 'رحلة بدأت من أكثر من 10 سنوات… وما زالت تتطلع إلى أبعد.',
    nav: 'روابط', contactCol: 'تواصل', addressCol: 'العنوان',
    faq: {
      eyebrow: 'الأسئلة الشائعة', h2: 'أسئلة بنسمعها كتير.',
      p: 'جمعنا هنا إجابات أكثر الأسئلة اللي بتوصلنا. لو سؤالك مش موجود، تواصل معنا وهنرد عليك بسرعة.',
      cta: 'اسألنا مباشرة',
    },
    blog: {
      eyebrow: 'المدونة', title: 'أفكار ونصائح من فريق حلول',
      lead: 'مقالات عملية عن التسويق والهوية والمحتوى والتقنية، تساعدك تتخذ قرارات أوضح لعلامتك.',
      pageTitle: 'المدونة | حلول', desc: 'مقالات ونصائح عملية من فريق حلول عن الاستراتيجية والهوية والتسويق الرقمي والمحتوى والمواقع والذكاء الاصطناعي.',
      all: 'الكل', filtersAria: 'تصفية المقالات حسب التصنيف', empty: 'لا توجد مقالات في هذا التصنيف حاليًا.',
      featured: 'أحدث مقال', read: 'اقرأ المقال', mins: (n) => `${n} دقائق قراءة`,
      share: 'شارك المقال', copy: 'نسخ الرابط', copied: 'تم نسخ الرابط',
      related: 'مقالات قد تهمك', back: 'كل المقالات', svcBox: 'هل تحتاج مساعدة في هذا؟', svcLink: (n) => `تعرّف على خدمة ${n}`,
    },
  },
  en: {
    menu: 'Menu', close: 'Close', follow: 'Follow us', menuWord: 'MENU',
    heroEyebrow: '10+ years in the Saudi and Gulf markets',
    weAre: 'WE ARE', brand: 'HULUL',
    eyebrows: { services: 'Our services', work: 'Our work', clients: 'Our clients', method: 'Our method', testi: 'Testimonials', contact: 'Contact us', why: 'Why Hulul', about: 'About us', story: 'Our story' },
    readMore: 'Read more', loadMore: 'Load more', viewAll: 'View all work', startNow: 'Start your project',
    story: 'Our story',
    storyH: 'A journey that started more than 10 years ago… and still looks further.',
    nav: 'Navigation', contactCol: 'Contact', addressCol: 'Address',
    faq: {
      eyebrow: 'FAQ', h2: 'Questions we hear often.',
      p: "Here are answers to the questions we get the most. If yours isn't here, get in touch and we'll reply quickly.",
      cta: 'Ask us directly',
    },
    blog: {
      eyebrow: 'Blog', title: 'Ideas and advice from the Hulul team',
      lead: 'Practical articles on marketing, branding, content and technology to help you make clearer decisions for your brand.',
      pageTitle: 'Blog | Hulul', desc: 'Practical articles and advice from the Hulul team on strategy, branding, digital marketing, content, websites and AI.',
      all: 'All', filtersAria: 'Filter articles by category', empty: 'No articles in this category yet.',
      featured: 'Latest article', read: 'Read article', mins: (n) => `${n} min read`,
      share: 'Share this article', copy: 'Copy link', copied: 'Link copied',
      related: 'You may also like', back: 'All articles', svcBox: 'Need help with this?', svcLink: (n) => `Explore our ${n} service`,
    },
  },
};

/* ---------- content per language ---------- */
const mapTesti = (lang) => AR.testimonials.map((t) => ({
  ...t, name: typeof t.name === 'string' ? t.name : t.name[lang], quote: t.quote[lang], work: t.work[lang],
}));
// newest first; date shown in each language (Latin digits, like the rest of the site)
const fmtDate = (iso, lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
const mapPosts = (lang) => [...posts].sort((a, b) => b.date.localeCompare(a.date)).map((p) => ({
  ...p, title: p.title[lang], excerpt: p.excerpt[lang], body: p.body[lang], dateText: fmtDate(p.date, lang),
}));
const content = {
  ar: {
    T: uiAr, V: v2.ar,
    nav: AR.nav,
    services: AR.services.map((s) => ({ ...s, name: s.ar })),
    cats: AR.workCategories,
    work: AR.work.map((w) => ({ ...w, cat: svcCategory[w.svc], title: w.ar })),
    numbers: AR.numbers, method: AR.method, why: AR.why, testimonials: mapTesti('ar'),
    posts: mapPosts('ar'),
  },
  en: {
    T: EN.ui, V: v2.en,
    nav: AR.nav.map((n, i) => ({ ...n, label: EN.nav[i] })),
    services: AR.services.map((s) => ({ ...s, ...EN.services[s.slug] })),
    cats: AR.workCategories.map((c) => ({ key: c.key, label: EN.workCategories[c.key] })),
    work: AR.work.map((w) => ({ ...w, cat: svcCategory[w.svc], title: w.en })),
    numbers: AR.numbers.map((n, i) => ({ ...n, label: EN.numbers[i] })),
    method: EN.method, why: EN.why, testimonials: mapTesti('en'),
    posts: mapPosts('en'),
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
  x: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.3-8.2L1.9 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  link: sv(ln('M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2')),
  youtube: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1z"/></svg>',
};
// Hulul mascot illustration per service (files in assets/img/mascots)
const svcMascot = {
  strategy: 'presentation.png',
  branding: 'palette.png',
  'digital-marketing': 'billboard.png',
  'social-media': 'reporter.png',
  'content-production': 'video-camera.png',
  'web-development': 'laptop-phone.png',
  apps: 'apps-phone.webp',
  'ai-solutions': 'ai.webp',
  'influencer-marketing': 'selfie.png',
  crm: 'crm-dashboard.webp',
};
const mascot = (x, slug) => `<img src="${x.R}assets/img/mascots/${svcMascot[slug]}" alt="" width="150" height="150" loading="lazy" decoding="async">`;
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
    <div class="menu__side" style="--i:${x.C.nav.length}">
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
    <button class="wa__btn" type="button" aria-expanded="false" aria-controls="wa-menu" aria-label="${x.T.waAria}" data-wa-toggle><img class="wa__mascot" src="${x.R}assets/img/mascots/whatsapp.webp" alt="" width="251" height="300" decoding="async" draggable="false"></button>
  </div>
</div>
<button type="button" class="totop" aria-label="${x.T.lang === 'ar' ? 'العودة إلى أعلى الصفحة' : 'Back to top'}" data-totop>
  <svg class="totop__ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" pathLength="100" data-totop-ring/></svg>
  ${icon.arrow.replace('class="i"', 'class="i totop__ic"')}
</button>
<div class="walker" aria-hidden="true" data-walker data-pose="wave">
  <div class="walker__body" data-walker-body><span class="walker__shadow"></span><span class="walker__fig"><img src="${x.R}assets/img/mascots/walker-stand.webp" alt="" width="146" height="260" decoding="async" draggable="false" data-pose="stand"><img src="${x.R}assets/img/mascots/walker-walk.webp" alt="" width="152" height="260" decoding="async" draggable="false" data-pose="walk"><img src="${x.R}assets/img/mascots/walker-wave.webp" alt="" width="183" height="260" decoding="async" draggable="false" data-pose="wave"><img src="${x.R}assets/img/mascots/walker-jump.webp" alt="" width="187" height="260" decoding="async" draggable="false" data-pose="jump"></span></div>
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
      <figure class="we__a"><img src="${x.R}assets/img/about/hulul-team.webp" alt="${x.T.about.imgAlt}" width="1122" height="1402" loading="lazy" decoding="async"></figure>
      <figure class="we__b"><img src="${x.R}assets/img/about/hulul-studio.png" alt="${x.T.why.imgAlt}" width="382" height="382" loading="lazy" decoding="async"></figure>
    </div>
  </div>
  <figure class="wrap we__wide"><img src="${x.R}assets/img/about/hulul-services-banner.webp" alt="${x.T.lang === 'ar' ? 'خدمات حلول: التسويق الرقمي، التصميم والهوية، المواقع والتطبيقات، الإنتاج الإعلامي، التسويق بالمؤثرين، التغطية الإعلامية، الإعلانات الخارجية، الطباعة، الإنتاج الصوتي، والدورات التدريبية' : 'Hulul services: digital marketing, graphic design and branding, websites and apps, media production, influencer marketing, media coverage, outdoor and indoor advertising, printing, audio production, and training courses'}" width="2000" height="688" loading="lazy" decoding="async"></figure>
</section>`;

const servicesBlock = (x, heading = true) => `
<section class="svcs sec" id="services">
  <div class="wrap">
    ${heading ? `<div class="head">${eyebrow(x.V.eyebrows.services)}<h2 class="h2">${x.T.svc.h2}</h2><p>${x.T.svc.p}</p></div>` : ''}
    <ul class="svcs__grid">
      ${x.C.services.map((s, i) => `<li class="svcs__card">
        <a href="${x.L}services/${s.slug}.html">
          <span class="svcs__ic">${mascot(x, s.slug)}</span>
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
  </div>
  <div class="marquees">
    ${[partners, [...partners].reverse()].map((row, r) => {
      // a row = the logos twice (wide enough for large screens), then the same set again for the seamless loop
      const logos = (hideAll) => [...row, ...row].map((p, i) => {
        const hidden = hideAll || i >= row.length;
        const im = `<img src="${x.R}assets/img/partners/${p.file}" alt="${hidden ? '' : p.name}" loading="lazy" decoding="async">`;
        const link = p.href ? `<a href="${p.href}" target="_blank" rel="noopener"${hidden ? ' tabindex="-1"' : ''}>${im}</a>` : im;
        return `<li${p.color ? ' class="is-color"' : ''}${hidden ? ' aria-hidden="true"' : ''}>${link}</li>`;
      }).join('');
      return `<div class="marquee${r ? ' marquee--rev' : ''}">
      <div class="marquee__track">
        <ul class="logos"${r ? ' aria-hidden="true"' : ''}>${logos(r > 0)}</ul>
        <ul class="logos" aria-hidden="true">${logos(true)}</ul>
      </div>
    </div>`;
    }).join('\n    ')}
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

const faqBlock = (x) => {
  const F = x.V.faq; const lang = x.T.lang;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((it) => ({ '@type': 'Question', name: it.q[lang], acceptedAnswer: { '@type': 'Answer', text: it.a[lang] } })) };
  return `
<section class="faq sec" id="faq" aria-labelledby="faq-h">
  <div class="wrap split">
    <div class="split__aside">${eyebrow(F.eyebrow)}<h2 class="h2" id="faq-h">${F.h2}</h2><p>${F.p}</p><a class="pill pill--ghost" href="${x.L}contact.html">${F.cta}</a></div>
    ${accordion(faq.map((it, i) => ({ id: `faq${i}`, t: it.q[lang], d: `<p>${it.a[lang]}</p>` })))}
  </div>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</section>`;
};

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
  <div class="wrap" data-tslider>
    <div class="head head--row testi__head">
      <div>${eyebrow(x.V.eyebrows.testi)}<h2 class="h2" id="testi-h">${S.h2}</h2></div>
      <div class="testi__side">
        <p>${S.p}</p>
        <div class="tslider__arrows">
          <button type="button" class="tslider__btn" data-prev aria-label="${S.prev}">${rtl ? icon.arrow.replace('class="i"', 'class="i i--flip"') : icon.arrow}</button>
          <button type="button" class="tslider__btn" data-next aria-label="${S.next}">${rtl ? icon.arrow : icon.arrow.replace('class="i"', 'class="i i--flip"')}</button>
        </div>
      </div>
    </div>
    <div class="tslider" aria-roledescription="carousel" aria-label="${S.aria}">
      <ul class="tslider__track" data-track>
        ${x.C.testimonials.map((t, i) => `<li class="tcard" aria-roledescription="slide" aria-label="${S.of(i + 1, x.C.testimonials.length)}">
          <div class="tcard__top">
            <span class="tcard__logo${t.color ? ' is-color' : ''}"><img src="${x.R}assets/img/partners/${t.logo}" alt="" loading="lazy" decoding="async" draggable="false"></span>
            <span class="tcard__q">${icon.quote}</span>
          </div>
          <p class="tcard__text${t.quote ? '' : ' is-pending'}">${t.quote || S.pending(t.name)}</p>
          <div class="tcard__who">
            <strong>${t.name}</strong>
            <span class="tcard__lbl">${S.delivered.replace(/:$/, '')}</span>
            <ul class="tcard__tags">${t.work.split(' · ').map((w) => `<li>${w}</li>`).join('')}</ul>
          </div>
        </li>`).join('')}
      </ul>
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

/* home: short call-to-action instead of the full contact form */
const ctaBlock = (x) => {
  const K = x.T.contact;
  return `
<section class="cta sec" id="contact" aria-labelledby="cta-h">
  <div class="wrap">
    <div class="cta__box">
      <div class="cta__text">
        ${eyebrow(x.V.eyebrows.contact)}
        <h2 class="h2" id="cta-h">${K.h2}</h2>
        <p>${K.p}</p>
      </div>
      <div class="cta__btns">
        <div class="cta__wa" data-cta-wa>
          <button type="button" class="pill pill--gold" aria-expanded="false" aria-controls="cta-wa-menu">${icon.whatsapp}<span>${K.wa}</span></button>
          <div class="cta__menu" id="cta-wa-menu" hidden>
            <p>${x.T.waChoose}</p>
            ${site.branches.map((b) => `<a href="${b.whatsapp}" target="_blank" rel="noopener">${b.name[x.T.lang]}</a>`).join('')}
          </div>
        </div>
        <a class="pill pill--ghost" href="${x.L}contact.html">${x.T.pages.contact.h1}${x.T.dir === 'rtl' ? icon.arrow : icon.arrow.replace('class="i"', 'class="i i--flip"')}</a>
      </div>
    </div>
  </div>
</section>`;
};

/* ---------- blog ---------- */
const svcOf = (x, slug) => x.C.services.find((v) => v.slug === slug);
const blogMeta = (x, p, link = false) => {
  const svc = svcOf(x, p.svc);
  const cat = link ? `<a class="bcat" href="${x.L}services/${svc.slug}.html">${svc.name}</a>` : `<span class="bcat">${svc.name}</span>`;
  return `<span class="bmeta">${cat}<time datetime="${p.date}">${p.dateText}</time><span>${x.V.blog.mins(p.mins)}</span></span>`;
};
const blogCard = (x, p) => `<li class="bcard" data-cat="${p.svc}">
  <a href="${x.L}blog/${p.slug}.html">
    <span class="bcard__media">${img(p.img, '', 900)}</span>
    <span class="bcard__body">
      ${blogMeta(x, p)}
      <h3>${p.title}</h3>
      <p>${p.excerpt}</p>
      <span class="more">${x.V.blog.read}</span>
    </span>
  </a>
</li>`;
const blogBlock = (x) => {
  const B = x.V.blog; const [first, ...rest] = x.C.posts;
  const cats = x.C.services.filter((v) => x.C.posts.some((p) => p.svc === v.slug));
  return `
<section class="blog sec" data-blog>
  <div class="wrap">
    <div class="filter" role="group" aria-label="${B.filtersAria}">
      <button type="button" class="is-on" data-bfilter="all" aria-pressed="true">${B.all}</button>
      ${cats.map((c) => `<span aria-hidden="true">/</span><button type="button" data-bfilter="${c.slug}" aria-pressed="false">${c.name}</button>`).join('')}
    </div>
    <article class="bfeat" data-cat="${first.svc}">
      <a href="${x.L}blog/${first.slug}.html">
        <span class="bfeat__media">${img(first.img, '', 1400)}<span class="bfeat__tag">${B.featured}</span></span>
        <span class="bfeat__body">
          ${blogMeta(x, first)}
          <h2>${first.title}</h2>
          <p>${first.excerpt}</p>
          <span class="more">${B.read}</span>
        </span>
      </a>
    </article>
    <ul class="bgrid">${rest.map((p) => blogCard(x, p)).join('')}</ul>
    <p class="work__empty" hidden data-bempty>${B.empty}</p>
  </div>
</section>`;
};
const postBody = (blocks) => blocks.map((b) => {
  if (typeof b === 'string') return `<p>${b}</p>`;
  const [type, val] = b;
  if (type === 'h') return `<h2>${val}</h2>`;
  if (type === 'ul') return `<ul>${val.map((li) => `<li>${li}</li>`).join('')}</ul>`;
  if (type === 'quote') return `<blockquote><p>${val}</p></blockquote>`;
  throw new Error(`unknown block ${type}`);
}).join('\n        ');
const shareLinks = (x) => {
  const B = x.V.blog;
  const btn = (net, label, ic) => `<li><a href="#" class="share__btn" data-share="${net}" target="_blank" rel="noopener" aria-label="${label}">${ic}</a></li>`;
  return `<div class="share">
      <p class="share__h">${B.share}</p>
      <ul class="share__list">
        ${btn('whatsapp', 'WhatsApp', icon.whatsapp)}
        ${btn('linkedin', 'LinkedIn', icon.linkedin)}
        ${btn('facebook', 'Facebook', icon.facebook)}
        ${btn('x', 'X', icon.x)}
        <li><button type="button" class="share__btn" data-copy data-copied="${B.copied}" aria-label="${B.copy}">${icon.link}</button></li>
      </ul>
      <p class="share__note" role="status" aria-live="polite" data-copy-note></p>
    </div>`;
};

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
      <a class="tlink tlink--light" href="${x.R}assets/files/hulul-company-profile.pdf" target="_blank" rel="noopener">${H.cta1}</a>
    </div>
  </div>
</section>
${weAre(x)}
${servicesBlock(x)}
${workBlock(x)}
${clientsBlock(x)}
${faqBlock(x)}
${testiBlock(x)}
${ctaBlock(x)}`,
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
    <div class="split__aside"><span class="sdetail__ic">${mascot(x, s.slug)}</span><h2 class="h2">${x.T.svc.included(s.name)}</h2><a class="pill pill--gold" href="${x.L}start-project.html?service=${s.slug}">${s.cta}</a></div>
    <ol class="sdetail__list">${s.items.map((it, k) => `<li><span>${pad(k + 1)}</span>${it}</li>`).join('')}</ol>
  </div>
</section>
<section class="svcs sec svcs--more">
  <div class="wrap">
    <div class="head head--row"><div>${eyebrow(x.T.svc.otherAria)}</div><a class="tlink" href="${x.L}services.html">${x.T.svc.all}</a></div>
    <ul class="svcs__grid">${others.map((o) => `<li class="svcs__card"><a href="${x.L}services/${o.slug}.html"><span class="svcs__ic">${mascot(x, o.slug)}</span><h3>${o.name}</h3><p>${o.short}</p><span class="more">${x.V.readMore}</span></a></li>`).join('')}</ul>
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

add('blog.html', (x) => {
  const B = x.V.blog;
  return page(x, {
    title: B.pageTitle, desc: B.desc, active: 'blog',
    body: `
${pageHero(x, { eyebrowText: B.eyebrow, title: B.title, lead: B.lead, crumbs: [{ label: B.eyebrow }], imgId: pageImages.blog })}
${blogBlock(x)}
${ctaBlock(x)}`,
  });
});

posts.forEach((src) => {
  add(`blog/${src.slug}.html`, (x) => {
    const B = x.V.blog;
    const p = x.C.posts.find((q) => q.slug === src.slug);
    const svc = svcOf(x, p.svc);
    const others = x.C.posts.filter((q) => q.slug !== p.slug);
    const related = [...others.filter((q) => q.svc === p.svc), ...others.filter((q) => q.svc !== p.svc)].slice(0, 3);
    const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, inLanguage: x.T.lang, image: px(p.img, 1600), author: { '@type': 'Organization', name: x.T.lang === 'ar' ? 'حلول' : 'Hulul' }, publisher: { '@type': 'Organization', name: x.T.lang === 'ar' ? 'حلول' : 'Hulul' } };
    return page(x, {
      title: `${p.title}${x.T.pages.suffix}`, desc: p.excerpt, active: 'blog',
      body: `
<article class="post">
  <header class="phero post__hero">
    <div class="phero__bg">${img(p.img, '', 1920, '', true)}</div>
    <div class="wrap post__head">
      <nav class="crumbs" aria-label="${x.T.crumbsAria}"><ol>
        <li><a href="${x.L}index.html">${x.T.home}</a></li>
        <li><a href="${x.L}blog.html">${B.eyebrow}</a></li>
        <li aria-current="page">${p.title}</li>
      </ol></nav>
      ${blogMeta(x, p, true)}
      <h1 class="phero__title post__title">${p.title}</h1>
      <p class="phero__lead">${p.excerpt}</p>
    </div>
  </header>
  <div class="sec post__sec">
    <div class="wrap post__grid">
      <div class="prose">
        ${postBody(p.body)}
        <aside class="post__svc">
          <span class="post__svc-ic">${mascot(x, svc.slug)}</span>
          <div><p class="post__svc-h">${B.svcBox}</p><a class="tlink" href="${x.L}services/${svc.slug}.html">${B.svcLink(svc.name)}</a></div>
        </aside>
      </div>
      <aside class="post__aside">
        ${shareLinks(x)}
        <a class="tlink" href="${x.L}blog.html">${B.back}</a>
      </aside>
    </div>
  </div>
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</article>
<section class="blog blog--related sec" aria-labelledby="related-h">
  <div class="wrap">
    <div class="head head--row"><h2 class="h2" id="related-h">${B.related}</h2><a class="tlink" href="${x.L}blog.html">${B.back}</a></div>
    <ul class="bgrid">${related.map((q) => blogCard(x, q)).join('')}</ul>
  </div>
</section>
${ctaBlock(x)}`,
    });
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
