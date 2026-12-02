(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Enable transitions after the first paint (Safari fades link colors in on load)
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.classList.remove('no-transitions');
  }));

  // Scroll animations; html.aos-off keeps content visible without them
  if (window.AOS && !reducedMotion) {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic', offset: 80 });
    document.documentElement.classList.remove('aos-off');

    // Recalculate positions after images, fonts or layout change
    let refreshTimer;
    const refreshAos = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => AOS.refresh(), 100);
    };
    window.addEventListener('load', refreshAos);
    if (document.fonts) document.fonts.ready.then(refreshAos);
    if ('ResizeObserver' in window) new ResizeObserver(refreshAos).observe(document.body);
  }

  // Count up numbers when visible; the real value stays readable to screen readers
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reducedMotion && 'IntersectionObserver' in window) {
    const format = (value) => Math.round(value).toLocaleString('en-US');

    const run = (el) => {
      const target = Number(el.dataset.count);
      const begin = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - begin) / 1800);
        el.textContent = format(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        // Start together with the item's AOS fade
        const aosParent = entry.target.closest('[data-aos-delay]');
        const delay = aosParent ? Number(aosParent.dataset.aosDelay) : 0;
        window.setTimeout(() => run(entry.target), delay);
      });
    }, { threshold: 0.6 });

    counters.forEach((el) => {
      const finalValue = document.createElement('span');
      finalValue.className = 'visually-hidden';
      finalValue.textContent = el.textContent;
      el.after(finalValue);
      el.setAttribute('aria-hidden', 'true');
      el.textContent = format(0);
      countObserver.observe(el);
    });
  }

  // Vimeo video that plays in place: the player replaces the poster on click
  const playButton = document.querySelector('.video-play');
  if (playButton) {
    // Accepts vimeo.com/ID, vimeo.com/ID/HASH and player.vimeo.com/video/ID?h=HASH
    const playerUrl = (link) => {
      const match = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i);
      if (!match) return '';
      const params = new URLSearchParams({ autoplay: 1, dnt: 1, playsinline: 1 });
      const hash = match[2] || (link.match(/[?&]h=([0-9a-f]+)/i) || [])[1];
      if (hash) params.set('h', hash);
      return `https://player.vimeo.com/video/${match[1]}?${params}`;
    };

    const src = playerUrl(playButton.dataset.video || '');
    playButton.hidden = !src;
    playButton.addEventListener('click', () => {
      const player = document.createElement('iframe');
      player.src = src;
      player.title = 'ACG armored glass demonstration';
      player.allow = 'autoplay; fullscreen; picture-in-picture';
      player.allowFullscreen = true;
      playButton.parentElement.replaceChildren(player);
      player.focus();
    });
  }

  // Media posts: all four fit from 1200px, so the slider only moves below that
  const mediaEl = document.querySelector('[data-media-slider]');
  if (mediaEl && window.Swiper) {
    new Swiper(mediaEl, {
      slidesPerView: 'auto',
      spaceBetween: 16,
      watchOverflow: true,
      breakpoints: { 1200: { slidesPerView: 4, spaceBetween: 24 } }
    });
  }

  // Gallery slider
  const galleryEl = document.querySelector('[data-gallery-slider]');
  if (galleryEl && window.Swiper) {
    new Swiper(galleryEl, {
      rewind: true,
      speed: reducedMotion ? 0 : 700,
      spaceBetween: 24,
      navigation: {
        prevEl: document.querySelector('[data-gallery-prev]'),
        nextEl: document.querySelector('[data-gallery-next]')
      }
    });
  }

  const form = document.querySelector('[data-quote-form]');
  if (form) {
    document.querySelectorAll('[data-package]').forEach((link) => {
      link.addEventListener('click', () => {
        form.elements.package.value = link.dataset.package;
      });
    });

    // Replace once the form endpoint is available
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.querySelector('[data-quote-status]').textContent =
        'Online requests are not active yet. Please email sales@armoredcyberglass.com or call (417) 214-2499.';
    });
  }
})();
