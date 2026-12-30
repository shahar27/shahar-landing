// Only in the installed build (tools/build.js): offline copy, install help, and a request to keep the data.
{
let reg=null,now=false,ask=null,ready=false,fresh=false,used=false;const alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const tell=()=>dispatchEvent(new Event('pwa'));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;tell()});
if('serviceWorker' in navigator){const W=navigator.serviceWorker,had=!!W.controller;let asked=Date.now();
  // a new version is shown at once if nobody has touched the screen yet, otherwise the next time the game is opened or returned to
  const typing=()=>{const a=document.activeElement;return !!a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!!a.value};
  W.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;if(had)r.update().catch(()=>{})}).catch(()=>{});
  for(const e of ['pointerdown','keydown'])addEventListener(e,()=>{used=true},{capture:true,passive:true});
  if(had)W.addEventListener('controllerchange',()=>{if(fresh)return;fresh=true;if(now||!used&&!document.hidden)location.reload();else tell()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(fresh&&!typing())location.reload();else if(reg&&Date.now()-asked>6e5){asked=Date.now();reg.update().catch(()=>{})}});
  navigator.serviceWorker.ready.then(()=>{ready=true;tell()})}
if(alone&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
const how=ios?'באייפון ובאייפד: פותחים את הדף בספארי, לוחצים על כפתור השיתוף, ובוחרים "הוספה למסך הבית".':'באנדרואיד: פותחים את הדף בכרום, לוחצים על שלוש הנקודות, ובוחרים "הוספה למסך הבית" או "התקנת האפליקציה".';
window.Pwa={state:()=>fresh?'יש גרסה חדשה':alone?'מותקן':'',panel:()=>`<p>${alone?'האפליקציה מותקנת במכשיר הזה.':how+' כדאי להתקין לפני שממלאים מלאי, כי באייפון האפליקציה המותקנת מתחילה עם נתונים משלה.'}</p>${fresh?'<p>יש גרסה חדשה של המשחק.</p><button id="upd" class="main">לעדכן עכשיו</button>':''}${ask&&!alone?'<button id="inst" class="main">התקנה עכשיו</button>':''}<p style="margin:12px 0 0">${ready?'המשחק שמור במכשיר ועובד גם בלי אינטרנט.':'שומרים את המשחק לשימוש בלי אינטרנט. זה לוקח רגע בפעם הראשונה.'}</p>`,
  // look for a new version; with go it is also shown as soon as it is here. false: nothing newer was found in a minute
  update:async go=>{if(fresh){if(go)location.reload();return true}if(!reg)return false;now=!!go;try{await reg.update()}catch(e){now=false;return false}
    for(let i=0;i<120&&!fresh;i++){if(i>3&&!reg.installing&&!reg.waiting&&!fresh)break;await new Promise(r=>setTimeout(r,500))}if(!fresh)now=false;return fresh},
  install:()=>{if(ask){ask.prompt();ask=null}}};
}
