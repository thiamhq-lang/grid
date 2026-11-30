// Nabeela Mohamed — Portfolio
// Behaviour for the slider comes from the annotations in the Figma file:
//   "arrow_back moves the slider one step back when applicable.
//    arrow_forward moves the slider one step forward when applicable."
//   "Cards scale and align to the layout grid. The controls make the cards snap to the grid."

document.documentElement.classList.add('js');

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Wordmark: fit "portfolio" to the full width of the grid ----------
  // The word sits in an inline <span data-fit> inside the heading: measure the
  // span at 100px, then scale the heading so the word fills the heading's width.
  const fitTargets = document.querySelectorAll('[data-fit]');
  const fit = () => {
    fitTargets.forEach((word) => {
      const heading = word.parentElement;
      heading.style.fontSize = '100px';
      const width = word.getBoundingClientRect().width;
      if (width) heading.style.fontSize = `${Math.floor((100 * heading.clientWidth) / width * 10) / 10}px`;
    });
  };
  if (fitTargets.length) {
    fit();
    if (document.fonts) document.fonts.ready.then(fit);
    let raf = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fit);
    });
  }

  // ---------- Gallery Slider ----------
  const track = document.getElementById('slider');
  const back = document.getElementById('arrow_back');
  const forward = document.getElementById('arrow_forward');

  if (track && back && forward) {
    // One step = one card + the gap, so the next card lands on the grid.
    const step = () => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card.getBoundingClientRect().width + gap;
    };

    // Grey out an arrow when there's nowhere left to go.
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      back.disabled = track.scrollLeft <= 2;
      forward.disabled = track.scrollLeft >= max;
    };

    back.addEventListener('click', () => track.scrollBy({ left: -step() }));
    forward.addEventListener('click', () => track.scrollBy({ left: step() }));

    // Phones: tap the far left or far right of the slider to move one card
    // (swiping still works as normal).
    const phone = window.matchMedia('(max-width: 767px)');
    track.addEventListener('click', (e) => {
      if (!phone.matches) return;
      const box = track.getBoundingClientRect();
      const x = e.clientX - box.left;
      if (x < box.width * 0.25) track.scrollBy({ left: -step() });
      else if (x > box.width * 0.75) track.scrollBy({ left: step() });
    });

    // Arrow keys work when the slider has focus.
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: step() }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -step() }); }
    });

    let frame = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // ---------- Navigation: phone menu ----------
  const button = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  const close = document.getElementById('menu-close');

  if (button && menu && close) {
    const setOpen = (open) => {
      button.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      (open ? close : button).focus();
    };
    button.addEventListener('click', () => setOpen(true));
    close.addEventListener('click', () => setOpen(false));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setOpen(false); });
  }

  // ---------- Local time in Gothenburg ----------
  const clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length) {
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Stockholm', hour: '2-digit', minute: '2-digit' });
    const tick = () => clocks.forEach((el) => { el.textContent = format.format(new Date()); });
    tick();
    setInterval(tick, 15000);
  }

  // ---------- Year in the footer ----------
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // ---------- Fade sections in as they scroll into view ----------
  const reveal = document.querySelectorAll('[data-reveal]');
  if (reveal.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => io.observe(el));
  } else {
    reveal.forEach((el) => el.classList.add('is-in'));
  }
})();
