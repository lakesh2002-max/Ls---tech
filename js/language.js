/**
 * LS Tech Website — i18n Translation Engine
 * =========================================
 */
const i18n = (() => {
  const STORAGE_KEY = 'lstech_lang';
  let currentLang = 'hi';

  function getTranslationsMap() {
    return {
      hi: typeof TRANSLATIONS_HI !== 'undefined' ? TRANSLATIONS_HI : {},
      en: typeof TRANSLATIONS_EN !== 'undefined' ? TRANSLATIONS_EN : {}
    };
  }

  function getVal(lang, keyPath) {
    const keys = keyPath.split('.');
    const map = getTranslationsMap();
    let obj = map[lang];
    for (const k of keys) { 
      if (obj == null) return null; 
      obj = obj[k]; 
    }
    return obj ?? null;
  }

  function t(keyPath) {
    return getVal(currentLang, keyPath) ?? getVal('hi', keyPath) ?? keyPath;
  }

  function applyAll() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = getVal(currentLang, el.getAttribute('data-i18n'));
      if (val !== null) el.textContent = val;
    });
    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const val = getVal(currentLang, el.getAttribute('data-i18n-placeholder'));
      if (val !== null) el.setAttribute('placeholder', val);
    });
    
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const val = getVal(currentLang, el.getAttribute('data-i18n-title'));
      if (val !== null) el.setAttribute('title', val);
    });

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', 'ltr');

    const seoTitle = getVal(currentLang, 'seo.title');
    const seoDesc  = getVal(currentLang, 'seo.description');
    if (seoTitle) document.title = seoTitle;
    if (seoDesc) {
      const m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute('content', seoDesc);
    }

    document.body.style.fontFamily = currentLang === 'hi'
      ? "'Hind','Inter',sans-serif" : "'Inter','Hind',sans-serif";

    const langSelect = document.getElementById('settingLangSelect');
    if (langSelect) langSelect.value = currentLang;

    updateSwitcherUI();
  }

  function updateSwitcherUI() {
    const flagEl = document.getElementById('langFlag');
    const textEl = document.getElementById('langText');
    if (!flagEl || !textEl) return;
    if (currentLang === 'hi') { 
      flagEl.textContent = '🇺🇸'; 
      textEl.textContent = 'English'; 
    } else { 
      flagEl.textContent = '🇮🇳'; 
      textEl.textContent = 'हिन्दी'; 
    }
  }

  function switchLang(lang) {
    const map = getTranslationsMap();
    if (!map[lang]) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyAll();
    
    // Re-render all dynamic components
    if (typeof renderVideos === 'function') renderVideos();
    if (typeof renderProjects === 'function') renderProjects();
    if (typeof renderBlogs === 'function') renderBlogs();
    if (typeof renderPrompts === 'function') renderPrompts();
    if (typeof renderDownloads === 'function') renderDownloads();
    if (typeof updateDashboardStats === 'function') updateDashboardStats();
    if (typeof updateFeaturedVisuals === 'function') updateFeaturedVisuals();
  }

  function toggle() { 
    switchLang(currentLang === 'hi' ? 'en' : 'hi'); 
  }

  function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const browser = (navigator.language || 'en').startsWith('hi') ? 'hi' : 'en';
    currentLang = saved || browser;
    applyAll();
  }

  return { init, t, toggle, switchLang, current: () => currentLang };
})();
