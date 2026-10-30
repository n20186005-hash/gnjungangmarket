// Browser-only consent controls. Shared storage is verified before enabling analytics.
export function setupConsent(win: Window, doc: Document) {
  const box = doc.getElementById('cookie-consent') as HTMLElement | null;
  if (!box) return;
  const words = JSON.parse(box.dataset.words || '{}') as Record<string,string>;
  const KEY = 'gjm_cookie_consent', VETO = 'gjm_analytics_veto', ID = 'G-HXM22WWPKP';
  const browser = win as Window & {dataLayer?: unknown[]; [key:string]: any};
  let loaded = false;
  let enabled = false;
  let opener: HTMLElement | null = null;
  function closePanel() {
    box!.hidden = true;
    const target = opener && opener.isConnected !== false ? opener : doc.getElementById('guide-main');
    target?.focus();
  }
  const status = doc.getElementById('cookie-status');
  const current = doc.getElementById('privacy-current');
  function command(..._args: unknown[]) { browser.dataLayer = browser.dataLayer || []; browser.dataLayer.push(arguments); }
  command('consent','default',{analytics_storage:'denied'});
  function runtime(allow: boolean) {
    enabled = allow;
    browser['ga-disable-'+ID] = !allow;
    command('consent','update',{analytics_storage:allow?'granted':'denied'});
    if (allow && !loaded) {
      loaded = true;
      const script = doc.createElement('script'); script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id='+ID;
      doc.head.appendChild(script);
      command('js',new Date()); command('config',ID);
    }
    if (current) current.textContent = allow ? words.on : words.off;
  }
  type Read = {ok:boolean; value:string|null};
  function read(kind:'localStorage'|'sessionStorage', key:string): Read {
    try { return {ok:true,value:win[kind].getItem(key)}; } catch { return {ok:false,value:null}; }
  }
  function write(kind:'localStorage'|'sessionStorage', key:string, value:string|null) {
    try { if(value===null)win[kind].removeItem(key);else win[kind].setItem(key,value); } catch { return false; }
    const result=read(kind,key);return result.ok && result.value===value;
  }
  function refuseShared() {
    if(write('localStorage',KEY,'declined'))return true;
    return write('localStorage',KEY,null);
  }
  function show(message:string) { box!.hidden=false;if(status)status.textContent=message; }
  function failed(sharedRefusal:boolean, tabVeto:boolean) {
    const message = sharedRefusal ? words.failedSafe : (tabVeto ? words.failedTab : words.failedPage);
    show(message);
  }
  function deny() {
    runtime(false);
    const tabVeto=write('sessionStorage',VETO,'deny');
    const sharedRefusal=refuseShared();
    if(sharedRefusal){closePanel();if(status)status.textContent=words.savedOff;}
    else failed(false,tabVeto);
  }
  function accept() {
    runtime(false);
    // First establish a shared refusal, so a failed grant cannot silently preserve an old grant.
    if(!refuseShared()){
      const veto=write('sessionStorage',VETO,'deny');failed(false,veto);return;
    }
    // Verify clearing the per-tab veto before publishing a shared acceptance.
    if(!write('sessionStorage',VETO,null)){
      const veto=write('sessionStorage',VETO,'deny');failed(true,veto);return;
    }
    const wrote=write('localStorage',KEY,'accepted');
    const finalShared=read('localStorage',KEY), finalTab=read('sessionStorage',VETO);
    if(wrote && finalShared.ok && finalShared.value==='accepted' && finalTab.ok && finalTab.value===null){
      runtime(true);closePanel();if(status)status.textContent=words.savedOn;return;
    }
    runtime(false);
    const veto=write('sessionStorage',VETO,'deny');
    const refusal=refuseShared();failed(refusal,veto);
  }
  runtime(false);
  const saved=read('localStorage',KEY), tab=read('sessionStorage',VETO);
  if(saved.ok && tab.ok && saved.value==='accepted' && tab.value===null)runtime(true);
  else if(!saved.ok || !tab.ok)show(words.readFailed);
  else if(saved.value!=='declined' && tab.value!=='deny')box.hidden=false;
  doc.getElementById('cookie-accept')?.addEventListener('click',accept);
  doc.getElementById('cookie-decline')?.addEventListener('click',deny);
  doc.getElementById('cookie-close')?.addEventListener('click',closePanel);
  doc.addEventListener('keydown',event=>{if(event.key==='Escape' && !box.hidden){event.preventDefault();closePanel();}});
  doc.querySelectorAll('[data-privacy-open]').forEach(button=>button.addEventListener('click',()=>{
    opener = button as HTMLElement;
    box.hidden=false;if(status)status.textContent=enabled?words.on:words.off;
    doc.getElementById('cookie-decline')?.focus();
  }));
  win.addEventListener('storage',event=>{
    try { if(event.storageArea && event.storageArea!==win.localStorage)return; } catch { runtime(false);return; }
    if(event.key===null || (event.key===KEY && event.newValue!=='accepted')){
      runtime(false);write('sessionStorage',VETO,'deny');
    }
  });
}
