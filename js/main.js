// Nabeela Mohamed, Portfolio
// Behaviour comes from the Figma annotations (Dev Mode, "Interaction"):
//   "arrow_back moves the slider one step back when applicable.
//    arrow_forward moves the slider one step forward when applicable.
//    Cards snap to the grid. An arrow is greyed out at the end.
//    On phones the arrows are hidden: swipe, or tap the outer 25% left or
//    right of the slider to move one card."

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Hero: the name fills the full width of the grid ----------
  // Measure the widest line at 100px, then scale so it matches the heading width.
  const name = document.querySelector('[data-fit]');
  if (name) {
    const fit = () => {
      name.style.fontSize = '100px';
      const widest = Math.max(...[...name.querySelectorAll('.line')].map((l) => l.getBoundingClientRect().width));
      if (widest) name.style.fontSize = `${Math.floor((100 * name.clientWidth) / widest * 10) / 10}px`;
    };
    fit();
    if (document.fonts) document.fonts.ready.then(fit);
    let raf = 0;
    window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); });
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

    // Phones: tap the far left or far right of the slider to move one card.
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
    track.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // ---------- Phone menu ----------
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

  // ---------- Year in the footer ----------
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // ---------- Projects fade in as they scroll into view ----------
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
