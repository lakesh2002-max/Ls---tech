/**
 * LS Tech Website — PWA Registration & Install Banner
 * ====================================================
 */

'use strict';

let deferredPrompt;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        console.log('ServiceWorker registration successful with scope: ', reg.scope);
      })
      .catch((err) => {
        console.error('ServiceWorker registration failed: ', err);
      });
  });
}

// Capture install prompt
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;

  // Show a install banner/button if we have one in UI
  const installBtn = document.getElementById('pwaInstallBtn');
  if (installBtn) {
    installBtn.hidden = false;
    installBtn.style.display = 'inline-flex';
  }
});

// Setup click on install button
document.addEventListener('DOMContentLoaded', () => {
  const installBtn = document.getElementById('pwaInstallBtn');
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`PWA install outcome: ${outcome}`);
      deferredPrompt = null;
      installBtn.hidden = true;
      installBtn.style.display = 'none';
    });
  }
});

// App installed event
window.addEventListener('appinstalled', (evt) => {
  console.log('LS Tech PWA was installed successfully!');
  const installBtn = document.getElementById('pwaInstallBtn');
  if (installBtn) {
    installBtn.hidden = true;
    installBtn.style.display = 'none';
  }
});
