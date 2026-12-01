/* ==========================================================================
   BEAMMODS VISUAL POLISH, TYPOGRAPHY, DEPTH & MOTION SYSTEM
   ========================================================================== */
:root {
  --surface-elevated: rgba(14, 15, 28, 0.72);
  --hairline: rgba(255, 255, 255, 0.09);
  --hairline-strong: rgba(255, 255, 255, 0.16);
  --shadow-elevation-sm: 0 10px 30px -10px rgba(0, 0, 0, 0.45), 0 1px 0 0 rgba(255, 255, 255, 0.05) inset;
  --shadow-elevation-md: 0 20px 45px -15px rgba(0, 0, 0, 0.6), 0 8px 24px -10px var(--accent-glow-soft), 0 1px 0 0 rgba(255, 255, 255, 0.07) inset;
  --shadow-elevation-lg: 0 30px 70px -18px rgba(0, 0, 0, 0.78), 0 14px 36px -12px var(--accent-glow);
}

body {
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  letter-spacing: -0.005em;
  line-height: 1.65;
}

h1, h2, h3, .font-display {
  font-family: 'Space Grotesk', 'Plus Jakarta Sans', sans-serif;
  letter-spacing: -0.03em;
}
h1 { letter-spacing: -0.035em; line-height: 1.06; }
h2 { letter-spacing: -0.025em; line-height: 1.15; }

.bg-dot-matrix {
  background-image:
    radial-gradient(rgba(255, 255, 255, 0.085) 1px, transparent 1px),
    radial-gradient(rgba(var(--particle-rgb), 0.12) 1px, transparent 1px);
  background-size: 28px 28px, 56px 56px;
  background-position: 0 0, 14px 14px;
}

.bg-noise-overlay::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  opacity: 0.028;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.hero-radial-aura {
  background:
    radial-gradient(62% 52% at 50% 0%, var(--accent-glow-soft) 0%, transparent 72%),
    radial-gradient(38% 36% at 18% 22%, rgba(56, 189, 248, 0.09) 0%, transparent 70%),
    radial-gradient(40% 38% at 84% 18%, rgba(244, 63, 94, 0.09) 0%, transparent 70%);
}

.nav-blur {
  background: rgba(5, 6, 12, 0.76) !important;
  backdrop-filter: blur(14px) saturate(150%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(150%) !important;
  border-bottom: 1px solid var(--hairline) !important;
  box-shadow: 0 12px 32px -16px rgba(0, 0, 0, 0.7);
}

.glass-card-elevated {
  background: var(--surface-elevated);
  backdrop-filter: blur(14px) saturate(135%);
  -webkit-backdrop-filter: blur(14px) saturate(135%);
  border: 1px solid var(--hairline);
  box-shadow: var(--shadow-elevation-sm);
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.28s ease,
              box-shadow 0.28s ease,
              background-color 0.28s ease;
}

.glass-card-elevated:hover {
  transform: translateY(-3px);
  border-color: var(--accent-border);
  box-shadow: var(--shadow-elevation-md);
}

.btn-lift {
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.22s ease,
              border-color 0.22s ease,
              background-color 0.22s ease;
}
.btn-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px -8px var(--accent-glow);
}
.btn-lift:active {
  transform: translateY(0) scale(0.985);
}

.nav-link-underline {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.nav-link-underline::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 100%;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent-light), var(--accent));
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1);
}
.nav-link-underline:hover::after,
.nav-link-underline[aria-current="page"]::after {
  transform: scaleX(1);
}

.hairline-divider {
  height: 1px;
  width: 100%;
  background: linear-gradient(90deg, transparent 0%, var(--hairline) 20%, var(--hairline-strong) 50%, var(--hairline) 80%, transparent 100%);
}

.section-breathe {
  padding-top: clamp(4.5rem, 8vw, 7rem);
  padding-bottom: clamp(4.5rem, 8vw, 7rem);
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.35rem;
}
.bento-tile {
  padding: 1.75rem;
  border-radius: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.bento-2x2 { grid-column: span 2; grid-row: span 2; }
.bento-2x1 { grid-column: span 2; }
.bento-1x1 { grid-column: span 1; }

@media (max-width: 1024px) {
  .bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .bento-grid { grid-template-columns: 1fr; }
  .bento-2x2, .bento-2x1, .bento-1x1 { grid-column: span 1; grid-row: span 1; }
}

.reveal-up {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}
.reveal-up.is-revealed {
  opacity: 1;
  transform: translateY(0);
}

.marquee-viewport {
  position: relative;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.marquee-track {
  display: flex;
  width: max-content;
  gap: 1.25rem;
  animation: beamMarquee 34s linear infinite;
}
.marquee-viewport:hover .marquee-track {
  animation-play-state: paused;
}
@keyframes beamMarquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.shimmer-card {
  border-radius: 1.25rem;
  border: 1px solid var(--hairline);
  background: rgba(14, 15, 28, 0.6);
  overflow: hidden;
}
.shimmer-line, .shimmer-media {
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
}
.shimmer-line::after, .shimmer-media::after {
  content: "";
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.09), transparent);
  animation: beamShimmer 1.4s ease-in-out infinite;
}
@keyframes beamShimmer {
  100% { transform: translateX(100%); }
}
Standalone beammods-polish.js: 


upgraded/beammods-polish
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
