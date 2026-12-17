(() => {
  const slide = document.querySelector('.bridge-question-deck');
  if (!slide) return;
  const tools = slide.querySelector('.bridge-question-tools');
  const buttons = [...tools.querySelectorAll('[data-bridge-question]')];
  const slot = slide.querySelector('[data-bridge-question-slot]');
  const initial = slot.firstElementChild.cloneNode(true);
  const boards = new Map([...slide.querySelectorAll('template[data-bridge-board]')].map(t => [t.dataset.bridgeBoard, t.content]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const DURATION = 5000;
  let current = 0, elapsed = 0, last = 0;

  // Rotates only while this slide is visible and no evidence panel is open.
  const active = () => !slide.hidden && !document.hidden && !reduced.matches && !slot.querySelector('details[open]');

  function paint(progress) {
    const fill = Math.max(0, Math.min(1, progress)).toFixed(4);
    buttons.forEach((button, i) => {
      button.style.setProperty('--fill', i === current ? fill : '0');
      button.setAttribute('aria-pressed', String(i === current));
    });
  }

  function show(index) {
    current = index;
    elapsed = 0;
    const key = buttons[index].dataset.bridgeQuestion;
    slot.replaceChildren((index === 0 ? initial : boards.get(key)).cloneNode(true));
    paint(0);
  }

  function frame(now) {
    const dt = last ? Math.min(now - last, 100) : 0;
    last = now;
    if (active()) {
      elapsed = Math.min(DURATION, elapsed + dt);
      if (elapsed >= DURATION) show((current + 1) % buttons.length);
    }
    paint(elapsed / DURATION);
    requestAnimationFrame(frame);
  }

  tools.addEventListener('click', event => {
    const button = event.target.closest('button');
    const index = buttons.indexOf(button);
    if (index >= 0) show(index);
  });
  tools.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
  });

  paint(0);
  requestAnimationFrame(frame);
})();
