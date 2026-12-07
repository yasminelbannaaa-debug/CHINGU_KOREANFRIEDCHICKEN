// CHINGU site: scroll reveals, active nav, play videos only while visible
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  }

  // highlight the rail link for the section in the middle of the screen
  const links = [...document.querySelectorAll(".rail nav a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));
  let ticking = false;
  const updateNav = () => {
    ticking = false;
    const mid = innerHeight * 0.5;
    let current = null;
    sections.forEach(s => { if (s) { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) current = s; } });
    links.forEach(a => a.classList.toggle("is-active", !!current && a.getAttribute("href") === "#" + current.id));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(updateNav); } }, { passive: true });
  updateNav();

  // videos: play when on screen, pause when off (saves battery); respect reduced motion
  const vids = document.querySelectorAll('video');
  const vio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && !reduce) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.2 });
  vids.forEach(v => { if (reduce) v.removeAttribute('autoplay'); vio.observe(v); });

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
