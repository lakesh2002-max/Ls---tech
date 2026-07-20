/**
 * LS Tech Website — Main Startup Coordinator
 * ==========================================
 */

'use strict';

/**
 * Apply configuration parameters to the static DOM elements
 */
function applyConfig() {
  const cfg = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {};
  const waNum  = (cfg.whatsappNumber || '').replace(/\D/g, '');
  const waMsg  = encodeURIComponent(cfg.whatsappMessage || '');
  const waHref = waNum ? `https://wa.me/${waNum}?text=${waMsg}` : '#';

  const setHref = (id, href) => { 
    const el = document.getElementById(id); 
    if (el) el.href = href; 
  };

  setHref('navYoutubeBtn',    cfg.youtubeChannel || '#');
  setHref('mobileYoutubeBtn', cfg.youtubeChannel || '#');
  setHref('channelBtn',       cfg.youtubeChannel || '#');
  setHref('youtubeCardBtn',   cfg.youtubeChannel || '#');
  setHref('footerYoutube',    cfg.youtubeChannel || '#');
  setHref('footerYoutube2',   cfg.youtubeChannel || '#');
  setHref('heroWhatsappBtn',  waHref);
  setHref('whatsappFloat',    waHref);
  setHref('whatsappCardBtn',  waHref);
  setHref('footerWhatsapp',   waHref);
  setHref('footerWhatsapp2',  waHref);
  setHref('emailCardBtn',     cfg.email ? `mailto:${cfg.email}` : '#');
  setHref('footerInstagram',  cfg.instagram || '#');
  setHref('footerInstagram2', cfg.instagram || '#');
  setHref('footerFacebook',   cfg.facebook  || '#');
  setHref('footerFacebook2',  cfg.facebook  || '#');

  const emailDisp = document.getElementById('contactEmailDisplay');
  if (emailDisp) emailDisp.textContent = cfg.email || '';

  const keyInput = document.getElementById('web3formsKey');
  if (keyInput) keyInput.value = cfg.web3formsKey || '';
}

/**
 * Contact Form spam validation, spinner rendering and submissions
 */
function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successDiv = document.getElementById('formSuccess');
  const errorDiv   = document.getElementById('formError');
  if (!form) return;

  let captchaNum1 = 0;
  let captchaNum2 = 0;

  function generateCaptcha() {
    captchaNum1 = Math.floor(Math.random() * 9) + 1;
    captchaNum2 = Math.floor(Math.random() * 9) + 1;
    const qEl = document.getElementById('captchaQuestion');
    if (qEl) qEl.textContent = `${captchaNum1} + ${captchaNum2} = ?`;
    const inputEl = document.getElementById('fcaptcha');
    if (inputEl) inputEl.value = '';
  }

  generateCaptcha();

  function showErr(fieldId, errId, msg) {
    const f = document.getElementById(fieldId); 
    const e = document.getElementById(errId);
    if (f) f.classList.add('field-invalid'); 
    if (e) e.textContent = msg;
  }
  
  function clearErr(fieldId, errId) {
    const f = document.getElementById(fieldId); 
    const e = document.getElementById(errId);
    if (f) f.classList.remove('field-invalid'); 
    if (e) e.textContent = '';
  }

  function validate() {
    let ok = true;
    const name = document.getElementById('fname')?.value.trim();
    clearErr('fname','fnameError');
    if (!name) { 
      showErr('fname','fnameError', i18n.t('contact.validation.nameRequired')); 
      ok = false; 
    }

    const phone = document.getElementById('fphone')?.value.trim();
    clearErr('fphone','fphoneError');
    if (!phone) { 
      showErr('fphone','fphoneError', i18n.t('contact.validation.phoneRequired')); 
      ok = false; 
    } else if (!/^\d{7,15}$/.test(phone.replace(/[\s\-\+]/g,''))) {
      showErr('fphone','fphoneError', i18n.t('contact.validation.phoneInvalid')); 
      ok = false; 
    }

    const subject = document.getElementById('fsubject')?.value.trim();
    clearErr('fsubject', 'fsubjectError');
    if (!subject) { 
      showErr('fsubject', 'fsubjectError', i18n.t('contact.validation.subjectRequired')); 
      ok = false; 
    }

    const topic = document.getElementById('ftopic')?.value;
    clearErr('ftopic','ftopicError');
    if (!topic) { 
      showErr('ftopic','ftopicError', i18n.t('contact.validation.topicRequired')); 
      ok = false; 
    }

    const msg = document.getElementById('fmessage')?.value.trim();
    clearErr('fmessage','fmessageError');
    if (!msg) { 
      showErr('fmessage','fmessageError', i18n.t('contact.validation.messageRequired')); 
      ok = false; 
    } else if (msg.length < 10) { 
      showErr('fmessage','fmessageError', i18n.t('contact.validation.messageTooShort')); 
      ok = false; 
    }

    // Math Captcha validation
    const captchaVal = parseInt(document.getElementById('fcaptcha')?.value.trim(), 10);
    clearErr('fcaptcha', 'fcaptchaError');
    if (isNaN(captchaVal) || captchaVal !== (captchaNum1 + captchaNum2)) {
      const errMsg = i18n.current() === 'hi' ? 'गलत उत्तर, कृपया दोबारा प्रयास करें' : 'Incorrect answer, please try again';
      showErr('fcaptcha', 'fcaptchaError', errMsg);
      ok = false;
    }
    return ok;
  }

  ['fname','fphone','femail','fsubject','ftopic','fmessage', 'fcaptcha'].forEach(id => {
    const el = document.getElementById(id); 
    if (!el) return;
    el.addEventListener('input',  () => clearErr(id, id+'Error'));
    el.addEventListener('change', () => clearErr(id, id+'Error'));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (successDiv) successDiv.hidden = true;
    if (errorDiv)   errorDiv.hidden   = true;
    if (!validate()) return;

    const key = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG.web3formsKey : '';
    if (!key || key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      fallbackToWhatsApp();
      generateCaptcha();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg viewBox="0 0 50 50" style="width:16px; height:16px; animation:spin 1s linear infinite; margin-right:8px; display:inline-block; vertical-align:middle; fill:none; stroke:currentColor; stroke-width:5; stroke-linecap:round;">
          <circle cx="25" cy="25" r="20" stroke="rgba(255,255,255,0.2)"></circle>
          <path d="M25 5a20 20 0 0 1 20 20" stroke="currentColor"></path>
        </svg>
        ${i18n.t('contact.sendingBtn')}
      `;
    }
    try {
      const res  = await fetch('https://api.web3forms.com/submit', { method:'POST', body: new FormData(form) });
      const data = await res.json();
      if (data.success) {
        if (successDiv) {
          successDiv.hidden = false;
          successDiv.scrollIntoView({ behavior:'smooth', block:'nearest' });
          successDiv.style.animation = 'fadeInUp 0.5s ease-out forwards';
        }
        form.reset();
      } else throw new Error('failed');
    } catch {
      if (errorDiv) {
        errorDiv.hidden = false;
        errorDiv.style.animation = 'fadeInUp 0.5s ease-out forwards';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = i18n.t('contact.submitBtn');
      }
      generateCaptcha();
    }
  });

  function fallbackToWhatsApp() {
    const name    = document.getElementById('fname')?.value.trim();
    const phone   = document.getElementById('fphone')?.value.trim();
    const subject = document.getElementById('fsubject')?.value.trim();
    const topic   = document.getElementById('ftopic')?.value;
    const msg     = document.getElementById('fmessage')?.value.trim();
    const waNum   = (typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG.whatsappNumber : '').replace(/\D/g,'');
    const text    = `नमस्ते LS Tech 🙏\nनाम: ${name}\nMobile: ${phone}\nविषय: ${topic}\nSubject: ${subject}\nMessage: ${msg}`;
    if (waNum) window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(text)}`, '_blank');
  }
}

/**
 * DOMContentLoaded Event coordinator
 */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  
  if (typeof i18n !== 'undefined') i18n.init();

  // Search & Settings initialization
  if (typeof SiteSearch !== 'undefined') SiteSearch.init();
  if (typeof SiteSettings !== 'undefined') SiteSettings.init();

  if (typeof renderVideos === 'function') renderVideos();
  if (typeof renderProjects === 'function') renderProjects();
  if (typeof renderBlogs === 'function') renderBlogs();
  if (typeof renderPrompts === 'function') renderPrompts();
  if (typeof renderDownloads === 'function') renderDownloads();

  if (typeof initNavbar === 'function') initNavbar();
  if (typeof initVideoModal === 'function') initVideoModal();
  if (typeof initVideoFilters === 'function') initVideoFilters();
  if (typeof initBlogModal === 'function') initBlogModal();
  if (typeof initProjectModal === 'function') initProjectModal();
  if (typeof initBlogFilters === 'function') initBlogFilters();
  if (typeof initPromptsUI === 'function') initPromptsUI();
  if (typeof initAdminPanel === 'function') initAdminPanel();
  
  initContactForm();
  
  if (typeof initBackToTop === 'function') initBackToTop();
  if (typeof initSmoothScroll === 'function') initSmoothScroll();
  if (typeof initReadingProgress === 'function') initReadingProgress();

  if (typeof updateDashboardStats === 'function') updateDashboardStats();
  if (typeof updateFeaturedVisuals === 'function') updateFeaturedVisuals();

  if (typeof observeReveals === 'function') observeReveals();

  // Hero animation triggers
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
  }, 100);
});
