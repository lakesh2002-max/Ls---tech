/**
 * LS Tech Website — AI Prompt Library Components
 * ===============================================
 */

let activePromptCategory = 'all';
const FAV_PROMPTS_KEY = 'lstech_fav_prompts';

function getFavorites() {
  try { return JSON.parse(localStorage.getItem(FAV_PROMPTS_KEY) || '[]'); }
  catch { return []; }
}

function toggleFavorite(id) {
  let favs = getFavorites();
  if (favs.includes(id)) {
    favs = favs.filter(item => item !== id);
  } else {
    favs.push(id);
  }
  localStorage.setItem(FAV_PROMPTS_KEY, JSON.stringify(favs));
  renderPrompts();
}

function getPromptCopies() {
  try { return JSON.parse(localStorage.getItem('lstech_prompt_copies') || '{}'); }
  catch { return {}; }
}

function getPromptRecents() {
  try { return JSON.parse(localStorage.getItem('lstech_prompt_recents') || '[]'); }
  catch { return []; }
}

function renderPrompts() {
  const grid = document.getElementById('promptsGrid');
  if (!grid) return;

  const lang  = i18n.current();
  const favs  = getFavorites();
  const copies = getPromptCopies();
  const recents = getPromptRecents();
  const searchVal = document.getElementById('promptSearchInput')?.value.toLowerCase() || '';

  let prompts = typeof PROMPTS_DATA !== 'undefined' ? PROMPTS_DATA : [];

  // Filter Category
  if (activePromptCategory === 'fav') {
    prompts = prompts.filter(p => favs.includes(p.id));
  } else if (activePromptCategory !== 'all') {
    prompts = prompts.filter(p => p.category.toLowerCase() === activePromptCategory.toLowerCase());
  }

  // Filter Search Query
  if (searchVal) {
    prompts = prompts.filter(p => {
      const title = (lang === 'hi' ? p.titleHi : p.titleEn).toLowerCase();
      const prompt = (lang === 'hi' ? p.promptHi : p.promptEn).toLowerCase();
      const tags = p.tags.join(' ').toLowerCase();
      return title.includes(searchVal) || prompt.includes(searchVal) || tags.includes(searchVal);
    });
  }

  if (prompts.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:var(--sp-8); color:var(--color-gray-dim);">No prompts found.</div>`;
    return;
  }

  grid.innerHTML = prompts.map(p => {
    const title  = lang === 'hi' ? p.titleHi : p.titleEn;
    const prompt = lang === 'hi' ? p.promptHi : p.promptEn;
    const isFav  = favs.includes(p.id);
    const favStar = isFav ? '★' : '☆';
    const copyLbl = i18n.t('prompts.copyBtn');

    const isRecent = recents.includes(p.id);
    const copyCount = copies[p.id] || 0;
    
    const diff = p.id.startsWith('yt') || p.id.startsWith('web') ? (lang === 'hi' ? 'मध्यम' : 'Medium') : (p.id.startsWith('ai') ? (lang === 'hi' ? 'कठिन' : 'Hard') : (lang === 'hi' ? 'आसान' : 'Easy'));
    const pType = lang === 'hi' ? 'टेक्स्ट जनरेशन' : 'Text Generation';

    const recentBadge = isRecent ? `<span style="font-size:9px; color:#22c55e; background:rgba(34,197,94,0.1); border:1px solid rgba(34,197,94,0.25); padding:1px 5px; border-radius:2px; font-weight:700; margin-left:5px; text-transform:uppercase;">${lang === 'hi' ? 'हाल ही में' : 'Recent'}</span>` : '';

    return `
      <div class="prompt-card reveal" style="background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-xl); padding:var(--sp-5); display:flex; flex-direction:column; gap:var(--sp-3);">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:5px;">
            <span style="font-size:var(--text-xs); color:var(--color-blue-light); background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.25); padding:2px var(--sp-2); border-radius:var(--radius-full); font-weight:700;">${p.category}</span>
            ${recentBadge}
          </div>
          <button onclick="togglePromptFav('${p.id}')" style="background:none; border:none; color:var(--color-blue-light); font-size:20px; cursor:pointer;">${favStar}</button>
        </div>
        
        <h4 style="color:var(--color-white); font-weight:700;">${title}</h4>
        
        <div style="display:flex; gap:10px; font-size:10px; color:var(--color-gray-dim);">
          <span>📊 ${lang === 'hi' ? 'कठिनाई:' : 'Diff:'} <strong>${diff}</strong></span>
          <span>⚙️ ${lang === 'hi' ? 'प्रकार:' : 'Type:'} <strong>${pType}</strong></span>
          <span>📋 ${lang === 'hi' ? 'कॉपी:' : 'Copies:'} <strong>${copyCount}</strong></span>
        </div>

        <textarea readonly style="width:100%; height:80px; padding:var(--sp-2); background:rgba(0,0,0,0.2); border:1px solid var(--color-border); border-radius:var(--radius-md); color:var(--color-gray); font-size:var(--text-xs); outline:none; resize:none; font-family:inherit;">${prompt}</textarea>
        <button class="btn btn--sm btn--primary" onclick="copyPromptText(this, '${p.id}')" style="align-self:flex-start;">📋 ${copyLbl}</button>
      </div>
    `;
  }).join('');

  if (typeof observeReveals === 'function') observeReveals();
}

window.togglePromptFav = (id) => {
  togglePromptFav(id);
};

window.copyPromptText = (btn, id) => {
  const p = PROMPTS_DATA.find(item => item.id === id);
  if (!p) return;
  const text = i18n.current() === 'hi' ? p.promptHi : p.promptEn;
  
  navigator.clipboard.writeText(text).then(() => {
    const copies = getPromptCopies();
    copies[id] = (copies[id] || 0) + 1;
    localStorage.setItem('lstech_prompt_copies', JSON.stringify(copies));

    let recents = getPromptRecents();
    recents = [id, ...recents.filter(item => item !== id)].slice(0, 3);
    localStorage.setItem('lstech_prompt_recents', JSON.stringify(recents));

    const original = btn.textContent;
    btn.textContent = '✅ ' + i18n.t('prompts.copiedBtn');
    btn.disabled = true;
    
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      renderPrompts();
    }, 1500);
  });
};

function initPromptsUI() {
  const searchInput = document.getElementById('promptSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', renderPrompts);
  }

  const btns = document.querySelectorAll('.prompt-filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('btn--primary', 'active'));
      btns.forEach(b => b.classList.add('btn--outline'));

      btn.classList.add('btn--primary', 'active');
      btn.classList.remove('btn--outline');

      activePromptCategory = btn.getAttribute('data-prompt-cat');
      renderPrompts();
    });
  });
}

// Expose globally
window.renderPrompts = renderPrompts;
window.initPromptsUI = initPromptsUI;
