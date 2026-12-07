// Entry point: sign the user in (when accounts are enabled), sync their progress, then start the app.
import { bootCloud } from './cloud.js';

// Offline support / "Install app" (not needed inside the native Android wrapper).
if ('serviceWorker' in navigator && !window.Capacitor && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installPrompt = e; window.dispatchEvent(new Event('installable')); });

const status = await bootCloud().catch(e => { console.error(e); return 'login'; });
if (status === 'login') {
  const { renderLogin } = await import('./views/login.js');
  const { applyTheme } = await import('./settings.js');
  applyTheme();
  document.getElementById('nav').remove();
  renderLogin(document.getElementById('main'));
} else {
  await import('./app.js');
}
