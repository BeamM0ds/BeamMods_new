(() => {
  document.body.classList.add('bg-noise-overlay');

  const revealTargets = document.querySelectorAll('section, .reveal-up, .bento-tile, article');
  revealTargets.forEach((el, i) => {
    if (!el.classList.contains('reveal-up')) el.classList.add('reveal-up');
    el.style.transitionDelay = `${Math.min((i % 4) * 65, 220)}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => observer.observe(el));

  document.querySelectorAll('nav a[href]').forEach((link) => {
    if (!link.querySelector('img')) link.classList.add('nav-link-underline');
  });
  document.querySelectorAll('button, a.btn-primary').forEach((btn) => {
    btn.classList.add('btn-lift');
  });

  const tabs = document.querySelectorAll('[data-testimonial-tab]');
  const panels = document.querySelectorAll('[data-testimonial-panel]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-testimonial-tab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('border-[var(--accent)]', active);
        t.classList.toggle('bg-white/10', active);
      });
      panels.forEach((p) => {
        p.classList.toggle('hidden', p.getAttribute('data-testimonial-panel') !== target);
      });
    });
  });

  window.renderBeamSkeletons = (containerId, count = 6) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = Array.from({ length: count })
      .map(
        () => `
        <div class="shimmer-card p-4 space-y-3.5">
          <div class="shimmer-media h-44 rounded-xl"></div>
          <div class="shimmer-line h-4 w-3/4 rounded-md"></div>
          <div class="shimmer-line h-3 w-1/2 rounded-md"></div>
          <div class="flex justify-between pt-2">
            <div class="shimmer-line h-6 w-20 rounded-full"></div>
            <div class="shimmer-line h-6 w-16 rounded-lg"></div>
          </div>
        </div>`
      )
      .join('');
  };
})();
