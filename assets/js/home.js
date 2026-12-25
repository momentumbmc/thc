/* Home page: the empty office and the seven-question test. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the empty office ---------- */
  const room = $('[data-room]');
  if (room) {
    const button = $('[data-switch]', room), words = $('[data-switch-text]', room);
    const fans = calm ? [] : [...room.querySelectorAll('.fan__blades')].map((el, i) => el.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 980 + i * 130, iterations: Infinity }));
    let rate = 1, goal = 1, frame = 0;
    const turn = () => {
      rate += (goal - rate) * (goal < rate ? .018 : .045);
      if (Math.abs(goal - rate) < .006) rate = goal;
      for (const f of fans) f.playbackRate = rate;
      frame = rate === goal ? 0 : requestAnimationFrame(turn);
    };
    button.addEventListener('click', () => {
      const on = !room.hasAttribute('data-on');
      room.toggleAttribute('data-on', on);
      button.setAttribute('aria-pressed', on);
      words.textContent = on ? 'Switch it all off' : 'Switch it on again';
      goal = on ? 1 : 0;
      if (fans.length && !frame) frame = requestAnimationFrame(turn);
    });
    if (fans.length) new IntersectionObserver(([e]) => fans.forEach(f => e.isIntersecting ? f.play() : f.pause())).observe(room);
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
})();
