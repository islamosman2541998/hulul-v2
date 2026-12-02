/* Hulul v2 — interactions (no dependencies) */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = doc.dir === 'rtl';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  requestAnimationFrame(() => setTimeout(() => doc.classList.add('is-ready'), 80));
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* header */
  const hdr = $('[data-header]');
  const menu = $('[data-menu]');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 30);
    const open = menu && menu.classList.contains('is-open');
    if (!open && y > 500 && y > lastY + 4) hdr.classList.add('is-hidden');
    if (y < lastY - 4 || y < 500) hdr.classList.remove('is-hidden');
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* full-screen menu */
  const openBtn = $('[data-menu-open]');
  if (menu && openBtn) {
    const open = () => {
      menu.inert = false;
      menu.setAttribute('aria-hidden', 'false');
      menu.classList.add('is-open');
      doc.classList.add('locked');
      openBtn.setAttribute('aria-expanded', 'true');
      setTimeout(() => $('[data-menu-close]', menu).focus({ preventScroll: true }), rm ? 0 : 400);
    };
    const close = (focus = true) => {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menu.inert = true;
      doc.classList.remove('locked');
      openBtn.setAttribute('aria-expanded', 'false');
      if (focus) openBtn.focus({ preventScroll: true });
    };
    openBtn.addEventListener('click', open);
    $('[data-menu-close]', menu).addEventListener('click', () => close());
    $$('a', menu).forEach((a) => a.addEventListener('click', () => close(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) close(); });
  }

  /* hero video: always playing */
  const hv = $('[data-hero-video]');
  if (hv) {
    hv.src = window.matchMedia('(max-width: 768px)').matches ? hv.dataset.srcMobile : hv.dataset.srcDesktop;
    const play = () => hv.play().catch(() => {});
    play();
    document.addEventListener('touchstart', play, { once: true, passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
  }

  /* counters */
  const nums = $$('[data-count]');
  if (nums.length) {
    const fmt = (n) => n.toLocaleString('en-US');
    const run = (el) => {
      const t = Number(el.dataset.count); const p = el.dataset.prefix || ''; const s = el.dataset.suffix || '';
      if (rm) { el.textContent = p + fmt(t) + s; return; }
      const start = performance.now();
      const tick = (now) => {
        const k = Math.min((now - start) / 1600, 1);
        el.textContent = p + fmt(Math.round(t * (1 - Math.pow(1 - k, 4)))) + s;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
    nums.forEach((el) => { if (!rm) el.textContent = (el.dataset.prefix || '') + '0' + (el.dataset.suffix || ''); io.observe(el); });
  }

  /* work: filters + load more */
  $$('[data-work]').forEach((sec) => {
    const cards = $$('.wcard', sec);
    const more = $('[data-more]', sec);
    const empty = $('[data-empty]', sec);
    const step = Number(sec.dataset.step) || 9;
    let filter = 'all';
    let shown = step;
    const render = () => {
      let visible = 0;
      cards.forEach((c) => {
        const match = filter === 'all' || c.dataset.cat === filter;
        c.classList.toggle('is-out', !match);
        if (match) { visible += 1; c.classList.toggle('is-more', more ? visible > shown : false); }
        else c.classList.remove('is-more');
      });
      if (empty) empty.hidden = visible > 0;
      if (more) more.parentElement.hidden = visible <= shown;
    };
    $$('[data-filter]', sec).forEach((b) => b.addEventListener('click', () => {
      filter = b.dataset.filter;
      shown = step;
      $$('[data-filter]', sec).forEach((o) => { o.classList.toggle('is-on', o === b); o.setAttribute('aria-pressed', String(o === b)); });
      render();
    }));
    if (more) more.addEventListener('click', () => { shown += step; render(); });
    render();
  });

  /* card videos play while on screen */
  const vids = $$('[data-card-video]');
  if (vids.length) {
    const vio = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting && !v.closest('.is-out, .is-more')) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
      else v.pause();
    }), { rootMargin: '150px 0px', threshold: 0.2 });
    vids.forEach((v) => vio.observe(v));
  }

  /* lightbox */
  const lb = $('[data-lightbox]');
  if (lb) {
    const stage = $('[data-lightbox-stage]', lb);
    const title = $('[data-lightbox-title]', lb);
    let opener = null;
    lb.addEventListener('close', () => { stage.replaceChildren(); doc.classList.remove('locked'); if (opener) opener.focus(); });
    $('[data-lightbox-close]', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-open]');
      if (!b) return;
      opener = b;
      let el;
      if (b.dataset.open === 'video') {
        el = document.createElement('video');
        el.src = b.dataset.src; el.controls = true; el.autoplay = true; el.playsInline = true;
      } else {
        el = document.createElement('img');
        el.src = b.dataset.src; el.alt = b.dataset.title;
      }
      stage.replaceChildren(el);
      title.textContent = b.dataset.title;
      doc.classList.add('locked');
      lb.showModal();
    });
  }

  /* accordion */
  $$('[data-acc]').forEach((acc) => {
    const items = $$('.acc__item', acc);
    items.forEach((it) => {
      const btn = $('.acc__btn', it);
      btn.addEventListener('click', () => {
        const willOpen = !it.classList.contains('is-open');
        items.forEach((o) => {
          const on = o === it && willOpen;
          o.classList.toggle('is-open', on);
          $('.acc__btn', o).setAttribute('aria-expanded', String(on));
          $('.acc__panel', o).hidden = !on;
        });
      });
    });
  });

  /* testimonials slider */
  $$('[data-tslider]').forEach((sl) => {
    const track = $('[data-track]', sl);
    const bar = $('[data-bar]', sl);
    const cards = $$('.tcard', sl);
    const stepW = () => (cards[1] ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft) : track.clientWidth);
    const dirSign = rtl ? -1 : 1;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const pos = Math.abs(track.scrollLeft);
      const ratio = max > 0 ? pos / max : 0;
      const w = Math.max(track.clientWidth / track.scrollWidth, 0.12) * 100;
      bar.style.width = `${w}%`;
      bar.style.insetInlineStart = `${ratio * (100 - w)}%`;
    };
    $('[data-next]', sl).addEventListener('click', () => track.scrollBy({ left: stepW() * dirSign, behavior: rm ? 'auto' : 'smooth' }));
    $('[data-prev]', sl).addEventListener('click', () => track.scrollBy({ left: -stepW() * dirSign, behavior: rm ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* forms */
  const check = (field) => {
    const input = $('input, select, textarea', field);
    if (!input) return true;
    let ok = input.checkValidity();
    if (ok && input.type === 'email' && input.value) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value);
    if (ok && input.type === 'tel' && input.value) ok = input.value.replace(/\D/g, '').length >= 8;
    field.classList.toggle('is-bad', !ok);
    const err = $('.err', field);
    if (err) err.hidden = ok;
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const checkGroup = (scope) => {
    const fields = $$('.field', scope).filter((f) => $('[required]', f));
    const res = fields.map(check);
    const bad = fields[res.indexOf(false)];
    if (bad) $('input, select, textarea', bad).focus();
    return !bad;
  };
  const sent = (form) => { form.classList.add('is-sent'); const d = $('[data-done]', form); d.hidden = false; d.focus(); };
  $$('.field').forEach((f) => {
    const i = $('input, select, textarea', f);
    i?.addEventListener('blur', () => { if (f.classList.contains('is-bad') || i.value) check(f); });
    i?.addEventListener('input', () => { if (f.classList.contains('is-bad')) check(f); });
  });
  // TODO: connect forms to a backend or mail service before launch
  $$('[data-form]').forEach((form) => form.addEventListener('submit', (e) => { e.preventDefault(); if (checkGroup(form)) sent(form); }));

  const wanted = new URLSearchParams(location.search).get('service');
  if (wanted) {
    $$('select[name="service"]').forEach((s) => { if ($(`option[value="${wanted}"]`, s)) s.value = wanted; });
    $$(`input[name="services"][value="${wanted}"]`).forEach((c) => { c.checked = true; });
  }

  const stepper = $('[data-stepper]');
  if (stepper) {
    const steps = $$('[data-step]', stepper);
    const nav = $$('[data-stepper-nav] li');
    let cur = 0;
    const go = (i) => {
      cur = i;
      steps.forEach((s, j) => { s.hidden = j !== i; });
      nav.forEach((li, j) => { li.classList.toggle('is-current', j === i); li.classList.toggle('is-done', j < i); if (j === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      $('legend', steps[i]).scrollIntoView({ block: 'center', behavior: rm ? 'auto' : 'smooth' });
      $('input, textarea', steps[i])?.focus({ preventScroll: true });
    };
    const svcOk = () => { const ok = $$('input[name="services"]:checked', stepper).length > 0; $('[data-services-err]', stepper).hidden = ok; return ok; };
    stepper.addEventListener('click', (e) => {
      if (e.target.closest('[data-next-step]') && (cur === 1 ? svcOk() : checkGroup(steps[cur]))) go(cur + 1);
      if (e.target.closest('[data-prev-step]')) go(cur - 1);
    });
    stepper.addEventListener('change', (e) => { if (e.target.name === 'services') svcOk(); });
    stepper.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!checkGroup(steps[cur])) return;
      nav.forEach((li) => { li.classList.remove('is-current'); li.classList.add('is-done'); });
      sent(stepper);
    });
  }

  /* WhatsApp chooser */
  const wa = $('[data-wa]');
  if (wa) {
    const btn = $('[data-wa-toggle]', wa);
    const list = $('.wa__menu', wa);
    const set = (o) => { list.hidden = !o; btn.setAttribute('aria-expanded', String(o)); };
    btn.addEventListener('click', () => { const o = list.hidden; set(o); if (o) $('a', list).focus(); });
    document.addEventListener('click', (e) => { if (!wa.contains(e.target)) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) { set(false); btn.focus(); } });
  }

  /* cursor ring */
  const ring = $('[data-cursor]');
  if (ring && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !rm) {
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.22; ry += (y - ry) * 0.22;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    document.addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      ring.classList.add('is-on');
      ring.classList.toggle('is-hover', !!e.target.closest('a, button, label'));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.classList.remove('is-on'));
  }
})();
