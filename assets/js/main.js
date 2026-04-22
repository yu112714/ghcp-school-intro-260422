const SCROLL_THRESHOLD = 24;

function initHeaderShrink() {
  const header = document.querySelector('.site-header');
  if (!header) {
    return;
  }

  let ticking = false;

  const update = () => {
    header.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}

function initMenuToggle() {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.global-nav');
  if (!header || !button || !nav) {
    return;
  }

  const closeMenu = () => {
    header.classList.remove('menu-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'メニューを開く');
  };

  const openMenu = () => {
    header.classList.add('menu-open');
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'メニューを閉じる');
  };

  button.addEventListener('click', () => {
    const isOpen = header.classList.contains('menu-open');
    if (isOpen) {
      closeMenu();
      return;
    }
    openMenu();
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      button.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}

function initReducedMotion() {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');

  const sync = () => {
    if (media.matches) {
      root.setAttribute('data-motion', 'reduce');
      return;
    }
    root.removeAttribute('data-motion');
  };

  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', sync);
  } else {
    media.addListener(sync);
  }

  sync();

  return media.matches;
}

function initSmoothScroll(reduceMotion) {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') {
        return;
      }

      const target = document.querySelector(href);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      history.replaceState(null, '', href);
    });
  });
}

function init() {
  const reduceMotion = initReducedMotion();
  initHeaderShrink();
  initMenuToggle();
  initSmoothScroll(reduceMotion);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
