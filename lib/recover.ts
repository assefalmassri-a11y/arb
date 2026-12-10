/**
 * Getting the app back after a crash.
 *
 * The usual cause is a mix of versions on the device: a saved page from one
 * deploy asking for code files of another. Recovering clears the offline copy
 * (not progress, settings or the daily reminder), drops the service worker and
 * reloads, so the page comes fresh from the site. It runs on its own once per
 * browser session; after that the error screen offers it as a button.
 *
 * RECOVER_SCRIPT runs inline in <head>, before any app code, so it also works
 * when the app's own code can't load at all.
 */
export const RECOVER_SCRIPT = `(function(){
var KEY='awm-recovered';
function reset(){
  try{localStorage.removeItem('awm-offline-ready')}catch(e){}
  var jobs=[];
  if(window.caches)jobs.push(caches.delete('awm-files'));
  if(navigator.serviceWorker)jobs.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}));
  return Promise.all(jobs).catch(function(){}).then(function(){location.reload()});
}
function recover(force){
  try{if(!force&&sessionStorage.getItem(KEY))return false;sessionStorage.setItem(KEY,String(Date.now()))}catch(e){if(!force)return false}
  reset();return true;
}
window.__awmRecover=recover;
// Already tried this session: say so, with a button, instead of a page that does nothing.
function failed(){
  if(recover(false)||document.getElementById('awm-recover'))return;
  var show=function(){
    var d=document.createElement('div');d.id='awm-recover';d.setAttribute('role','alert');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;padding:12px 14px;border-radius:14px;background:#0d7c66;color:#fff;font:15px/1.4 system-ui,sans-serif;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:0 8px 24px rgba(0,0,0,.25)';
    d.innerHTML='<span dir="rtl">\u062a\u0639\u0630\u0651\u0631 \u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u00b7 The app could not load</span>';
    var b=document.createElement('button');b.type='button';b.textContent='\u062a\u062d\u062f\u064a\u062b \u00b7 Refresh';
    b.style.cssText='border:0;border-radius:10px;padding:8px 12px;background:#fff;color:#0d7c66;font-weight:700';
    b.onclick=function(){recover(true)};d.appendChild(b);document.body.appendChild(d);
  };
  document.body?show():document.addEventListener('DOMContentLoaded',show);
}
var code=/\\/_next\\/static\\//;
window.addEventListener('error',function(e){
  var t=e.target;
  if(t&&(t.tagName==='SCRIPT'||t.tagName==='LINK')&&code.test(t.src||t.href||''))failed();
},true);
window.addEventListener('unhandledrejection',function(e){
  var r=e.reason||{};
  if(r.name==='ChunkLoadError'||/Loading (CSS )?chunk|ChunkLoadError/.test(String(r.message||r)))failed();
});
})();`;

declare global {
  interface Window {
    __awmRecover?: (force: boolean) => boolean;
  }
}

/** Clears the offline copy and reloads. Returns false if it already ran this session (unless forced). */
export function recover(force = false): boolean {
  if (typeof window === 'undefined') return false;
  if (window.__awmRecover) return window.__awmRecover(force);
  location.reload();
  return true;
}
