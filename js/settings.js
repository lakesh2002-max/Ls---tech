/**
 * LS Tech Website — Custom Settings Controllers
 * =============================================
 */
const SiteSettings = (() => {
  const FONT_SIZE_KEY = 'lstech_fontsize';
  const ANIMATIONS_KEY = 'lstech_animations';

  function applyFontSize(size) {
    const root = document.documentElement;
    root.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');
    if (size !== 'medium') {
      root.classList.add(`font-size-${size}`);
    }
    localStorage.setItem(FONT_SIZE_KEY, size);
    const select = document.getElementById('settingFontSelect');
    if (select) select.value = size;
  }

  function applyAnimations(enabled) {
    const root = document.documentElement;
    root.classList.toggle('no-animations', !enabled);
    localStorage.setItem(ANIMATIONS_KEY, enabled ? 'true' : 'false');
    const toggle = document.getElementById('settingAnimToggle');
    if (toggle) toggle.checked = enabled;
  }

  function init() {
    // Initialize Theme
    if (typeof initTheme === 'function') initTheme();

    // Initialize Font Size
    const savedSize = localStorage.getItem(FONT_SIZE_KEY) || 'medium';
    applyFontSize(savedSize);

    // Initialize Animations
    const savedAnim = localStorage.getItem(ANIMATIONS_KEY) !== 'false';
    applyAnimations(savedAnim);

    // Bind UI elements
    const overlay = document.getElementById('settingsOverlay');
    const trigger = document.getElementById('settingsTrigger');
    const closeBtn = document.getElementById('settingsClose');

    if (trigger && overlay) {
      trigger.addEventListener('click', () => {
        overlay.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    }

    if (closeBtn && overlay) {
      closeBtn.addEventListener('click', () => {
        overlay.hidden = true;
        document.body.style.overflow = '';
      });
    }

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.hidden = true;
          document.body.style.overflow = '';
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !overlay.hidden) {
          overlay.hidden = true;
          document.body.style.overflow = '';
        }
      });
    }

    // Bind Select Options
    const langSelect = document.getElementById('settingLangSelect');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        i18n.switchLang(e.target.value);
      });
    }

    const fontSelect = document.getElementById('settingFontSelect');
    if (fontSelect) {
      fontSelect.addEventListener('change', (e) => {
        applyFontSize(e.target.value);
      });
    }

    const animToggle = document.getElementById('settingAnimToggle');
    if (animToggle) {
      animToggle.addEventListener('change', (e) => {
        applyAnimations(e.target.checked);
      });
    }

    // Bind Theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-theme-opt');
        if (typeof applyTheme === 'function') applyTheme(selected);
      });
    });
  }

  return { init, applyFontSize, applyAnimations };
})();

window.SiteSettings = SiteSettings;
