// 旋光魔方 · Prism Cube — 官网
// 无统计、无第三方脚本；这里只做主题切换和 SHA-256 复制。

(() => {
  'use strict';

  const root = document.documentElement;
  const THEME_KEY = 'prismcube.site.theme';

  const themeMeta = () => document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = next;
    const meta = themeMeta();
    if (meta) meta.setAttribute('content', next === 'light' ? '#f2f0eb' : '#0a0b0d');
    const btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      const label = next === 'light' ? '切换到深色模式' : '切换到浅色模式';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  }

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
    else applyTheme('dark');
  } catch {
    applyTheme('dark');
  }

  const toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* theme still applies for this page view */
      }
    });
  }

  // Copy SHA-256 (or any [data-copy-target]) without any external library.
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const target = document.querySelector(btn.getAttribute('data-copy'));
    if (!target) return;
    const original = btn.textContent;
    let timer = 0;
    btn.addEventListener('click', async () => {
      const text = target.textContent.trim();
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        // Fallback for browsers that block the async clipboard API.
        try {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          ok = document.execCommand('copy');
          area.remove();
        } catch {
          ok = false;
        }
      }
      btn.textContent = ok ? '已复制' : '复制失败，请手动选择';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });
})();
