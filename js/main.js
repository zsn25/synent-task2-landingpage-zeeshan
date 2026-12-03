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

document.addEventListener('DOMContentLoaded', () => {
  initNav();
});
