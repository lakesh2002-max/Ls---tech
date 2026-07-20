/**
 * LS Tech Website — YouTube Videos Components and Modals
 * ======================================================
 */

let activeVideoCategory = 'all';

function renderVideos() {
  const grid = document.getElementById('videosGrid');
  if (!grid) return;
  const lang = i18n.current();

  let videos = (typeof VIDEOS_DATA !== 'undefined') ? VIDEOS_DATA : [];
  if (activeVideoCategory !== 'all') {
    videos = videos.filter(v => {
      const cat = v.category.toLowerCase();
      if (activeVideoCategory === 'kids') return cat.includes('kids');
      if (activeVideoCategory === 'learning') return cat.includes('learning');
      return cat === activeVideoCategory.toLowerCase();
    });
  }

  grid.innerHTML = videos.map(video => {
    const title = lang === 'hi' ? video.titleHi : video.titleEn;
    const desc  = lang === 'hi' ? video.descriptionHi : video.descriptionEn;
    const cat   = i18n.t(`videos.category_${video.category}`) || video.category;
    
    const isPublished = video.status === 'published' && video.videoId && video.videoId.trim() !== '';
    
    const statusText = lang === 'hi' ? 'जल्द ही आ रहा है' : 'Coming Soon';
    const watchBtnText = isPublished ? i18n.t('videos.watchBtn') : statusText;

    const localPlaceholder = './assets/images/youtube/video-placeholder.png';
    const localSvgPlaceholder = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><rect width='640' height='360' fill='%23081426'/><rect width='600' height='320' x='20' y='20' rx='10' ry='10' fill='%23111c30' stroke='%231e293b' stroke-width='2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%2338bdf8' font-size='24' font-family='Outfit, sans-serif' font-weight='bold'>📺 LS Tech</text><text x='50%' y='65%' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-size='14' font-family='sans-serif'>Coming Soon / जल्द आ रहा है</text></svg>`;

    const youtubeUrl = isPublished ? `https://www.youtube.com/watch?v=${video.videoId}` : '#';
    const thumbnailUrl = isPublished ? `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg` : localPlaceholder;

    const comingSoonBadge = !isPublished
      ? `<span class="badge badge--warning" style="margin-left: 8px; background: rgba(245,158,11,0.15); color: #fbbf24; border: 1px solid rgba(245,158,11,0.3); font-size: 10px; padding: 2px 6px; border-radius: 4px;">${statusText}</span>`
      : '';

    if (isPublished) {
      return `
        <a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer" class="video-card reveal" id="${video.id}" style="text-decoration:none; display:block; color:inherit;">
          <div class="video-card__thumb" style="position:relative; display:block; overflow:hidden;">
            <img
              src="${thumbnailUrl}"
              alt="${title}"
              loading="lazy"
              style="width:100%; aspect-ratio:16/9; object-fit:cover; display:block;"
              onerror="this.src='${localSvgPlaceholder}'; this.onerror=null;"
            />
            <div class="video-card__play" aria-hidden="true">
              <div class="video-card__play-btn">▶</div>
            </div>
          </div>
          <div class="video-card__body">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--sp-2);">
              <span class="video-card__category" style="margin-bottom:0;">${cat}</span>
            </div>
            <h3 class="video-card__title">${title}</h3>
            <p class="video-card__desc">${desc}</p>
            <div class="btn btn--youtube btn--sm video-card__btn" style="text-align:center; display:inline-block; width:100%;">${watchBtnText}</div>
          </div>
        </a>
      `;
    } else {
      return `
        <div class="video-card reveal" id="${video.id}" style="cursor:default;">
          <div class="video-card__thumb" style="position:relative; display:block; overflow:hidden;">
            <img
              src="${thumbnailUrl}"
              alt="${title}"
              loading="lazy"
              style="width:100%; aspect-ratio:16/9; object-fit:cover; display:block;"
              onerror="this.src='${localSvgPlaceholder}'; this.onerror=null;"
            />
          </div>
          <div class="video-card__body">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--sp-2);">
              <span class="video-card__category" style="margin-bottom:0;">${cat}</span>
              ${comingSoonBadge}
            </div>
            <h3 class="video-card__title">${title}</h3>
            <p class="video-card__desc">${desc}</p>
            <button
              class="btn btn--outline btn--sm video-card__btn"
              style="border-color: var(--color-border); color: var(--color-gray-dim); cursor: not-allowed; width:100%;"
              disabled
            >${watchBtnText}</button>
          </div>
        </div>
      `;
    }
  }).join('');

  if (typeof observeReveals === 'function') observeReveals();
}

function openVideoModal(videoId, title) {
  // Suppress local modal opening as cards navigate directly to YouTube per instructions.
  // Kept here strictly for code compatibility.
  if (!videoId) return;
  window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
}

function closeVideoModal() {
  const modal  = document.getElementById('videoModal');
  if (modal) modal.hidden = true;
  document.body.style.overflow = '';
}

function initVideoModal() {
  // Empty stub to maintain compatibility with DOMContentLoaded listener calls in main.js
}

function initVideoFilters() {
  const btns = document.querySelectorAll('.video-filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('btn--primary', 'active'));
      btns.forEach(b => b.classList.add('btn--outline'));

      btn.classList.add('btn--primary', 'active');
      btn.classList.remove('btn--outline');

      activeVideoCategory = btn.getAttribute('data-video-cat');
      renderVideos();
    });
  });
}

// Expose globally
window.renderVideos = renderVideos;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
window.initVideoModal = initVideoModal;
window.initVideoFilters = initVideoFilters;
