/**
 * LS Tech Website — Color Theme Logic (Light / Dark Mode)
 * ========================================================
 */

const THEME_KEY = 'lstech_theme';

function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);

  // Update theme option button states in Settings menu
  document.querySelectorAll('.theme-btn').forEach(btn => {
    const isTarget = btn.getAttribute('data-theme-opt') === theme;
    btn.classList.toggle('active', isTarget);
  });
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preference = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  const activeTheme = saved || preference || 'dark';
  applyTheme(activeTheme);
}

// Expose functions globally for setting triggers
window.applyTheme = applyTheme;
window.initTheme = initTheme;
