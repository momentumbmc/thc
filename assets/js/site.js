/* THC website: behaviour shared by every page. Everything still reads and links without it. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const watch = (el, fn, options) => new IntersectionObserver(list => list.forEach(e => fn(e.isIntersecting)), options).observe(el);
  const icon = id => `<svg class="i" aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------- moving scenes: stop off screen, stop on request ---------- */
  $$('[data-scene]').forEach(scene => watch(scene, on => scene.toggleAttribute('data-off', !on), { rootMargin: '60px' }));
  $$('[data-toggle]').forEach(button => {
    const scene = document.getElementById(button.dataset.toggle);
    const pause = yes => {
      scene.toggleAttribute('data-paused', yes);
      scene.toggleAttribute('data-play', !yes);
      button.setAttribute('aria-pressed', yes);
    };
    if (calm.matches) pause(true);
    button.addEventListener('click', () => pause(button.getAttribute('aria-pressed') !== 'true'));
  });

  /* ---------- bottom sheets ---------- */
  $$('[data-sheet]').forEach(link => {
    const sheet = document.getElementById(link.dataset.sheet);
    if (!sheet || !sheet.showModal) return;
    link.setAttribute('role', 'button');
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-expanded', 'false');
    const open = e => { e.preventDefault(); sheet.showModal(); link.setAttribute('aria-expanded', 'true'); };
    link.addEventListener('click', open);
    link.addEventListener('keydown', e => { if (e.key === ' ') open(e); });
    sheet.addEventListener('close', () => { link.setAttribute('aria-expanded', 'false'); sheet.style.removeProperty('--drag'); });
  });
  $$('.sheet').forEach(sheet => {
    sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close], .rows a')) sheet.close(); });
    const grip = $('.sheet__grip', sheet);
    let from = null, moved = 0, time = 0;
    grip.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      from = e.clientY; moved = 0; time = e.timeStamp;
      grip.setPointerCapture(e.pointerId);
      sheet.toggleAttribute('data-dragging', true);
    });
    grip.addEventListener('pointermove', e => {
      if (from === null) return;
      moved = e.clientY - from;
      sheet.style.setProperty('--drag', `${moved > 0 ? moved : moved / 8}px`);
    });
    const drop = e => {
      if (from === null) return;
      from = null;
      sheet.removeAttribute('data-dragging');
      const speed = moved / Math.max(1, e.timeStamp - time);
      if (moved > 110 || (moved > 24 && speed > .55)) sheet.close(); else sheet.style.setProperty('--drag', '0px');
    };
    grip.addEventListener('pointerup', drop);
    grip.addEventListener('pointercancel', drop);
  });

  /* ---------- cards that open out ---------- */
  const cards = $$('[data-card]');
  if (cards.length && window.HTMLDialogElement) {
    const box = document.createElement('dialog');
    box.className = 'peek on-dark';
    box.setAttribute('aria-labelledby', 'peek-title');
    box.innerHTML = `<button class="peek__close" type="button">Close ${icon('i-close')}</button>
      <div class="peek__grid"><div class="peek__art"><img alt="" width="800" height="1192"></div>
      <div class="peek__body"><svg class="pict" aria-hidden="true"><use/></svg><p class="card__label"></p><h2 id="peek-title" tabindex="-1"></h2><div class="stack"></div></div></div>`;
    document.body.append(box);
    const picture = $('img', box);
    const small = matchMedia('(width < 52rem)');
    let current = null;

    const morph = (from, to, change) => {
      if (!document.startViewTransition || calm.matches) { change(); return; }
      document.documentElement.toggleAttribute('data-morph', true);
      from.style.viewTransitionName = 'card-art';
      const t = document.startViewTransition(() => { from.style.viewTransitionName = ''; change(); to.style.viewTransitionName = 'card-art'; });
      t.ready.catch(() => {});
      t.finished.finally(() => { to.style.viewTransitionName = ''; document.documentElement.removeAttribute('data-morph'); });
    };
    const open = card => {
      current = card;
      const art = $('.card__art', card);
      picture.src = art.currentSrc || art.src;
      picture.alt = art.alt;
      $('use', $('.peek__body', box)).setAttribute('href', `#p-${card.dataset.icon}`);
      $('.card__label', box).textContent = $('.card__label', card).textContent;
      $('#peek-title', box).textContent = $('.card__title', card).textContent;
      $('.stack', box).innerHTML = $('.card__full', card).innerHTML;
      const show = () => morph(art, picture, () => { box.showModal(); box.scrollTop = 0; $('.peek__body', box).scrollTop = 0; });
      (picture.decode ? picture.decode().catch(() => {}) : Promise.resolve()).then(show);
    };
    const close = () => { if (box.open) morph(picture, $('.card__art', current), () => { box.close(); box.removeAttribute('style'); }); };

    cards.forEach(card => {
      const link = $('.card__open', card);
      link.setAttribute('aria-haspopup', 'dialog');
      link.setAttribute('aria-label', `Expand: ${$('.card__label', card).textContent}`);
      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        open(card);
      });
    });
    $('.peek__close', box).addEventListener('click', close);
    box.addEventListener('cancel', e => { e.preventDefault(); close(); });
    box.addEventListener('click', e => { if (e.target === box) close(); });
    box.addEventListener('close', () => current && $('.card__open', current).focus({ preventScroll: true }));

    /* pull down to close, on phones */
    let start = null, pull = 0;
    box.addEventListener('touchstart', e => { start = small.matches && box.scrollTop <= 0 ? e.touches[0].clientY : null; pull = 0; }, { passive: true });
    box.addEventListener('touchmove', e => {
      if (start === null) return;
      pull = e.touches[0].clientY - start;
      if (pull <= 0 || box.scrollTop > 0) { box.style.transform = ''; return; }
      if (e.cancelable) e.preventDefault();
      const k = Math.min(1, pull / 320);
      box.style.transform = `translateY(${pull * .35}px) scale(${1 - k * .12})`;
      box.style.borderRadius = `${k * 20}px`;
    }, { passive: false });
    box.addEventListener('touchend', () => {
      if (start === null) return;
      start = null;
      if (pull > 110) close(); else box.removeAttribute('style');
    });
  }

  /* ---------- swipe carousels: small position dots ---------- */
  $$('[data-rail]').forEach(rail => {
    const dots = document.createElement('div');
    dots.className = 'rail-dots';
    dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = '<i></i>'.repeat(rail.children.length);
    rail.after(dots);
    let queued = false;
    const mark = () => {
      queued = false;
      const room = rail.scrollWidth - rail.clientWidth;
      const at = room > 0 ? Math.round(rail.scrollLeft / room * (dots.children.length - 1)) : 0;
      [...dots.children].forEach((dot, i) => dot.toggleAttribute('data-on', i === at));
    };
    rail.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  });

  /* ---------- the elephant: one pass through the parts, then the whole animal ---------- */
  $$('[data-parts]').forEach(list => {
    const elephant = $('[data-elephant]');
    const buttons = $$('button', list);
    let next = 0, timer = 0, done = calm.matches;
    const show = b => { elephant.dataset.show = b.dataset.part; buttons.forEach(x => x.setAttribute('aria-pressed', x === b)); };
    const tick = () => { show(buttons[next]); next += 1; if (next < buttons.length) timer = setTimeout(tick, 1000); else done = true; };
    watch(elephant, on => { clearTimeout(timer); if (on && !done) timer = setTimeout(tick, 400); }, { threshold: .45 });
    buttons.forEach(b => {
      const hold = () => { done = true; clearTimeout(timer); show(b); };
      b.addEventListener('click', hold);
      b.addEventListener('focus', () => b.matches(':focus-visible') && hold());
      b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && hold());
    });
  });

  /* ---------- drawings that play once, when they come into view ---------- */
  $$('[data-see]').forEach(el => {
    const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.toggleAttribute("data-seen", true); eye.disconnect(); } }, { rootMargin: "0px 0px -22% 0px" });
    eye.observe(el);
  });

  /* ---------- a drawing that follows the text beside it ---------- */
  $$("[data-steps]").forEach(box => {
    const view = $(".works__view", box);
    $$("[data-step]", box).forEach(step => {
      const show = () => { view.dataset.on = step.dataset.step; };
      watch(step, on => on && show(), { rootMargin: "-55% 0px -40% 0px" });
      step.addEventListener("pointerenter", e => e.pointerType === "mouse" && show());
    });
  });

  /* ---------- choose one of a few ---------- */
  $$("[data-picker]").forEach(group => {
    const target = document.getElementById(group.dataset.picker);
    const buttons = $$("[data-pick]", group);
    const pick = b => { target.dataset.on = b.dataset.pick; buttons.forEach(x => x.setAttribute("aria-pressed", x === b)); };
    let done = calm.matches || !("auto" in group.dataset), at = 0, timer = 0;
    const tick = () => { pick(buttons[at]); at += 1; if (at < buttons.length) timer = setTimeout(tick, 900); else { done = true; } };
    if (!done) watch(target, on => { clearTimeout(timer); if (on && !done) timer = setTimeout(tick, 400); }, { threshold: .5 });
    group.addEventListener("click", e => {
      const b = e.target.closest("[data-pick]");
      if (b) { done = true; clearTimeout(timer); pick(b); }
    });
  });

  /* ---------- tab bar: tapping the page you are on takes you to the top ---------- */
  $$('.tabbar a[aria-current="page"]').forEach(a => a.addEventListener('click', e => {
    if (location.search || a.getAttribute('aria-current') !== 'page') return;
    e.preventDefault();
    scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' });
  }));
  $$('.tabbar a:not([data-sheet])').forEach(a => a.addEventListener('click', () => {
    if (a.pathname === location.pathname) return;
    try { sessionStorage.setItem('thc-tab', '1'); } catch { /* private mode: the page slides in instead */ }
  }));

  /* ---------- tab bar: light up "Test" while the test is on screen ---------- */
  const test = $('#test'), tab = $('[data-tab="test"]'), home = $('.tabbar a[href="index.html"]');
  if (test && tab && home) watch(test, on => {
    on ? tab.setAttribute('aria-current', 'true') : tab.removeAttribute('aria-current');
    on ? home.removeAttribute('aria-current') : home.setAttribute('aria-current', 'page');
  }, { rootMargin: '-45% 0px -45% 0px' });
})();
