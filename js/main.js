// FocusNest — page interactions
'use strict';

const DESKTOP_QUERY = '(min-width: 768px)';

/**
 * Responsive navbar: hamburger toggle on mobile.
 * Closes on link click, on Escape and when the screen grows to desktop size.
 * Also adds a shadow to the header once the page is scrolled.
 */
function initNav() {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!header || !toggle || !menu) return;

  const setOpen = (open) => {
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => body.classList.contains('nav-open');

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // Keyboard users: close the menu once focus leaves it (and the toggle),
  // so a focused element is never hidden underneath the open panel.
  document.addEventListener('focusin', (event) => {
    if (isOpen() && !menu.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  const desktop = window.matchMedia(DESKTOP_QUERY);
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * Fade-up sections as they scroll into view.
 * Skipped (everything shown at once) when the user prefers reduced motion
 * or the browser has no IntersectionObserver.
 */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
});
