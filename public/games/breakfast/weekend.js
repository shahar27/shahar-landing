// Friday and Saturday: six meals, planned ahead. First where the family eats; then at least one cooked meal on every day that has lunch or dinner at home, and light meals (evening.js) for the rest.
// Friday's pot is made for two meals when Saturday can use it. From the plan come the shopping, with amounts for four, and what to prepare on which day.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,E=node?require('./evening.js'):window.Evening;
/* Ingredients that are not products of the game. FRESH: bought for one weekend and never counted as "at home" in the next one. */
const FRESH=['בשר טחון','כרעי עוף','חזה עוף','פרגיות','בשר לגולש','תפוחי אדמה'];
const PASTA='פסטה מלאה,פסטה,פסטה ללא גלוטן',RICE='אורז מלא,אורז לבן',CRUMBS='פירורי לחם,פירורי לחם ללא גלוטן';
/* id|name|minutes of work|minutes in all|protein|1: good again the next day|the rest is inside: s side, v cooked vegetable|ingredients for four, name:amount:unit, ? only nice to have|steps|what can be done the evening before:minutes|before the meal|sides, the best first */
const D=`w-ball|קציצות ברוטב עגבניות|25|65|red|1||בשר טחון:500:גרם;${CRUMBS}:0.5:כוס;ביצה קשה:1;בצל:1;עגבניות מרוסקות:400:גרם;?פטרוזיליה|מערבבים בשר, ביצה, פירורי לחם ובצל מגורר, ומגלגלים כדורים קטנים.~מרתיחים בסיר עגבניות מרוסקות, כוס מים ומעט פפריקה.~מוסיפים את הקציצות ומבשלים מכוסה 40 דקות על אש קטנה, עד שאין צבע ורוד באמצע.|להכין את רוטב העגבניות:10|לחמם את הקציצות בסיר, עד שהרוטב מבעבע|rice,mash,cous,ptit,bulg
w-chpot|עוף בתנור עם תפוחי אדמה|15|75|poul|1|s|כרעי עוף:4;תפוחי אדמה:6;בצל:1;?לימון|מחממים תנור ל-200 מעלות וחותכים תפוחי אדמה ובצל.~מתבלים הכול בשמן זית, פפריקה ומעט מלח.~צולים 60 דקות, עד שהמיצים של העוף שקופים ואין צבע ורוד ליד העצם.|לתבל את העוף ולשמור במקרר:10|לחמם את העוף בתנור, מכוסה, 20 דקות|
w-chrice|עוף ואורז בסיר אחד|15|65|poul|1|s|כרעי עוף:4;${RICE}:2:כוסות;גזר:2;בצל:1;?אפונה ירוקה|מטגנים בצל קצוץ בסיר רחב ומשחימים את העוף משני הצדדים.~מוסיפים גזר, אורז, מים לפי האריזה של האורז ומעט מלח.~מבשלים מכוסה 50 דקות על אש קטנה, עד שהעוף מתפרק ואין צבע ורוד ליד העצם.||לחמם את העוף והאורז בסיר עם מעט מים|
w-bolo|פסטה בולונז|15|45|red|1|s|בשר טחון:500:גרם;עגבניות מרוסקות:600:גרם;${PASTA}:400:גרם;בצל:1;גזר:1|מטגנים בצל וגזר מגוררים, מוסיפים בשר ומפוררים עד שאין צבע ורוד.~מוסיפים עגבניות מרוסקות ומבשלים 25 דקות על אש קטנה.~מבשלים פסטה לפי האריזה ומערבבים עם הרוטב.||לחמם את הבולונז ולבשל פסטה טרייה|
w-soup|מרק עוף עם ירקות|20|90|poul|1|v|כרעי עוף:4;גזר:4;קישוא:2;תפוחי אדמה:3;בצל:1;?סלרי;?שמיר|שמים בסיר עוף, בצל ו-10 כוסות מים, ומרתיחים.~מבשלים 40 דקות על אש קטנה.~מוסיפים את הירקות ומעט מלח, ומבשלים עוד 30 דקות. מוציאים את כל העצמות.|לקלף ולחתוך ירקות למרק:10|לחמם את המרק עד רתיחה|ptit,rice
w-goul|גולש בקר|20|150|red|1|v|בשר לגולש:700:גרם;תפוחי אדמה:4;גזר:3;בצל:2;עגבניות מרוסקות:400:גרם|משחימים את הבשר בסיר עם בצל קצוץ.~מוסיפים עגבניות, פפריקה ומים עד לכיסוי, ומבשלים שעה וחצי על אש קטנה.~מוסיפים תפוחי אדמה וגזר ומבשלים עוד 40 דקות, עד שהבשר רך מאוד.|לחתוך ירקות לגולש:10|לחמם את הגולש עד שהרוטב מבעבע|rice,cous,bulg,ptit
w-cous|קוסקוס עם עוף וירקות|20|70|poul|1|sv|כרעי עוף:4;קוסקוס מלא,קינואה:2:כוסות;גזר:3;קישוא:3;גרגרי חומוס מבושלים:1:כוס;בצל:1;?דלעת אפויה|מבשלים עוף, בצל וגזר ב-6 כוסות מים 40 דקות.~מוסיפים קישואים וחומוס ומבשלים עוד 20 דקות, עד שהעוף מתפרק.~מכינים קוסקוס לפי האריזה ומגישים עם המרק.|לקלף ולחתוך ירקות למרק:10|לחמם את המרק עד רתיחה ואת הקוסקוס עם כף מים|
w-lent|תבשיל עדשים וירקות|15|45|leg|1|v|עדשים חומות:2:כוסות;גזר:3;תפוחי אדמה:3;בצל:1;עגבניות מרוסקות:400:גרם;?תרד|מטגנים בצל וגזר חתוכים 5 דקות.~מוסיפים עדשים שטופות, תפוחי אדמה, עגבניות ו-4 כוסות מים.~מבשלים 30 דקות, עד שהכול רך.|לחתוך ירקות לתבשיל:10|לחמם את התבשיל עד שהוא מבעבע|rice,cous,bulg
w-schn|שניצל בתנור|20|40|poul|||חזה עוף:600:גרם;${CRUMBS}:1.5:כוסות;ביצה קשה:2;?לימון|מחממים תנור ל-200 מעלות וחותכים את העוף לפרוסות דקות.~טובלים בביצה טרופה ואחר כך בפירורי לחם.~אופים על נייר אפייה עם מעט שמן 20 דקות, הופכים באמצע, עד שהציפוי זהוב והעוף לבן לגמרי.|||mash,potr,ptit,rice,pasta
w-parg|פרגיות במחבת|15|25|poul|||פרגיות:700:גרם;בצל:1;?לימון|מתבלים את הפרגיות בשמן זית, פפריקה ומעט מלח.~צורבים במחבת חמה 6 דקות מכל צד, עד שאין צבע ורוד באמצע.~חותכים לרצועות ומגישים.|||rice,swee,potr,bulg,cous
w-salm|סלמון בתנור|10|25|fish|||סלמון אפוי:600:גרם;לימון:1;?שמיר|מחממים תנור ל-200 מעלות ומתבלים את הדג בשמן זית ולימון.~אופים 12 עד 15 דקות, עד שהדג מתפרק במזלג.~בודקים שאין עצמות.|||potr,rice,swee,mash,cous
w-lasa|לזניית ירקות|25|70|milk||sv|דפי לזניה,דפי לזניה ללא גלוטן:250:גרם;עגבניות מרוסקות:600:גרם;ריקוטה,קוטג',גבינה לבנה:250:גרם;גבינה צהובה,מוצרלה:200:גרם;קישוא:2;?תרד;?פטריות|מחממים תנור ל-180 מעלות ומגררים קישואים.~מסדרים שכבות של עגבניות, דפי לזניה, קישואים וגבינות.~אופים 45 דקות, עד שהלמעלה זהוב, ומחכים 10 דקות לפני שחותכים.|||`;
/* id|name|picture|ingredients|steps in one line */
const SD=`rice|אורז|rice|${RICE}:1.5:כוסות|לבשל לפי האריזה
ptit|פתיתים|ptit|פתיתים:250:גרם|לבשל לפי האריזה
potr|תפוחי אדמה בתנור|potr|תפוחי אדמה:6|לחתוך, לתבל בשמן זית ולצלות 40 דקות ב-200 מעלות
mash|פירה|mash|תפוחי אדמה:6|לבשל 25 דקות ולמעוך עם שמן זית ומעט מי בישול
cous|קוסקוס|cousc|קוסקוס מלא:1.5:כוסות|להכין לפי האריזה
bulg|בורגול|bulgur|בורגול:1.5:כוסות|להכין לפי האריזה
swee|בטטה בתנור|sweetc|בטטה אפויה:3|לחתוך ולצלות 35 דקות ב-200 מעלות
pasta|פסטה|pasta|${PASTA}:400:גרם|לבשל לפי האריזה`;
/* the same, and: cold ones are made fresh for every meal */
const VG=`gbean|שעועית ירוקה|gbean|שעועית ירוקה מאודה:500:גרם|לאדות 10 דקות|
carc|גזר מבושל|carc|גזר:6|לבשל 15 דקות|
broc|ברוקולי בתנור|broc|ברוקולי מאודה:1|לצלות 20 דקות ב-200 מעלות עם שמן זית|
cauli|כרובית בתנור|cauli|כרובית אפויה:1|לצלות 30 דקות ב-200 מעלות עם שמן זית|
rveg|ירקות בתנור|rveg|קישוא:2;גמבה אדומה:2;חציל אפוי:1|לחתוך ולצלות 35 דקות ב-200 מעלות עם שמן זית|
beet|סלק|beet|סלק מבושל:4|לחתוך ולתבל במעט לימון|
salad|סלט קצוץ|chopsal|מלפפון:4;עגבנייה:4;?גמבה אדומה;?לימון|לחתוך ולתבל בשמן זית ולימון|1
slaw|סלט כרוב|slaw|כרוב לבן,כרוב סגול:1;גזר:2;?לימון|לחתוך דק ולתבל בשמן זית ולימון|1`;
const parse=x=>x.split(';').filter(Boolean).map(t=>{const nice=t[0]==='?',[L,q,u]=t.replace(/^\?/,'').split(':');return {nice,L:R.EGGS.includes(L)?R.EGGS:L.split(','),q:+q||0,u:u||''}});
const MAINS=D.split('\n').map(l=>{const [id,n,m,all,f,keep,has,x,t,thu,warm,sides]=l.split('|'),[pre,pm]=thu.split(':');return {id,n,m:+m,all:+all,f,keep:!!keep,has,x:parse(x),t:t.split('~'),pre,pm:+pm||0,warm,sides:sides?sides.split(','):[]}});
const part=l=>{const [id,n,pic,x,how,cold]=l.split('|');return {id,n,pic,x:parse(x),how,cold:!!cold}},SIDES=SD.split('\n').map(part),VEGS=VG.split('\n').map(part);
const WORK=[15,30,60],PEOPLE=4,KEEP=56,LATE=21,PARTS=['b','l','d'],NAME={b:'בוקר',l:'צהריים',d:'ערב'},OVER={b:11,l:16,d:21},WHERE=['','guest','out'];
const MORNING=['panc','shak','omel','french','laba','cott','toast'];
const side=id=>SIDES.find(x=>x.id===id),veg=id=>VEGS.find(x=>x.id===id);

/* ---------- the family's dishes: ours, with what was changed, and their own ("c:" ids, kept with the light dishes in S.dish) ---------- */
const UNIT='גרם|ק"ג|קילו|כוס|כוסות|כפות|יחידות|קופסאות|חבילות|חבילה|קופסה',AMT=new RegExp(`^(.*?)[ ,:]+(\\d+(?:[.,]\\d+)?)\\s*(${UNIT})?$`);
const line=(S,t)=>{const m=t.match(AMT),q=m?+m[2].replace(',','.'):0,u=m&&m[3]||'',kg=u==='ק"ג'||u==='קילו',g=E.line(S,m?m[1]:t);return {nice:false,L:g,q:kg?q*1000:q,u:kg?'גרם':u}};
const num=q=>q%1?q%1===.5?(q>1?Math.floor(q)+' וחצי':'חצי'):String(Math.round(q*10)/10):String(q);
// 1000 grams is a kilo; one cup is "כוס"; pieces have no word
const amount=(q,u)=>!q?'':u==='גרם'&&q>=1000?num(Math.round(q/100)/10).replace(/^(\d+) וחצי$/,'$1.5')+' ק"ג':u.startsWith('כוס')?q===1?'כוס אחת':q<1?num(q)+' כוס':q%1===.5?`${Math.floor(q)===1?'כוס':Math.floor(q)+' כוסות'} וחצי`:num(q)+' כוסות':num(q)+(u?' '+u:'');
const famOf=x=>{const t=x.map(g=>g.L[0]).join();return /סלמון|דג|טונה/.test(t)?'fish':/עוף|פרגי|הודו/.test(t)?'poul':R.meaty(x.map(g=>g.L[0]))?'red':/עדש|חומוס|שעועית|טופו/.test(t)?'leg':/ביצ/.test(t)?'egg':/גבינ|ריקוטה|מוצרלה/.test(t)?'milk':''};
const all=S=>[...MAINS.map(d=>{const o=S.dish[d.id];if(!o)return d;const x=o.x?o.x.map(t=>line(S,t)):d.x;return {...d,m:o.m||d.m,x,t:o.t||d.t,...(o.x?{f:famOf(x)||d.f}:{}),...(o.t||o.x?{pre:'',pm:0}:{}),edited:true}}),
  ...Object.keys(S.dish).filter(id=>id.startsWith('c:')).map(id=>{const o=S.dish[id],x=o.x.map(t=>line(S,t));return {id,n:o.n,m:o.m,all:0,f:famOf(x),keep:!!o.k,has:'',x,t:o.t||[],pre:'',pm:0,warm:'לחמם את '+o.n,sides:SIDES.map(s=>s.id),mine:true}})];
const find=(S,id)=>all(S).find(d=>d.id===id);
const text=d=>({n:d.n,m:WORK.find(t=>d.m<=t)||60,k:d.keep,x:d.x.filter(g=>!g.nice).map(g=>[...new Set(g.L.map(E.label))].slice(0,3).join(' או ')+(g.q?` ${g.q} ${g.u}`.trimEnd():'')).join('\n'),t:d.t.join('\n')});
const write=(S,id,{n,m,k,x,t})=>{const L=s=>String(s).split('\n').map(v=>v.replace(/^[\s•*\-+]+/,'').replace(/^\d+[.)]\s+/,'').replace(/\s+/g,' ').trim()).filter(Boolean),X=L(x).map(v=>v.slice(0,60)).slice(0,14),T=L(t).map(v=>v.slice(0,200)).slice(0,8),base=MAINS.find(d=>d.id===id);n=String(n).replace(/\s+/g,' ').trim().slice(0,40);m=WORK.includes(+m)?+m:30;
  if(!base&&!n)return 'name';if(!X.length)return 'food';if(!S.dish[id]&&Object.keys(S.dish).length>=60)return 'many';
  if(!base){S.dish[id]={n,m,x:X,t:T,...(k?{k:1}:{})};return ''}const was=text(base),o={};if(m!==was.m)o.m=m;if(X.join('\n')!==was.x)o.x=X;if(T.join('\n')!==was.t)o.t=T;if(Object.keys(o).length)S.dish[id]=o;else delete S.dish[id];return ''};
const newId=()=>'c:'+Math.random().toString(36).slice(2,10);

/* ---------- the weekend on the calendar, and what is saved ----------
   meal: {'2027-01-01.d': {at: 'guest' | 'out'} | {m: main, s: side, v: [vegetables]} | {from: key of the pot, v} | {opts, pick, by: light meals, as in the evenings}, and ok: 1 | 0, no: what not to buy}
   tick: {'2027-01-01|t|task': 1, '…|b|food': 1 bought, '…|w|task': 'thu' | 'fri' moved to another day}. The date is the Friday. */
const plus=(day,n)=>{const d=new Date(day+'T12:00');d.setDate(d.getDate()+n);return R.ymd(d)};
const friday=now=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),w=d.getDay();d.setDate(d.getDate()+(w===6?now.getHours()<LATE?-1:6:5-w));return R.ymd(d)};
const keys=fri=>[fri,plus(fri,1)].flatMap(d=>PARTS.map(p=>d+'.'+p));
const over=(key,now)=>{const [d,p]=key.split('.'),t=R.ymd(now);return d<t||d===t&&now.getHours()>=OVER[p]};
const ahead=now=>keys(friday(now)).filter(k=>!over(k,now));
const home=(S,key)=>!(S.meal[key]||{}).at;
const lunch=key=>!key.endsWith('.b');
const kind=(S,key)=>{const e=S.meal[key];if(!e)return '';if(e.at)return e.at;if(e.m)return find(S,e.m)?'cook':'';if(e.from){const s=S.meal[e.from],d=s&&s.m&&find(S,s.m);return d&&d.keep&&e.from<key?'left':''}const L=(e.opts||[]).filter(id=>E.find(S,id));return e.pick?E.find(S,e.pick)?'light':'':L.length>1?'ask':''};
const tidy=(S,day)=>{const old=plus(day,-KEEP),o2=plus(day,-14);for(const k in S.meal)if(k.slice(0,10)<old)delete S.meal[k];for(const k in S.tick)if(k.slice(0,10)<o2)delete S.tick[k]};
const put=(S,key,e)=>{tidy(S,key.slice(0,10));if(e)S.meal[key]=e;else delete S.meal[key]};
const eaters=(S,key)=>keys(plus(key.slice(0,10),new Date(key.slice(0,10)+'T12:00').getDay()===6?-1:0)).filter(k=>k!==key&&(S.meal[k]||{}).from===key&&kind(S,k)==='left');

/* ---------- what fits this family ---------- */
const uses=(S,x,W)=>{const L=[];for(const g of x){const may=g.L.filter(W.may),at=may.find(W.home),n=at||may[0];if(!n){if(g.nice)continue;return null}if(g.nice&&!at)continue;L.push({n,q:g.q,u:g.u,nice:g.nice})}return L};
const has=(L,W,f)=>L.some(u=>{const p=W.P.get(u.n);return p?p[f]:f==='meat'?R.meaty([u.n]):R.tells([u.n]).includes('חלב')});
const fits=(S,d,W=E.world(S))=>{const L=uses(S,d.x,W);return !!L&&!(S.kosher&&has(L,W,'meat')&&has(L,W,'milk'))};
const extra=(S,L,W=E.world(S))=>L.filter(x=>uses(S,x.x,W));
const sidesFor=(S,d)=>d.has.includes('s')?[]:extra(S,d.sides.map(side)),vegsFor=S=>extra(S,VEGS);
const hash=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296};
// cooked meals of the weeks before and of this weekend: [{d, weeks}]
const past=(S,key)=>{const fri=friday(new Date(key.slice(0,10)+'T12:00'));return Object.keys(S.meal).filter(k=>k!==key&&S.meal[k].m).map(k=>({d:find(S,S.meal[k].m),id:S.meal[k].m,s:S.meal[k].s,w:Math.round(R.gap(fri,friday(new Date(k.slice(0,10)+'T12:00')))/7),ok:S.meal[k].ok})).filter(x=>x.d&&x.w>=0)};
// Mains for one meal, the best first: what was tasty, what was not eaten in the last weekends, another protein than the last time, and good for two meals when Saturday can use it.
const mains=(S,key,twice=false)=>{const W=E.world(S),P=past(S,key),fish=Object.keys(S.eve).some(d=>Math.abs(R.gap(key.slice(0,10),d))<=7&&S.eve[d].pick&&(E.find(S,S.eve[d].pick)||{}).f==='fish'),rate={};for(const x of P)if(x.ok!=null)rate[x.id]=(rate[x.id]||0)+(x.ok?1:-3);
  return all(S).filter(d=>!S.hide.includes(d.id)&&fits(S,d,W)).map(d=>{const same=P.filter(x=>x.id===d.id).reduce((a,x)=>Math.min(a,x.w),99),fam=P.filter(x=>x.d.f===d.f).reduce((a,x)=>Math.min(a,x.w),99);
    const s=-(same<=1?20:same===2?6:same===3?3:0)-(fam===0?5:fam===1?d.f==='red'?3:1.5:0)+Math.max(-9,Math.min(3,2*(rate[d.id]||0)))+(twice&&d.keep?5:0)+(d.f==='fish'&&!fish?1.5:0)+(d.mine?1:0)+hash(key+d.id)*2.5;return {d,s,liked:(rate[d.id]||0)>0}}).sort((a,b)=>b.s-a.s)};
// The side and the vegetables that go with a main: one cooked and one fresh, or only a fresh one when the vegetables are already in the pot. Not those of last week.
const around=(S,d,key)=>{const P=past(S,key),best=(L,t)=>L.map((x,i)=>[hash(key+t+x.id)+(P.some(y=>y.w<=1&&y.s===x.id)?-1:0)-.12*i,x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1].id)[0],V=vegsFor(S),inside=d.x.map(g=>g.L[0]),hot=best(V.filter(v=>!v.cold&&!v.x.some(g=>inside.includes(g.L[0]))),'h'),cold=best(V.filter(v=>v.cold),'c'),s=d.mine?'':best(sidesFor(S,d),'s');   // a dish of their own may be a whole meal, so they add a side by themselves
  return {...(s?{s}:{}),v:[d.has.includes('v')?'':hot,cold].filter(Boolean)}};
const cook=(S,key,id)=>{const d=find(S,id);if(d)put(S,key,{m:id,...around(S,d,key)});mend(S,key)};
const lightIds=(S,key)=>{const b=key.endsWith('.b'),used=new Set(Object.keys(S.meal).filter(k=>k!==key&&Math.abs(R.gap(k.slice(0,10),key.slice(0,10)))<=1).flatMap(k=>S.meal[k].pick?[S.meal[k].pick]:S.meal[k].opts||[])),L=E.ideas(S,key.slice(0,10),30).filter(x=>b?MORNING.includes(x.d.id):x.d.id!=='panc');return [...L.filter(x=>!used.has(x.d.id)),...L.filter(x=>used.has(x.d.id))]};
const light=(S,key,ids)=>{put(S,key,ids.length>1?{opts:ids.slice(0,3)}:{opts:ids,pick:ids[0]});mend(S,key)};
const pick=(S,key,id,by='')=>{const e=S.meal[key];if(!e||!(e.opts||[]).includes(id))return false;S.meal[key]={opts:e.opts,pick:id,...(by?{by}:{})};return true};
const rest=(S,key,from)=>put(S,key,{from,v:[extra(S,VEGS).filter(v=>v.cold).map(v=>v.id)].flatMap(L=>L.slice(0,1))});
// a pot for this meal: an earlier cooked meal of this weekend that is good again the next day
const pot=(S,key)=>{const [d]=key.split('.');return [plus(d,-1)+'.l',plus(d,-1)+'.d'].filter(k=>new Date(d+'T12:00').getDay()===6&&kind(S,k)==='cook'&&find(S,S.meal[k].m).keep).pop()||''};
// what lost its pot gets another one, or a cooked meal of its own
const mend=(S,key,own=true)=>{const fri=friday(new Date(key.slice(0,10)+'T12:00'));for(const k of keys(fri)){const e=S.meal[k];if(!e||kind(S,k))continue;delete S.meal[k];if(own&&e.from&&k!==key){const p=pot(S,k),m=mains(S,k)[0];if(p)rest(S,k,p);else if(m)cook(S,k,m.d.id)}}};
/* One tap: every meal at home gets a proposal. What is already decided stays, except a light meal that has to become the cooked one of its day. */
const arrange=(S,now)=>{const A=ahead(now),fri=friday(now),sat=plus(fri,1),did=[],free=d=>A.filter(k=>k.startsWith(d)&&lunch(k)&&home(S,k)),hot=d=>['l','d'].some(p=>/cook|left/.test(kind(S,d+'.'+p)));for(const k of A)if(S.meal[k]&&!kind(S,k))delete S.meal[k];
  const make=(k,twice)=>{const id=(mains(S,k,twice)[0]||{d:{}}).d.id;if(id){cook(S,k,id);did.push(k)}},pickOne=(d,order)=>{const F=free(d);return order.map(p=>d+'.'+p).filter(k=>F.includes(k)).sort((a,b)=>!!kind(S,a)-!!kind(S,b))[0]};
  if(!hot(fri)){const k=pickOne(fri,['d','l']);if(k)make(k,free(sat).length>0)}
  if(!hot(sat)){const k=pickOne(sat,['l','d']);if(k){const p=pot(S,k);if(p){rest(S,k,p);did.push(k)}else make(k,!free(fri).length)}}   // Friday out: a dish that can be made ahead
  for(const k of A)if(home(S,k)&&!kind(S,k)){const L=lightIds(S,k);if(!L.length)continue;light(S,k,k===sat+'.b'?E.pair(L):[L[0].d.id]);did.push(k)}return did};
// where: '' at home | 'guest' | 'out'. When the plan is already made, it mends itself.
const where=(S,key,at,now)=>{const made=ahead(now).some(k=>kind(S,k)&&home(S,k)),was=(S.meal[key]||{}).at||'';if(was===at)return;put(S,key,at?{at}:null);mend(S,key,!made);if(made)arrange(S,now)};
const waiting=(S,now)=>ahead(now).find(k=>kind(S,k)==='ask')||'';
// the last cooked meal that nobody was asked about, for five days
const unrated=(S,now)=>Object.keys(S.meal).filter(k=>S.meal[k].m&&over(k,now)&&R.gap(R.ymd(now),k.slice(0,10))<=5&&find(S,S.meal[k].m)).sort().filter(k=>S.meal[k].ok==null).pop()||'';

/* ---------- shopping: everything the plan needs, with amounts ---------- */
const at=(S,fri,n,W)=>FRESH.includes(n)?!!S.tick[fri+'|b|'+n]:W.home(R.EGGS.includes(n)?R.EGGS.find(W.home)||n:n);
// what one meal needs: [{n, q, u, nice, home}]
const needs=(S,key,W=E.world(S))=>{const e=S.meal[key],K=kind(S,key),fri=friday(new Date(key.slice(0,10)+'T12:00')),L=[],add=(x,k)=>{for(const u of uses(S,x,W)||[])L.push({...u,q:u.q*k,twice:k>1})};
  if(K==='cook'){const k=1+eaters(S,key).length;add(find(S,e.m).x,k);if(e.s&&side(e.s))add(side(e.s).x,k);for(const v of e.v||[])if(veg(v))add(veg(v).x,veg(v).cold?1:k)}
  else if(K==='left')for(const v of e.v||[]){if(veg(v))add(veg(v).x,1)}
  else if(K==='light')for(const u of E.see(S,E.find(S,e.pick),W).uses)L.push({n:u.n,q:0,u:'',nice:u.nice});
  return join(L).map(u=>({...u,home:at(S,fri,u.n,W)}))};
const join=L=>{const M=new Map();for(const u of L){const n=R.EGGS.includes(u.n)?R.EGGS[0]:u.n,o=M.get(n);if(!o)M.set(n,{...u,n});else{if(!o.q||!u.q||o.u===u.u||!u.u&&!o.u)o.q+=u.q,o.u=o.u||u.u;o.nice=o.nice&&u.nice;o.twice=o.twice||u.twice}}return [...M.values()]};
// {buy: [{n, p, amt, days}], check: at home, but worth a look because a lot is needed}
const list=(S,now)=>{const W=E.world(S),M=new Map(),C=new Map(),fri=friday(now);for(const key of ahead(now))for(const u of needs(S,key,W)){if(u.nice)continue;const e=S.meal[key];if((e.no||[]).includes(u.n))continue;const T=u.home?C:M,o=T.get(u.n)||{n:u.n,p:W.P.get(u.n)||null,q:0,u:'',days:[]};if(u.q&&(!o.q||o.u===u.u)){o.q+=u.q;o.u=u.u}for(const d of [key,...(u.twice?eaters(S,key):[])].map(k=>k.slice(0,10)))if(!o.days.includes(d))o.days.push(d);T.set(u.n,o)}
  const out=T=>[...T.values()].map(o=>({n:o.n,p:o.p,amt:amount(o.q,o.u),days:o.days.sort()}));return {fri,buy:out(M),check:out(C).filter(x=>x.amt)}};
const got=(S,n,on,now)=>{if(FRESH.includes(n)){const k=friday(now)+'|b|'+n;if(on)S.tick[k]=1;else delete S.tick[k]}else E.got(S,n,on,now);if(on)for(const k of keys(friday(now)))if(S.meal[k]&&(S.meal[k].no||[]).includes(n))S.meal[k]={...S.meal[k],no:S.meal[k].no.filter(x=>x!==n)}};
const skip=(S,now,n)=>{for(const k of ahead(now))if(['cook','left','light'].includes(kind(S,k))&&needs(S,k).some(u=>u.n===n))S.meal[k]={...S.meal[k],no:[...new Set([...(S.meal[k].no||[]),n])]}};

/* ---------- what to prepare, and when ---------- */
// [{slot: 'thu' | 'fri' | key of a meal, id, t, sub, m, who: a child, move: the other day it can go to, on}]
const tasks=(S,now)=>{const fri=friday(now),out=[],kids=[...S.kids].sort((a,b)=>a.age-b.age),add=(slot,id,t,sub,m,o={})=>{const w=S.tick[fri+'|w|'+id],can=slot==='thu'||slot==='fri';out.push({slot:can&&w||slot,id,t,sub,m,...o,move:can?(w||slot)==='thu'?'fri':'thu':'',on:!!S.tick[fri+'|t|'+id]})};
  for(const key of keys(fri)){const K=kind(S,key),e=S.meal[key];if(K!=='cook'&&K!=='left')continue;const k=K==='cook'?1+eaters(S,key).length:1,twice=k>1?'כמות לשתי ארוחות':'',d=find(S,K==='cook'?e.m:S.meal[e.from].m),V=(e.v||[]).map(veg).filter(Boolean);
    if(K==='cook'){const early=d.keep;if(early&&d.pre)add('thu',key+'~pre',d.pre,twice,d.pm);
      add(early?'fri':key,key+'~main','לבשל '+d.n,[twice,d.all?`${d.all} דקות בסך הכול`:''].filter(Boolean).join(', '),d.m,{dish:d.id});
      const s=e.s&&side(e.s);if(s)add(early?'fri':key,key+'~side',s.n,[s.how,twice].filter(Boolean).join('. '),10);
      for(const v of V)if(!v.cold)add(early?'fri':key,key+'~'+v.id,v.n,[v.how,twice].filter(Boolean).join('. '),10);
      if(early)add(key,key+'~warm',d.warm||'לחמם את '+d.n,'',5)}
    else add(key,key+'~warm',d.warm||'לחמם את '+d.n,'עד שהכול חם מאוד גם באמצע',5);
    const cold=V.filter(v=>v.cold);if(cold.length&&kids[0])add(key,key+'~wash','לשטוף ירקות לסלט','',5,{who:kids[0]});for(const v of cold)add(key,key+'~'+v.id,v.n,v.how,10);
    if(kids.length)add(key,key+'~table','לערוך שולחן','',5,{who:kids[kids.length-1]})}
  return out};
const move=(S,now,id)=>{const t=tasks(S,now).find(x=>x.id===id);if(t&&t.move)S.tick[friday(now)+'|w|'+id]=t.move};
const tick=(S,now,id,on)=>{const k=friday(now)+'|t|'+id;if(on)S.tick[k]=1;else delete S.tick[k]};
// raw meat or fish that is cooked only on Saturday should not wait in the fridge since Wednesday
const late=(S,now)=>keys(friday(now)).filter(k=>kind(S,k)==='cook'&&new Date(k.slice(0,10)+'T12:00').getDay()===6&&/red|poul|fish/.test(find(S,S.meal[k].m).f)&&!find(S,S.meal[k].m).keep).map(k=>find(S,S.meal[k].m));
const api={FRESH,MAINS,SIDES,VEGS,WORK,PEOPLE,PARTS,NAME,WHERE,MORNING,amount,all,find,text,write,newId,side,veg,plus,friday,keys,over,ahead,home,kind,eaters,fits,sidesFor,vegsFor,mains,cook,lightIds,light,pick,rest,pot,put,mend,arrange,where,waiting,unrated,needs,list,got,skip,tasks,move,tick,late};
if(node)module.exports=api;else window.Weekend=api;
}
