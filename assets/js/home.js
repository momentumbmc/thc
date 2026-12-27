/* Home page: the empty office, the seven-question test, Monday morning and the list of industries. About uses the last part for its studies. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the empty office: the fans turn by themselves, the switch lets them run down ---------- */
  const room = $('[data-room]');
  if (room) {
    const button = $('[data-switch]', room), words = $('[data-switch-text]', room);
    const blades = [...room.querySelectorAll('.fan__blades')];
    let rate = 1, goal = 1, frame = 0;
    const turn = () => {
      rate += (goal - rate) * (goal < rate ? .018 : .045);
      if (Math.abs(goal - rate) < .006) rate = goal;
      blades.forEach(b => b.getAnimations().forEach(a => { a.playbackRate = rate; }));
      frame = rate === goal ? 0 : requestAnimationFrame(turn);
    };
    button.addEventListener('click', () => {
      const on = !room.hasAttribute('data-on');
      room.toggleAttribute('data-on', on);
      button.setAttribute('aria-pressed', on);
      words.textContent = on ? 'Switch it all off' : 'Switch it on again';
      goal = on ? 1 : 0;
      if (!frame) frame = requestAnimationFrame(turn);
    });
  }

  /* ---------- seven questions ---------- */
  const quiz = $('[data-quiz]');
  if (quiz) {
    const questions = [...quiz.querySelectorAll('.quiz__list li')].map(li => li.textContent.trim());
    const closing = $('.quiz__end', quiz).textContent;
    const action = $('.btn', quiz).outerHTML;
    const answers = [];
    let at = 0;
    const live = document.createElement('div');
    live.className = 'quiz__live';
    const bar = () => `<div class="quiz__bar" aria-hidden="true">${questions.map((_, i) => `<i data-a="${i === at ? 'now' : i < at ? answers[i] : ''}"></i>`).join('')}</div>`;

    const draw = way => {
      if (at < questions.length) {
        live.innerHTML = `<div><div class="quiz__top"><span>Question ${at + 1} of ${questions.length}</span>${at ? '<button class="quiz__back" type="button">Back</button>' : ''}</div>${bar()}</div>
          <p class="quiz__q" tabindex="-1" data-in="${way}"></p>
          <div class="quiz__answers"><button type="button" data-answer="know">I know this</button><button type="button" data-answer="guess">I’m guessing</button></div>`;
        $('.quiz__q', live).textContent = questions[at];
      } else {
        const guessed = questions.filter((_, i) => answers[i] === 'guess');
        try { sessionStorage.setItem('thc-guessed', JSON.stringify(guessed)); } catch { /* private mode: nothing to carry over */ }
        live.innerHTML = `<div><div class="quiz__top"><span>Your answers</span><button class="quiz__back" type="button" data-again>Start again</button></div>${bar()}</div>
          <div class="stack stack--tight"><p class="quiz__score quiz__q" tabindex="-1" data-in="next"><b>${guessed.length}</b><span>${guessed.length === 1 ? 'guess' : 'guesses'} out of ${questions.length}</span></p>
          <p class="quiz__end"></p>${guessed.length ? '<ul class="quiz__guessed small soft"></ul>' : ''}</div><div>${action}</div>`;
        $('.quiz__end', live).textContent = closing;
        guessed.forEach(q => { const li = document.createElement('li'); li.textContent = q; $('.quiz__guessed', live).append(li); });
      }
      if (way) $('.quiz__q', live).focus({ preventScroll: true });
      if (way && at === questions.length) live.scrollIntoView({ block: 'nearest', behavior: calm ? 'instant' : 'smooth' });
    };

    live.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.answer) { answers[at] = b.dataset.answer; at += 1; draw('next'); }
      else if ('again' in b.dataset) { answers.length = 0; at = 0; draw('back'); }
      else if (at) { at -= 1; draw('back'); }
    });
    draw('');
    quiz.replaceChildren(live);
  }

  /* ---------- names that open the text under them ---------- */
  const show = (item, yes) => { item.toggleAttribute('data-open', yes); $('h3 button', item).setAttribute('aria-expanded', yes); };
  const opener = (item, press) => {
    const name = $('h3', item), button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', $('.fold', item).id);
    button.append(...name.childNodes);
    name.append(button);
    button.addEventListener('click', press);
    show(item, false);
  };
  /* The name just pressed stays under the finger, also while another text closes above it. The page only moves up if the new text would open below the screen. */
  let held = null;
  ['wheel', 'touchstart', 'keydown'].forEach(type => addEventListener(type, () => { held = null; }, { passive: true }));
  const hold = (item, change) => {
    const bar = $('.tabbar'), opens = !item.hasAttribute('data-open');
    const roof = $('.masthead').offsetHeight + $('.localnav').offsetHeight + 8, floor = (bar.offsetHeight ? bar.getBoundingClientRect().top : innerHeight) - 8;
    const from = item.getBoundingClientRect().top, tall = $('h3', item).offsetHeight + (opens ? $('.fold', item).scrollHeight : 0);
    const way = Math.max(roof, Math.min(from, floor - tall)) - from, start = performance.now();
    held = item;
    document.body.style.overflowAnchor = 'none';
    change();
    const step = now => {
      const part = calm ? 1 : Math.min(1, Math.max(0, now - start) / 560);
      if (held === item) scrollBy({ top: item.getBoundingClientRect().top - from - way * (1 - (1 - part) ** 3), behavior: 'instant' });
      if (held === item && part < 1) requestAnimationFrame(step);
      else document.body.style.overflowAnchor = '';
    };
    requestAnimationFrame(step);
  };

  /* ---------- Monday morning: side by side one door is always open, one under the other each opens and closes ---------- */
  const mornings = $('[data-mornings]');
  if (mornings) {
    const doors = [...mornings.children];
    let last = doors[0], side = null;
    const only = one => doors.forEach(door => show(door, door === one));
    const press = one => {
      last = one;
      if (side) only(one);
      else hold(one, () => only(one.hasAttribute('data-open') ? null : one));
    };
    doors.forEach(door => {
      opener(door, () => press(door));
      door.addEventListener('click', e => { if (side && !door.hasAttribute('data-open') && !e.target.closest('button')) press(door); });
    });
    const fit = () => {
      const wide = mornings.getBoundingClientRect().width >= 70 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      if (wide === side) return;
      side = wide;
      mornings.classList.toggle('doors', wide);
      mornings.classList.toggle('folds', !wide);
      if (wide || !doors.some(door => door.hasAttribute('data-open'))) only(last);
    };
    new ResizeObserver(fit).observe(mornings);
    fit();
    requestAnimationFrame(() => requestAnimationFrame(() => mornings.toggleAttribute('data-set', true)));
  }

  /* ---------- industries on Home, studies on About: on a phone the list shows the names, and each opens its text ---------- */
  const trades = $('[data-fold]');
  if (trades) {
    const narrow = matchMedia('(width < 44rem)');
    const fold = () => {
      if (trades.classList.contains('folds') === narrow.matches) return;
      trades.classList.toggle('folds', narrow.matches);
      [...trades.children].forEach(item => {
        if (narrow.matches) { opener(item, () => hold(item, () => show(item, !item.hasAttribute('data-open')))); return; }
        const button = $('h3 button', item);
        button.replaceWith(...button.childNodes);
        item.removeAttribute('data-open');
      });
    };
    narrow.addEventListener('change', fold);
    fold();
  }
})();
