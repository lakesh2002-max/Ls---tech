/**
 * LS Tech Website — Downloads Catalog Renders and Tracker
 * ========================================================
 */

function getDownloadCounts() {
  try { return JSON.parse(localStorage.getItem('lstech_downloads_count') || '{}'); }
  catch { return {}; }
}

function trackDownloadClick(id) {
  const counts = getDownloadCounts();
  counts[id] = (counts[id] || 0) + 1;
  localStorage.setItem('lstech_downloads_count', JSON.stringify(counts));
  setTimeout(() => renderDownloads(), 100);
}

function renderDownloads() {
  const grid = document.getElementById('downloadsGrid');
  if (!grid) return;

  const lang = i18n.current();
  const dls  = typeof DOWNLOADS_DATA !== 'undefined' ? DOWNLOADS_DATA : [];
  const counts = getDownloadCounts();

  if (dls.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:var(--sp-8); color:var(--color-gray-dim);">No downloads available.</div>`;
    return;
  }

  grid.innerHTML = dls.map(d => {
    const title = lang === 'hi' ? d.titleHi : d.titleEn;
    const desc  = lang === 'hi' ? d.descHi : d.descEn;
    const btnLbl = i18n.t('downloads.downloadBtn');
    
    const version = d.version || 'v1.0.0';
    const updatedDate = d.updatedDate || '2026-07-20';
    const dlCount = counts[d.id] || 0;

    return `
      <div class="project-card reveal" style="background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-xl); padding:var(--sp-5); display:flex; flex-direction:column; gap:var(--sp-3);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:10px; color:var(--color-blue-light); border:1px solid var(--color-blue); padding:1px 6px; border-radius:3px; font-weight:700;">${d.fileType}</span>
          <span style="font-size:11px; color:var(--color-gray-dim);">${d.fileSize}</span>
        </div>
        <h4 style="color:var(--color-white); font-weight:700; font-size:var(--text-base);">${title}</h4>
        
        <div style="display:flex; gap:10px; font-size:10px; color:var(--color-gray-dim); margin-top:-5px;">
          <span>📦 ${lang === 'hi' ? 'वर्जन:' : 'Ver:'} <strong>${version}</strong></span>
          <span>📅 ${lang === 'hi' ? 'अपडेट:' : 'Updated:'} <strong>${updatedDate}</strong></span>
          <span>⬇️ ${lang === 'hi' ? 'डाउनलोड:' : 'DLs:'} <strong>${dlCount}</strong></span>
        </div>

        <p style="font-size:var(--text-sm); color:var(--color-gray); flex:1; line-height:1.5; margin-top:5px;">${desc}</p>
        <a href="${d.url}" onclick="trackDownloadClick('${d.id}')" class="btn btn--sm btn--primary" style="text-align:center; text-decoration:none; display:block;">⬇️ ${btnLbl}</a>
      </div>
    `;
  }).join('');

  if (typeof observeReveals === 'function') observeReveals();
}

// Expose globally
window.trackDownloadClick = trackDownloadClick;
window.renderDownloads = renderDownloads;
