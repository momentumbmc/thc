/* The contact form.
   With a form service address in data-endpoint, the message is sent from the page.
   Without one, the visitor's own email app opens with the message filled in. */
(() => {
  'use strict';
  const form = document.getElementById('write');
  if (!form) return;
  const note = form.querySelector('[data-note]');
  const button = form.querySelector('[type="submit"]');
  const field = name => form.elements[name];
  form.noValidate = true;

  /* what the visitor was reading when they pressed the button */
  const topics = {
    audit: 'the Business Performance Audit', partner: 'THC Partner', humetrics: 'THC-Humetrics',
    engineer: 'Engineer At Your Side', costs: 'costs and buying', people: 'people and training',
    growth: 'growth', technology: 'technology implementation', ai: 'AI adoption', hospitals: 'hospitals'
  };
  const topic = topics[new URLSearchParams(location.search).get('about')];
  if (topic) {
    const line = form.querySelector('[data-topic]');
    line.textContent = `You’re asking about ${topic}.`;
    line.hidden = false;
    field('About').value = topic;
  }

  /* questions they had to guess in the test on the home page */
  try {
    const guessed = JSON.parse(sessionStorage.getItem('thc-guessed') || '[]');
    if (guessed.length && !field('Message').value) {
      field('Message').value = `I had to guess these in your seven-question test:\n${guessed.map(q => `- ${q}`).join('\n')}\n\n`;
    }
  } catch { /* nothing saved */ }

  const digits = value => value.replace(/\D/g, '').replace(/^0+/, '');
  const problem = input => {
    const value = input.value.trim();
    if (input.required && !value) return 'Please fill this in so we can reply to you.';
    if (input.type === 'tel') {
      const n = digits(value);
      if (n.length < 10 || (n.startsWith('91') && n.length === 11)) return 'This number looks a digit short. Please check it once.';
    }
    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'This address looks incomplete. Please check it once.';
    return '';
  };
  const check = input => {
    const text = problem(input);
    const place = document.getElementById(`e-${input.id.slice(2)}`);
    if (place) place.textContent = text;
    text ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
    return !text;
  };
  const inputs = [...form.querySelectorAll('input[required], textarea[required]')];
  inputs.forEach(input => {
    input.addEventListener('blur', () => input.value.trim() && check(input));
    input.addEventListener('input', () => input.hasAttribute('aria-invalid') && check(input));
  });

  const say = (kind, text) => {
    note.dataset.kind = kind;
    note.textContent = text;
    note.hidden = false;
    note.scrollIntoView({ block: 'nearest' });
  };
  const lines = () => [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => (k === 'Message' ? `\n${v.trim()}` : `${k}: ${v.trim()}`)).join('\n');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    note.hidden = true;
    const bad = inputs.filter(input => !check(input));
    if (bad.length) { bad[0].focus(); return; }
    const name = field('Name').value.trim();

    if (!form.dataset.endpoint) {
      say('', 'Your email app should have opened with the message filled in. Press send there and it will reach us. If nothing opened, call +91 94813 69078 or ');
      const link = document.createElement('a');
      link.href = `mailto:business@happinesscompany.in?subject=${encodeURIComponent(`From ${name}, through the website`)}&body=${encodeURIComponent(lines())}`;
      link.textContent = 'try once more';
      note.append(link, '.');
      link.click();
      return;
    }

    button.disabled = true;
    try {
      const reply = await fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      try { sessionStorage.removeItem('thc-guessed'); } catch { /* nothing to clear */ }
      say('good', `Thank you, ${name}. One of us will read this, and you’ll usually hear back by the next working day.`);
    } catch {
      say('bad', "That didn’t go through. Please try again, or call +91 94813 69078.");
    } finally {
      button.disabled = false;
    }
  });
})();
