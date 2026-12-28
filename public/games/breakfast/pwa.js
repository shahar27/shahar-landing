// Only in the installed build (tools/build.js): offline copy, install help, and a request to keep the data.
{
let ask=null,ready=false;const alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const tell=()=>dispatchEvent(new Event('pwa'));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;tell()});
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.ready.then(()=>{ready=true;tell()})}
if(alone&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
const how=ios?'באייפון ובאייפד: פותחים את הדף בספארי, לוחצים על כפתור השיתוף, ובוחרים "הוספה למסך הבית".':'באנדרואיד: פותחים את הדף בכרום, לוחצים על שלוש הנקודות, ובוחרים "הוספה למסך הבית" או "התקנת האפליקציה".';
window.Pwa={panel:()=>`<div class="panel"><h3>התקנה במכשיר</h3><p>${alone?'האפליקציה מותקנת במכשיר הזה.':how+' כדאי להתקין לפני שממלאים מלאי, כי באייפון האפליקציה המותקנת מתחילה עם נתונים משלה.'}</p>${ask&&!alone?'<button id="inst" class="main">התקנה עכשיו</button>':''}<p style="margin:12px 0 0">${ready?'המשחק שמור במכשיר ועובד גם בלי אינטרנט.':'שומרים את המשחק לשימוש בלי אינטרנט. זה לוקח רגע בפעם הראשונה.'}</p></div>`,
  install:()=>{if(ask){ask.prompt();ask=null}}};
}
