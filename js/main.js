// Nabeela Mohamed, Portfolio
// Behaviour comes from the Figma annotations (Dev Mode, "Interaction"):
//   "arrow_back moves the slider one step back when applicable.
//    arrow_forward moves the slider one step forward when applicable.
//    Cards snap to the grid. An arrow is greyed out at the end.
//    On phones the arrows are hidden: swipe, or tap the outer 25% left or
//    right of the slider to move one card."

(() => {
  // ---------- Gallery Slider ----------
  // Smooth scrolling comes from CSS and is switched off for prefers-reduced-motion.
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
    // aria-disabled (not the disabled attribute) so keyboard focus stays on the button.
    const isOff = (button) => button.getAttribute('aria-disabled') === 'true';
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      back.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
      forward.setAttribute('aria-disabled', String(track.scrollLeft >= max));
    };

    back.addEventListener('click', () => { if (!isOff(back)) track.scrollBy({ left: -step() }); });
    forward.addEventListener('click', () => { if (!isOff(forward)) track.scrollBy({ left: step() }); });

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
    // While the menu is open, everything behind it is inert,
    // so keyboard focus and screen readers stay inside the menu.
    const behind = [...document.body.children].filter((el) => el !== menu && el.tagName !== 'SCRIPT');
    const setOpen = (open) => {
      button.setAttribute('aria-expanded', String(open));
      menu.hidden = !open;
      behind.forEach((el) => { el.inert = open; });
      document.body.style.overflow = open ? 'hidden' : '';
      (open ? close : button).focus();
    };
    button.addEventListener('click', () => setOpen(true));
    close.addEventListener('click', () => setOpen(false));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setOpen(false); });
  }

  // ---------- Live Gothenburg clock (hero) ----------
  const clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Stockholm', hour: '2-digit', minute: '2-digit' });
    const tick = () => { const t = fmt.format(new Date()); clocks.forEach((el) => { el.textContent = `${t} local time`; }); };
    tick();
    setInterval(tick, 15000);
  }

  // ---------- Fade blocks in as they scroll into view ----------
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // ---------- "View case" label follows the cursor over project images ----------
  document.querySelectorAll('[data-cursor]').forEach((box) => {
    box.addEventListener('pointermove', (e) => {
      const r = box.getBoundingClientRect();
      box.style.setProperty('--x', `${e.clientX - r.left}px`);
      box.style.setProperty('--y', `${e.clientY - r.top}px`);
    });
  });

  // ---------- Year in the footer ----------
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

})();
