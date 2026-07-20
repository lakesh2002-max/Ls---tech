/**
 * LS Tech Website — Dashboard Stats Calculations and QRs
 * ======================================================
 */

function updateDashboardStats() {
  const statBlogs = document.getElementById('statBlogs');
  const statProjects = document.getElementById('statProjects');
  const statVideos = document.getElementById('statVideos');
  const dbVer = document.getElementById('dashboardVersion');
  const dbUpd = document.getElementById('dashboardUpdated');

  if (typeof SITE_CONFIG !== 'undefined') {
    if (dbVer) dbVer.textContent = SITE_CONFIG.version || '3.0.0';
    if (dbUpd) dbUpd.textContent = SITE_CONFIG.lastUpdated || '2026-07-20';
  }

  // Calculate numbers
  if (statBlogs) {
    if (typeof getAllBlogPosts === 'function') {
      statBlogs.textContent = getAllBlogPosts().length;
    }
  }

  if (statProjects) {
    const projectsList = (typeof PROJECTS_DATA !== 'undefined') ? PROJECTS_DATA : [];
    statProjects.textContent = projectsList.length;
  }

  if (statVideos) {
    const videosList = (typeof VIDEOS_DATA !== 'undefined') ? VIDEOS_DATA : [];
    statVideos.textContent = videosList.length;
  }
}

function updateFeaturedVisuals() {
  const fvTitle = document.getElementById('featuredVideoTitle');
  const fvCard  = document.getElementById('featuredVideoCard');
  if (!fvTitle && !fvCard) return;

  const lang = typeof i18n !== 'undefined' ? i18n.current() : 'hi';
  const cfg  = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : null;
  if (cfg) {
    const videosList = (typeof VIDEOS_DATA !== 'undefined') ? VIDEOS_DATA : [];
    const video = videosList.find(v => v.videoId === cfg.featuredVideoId || v.id === cfg.featuredVideoId);
    if (video) {
      if (fvTitle) fvTitle.textContent = lang === 'hi' ? video.titleHi : video.titleEn;
      if (fvCard) {
        fvCard.onclick = () => {
          if (typeof openVideoModal === 'function') {
            openVideoModal(video.videoId, lang === 'hi' ? video.titleHi : video.titleEn);
          }
        };
      }
    }
  }
}

// Expose globally
window.updateDashboardStats = updateDashboardStats;
window.updateFeaturedVisuals = updateFeaturedVisuals;
