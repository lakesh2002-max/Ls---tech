/**
 * LS Tech Website — Projects Card Renders and Popups
 * ==================================================
 */

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const lang = i18n.current();
  const EMOJIS = { proj1:'📱', proj2:'🌐', proj3:'👶', proj4:'🤖', proj5:'💼' };

  const projects = (typeof PROJECTS_DATA !== 'undefined') ? PROJECTS_DATA : [];

  grid.innerHTML = projects.map(proj => {
    const title     = lang === 'hi' ? proj.titleHi  : proj.titleEn;
    const desc      = lang === 'hi' ? proj.descHi   : proj.descEn;
    const status    = lang === 'hi' ? proj.statusHi : proj.statusEn;
    const viewBtn   = i18n.t('projects.viewBtn');
    const statusLbl = i18n.t('projects.statusLabel');
    const techLbl   = i18n.t('projects.techLabel');

    const thumb = proj.image
      ? `<img src="${proj.image}" alt="${title}" loading="lazy" />`
      : `<span aria-hidden="true">${EMOJIS[proj.id] || '🛠️'}</span>`;
    const tags = proj.tags.map(t => `<span class="tag" style="cursor:pointer;" onclick="event.stopPropagation(); filterProjectsByTag('${t}')">${t}</span>`).join('');
    const link = proj.link
      ? `<a href="${proj.link}" class="btn btn--outline btn--sm" target="_blank" rel="noopener noreferrer">${viewBtn} →</a>` : '';

    return `
      <article class="project-card reveal" id="${proj.id}" onclick="openProjectModal('${proj.id}')" style="cursor:pointer;" tabindex="0" onkeydown="if(event.key==='Enter')openProjectModal('${proj.id}')">
        <div class="project-card__thumb">${thumb}</div>
        <div class="project-card__body">
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__desc">${desc}</p>
          <div class="project-card__meta">
            <div><span class="project-card__label">${statusLbl}</span>
              <span class="project-card__status status--${proj.statusColor}">${status}</span></div>
            <div><span class="project-card__label">${techLbl}</span>
              <div class="project-card__tags">${tags}</div></div>
          </div>
        </div>
        ${link ? `<div class="project-card__footer" onclick="event.stopPropagation();">${link}</div>` : ''}
      </article>`;
  }).join('');

  if (typeof observeReveals === 'function') observeReveals();
}

function openProjectModal(projId) {
  const projects = (typeof PROJECTS_DATA !== 'undefined') ? PROJECTS_DATA : [];
  const proj = projects.find(p => p.id === projId);
  if (!proj) return;

  const lang = i18n.current();
  const title = lang === 'hi' ? proj.titleHi : proj.titleEn;
  const desc = lang === 'hi' ? proj.descHi : proj.descEn;
  const status = lang === 'hi' ? proj.statusHi : proj.statusEn;
  const statusColor = proj.statusColor || 'info';

  const timeline = lang === 'hi'
    ? (proj.timelineHi || "जनवरी 2026 - जारी")
    : (proj.timelineEn || "January 2026 - Ongoing");

  const challenges = lang === 'hi'
    ? (proj.challengesHi || "इस प्रोजेक्ट में सबसे बड़ी चुनौती बिना किसी paid backend के data को local browser environment में सुरक्षित रखना और offline support देना था।")
    : (proj.challengesEn || "The biggest challenge in this project was managing and persisting dataset states in the local browser offline environment without a paid backend database server.");

  const learnings = lang === 'hi'
    ? (proj.learningsHi || "मैंने सीखा कि Vanilla JavaScript, local storage APIs, और CSS Custom Properties (Variables) की मदद से dynamic apps और offline PWAs कैसे बनाई जाती हैं।")
    : (proj.learningsEn || "I learned how to construct fully dynamic offline application systems and responsive PWA frameworks using clean vanilla HTML, CSS and local caching APIs.");

  const modal = document.getElementById('projectModal');
  const titleEl = document.getElementById('projectModalTitle');
  const bodyEl = document.getElementById('projectModalBody');
  if (!modal || !bodyEl) return;

  if (titleEl) titleEl.textContent = title;

  // Screenshots panel layout
  const screenshotsHtml = `
    <div style="display:flex; gap:10px; overflow-x:auto; margin-bottom:var(--sp-5); padding-bottom:var(--sp-2); scrollbar-width:thin;">
      <div style="flex:0 0 100%; height:180px; background:linear-gradient(135deg, #1e3a8a, #3b82f6); border-radius:var(--radius-md); display:flex; align-items:center; justify-content:center; color:#fff; font-size:13px; font-weight:700;">🖼️ Screenshot 1 (Mobile View)</div>
      <div style="flex:0 0 100%; height:180px; background:linear-gradient(135deg, #111827, #374151); border-radius:var(--radius-md); display:flex; align-items:center; justify-content:center; color:#fff; font-size:13px; font-weight:700;">🖼️ Screenshot 2 (Tablet Interface)</div>
    </div>
  `;

  bodyEl.innerHTML = `
    ${screenshotsHtml}
    <p style="font-size:var(--text-base); color:var(--color-white); margin-bottom:var(--sp-4); line-height:1.6;">${desc}</p>
    
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--sp-4); margin-bottom:var(--sp-4); padding:var(--sp-3); background:rgba(255,255,255,0.02); border:1px solid var(--color-border); border-radius:var(--radius-md);">
      <div>
        <span style="font-size:10px; color:var(--color-gray-dim); text-transform:uppercase; display:block;">Timeline</span>
        <strong style="color:var(--color-white); font-size:13px;">${timeline}</strong>
      </div>
      <div>
        <span style="font-size:10px; color:var(--color-gray-dim); text-transform:uppercase; display:block;">Status</span>
        <span class="project-card__status status--${statusColor}" style="display:inline-block; margin-top:2px;">${status}</span>
      </div>
    </div>

    <div style="margin-bottom:var(--sp-4);">
      <h4 style="color:var(--color-white); font-weight:700; margin-bottom:var(--sp-1); font-size:14px;">🛠️ Technologies Used</h4>
      <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:5px;">
        ${proj.tags.map(t => `<span class="tag" style="cursor:pointer;" onclick="event.stopPropagation(); filterProjectsByTag('${t}'); closeProjectModal();">${t}</span>`).join('')}
      </div>
    </div>

    <div style="margin-bottom:var(--sp-4);">
      <h4 style="color:var(--color-white); font-weight:700; margin-bottom:var(--sp-1); font-size:14px;">🔥 Key Challenges</h4>
      <p style="font-size:13px; color:var(--color-gray); line-height:1.5;">${challenges}</p>
    </div>

    <div style="margin-bottom:var(--sp-5);">
      <h4 style="color:var(--color-white); font-weight:700; margin-bottom:var(--sp-1); font-size:14px;">💡 Key Learnings</h4>
      <p style="font-size:13px; color:var(--color-gray); line-height:1.5;">${learnings}</p>
    </div>

    ${proj.link ? `<a href="${proj.link}" class="btn btn--primary btn--full" target="_blank" rel="noopener noreferrer" style="text-align:center; text-decoration:none; display:block;">View Live Demo / Open Website</a>` : ''}
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
}

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('projectModalClose');
  if (!modal) return;

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeProjectModal();
  });
}

function filterProjectsByTag(tag) {
  const query = tag.toLowerCase();
  document.querySelectorAll('.project-card').forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(query) ? 'flex' : 'none';
  });
}

// Expose globally
window.renderProjects = renderProjects;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.initProjectModal = initProjectModal;
window.filterProjectsByTag = filterProjectsByTag;
