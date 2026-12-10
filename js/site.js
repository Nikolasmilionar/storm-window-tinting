// Storm Window Tinting motion (MOTION.md). Content is visible without JS; this only adds scrubbed shades and entrances.
(function () {
  var root = document.documentElement;

  // Shade scale nav: mark the section in view (works with or without GSAP)
  var links = {};
  document.querySelectorAll('[data-nav]').forEach(function (a) { links[a.getAttribute('data-nav')] = a; });
  var order = ['top', 'shades', 'work', 'vans', 'visit'];
  function setCurrent(id) {
    order.forEach(function (k) { if (links[k]) { if (k === id) links[k].setAttribute('aria-current', 'true'); else links[k].removeAttribute('aria-current'); } });
  }
  if ('IntersectionObserver' in window) {
    var map = { top: 'top', shades: 'shades', work: 'work', vans: 'vans', reasons: 'visit', visit: 'visit' };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setCurrent(map[e.target.getAttribute('data-shade')]); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('[data-shade]').forEach(function (s) { io.observe(s); });
  }

  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove('motion'); return; }
  window.__stMotion = true;
  gsap.registerPlugin(ScrollTrigger);

  var mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    root.classList.add('motion');
    var lenis = null, onAnchor = null;
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.12 });
      lenis.on('scroll', ScrollTrigger.update);
      var tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      onAnchor = function (e) {
        var a = e.target.closest('a[href^="#"]');
        if (!a) return;
        var id = a.getAttribute('href');
        var el = id.length > 1 ? document.querySelector(id) : null;
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: id === '#top' || id === '#main' ? 0 : -70 });
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      };
      document.addEventListener('click', onAnchor);
    }

    // Hero lines on load
    // h1 lines only move (never hidden: they can be the LCP element on mobile); the rest also fade in
    gsap.fromTo('.hero h1 [data-rise]', { y: 24 }, { y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.05 });
    gsap.fromTo('.hero__text > [data-rise]', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.35 });

    // Everything else rises once when it enters
    gsap.utils.toArray('[data-rise]').forEach(function (el) {
      if (el.closest('.hero')) return;
      gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    // The shades: each pane darkens to its level as the strip crosses the viewport
    var panes = gsap.utils.toArray('[data-panes] .pane i');
    if (panes.length) {
      var tl = gsap.timeline({ scrollTrigger: { trigger: '[data-panes]', start: 'top 85%', end: 'center 45%', scrub: 0.6 } });
      panes.forEach(function (p, k) {
        var d = parseFloat(getComputedStyle(p.parentNode).getPropertyValue('--d')) || 0.5;
        tl.fromTo(p, { opacity: 0 }, { opacity: d, ease: 'none', duration: 1 }, k * 0.25);
      });
    }

    return function () {
      if (lenis) { document.removeEventListener('click', onAnchor); lenis.destroy(); }
    };
  });

  // Sticky hero: the photo settles as the sheet covers it (desktop only, no pin)
  mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', function () {
    var img = document.querySelector('[data-hero-img]');
    if (!img) return;
    gsap.fromTo(img, { scale: 1.06 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.sheet', start: 'top bottom', end: 'top top', scrub: 0.4 } });
  });

  mm.add('(prefers-reduced-motion: reduce)', function () { root.classList.remove('motion'); gsap.set('[data-rise]', { clearProps: 'all' }); });
})();
