/**
 * LS Tech Website — Search Engine
 * ================================
 * Live search covering Blogs, Videos, and Projects.
 */

'use strict';

const SiteSearch = (() => {
  let searchInput, searchResults, searchOverlay;

  function init() {
    searchOverlay = document.getElementById('searchOverlay');
    searchInput   = document.getElementById('searchInput');
    searchResults = document.getElementById('searchResults');

    if (!searchOverlay || !searchInput || !searchResults) return;

    // Toggle search modal/overlay
    const searchTriggers = document.querySelectorAll('.search-trigger');
    const searchClose    = document.getElementById('searchClose');

    searchTriggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSearch();
      });
    });

    if (searchClose) {
      searchClose.addEventListener('click', closeSearch);
    }

    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !searchOverlay.hidden) closeSearch();
      // Ctrl+K to search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
      }
    });

    // Listen to typing
    searchInput.addEventListener('input', performSearch);
  }

  function openSearch() {
    searchOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    searchInput.value = '';
    searchResults.innerHTML = `<div class="search__tip">${i18n.t('search.typeTip') || 'Type to start searching...'}</div>`;
    setTimeout(() => searchInput.focus(), 100);
  }

  function closeSearch() {
    searchOverlay.hidden = true;
    document.body.style.overflow = '';
  }

  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = `<div class="search__tip">${i18n.t('search.typeTip') || 'Type to start searching...'}</div>`;
      return;
    }

    const lang = i18n.current();
    const results = [];

    // 1. Search Videos
    SITE_CONFIG.videos.forEach(v => {
      const title = (lang === 'hi' ? v.titleHi : v.titleEn).toLowerCase();
      const desc  = (lang === 'hi' ? v.descHi : v.descEn).toLowerCase();
      if (title.includes(query) || desc.includes(query)) {
        results.push({
          type: 'video',
          id: v.videoId,
          title: lang === 'hi' ? v.titleHi : v.titleEn,
          desc: lang === 'hi' ? v.descHi : v.descEn,
          category: i18n.t(`videos.category_${v.category}`) || v.category,
          action: `window.openVideoModal('${v.videoId}', '${(lang === 'hi' ? v.titleHi : v.titleEn).replace(/'/g, "\\'")}')`
        });
      }
    });

    // 2. Search Projects
    SITE_CONFIG.projects.forEach(p => {
      const title = (lang === 'hi' ? p.titleHi : p.titleEn).toLowerCase();
      const desc  = (lang === 'hi' ? p.descHi : p.descEn).toLowerCase();
      if (title.includes(query) || desc.includes(query)) {
        results.push({
          type: 'project',
          id: p.id,
          title: lang === 'hi' ? p.titleHi : p.titleEn,
          desc: lang === 'hi' ? p.descHi : p.descEn,
          category: p.tags.join(', '),
          action: p.link ? `window.open('${p.link}', '_blank')` : `document.getElementById('${p.id}').scrollIntoView({behavior:'smooth'}); SiteSearch.close();`
        });
      }
    });

    // 3. Search Blogs
    const blogs = (typeof BLOG_POSTS !== 'undefined' ? BLOG_POSTS : []);
    const localBlogs = [];
    try {
      const local = JSON.parse(localStorage.getItem('lstech_local_blogs') || '[]');
      localBlogs.push(...local);
    } catch {}
    const allBlogs = [...localBlogs, ...blogs].filter(b => b.published !== false);

    allBlogs.forEach(b => {
      const title   = (lang === 'hi' ? (b.titleHi || b.titleEn) : (b.titleEn || b.titleHi)).toLowerCase();
      const content = (lang === 'hi' ? (b.contentHi || b.contentEn) : (b.contentEn || b.contentHi)).toLowerCase();
      const excerpt = (lang === 'hi' ? (b.excerptHi || b.excerptEn) : (b.excerptEn || b.excerptHi)).toLowerCase();

      if (title.includes(query) || content.includes(query) || excerpt.includes(query)) {
        results.push({
          type: 'blog',
          id: b.id,
          title: lang === 'hi' ? (b.titleHi || b.titleEn) : (b.titleEn || b.titleHi),
          desc: lang === 'hi' ? (b.excerptHi || b.excerptEn) : (b.excerptEn || b.excerptHi),
          category: i18n.t(`blog.category_${b.category}`) || b.category,
          action: `window.openBlogPost('${b.id}'); SiteSearch.close();`
        });
      }
    });

    renderResults(results);
  }

  function renderResults(results) {
    if (results.length === 0) {
      searchResults.innerHTML = `<div class="search__empty">${i18n.t('search.noResults') || 'No matches found.'}</div>`;
      return;
    }

    const typeIcons = {
      video: '▶ Video',
      project: '🛠️ Project',
      blog: '📝 Blog'
    };

    searchResults.innerHTML = results.map(r => `
      <div class="search-result-item" onclick="${r.action}">
        <div class="search-result-item__header">
          <span class="search-result-item__badge search-result-item__badge--${r.type}">${typeIcons[r.type]}</span>
          <span class="search-result-item__category">${r.category}</span>
        </div>
        <h4 class="search-result-item__title">${r.title}</h4>
        <p class="search-result-item__desc">${r.desc}</p>
      </div>
    `).join('');
  }

  return { init, open: openSearch, close: closeSearch };
})();
