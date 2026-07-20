/**
 * LS Tech Website — Blog Engine logic and Admin Panel CRUD
 * ========================================================
 */

const LOCAL_BLOGS_KEY = 'lstech_local_blogs';
let activeBlogCategory = 'all';

function getLocalBlogs() {
  try { return JSON.parse(localStorage.getItem(LOCAL_BLOGS_KEY) || '[]'); }
  catch { return []; }
}

function saveLocalBlogs(posts) {
  localStorage.setItem(LOCAL_BLOGS_KEY, JSON.stringify(posts));
}

function getAllBlogPosts() {
  const local = getLocalBlogs();
  const staticPosts = (typeof BLOG_POSTS !== 'undefined') ? BLOG_POSTS : [];
  return [...local, ...staticPosts];
}

function renderBlogs() {
  const grid = document.getElementById('blogsGrid');
  if (!grid) return;

  const lang = i18n.current();
  const posts = getAllBlogPosts();

  let filtered = posts.filter(p => p.published !== false);
  if (activeBlogCategory !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === activeBlogCategory.toLowerCase());
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="blog__empty">${i18n.t('blog.noPosts')}</p>`;
    return;
  }

  grid.innerHTML = filtered.map(post => {
    const title   = lang === 'hi' ? (post.titleHi || post.titleEn) : (post.titleEn || post.titleHi);
    const excerpt = lang === 'hi' ? (post.excerptHi || post.excerptEn) : (post.excerptEn || post.excerptHi);
    const cat     = i18n.t(`blog.category_${post.category}`) || post.category;
    const date    = formatDate(post.date);

    return `
      <article class="blog-card reveal" onclick="openBlogPost('${post.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openBlogPost('${post.id}')">
        <div class="blog-card__meta">
          <span class="blog-card__category">${cat}</span>
          <span class="blog-card__date">${date}</span>
        </div>
        <h3 class="blog-card__title">${title}</h3>
        <p class="blog-card__excerpt">${excerpt}</p>
        <span class="blog-card__read">${i18n.t('blog.readMore')} →</span>
      </article>
    `;
  }).join('');

  if (typeof observeReveals === 'function') observeReveals();
}

function initBlogFilters() {
  const btns = document.querySelectorAll('.blog-filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('btn--primary', 'active'));
      btns.forEach(b => b.classList.add('btn--outline'));

      btn.classList.add('btn--primary', 'active');
      btn.classList.remove('btn--outline');

      activeBlogCategory = btn.getAttribute('data-blog-cat');
      renderBlogs();
    });
  });
}

function openBlogPost(postId) {
  const posts = getAllBlogPosts();
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) return;
  const post = posts[postIndex];

  const lang    = i18n.current();
  const title   = lang === 'hi' ? (post.titleHi || post.titleEn) : (post.titleEn || post.titleHi);
  const content = lang === 'hi' ? (post.contentHi || post.contentEn || '') : (post.contentEn || post.contentHi || '');
  const cat     = i18n.t(`blog.category_${post.category}`) || post.category;

  const modal   = document.getElementById('blogModal');
  const titleEl = document.getElementById('blogModalTitle');
  const catEl   = document.getElementById('blogModalCategory');
  const dateEl  = document.getElementById('blogModalDate');
  const bodyEl  = document.getElementById('blogModalBody');
  if (!modal) return;

  // Gradient Featured Image
  const featuredImg = `
    <div class="blog-featured-img" style="width:100%; height:200px; background:linear-gradient(135deg, #2563eb, #3b82f6, #06b6d4); border-radius:var(--radius-lg); margin-bottom:var(--sp-5); display:flex; align-items:center; justify-content:center; color:#fff; font-size:28px; font-weight:800; text-shadow:0 2px 10px rgba(0,0,0,0.2);">
      ${cat} — LS Tech
    </div>
  `;

  // Words / Reading time calculation
  const cleanText = content.replace(/<[^>]*>/g, '');
  const wordCount = cleanText.trim().split(/\s+/).filter(w => w.length > 0).length;
  const readMin   = Math.max(1, Math.ceil(wordCount / 220));
  const readTimeStr = lang === 'hi' ? `⏱️ ${readMin} मिनट का पाठ` : `⏱️ ${readMin} min read`;
  const authorStr   = lang === 'hi' ? `✍️ लेखक: LS Tech` : `✍️ Author: LS Tech`;

  if (titleEl) titleEl.textContent = title;
  if (catEl)   catEl.textContent   = cat;
  if (dateEl)  dateEl.textContent  = `${i18n.t('blog.postedOn')} ${formatDate(post.date)} | ${readTimeStr} | ${authorStr}`;

  // Table of Contents generator
  let tocHtml = '';
  if (content.includes('<h2>') || content.includes('<h3>') || content.includes('<h4>')) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    const headings = tempDiv.querySelectorAll('h2, h3, h4');
    if (headings.length > 1) {
      tocHtml = `
        <div class="blog-toc" style="background:rgba(255,255,255,0.03); border:1px solid var(--color-border); border-radius:var(--radius-md); padding:var(--sp-4); margin-bottom:var(--sp-5);">
          <h4 style="color:var(--color-white); margin-bottom:var(--sp-2);">${lang === 'hi' ? 'सामग्री तालिका (Table of Contents)' : 'Table of Contents'}</h4>
          <ul style="list-style:none; padding-left:0; margin:0; display:flex; flex-direction:column; gap:4px;">
            ${Array.from(headings).map((h, i) => {
              const text = h.textContent;
              const indent = h.tagName.toLowerCase() !== 'h2' ? 'padding-left:15px;' : '';
              h.id = `heading-${i}`;
              return `<li style="${indent}"><a href="#heading-${i}" style="color:var(--color-blue-light); font-size:13px; text-decoration:none;">• ${text}</a></li>`;
            }).join('')}
          </ul>
        </div>
      `;
      let finalContent = content;
      Array.from(headings).forEach((h, i) => {
        const outerHtml = h.outerHTML;
        const newHtml = outerHtml.replace(`<${h.tagName.toLowerCase()}`, `<${h.tagName.toLowerCase()} id="heading-${i}"`);
        finalContent = finalContent.replace(outerHtml, newHtml);
      });
      bodyEl.innerHTML = featuredImg + tocHtml + finalContent;
    } else {
      bodyEl.innerHTML = featuredImg + content;
    }
  } else {
    bodyEl.innerHTML = featuredImg + content;
  }

  // Social Share box
  const shareHtml = `
    <div class="share-box" style="margin-top:var(--sp-6); padding-top:var(--sp-4); border-top:1px solid var(--color-border);">
      <span style="font-weight:700; color:var(--color-white); margin-right:var(--sp-3);" data-i18n="share.title">Share:</span>
      <a href="https://wa.me/?text=${encodeURIComponent(title + ' ' + window.location.href)}" target="_blank" rel="noopener" class="btn btn--sm btn--whatsapp" style="margin-right:5px;">WhatsApp</a>
      <a href="https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(title)}" target="_blank" rel="noopener" class="btn btn--sm btn--outline" style="margin-right:5px; color:#229ED9;">Telegram</a>
      <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(title + ' ' + window.location.href)}" target="_blank" rel="noopener" class="btn btn--sm btn--outline" style="margin-right:5px;">X</a>
      <button class="btn btn--sm btn--outline" onclick="navigator.clipboard.writeText(window.location.href).then(()=>alert('Link copied!'))">Copy Link</button>
    </div>
  `;

  // Prev / Next Navigation buttons
  const prevPost = posts[postIndex + 1];
  const nextPost = posts[postIndex - 1];
  const navHtml = `
    <div class="prev-next-nav" style="display:flex; justify-content:space-between; gap:var(--sp-4); margin-top:var(--sp-6); padding-top:var(--sp-4); border-top:1px solid var(--color-border);">
      ${prevPost ? `<button onclick="openBlogPost('${prevPost.id}')" class="btn btn--sm btn--outline" style="flex:1;">← ${lang === 'hi' ? 'पिछला पोस्ट' : 'Previous'}</button>` : '<div style="flex:1;"></div>'}
      ${nextPost ? `<button onclick="openBlogPost('${nextPost.id}')" class="btn btn--sm btn--outline" style="flex:1;">${lang === 'hi' ? 'अगला पोस्ट' : 'Next'} →</button>` : '<div style="flex:1;"></div>'}
    </div>
  `;

  // Related Posts Logic
  const related = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 2);
  let relatedHtml = '';
  if (related.length > 0) {
    relatedHtml = `
      <div class="related-posts" style="margin-top:var(--sp-6); padding-top:var(--sp-4); border-top:1px solid var(--color-border);">
        <h4 style="color:var(--color-white); margin-bottom:var(--sp-3);">${lang === 'hi' ? 'संबंधित पोस्ट' : 'Related Posts'}</h4>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--sp-3);">
          ${related.map(r => `
            <div onclick="openBlogPost('${r.id}')" style="background:rgba(255,255,255,0.02); border:1px solid var(--color-border); padding:var(--sp-3); border-radius:var(--radius-md); cursor:pointer;">
              <h5 style="color:var(--color-white); font-weight:600; margin-bottom:2px;">${lang === 'hi' ? r.titleHi : r.titleEn}</h5>
              <span style="font-size:10px; color:var(--color-gray-dim);">${formatDate(r.date)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  bodyEl.innerHTML += shareHtml + navHtml + relatedHtml;

  // Smooth scroll links hook inside TOC
  bodyEl.querySelectorAll('a[href^="#heading-"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const hId = link.getAttribute('href').slice(1);
      const target = bodyEl.querySelector(`#${hId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
  const modal = document.getElementById('blogModal');
  if (modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }
}

function initBlogModal() {
  const modal = document.getElementById('blogModal');
  const closeBtn = document.getElementById('blogModalClose');
  if (!modal) return;

  if (closeBtn) closeBtn.addEventListener('click', closeBlogModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeBlogModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeBlogModal();
  });
}

function initAdminPanel() {
  const trigger  = document.getElementById('adminTrigger');
  const overlay  = document.getElementById('adminOverlay');
  const closeBtn = document.getElementById('adminClose');
  const form     = document.getElementById('adminForm');
  const clearBtn = document.getElementById('adminClearBtn');
  const msgDiv   = document.getElementById('adminMsg');
  const exportBtn  = document.getElementById('adminExportBtn');
  const exportBox  = document.getElementById('adminExportBox');
  const exportText = document.getElementById('adminExportText');

  if (!trigger || !overlay) return;

  trigger.addEventListener('click', () => {
    const pass = prompt(i18n.t('admin.passwordPrompt'));
    const correct = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG.blogAdminPassword : 'lstech2026';
    if (pass === correct) {
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      renderAdminPosts();
    } else if (pass !== null) {
      alert(i18n.t('admin.wrongPassword'));
    }
  });

  function hideAdmin() {
    overlay.hidden = true;
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', hideAdmin);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) hideAdmin(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) hideAdmin();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const editId    = document.getElementById('adminEditId').value.trim();
    const title     = document.getElementById('adminTitle').value.trim();
    const category  = document.getElementById('adminCategory').value;
    const content   = document.getElementById('adminContent').value.trim();
    const contentEn = document.getElementById('adminContentEn').value.trim();

    if (!title || !content) { showMsg('Title & Content required!', 'error'); return; }

    const posts = getLocalBlogs();
    const dateStr = new Date().toISOString().slice(0,10);

    if (editId) {
      const idx = posts.findIndex(p => p.id === editId);
      if (idx !== -1) {
        posts[idx] = { ...posts[idx], titleHi: title, titleEn: title, category,
          contentHi: content, contentEn: contentEn || content,
          excerptHi: content.replace(/<[^>]*>/g,'').slice(0,120) + '...',
          excerptEn: (contentEn || content).replace(/<[^>]*>/g,'').slice(0,120) + '...'
        };
      }
      document.getElementById('adminEditId').value = '';
    } else {
      const newPost = {
        id: 'local_' + Date.now(),
        titleHi: title, titleEn: title, category,
        date: dateStr,
        excerptHi: content.replace(/<[^>]*>/g,'').slice(0,120) + '...',
        excerptEn: (contentEn || content).replace(/<[^>]*>/g,'').slice(0,120) + '...',
        contentHi: content, contentEn: contentEn || content,
        published: true
      };
      posts.unshift(newPost);
    }

    saveLocalBlogs(posts);
    renderBlogs();
    renderAdminPosts();
    if (typeof updateDashboardStats === 'function') updateDashboardStats();
    form.reset();
    showMsg(i18n.t('admin.publishedMsg'), 'success');
  });

  clearBtn.addEventListener('click', () => {
    form.reset();
    document.getElementById('adminEditId').value = '';
  });

  exportBtn.addEventListener('click', () => {
    const localPosts = getLocalBlogs();
    if (exportBox) {
      exportBox.hidden = false;
      exportText.value = JSON.stringify(localPosts, null, 2);
    }
  });

  function showMsg(text, type) {
    if (!msgDiv) return;
    msgDiv.hidden = false;
    msgDiv.textContent = text;
    msgDiv.style.background = type === 'error' ? 'rgba(248,113,113,0.1)' : 'rgba(34,197,94,0.1)';
    msgDiv.style.color = type === 'error' ? '#f87171' : '#4ade80';
    setTimeout(() => { msgDiv.hidden = true; }, 3000);
  }

  function renderAdminPosts() {
    const listEl = document.getElementById('adminPostsList');
    if (!listEl) return;
    const posts = getLocalBlogs();

    if (posts.length === 0) {
      listEl.innerHTML = `<p class="admin-no-posts">${i18n.t('admin.noSaved')}</p>`;
      return;
    }

    listEl.innerHTML = posts.map(post => `
      <div class="admin-post-item">
        <span class="admin-post-item__title">${post.titleHi || post.titleEn}</span>
        <div class="admin-post-item__actions">
          <button class="btn-edit" onclick="adminEditPost('${post.id}')">${i18n.t('admin.editBtn')}</button>
          <button class="btn-delete" onclick="adminDeletePost('${post.id}')">${i18n.t('admin.deleteBtn')}</button>
        </div>
      </div>`).join('');
  }

  window.adminEditPost = (id) => {
    const posts = getLocalBlogs();
    const post  = posts.find(p => p.id === id);
    if (!post) return;
    document.getElementById('adminEditId').value    = id;
    document.getElementById('adminTitle').value     = post.titleHi || post.titleEn || '';
    document.getElementById('adminCategory').value  = post.category || 'General';
    document.getElementById('adminContent').value   = post.contentHi || '';
    document.getElementById('adminContentEn').value = post.contentEn || '';
  };

  window.adminDeletePost = (id) => {
    if (!confirm('Delete this post?')) return;
    const posts = getLocalBlogs().filter(p => p.id !== id);
    saveLocalBlogs(posts);
    renderBlogs();
    renderAdminPosts();
    if (typeof updateDashboardStats === 'function') updateDashboardStats();
  };
}

// Expose globally
window.renderBlogs = renderBlogs;
window.initBlogFilters = initBlogFilters;
window.openBlogPost = openBlogPost;
window.closeBlogModal = closeBlogModal;
window.initBlogModal = initBlogModal;
window.initAdminPanel = initAdminPanel;
window.getAllBlogPosts = getAllBlogPosts;
