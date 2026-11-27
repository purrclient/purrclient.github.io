(() => {
  'use strict';

  const root = document.documentElement;

  // Theme switcher — same two buttons as the original header.
  const themeButtons = [...document.querySelectorAll('[class*="headerTheme_"]')];
  themeButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const dark = index === 1;
      root.classList.toggle('dark', dark);
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (_) { /* no storage */ }
      themeButtons.forEach((b, i) => b.classList.toggle('_active_1miz3_124', i === index));
    });
  });

  // Mobile navigation.
  const menu = document.querySelector('[class*="headerMenu_"]');
  const nav = document.querySelector('[class*="headerNavigation_"]');
  if (menu && nav) {
    menu.addEventListener('click', () => nav.classList.toggle('purr-nav-open'));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) nav.classList.remove('purr-nav-open');
    });
  }

  // Pricing tabs.
  const tabs = [...document.querySelectorAll('[class*="homePricingTab_"]')];
  const panels = ['plan-standard', 'plan-addons', 'plan-youtube']
    .map((id) => document.getElementById(id));
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      if (tab.disabled) return;
      tabs.forEach((t, i) => {
        t.setAttribute('aria-pressed', String(i === index));
        t.classList.toggle('_active_1miz3_124', i === index);
      });
      panels.forEach((panel, i) => {
        if (panel) panel.hidden = i !== index;
      });
    });
  });

  // Scroll to top.
  const topButton = document.querySelector('[class*="homeScrollTop_"]');
  if (topButton) {
    topButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Local time in the support card.
  const clock = document.getElementById('purr-clock');
  const tickClock = () => {
    if (!clock) return;
    clock.textContent = new Date().toLocaleTimeString('ru-RU', {
      hour: '2-digit', minute: '2-digit'
    });
  };
  tickClock();
  setInterval(tickClock, 30000);

  // Light snowfall over the hero.
  const canvas = document.querySelector('canvas[class*="snow_"]');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let flakes = [];
    let lastWidth = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      lastWidth = rect.width;
      flakes = Array.from({ length: Math.min(90, Math.floor(rect.width / 14)) }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        r: 1 + Math.random() * 2.2,
        speed: 0.2 + Math.random() * 0.55,
        drift: -0.25 + Math.random() * 0.5
      }));
    };

    const draw = () => {
      const height = canvas.height / Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, lastWidth, height);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (const flake of flakes) {
        flake.y += flake.speed;
        flake.x += flake.drift;
        if (flake.y > height) flake.y = -4;
        if (flake.x < 0) flake.x = lastWidth;
        if (flake.x > lastWidth) flake.x = 0;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }
})();
