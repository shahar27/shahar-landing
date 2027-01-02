// Light evening meals: one meal for everybody. The parents get ideas that fit the time and what is at home, a child chooses between them, and what is missing goes to the shopping list by itself.
// Every idea of ours has a protein, a vegetable or a fruit, and a grain that can be whole. Familiar tastes only. The minutes are our estimate.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,Q=node?require('./riddles.js'):window.Riddles;
/* A group is several products that can take the same place, the best one first: what is at home is taken. */
const G={bread:'לחם חיטה מלאה,לחם כוסמין מלא,לחם שיפון מלא,לחמנייה מלאה,פיתה מלאה,לחם חצי חצי,לחם ללא גלוטן,לחם רגיל,חלה',pita:'פיתה מלאה,פיתה רגילה',wrap:'טורטייה מלאה,טורטייה רגילה,לאפה',
 egg:R.EGGS.join(),crisp:'מלפפון,גמבה אדומה,גזר,פלפל כתום,פלפל צהוב,קולרבי,חסה,צנונית',salad:'עגבנייה,עגבניות שרי,סלט ירקות קצוץ,חסה,גמבה אדומה,כרוב סגול,גזר,סלט כרוב',melt:'גבינה צהובה,מוצרלה',soft:"קוטג',גבינה לבנה,ריקוטה,לאבנה",
 small:'קוסקוס מלא,בורגול,קינואה',yog:'יוגורט טבעי,יוגורט יווני,יוגורט סויה ללא תוספת סוכר',green:'ברוקולי מאודה,שעועית ירוקה מאודה,כרובית אפויה,אפונה ירוקה',fruit:'תות שדה,תפוח,קלמנטינה,קיווי,ענבים,מנגו,אפרסק,אוכמניות'};
// Ingredients that are not products of the game, and what they are here: p protein, v vegetable. Oil, salt and water are not mentioned.
const PANTRY={'עדשים כתומות':'p','בצל':'v'};
// id|name|minutes|f: what the protein is, so that it changes from evening to evening|groups, ? is for something that is only nice to have|steps|a job for a small child / for a big one
const D=`pita|פיתה עם חומוס וירקות|5|leg|pita;ממרח חומוס;crisp;salad;?egg;?מלפפון חמוץ|מחממים את הפיתות דקה.;מורחים חומוס וחותכים ירקות.;ביצה קשה שנשארה מהבוקר? חותכים וממלאים.|לשטוף את הירקות/למרוח חומוס
tuna|טורטייה עם טונה ותירס|5|fish|wrap;טונה במים,סלט טונה;תירס;crisp;?אבוקדו|מסננים את הטונה והתירס ומערבבים יחד.;מפזרים על הטורטייה עם ירקות חתוכים.;מגלגלים וחותכים לשניים.|לערבב טונה ותירס/לגלגל את הטורטיות
cott|לחם, גבינה וסלט|5|milk|bread;soft;crisp;salad;?אבוקדו;?זיתים|קולים את הלחם.;חותכים ירקות.;כל אחד מרכיב לעצמו.|לסדר את הירקות בצלחת/למרוח את הגבינה
laba|פיתה עם לאבנה וזעתר|5|milk|pita;לאבנה,גבינה לבנה;זעתר;crisp;salad;?זיתים|מחממים את הפיתות דקה.;מורחים לאבנה ומפזרים זעתר.;מגישים עם ירקות חתוכים.|לפזר זעתר/לחתוך מלפפון בסכין מעוגלת
cold|טורטייה עם גבינה צהובה וירקות|5|milk|wrap;melt;crisp;salad;?אבוקדו|מניחים על הטורטייה גבינה וירקות חתוכים דק.;מגלגלים חזק וחותכים לשניים.|לסדר את הירקות על הטורטייה/לגלגל את הטורטיות
omel|חביתה, לחם וסלט|10|egg|egg;bread;crisp;salad;?soft|חותכים סלט.;טורפים ביצים ומטגנים משני הצדדים, עד שהביצה יציבה.;מגישים עם לחם.|לטרוף ביצים במזלג/לשבור ביצים לקערה
toast|טוסט גבינה וירקות|10|milk|bread;melt;salad;crisp;?זיתים|ממלאים את הלחם בגבינה ובעגבנייה.;קולים בטוסטר עד שהגבינה נמסה.;מחכים דקה שיתקרר, ומגישים עם ירקות.|לסדר את הגבינה/להרכיב את הטוסטים
quesa|קסדייה עם גבינה ותירס|10|milk|wrap;melt;תירס;crisp;?ממרח שעועית לבנה|מפזרים גבינה ותירס על חצי טורטייה ומקפלים.;מחממים במחבת 2 דקות מכל צד.;חותכים למשולשים ומגישים עם ירקות.|לפזר תירס וגבינה/לקפל את הטורטיות
french|לחם מטוגן בביצה וירקות|10|egg|bread;egg;crisp;salad;?soft|טורפים ביצים וטובלים בהן את הלחם.;מטגנים 2 דקות מכל צד, עד שהביצה יציבה.;מגישים עם ירקות חתוכים.|לטבול את הלחם בביצה/לטרוף את הביצים
pizza|פיצה על פיתה וירקות|12|milk|pita;רוטב עגבניות;melt;crisp;?פטריות;?זיתים;?תירס|מחממים תנור ל-200 מעלות.;מורחים רוטב על הפיתות ומפזרים גבינה ותוספות.;אופים 8 דקות, עד שהגבינה נמסה.;מגישים עם ירקות חתוכים.|לפזר גבינה ותוספות/להרכיב את הפיצות
cous|קוסקוס עם חומוס וירקות|12|leg|small;גרגרי חומוס מבושלים;גזר,דלעת אפויה,בטטה אפויה;קישוא,גמבה אדומה,כרוב לבן;?לימון|מכינים את הקוסקוס לפי האריזה.;מאדים את הירקות החתוכים במעט מים 8 דקות.;מוסיפים את החומוס לעוד 2 דקות.;מגישים על הקוסקוס.|לשטוף את גרגרי החומוס/לערבב את הקוסקוס במזלג
shak|שקשוקה|15|egg|egg;רוטב עגבניות;bread;גמבה אדומה,crisp;?עדשים מבושלות;?גבינה בולגרית|מאדים גמבה חתוכה במחבת עם מעט שמן זית, 3 דקות.;מוסיפים רוטב עגבניות ומרתיחים. אפשר גם כמה כפות עדשים.;שוברים פנימה ביצים ומכסים, עד שהחלמון קשה.;מגישים עם לחם.|לסדר את הלחם בסלסלה/לשבור ביצים לקערה
sabi|סביח בפיתה|15|egg|pita;egg;חציל אפוי;טחינה מוכנה,טחינה גולמית;crisp;salad;?מלפפון חמוץ|מבשלים ביצים 10 דקות ומקלפים.;מחממים פרוסות חציל אפוי.;ממלאים את הפיתות בחציל, ביצה, ירקות וטחינה.|לקלף ביצים קשות/לערבב את הטחינה
panc|פנקייק בננה עם יוגורט ופרי|15|egg|שיבולת שועל;egg;בננה;yog;fruit;?קינמון|מועכים בננה עם ביצה וכמה כפות שיבולת שועל.;מטגנים פנקייקים קטנים, 2 דקות מכל צד.;מגישים עם יוגורט ופרי חתוך.|למעוך בננה במזלג/לערבב את הבלילה
bata|בטטה אפויה עם גבינה|15|milk|בטטה אפויה;soft;bread;crisp;?תירס|שוטפים בטטות ודוקרים במזלג.;מחממים במיקרו 8 עד 10 דקות, עד שהן רכות.;פותחים, ממלאים בגבינה ומגישים עם ירקות ולחם.|לדקור את הבטטה במזלג/למלא בגבינה
fala|פלאפל בפיתה|20|leg|pita;פלאפל אפוי;טחינה מוכנה,טחינה גולמית;crisp;salad;?מלפפון חמוץ|מחממים פלאפל מוכן בתנור לפי האריזה.;חותכים סלט.;ממלאים את הפיתות ומוסיפים טחינה.|לשטוף את הירקות/לערבב את הטחינה
pasta|פסטה ברוטב עגבניות וגבינה|20|milk|פסטה מלאה;רוטב עגבניות;גבינה צהובה,מוצרלה,גבינה בולגרית;crisp;?עדשים מבושלות;?בזיליקום|מבשלים פסטה לפי האריזה.;מחממים רוטב עגבניות. עדשים מבושלות ברוטב כמעט לא מרגישים.;מערבבים, מפזרים גבינה ומגישים עם ירקות חתוכים.|לפזר גבינה/לערבב את הפסטה ברוטב
paste|פסטה עם טונה ותירס|20|fish|פסטה מלאה;טונה במים;תירס;green,crisp;?שמן זית;?לימון|מבשלים פסטה לפי האריזה.;מסננים טונה ותירס.;מערבבים הכול עם מעט שמן זית ולימון.|לסחוט לימון/לערבב את הפסטה
mac|פסטה, גבינה וברוקולי|20|milk|פסטה מלאה;melt;green;?soft|מבשלים פסטה, וב-4 הדקות האחרונות מוסיפים את הברוקולי לסיר.;מסננים ושומרים חצי כוס ממי הבישול.;מערבבים עם הגבינה ומעט מהמים עד שנהיה רוטב.|לפזר גבינה/להפריד את הברוקולי לפרחים
fish|סלמון, קוסקוס וברוקולי|25|fish|סלמון אפוי;small;green;?לימון|מחממים תנור ל-200 מעלות ומתבלים את הסלמון.;אופים 12 עד 15 דקות, עד שהוא מתפרק במזלג.;בינתיים מכינים קוסקוס ומאדים ברוקולי.;בודקים שאין עצמות ומגישים.|לסחוט לימון/לערבב את הקוסקוס במזלג
majad|מג'דרה עם יוגורט וסלט|25|leg|בורגול,קוסקוס מלא;עדשים מבושלות;בצל;yog;crisp;salad|מטגנים בצל קצוץ עד שהוא זהוב.;מוסיפים בורגול, עדשים ומים, ומבשלים לפי האריזה של הבורגול.;מגישים עם יוגורט וסלט.|לשטוף את העדשים/לחתוך מלפפון בסכין מעוגלת
soup|מרק עדשים כתומות ולחם|30|leg|עדשים כתומות;גזר;בצל;bread;?לימון|מטגנים בצל וגזר קצוצים 5 דקות.;מוסיפים כוס וחצי עדשים שטופות ו-6 כוסות מים.;מבשלים 20 דקות, עד שהכול רך, וטוחנים.;מגישים עם לחם קלוי.|לשטוף את העדשים במסננת/לקלף גזר בקולפן
leviv|לביבות קישואים עם יוגורט|30|egg|קישוא;egg;שיבולת שועל;yog;salad;?גבינה בולגרית|מגררים קישואים וסוחטים היטב.;מערבבים עם ביצים וכמה כפות שיבולת שועל.;מטגנים או אופים לביבות קטנות עד שהן זהובות.;מגישים עם יוגורט וסלט.|לסחוט את הקישוא/לערבב את הבלילה`;
const flat=t=>[...new Set(t.split(',').flatMap(x=>G[x]?G[x].split(','):[x]))];
const parse=x=>x.split(';').map(t=>({nice:t[0]==='?',L:flat(t.replace(/^\?/,''))}));
const DISHES=D.split('\n').map(l=>{const [id,n,m,f,x,t,j]=l.split('|');return {id,n,m:+m,f,x:parse(x),t:t.split(';'),jobs:j.split('/')}});
const TIMES=[5,15,30],FRESH=28,AHEAD=3,WEEK=5,LATE=21,EVES=[0,1,2,3,4];   // Friday and Saturday are planned in another way. WEEK: with weekday lunches a whole school week of evenings can be planned
const LABEL=new Map([...R.EGGS.map(e=>[e,'ביצים']),['עדשים מבושלות','עדשים מבושלות או מקופסה'],['גרגרי חומוס מבושלים','גרגרי חומוס'],['ברוקולי מאודה','ברוקולי'],['שעועית ירוקה מאודה','שעועית ירוקה'],['כרובית אפויה','כרובית'],['בטטה אפויה','בטטה'],['חציל אפוי','חציל'],['סלמון אפוי','סלמון'],['פלאפל אפוי','פלאפל'],['דלעת אפויה','דלעת'],['סלק מבושל','סלק'],['כרוב לבן','כרוב']]);
const label=n=>LABEL.get(n)||n.replace(/^m:/,'');

/* The dishes of this family: ours, with what the parents changed, and their own. dish: {id: {n, m, x: [lines], t: [steps]}}. A line may name a choice: "לחם או פיתה". */
const byName=S=>{const M=new Map();for(const p of R.all(S))if(!p.from&&p.cat!==7){M.set(p.n,p.id);if(!M.has(label(p.id)))M.set(label(p.id),p.id)}M.set('ביצים','ביצה קשה').set('ביצה','ביצה קשה').set('לחם','לחם חיטה מלאה').set('פיתה','פיתה מלאה').set('פיתות','פיתה מלאה').set('טורטייה','טורטייה מלאה').set('פסטה','פסטה מלאה').set('טונה','טונה במים').set('חומוס','ממרח חומוס').set('יוגורט','יוגורט טבעי');return M};
const line=(M,t)=>({nice:false,L:[...new Set(t.split(' או ').map(x=>x.trim()).filter(Boolean).flatMap(x=>{const id=M.get(x);return !id?[x]:R.EGGS.includes(id)?R.EGGS:[id]}))]});
const FAM=[['fish',/טונה|סלמון|סרדינ|דג(?=\s|$)|דגים/],['egg',/ביצ|חבית/],['leg',/חומוס|עדש|פלאפל|שעועית|אדממה|טופו|חומוס/],['milk',/גבינ|יוגורט|קוטג|לאבנה|מוצרלה|ריקוטה|חלומי/]];
const all=S=>{const M=byName(S),own=(id,o)=>{const x=(o.x||[]).map(t=>line(M,t)).filter(g=>g.L.length);return {id,n:o.n,m:o.m,x,t:o.t||[],jobs:null,mine:true,f:(FAM.find(([,r])=>x.some(g=>r.test(g.L[0])))||[''])[0]}};
  return [...DISHES.map(d=>{const o=S.dish[d.id];return o?{...d,m:o.m||d.m,...(o.x?{x:own('',o).x,f:own('',o).f||d.f}:{}),...(o.t?{t:o.t}:{}),edited:true}:d}),...Object.keys(S.dish).filter(id=>id.startsWith('o:')).map(id=>own(id,S.dish[id]))]};
const find=(S,id)=>all(S).find(d=>d.id===id);

/* What a dish means in this home now. An ingredient that one child may not have is not taken for anybody: it is one meal. */
const world=S=>{const P=new Map(R.all(S).map(p=>[p.id,p])),bad=new Map();
  const may=n=>{if(bad.has(n))return bad.get(n);const p=P.get(n),v=p?!S.off.includes(n)&&S.kids.every(k=>!R.blocked(p,k)):!R.tells([n]).some(a=>S.kids.some(k=>k.alg.includes(a)));bad.set(n,v);return v};
  return {P,may,home:n=>P.has(n)?R.stocked(S,n):S.have.includes(n)}};
// {ok: can be offered, uses: [{n, home, nice, first}], miss: names to buy}. first: the best one of the group, when another takes its place
const see=(S,d,W=world(S))=>{const uses=[],taken=new Set();let ok=true;
  for(const g of d.x){const L=g.L.filter(n=>W.may(n)&&!taken.has(n)),at=L.find(W.home);if(g.nice){if(at){uses.push({n:at,home:true,nice:true});taken.add(at)}continue}
    const n=at||L[0];if(!n){if(g.L.some(W.may))continue;ok=false;break}for(const e of R.EGGS.includes(n)?R.EGGS:[n])taken.add(e);uses.push({n,home:!!at,nice:false,first:at&&at!==L[0]&&!R.EGGS.includes(at)?L[0]:''})}
  const has=f=>uses.some(u=>{const p=W.P.get(u.n);return p&&p[f]});if(ok&&S.kosher&&has('meat')&&has('milk'))ok=false;
  return {ok:ok&&uses.length>0,uses,miss:ok?uses.filter(u=>!u.home).map(u=>u.n):[]}};

/* The evenings. eve: {day: {opts: what the children may choose from, pick, by: the child who chose, ok: 1 tasty | 0 not, no: what not to buy for it}} */
const next=(now,n=AHEAD)=>{const L=[],d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+(now.getHours()>=LATE?1:0),12);for(let i=0;i<12&&L.length<n;i++,d.setDate(d.getDate()+1))if(EVES.includes(d.getDay()))L.push(R.ymd(d));return L};
const past=(S,day)=>Object.keys(S.eve).filter(d=>d<day&&S.eve[d].pick).sort().reverse();
const turn=S=>{const L={...S.eve,...S.meal},D=Object.keys(L).filter(d=>L[d].by).sort(),last=k=>D.reduce((a,d)=>L[d].by===k.id?d:a,'');   // the weekend breakfasts (weekend.js) are part of the same turns
 return S.kids.map((k,i)=>[last(k),i,k]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1])[0][2]};
const hash=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296};
const famOf=id=>(FAM.find(([,r])=>r.test(id))||[''])[0];
// Ideas for one evening, the best first: what completes the day and the week (nutri.js), what was tasty, and another protein than yesterday, the coming evenings and today's boxes.
// What is at home does not matter, because what is missing goes to the shopping list, unless the parents asked to stay with what there is (S.near). Nothing to think about.
const GAIN=1.1;
const only=(S,L)=>S.near&&L.some(x=>!x.miss.length)?L.filter(x=>!x.miss.length):L;
const ideas=(S,day,limit,noon=api.noon(S,day),key=day+'.d')=>{const W=world(S),G=api.gain(S,key,W),near=[...Object.entries(S.eve),...Object.entries(S.meal)].map(([d,e])=>[d.slice(0,10),e.pick]).filter(([d,id])=>d!==day&&id&&Math.abs(R.gap(day,d))<=7).map(([d,id])=>({g:Math.abs(R.gap(day,d)),d:find(S,id)})).filter(x=>x.d);
  const rate={};for(const d of Object.keys(S.eve))if(S.eve[d].pick&&S.eve[d].ok!=null)rate[S.eve[d].pick]=(rate[S.eve[d].pick]||0)+(S.eve[d].ok?1:-2);
  const box=new Set(S.kids.flatMap(k=>k.day===day?R.parts(k):Object.keys(k.ate||{}).filter(id=>k.ate[id]===day)).map(famOf).filter(Boolean)),known=near.filter(x=>x.g<7).length>=3,older=new Set(Object.keys(S.eve).filter(d=>R.gap(day,d)>7&&R.gap(day,d)<=14).map(d=>S.eve[d].pick));
  return all(S).filter(d=>d.m<=limit&&!S.hide.includes(d.id)).map(d=>{const v=see(S,d,W);if(!v.ok||noon&&noon.meat&&v.uses.some(u=>(W.P.get(u.n)||{}).milk))return null;const same=near.filter(x=>x.d.id===d.id),fam=near.filter(x=>x.d.f===d.f),yes=fam.some(x=>x.g<=1),fresh=known&&d.f&&!fam.length;
    const g=G(v.uses.map(u=>u.n));let s=-(S.near?6:.15)*v.miss.length+api.GAIN*g.s+Math.max(-6,Math.min(3,2*(rate[d.id]||0)))-(same.length?9:0)-(older.has(d.id)?2:0)-(yes?3:fam.length?.8:0)-(box.has(d.f)?1:0)-(noon&&noon.f===d.f?3:0)+(fresh&&/leg|fish/.test(d.f)?2:0)+hash(day+d.id)*1.6;if(limit>5&&d.m<=5)s-=.6;if(limit>15&&d.m<=15)s-=.4;
    return {d,...v,s,adds:g.adds,more:g.more,liked:(rate[d.id]||0)>0,fresh:fresh&&/leg|fish/.test(d.f)}}).filter(Boolean).sort((a,b)=>b.s-a.s)};
// "Only what is at home" is only that, as long as there is such a dish. When there is none, the ones that need the least come first.
// Two to choose from are never the same protein, when there is another.
const pair=L=>{const a=L[0];if(!a)return [];const b=L.slice(1,8).find(x=>x.d.f!==a.d.f)||L[1];return b?[a.d.id,b.d.id]:[a.d.id]};
const set=(S,day,e)=>{const old=R.ymd(new Date(new Date(day+'T12:00').getTime()-FRESH*864e5));for(const d of Object.keys(S.eve))if(d<old)delete S.eve[d];if(e)S.eve[day]=e;else delete S.eve[day]};
const offer=(S,day,opts)=>set(S,day,opts.length>1?{opts:opts.slice(0,3)}:opts.length?{opts,pick:opts[0]}:null);
const pick=(S,day,id,by='')=>{const e=S.eve[day];if(!e||!e.opts.includes(id))return false;S.eve[day]={opts:e.opts,pick:id,...(by?{by}:{})};return true};
// One tap: every coming evening that has nothing yet gets two ideas for the children, and none comes back twice.
const arrange=(S,now,limit,D=next(now))=>{const did=[];for(const day of D){if(S.eve[day])continue;const used=new Set(D.flatMap(d=>S.eve[d]?S.eve[d].opts:[])),L=ideas(S,day,limit),F=L.filter(x=>!used.has(x.d.id));const o=pair(F.length>1?F:L);if(o.length){offer(S,day,o);did.push(day)}}return did};
// waits for a child: the first coming evening with a choice that nobody made
const waiting=(S,now)=>next(now).find(d=>S.eve[d]&&!S.eve[d].pick&&S.eve[d].opts.filter(id=>find(S,id)).length>1)||'';
// What to buy for the coming evenings that were decided: [{n, days}]
const buy=(S,now)=>{const W=world(S),M=new Map();for(const day of next(now,WEEK)){const e=S.eve[day],d=e&&e.pick&&find(S,e.pick);if(!d)continue;for(const n of see(S,d,W).miss)if(!(e.no||[]).includes(n))M.set(n,[...(M.get(n)||[]),day])}return [...M].map(([n,days])=>({n,days,p:W.P.get(n)||null}))};
const skip=(S,now,n)=>{for(const day of next(now,WEEK)){const e=S.eve[day];if(e&&e.pick)S.eve[day]={...e,no:[...new Set([...(e.no||[]),n])]}}};
// at home, or ran out. Eggs are one thing, in every form
const got=(S,n,on,now)=>{const p=R.all(S).find(x=>x.id===n);if(p)R.setStock(S,(R.EGGS.includes(n)?R.EGGS:[n]).filter(x=>x===n||!S.off.includes(x)),on?'in':'out',now);else S.have=on?[...new Set([...S.have,n])]:S.have.filter(x=>x!==n);if(on)for(const d of Object.keys(S.eve))if((S.eve[d].no||[]).includes(n))S.eve[d]={...S.eve[d],no:S.eve[d].no.filter(x=>x!==n)}};
// yesterday's meal, or the last one of the past days, to ask once if it was tasty
const unrated=(S,now)=>{const today=R.ymd(now),d=past(S,today)[0];return d&&S.eve[d].ok==null&&R.gap(today,d)<=3&&find(S,S.eve[d].pick)?d:''};
const helpers=(S,d)=>d.jobs?S.kids.slice(0,2).map((k,i,L)=>({k,t:d.jobs[L.length>1&&L[0].age===L[1].age?i:L.length>1?(k.age===Math.max(...L.map(x=>x.age))?1:0):k.age<6?0:1]})):[];
// a dish that the parents wrote or changed. '' when it is fine, or what is missing
const write=(S,id,{n,m,x,t})=>{const L=s=>String(s).split('\n').map(v=>v.replace(/^[\s•*\-+\d.)]+/,'').replace(/\s+/g,' ').trim()).filter(Boolean),X=L(x).map(v=>v.slice(0,60)).slice(0,14),T=L(t).map(v=>v.slice(0,200)).slice(0,8),base=DISHES.find(d=>d.id===id);n=String(n).replace(/\s+/g,' ').trim().slice(0,40);m=TIMES.includes(+m)?+m:15;
  if(!base&&!n)return 'name';if(!X.length)return 'food';if(!base&&!S.dish[id]&&Object.keys(S.dish).length>=40)return 'many';
  if(!base){S.dish[id]={n,m,x:X,t:T};return ''}const was=text(base),o={};if(m!==bucket(base.m))o.m=m;if(X.join('\n')!==was.x)o.x=X;if(T.join('\n')!==was.t)o.t=T;if(Object.keys(o).length)S.dish[id]=o;else delete S.dish[id];return ''};
const bucket=m=>TIMES.find(t=>m<=t)||30;
const text=d=>({n:d.n,m:bucket(d.m),x:d.x.filter(g=>!g.nice).map(g=>[...new Set(g.L.map(label))].slice(0,3).join(' או ')).join('\n'),t:d.t.join('\n')});
// worth doing twice at once: these keep well in the freezer
const TWICE={soup:'להכין סיר כפול ולהקפיא חצי. ערב עמוס אחד כבר מוכן.',leviv:'להכין כמות כפולה ולהקפיא. מחממים ישר מהמקפיא בתנור או בטוסטר.',panc:'להכין כמות כפולה ולהקפיא. מחממים בטוסטר.',shak:'להכין כמות כפולה של הרוטב, לפני הביצים, ולהקפיא חצי.',majad:'להכין כמות כפולה, בלי היוגורט, ולהקפיא חצי.',pasta:'להכין כמות כפולה של הרוטב ולהקפיא חצי.'};
const newId=()=>'o:'+Math.random().toString(36).slice(2,10);
const api={noon:()=>null,gain:()=>()=>({s:0,adds:[],more:[]}),GAIN,line:(S,t)=>line(byName(S),t).L,TWICE,DISHES,TIMES,PANTRY,label,all,find,see,world,next,turn,ideas,only,pair,offer,pick,set,arrange,waiting,buy,skip,got,unrated,helpers,write,text,newId,bucket};
if(node)module.exports=api;else window.Evening=api;
}
