// One shopping list out of everything that asks for a product: what was added by hand, the evenings, the lunches, the weekend and what is made at home.
// A product is written once, by the shelf it stands on. What was ticked waits in the cart (S.bag) until the shopping is finished, so a wrong tap costs nothing and the other phone sees it too.
// Things for the house that are not food (S.house) live only here: the children never see them.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,E=node?require('./evening.js'):window.Evening,W=node?require('./weekend.js'):window.Weekend,L=node?require('./lunch.js'):window.Lunch;
const AISLES=[['veg','ירקות ופירות'],['cold','מקרר'],['meat','בשר ודגים'],['bread','לחם ומאפים'],['frozen','קפואים'],['dry','יבשים ושימורים'],['home','לבית ועוד']],HOURS=3,MOST=60;
const set=t=>new Set(t.split('|'));
// what does not stand where the rest of its group stands
const ODD=[['veg',set('אבוקדו|לימון|נענע|בזיליקום|פטרוזיליה|שמיר|בצל ירוק')],['dry',set('טונה במים|סרדינים|גרגרי חומוס מבושלים|עדשים מבושלות|מלפפון חמוץ|תירס|תמר|צימוקים וחמוציות|משמש מיובש|רסק תפוחים ללא תוספת סוכר')],
  ['meat',set('סלמון אפוי|חזה עוף ביתי|חזה הודו ביתי|נקניק')],['frozen',set('פלאפל אפוי|אדממה|קציצות עדשים|אפונה ירוקה')],['cold',set('חלב|גבינת שמנת|גבינת שמנת זיתים|שמנת חמוצה|ממרח חצילים|ממרח פלפלים|מטבוחה|פסטו')],['bread',set('לחמניות גבינה|מאפה זעתר|פנקייק שיבולת שועל ובננה|מאפינס ירקות מקמח מלא')]];
const CAT=['dry','cold','veg','veg','dry','dry','dry','dry','frozen'];   // by the groups of rules.js
// by the name, for what is only an ingredient. The first that fits
const WORD=[['frozen',/קפוא/],['dry',/יבש|מקופסה|מרוסקות|קמח|פירורי|ללא גלוטן$/],['meat',/^(בשר|כרעי|חזה|פרגיות|עוף|הודו|פילה|סלמון|דג|שוק|כבד|קבב)/],['cold',/^(חמאה|חלב$|שמנת|גבינ|יוגורט|ביצ|טופו)/],['veg',/^(בצל|תפוח|שום|סלק|ברוקולי|כרוב|שעועית ירוקה|בטט|דלעת|חציל|ירק|עגבני|מלפפון|גזר|פלפל [אצכ]|קישוא|פטריות|חסה|תרד|סלרי|לימון|כוסברה)/]];
const aisle=(n,p)=>{if(p&&!p.mine){const o=ODD.find(([,L])=>L.has(p.id));if(o)return o[0];return p.cat===0&&/^(לחם|לחמני|פית|טורטי|חלה|בגט|לאפה|בייגל)/.test(p.id)?'bread':CAT[p.cat]}const w=WORD.find(([,r])=>r.test(n));return w?w[0]:p?CAT[p.cat]:'dry'};
// the key of a line: the product, its kind (9%), and for fresh meat and fish the meal it is bought for: @w the weekend, @h the lunches
const keyOf=(n,k='',at='')=>n+(k?'|'+k:'')+(at?'@'+at:''),split=key=>{const [,n,k='',at='']=key.match(/^(.*?)(?:\|([^@|]*))?(?:@([wh]))?$/s);return {n,k,at}};
const HOUSE='בית:';
/* Every line: {key, n, p, k, amt, aisle, by: who asks (cart, eve, lack, wk, lw), eve: days, days, keys: meals, for: what is made at home, later: only for the weekend and there is time, on: in the cart} */
const rows=(S,now)=>{const evb=E.buy(S,now),wkb=W.list(S,now),lwb=L.list(S,now),lkb=R.lack(S),P=new Map(R.all(S).map(p=>[p.id,p])),M=new Map();
  const put=(n,p,by,x={},at='')=>{let o=at?null:[...M.values()].find(r=>r.n===n&&!r.at);if(!o){o={key:keyOf(n,'',at),n,p,k:'',amt:'',at,by:[],eve:[],keys:[],days:[],for:[]};M.set(o.key,o)}o.by.push(by);Object.assign(o,x)};
  for(const {id,k} of R.toBuy(S))if(P.has(id))M.set(keyOf(id,k),{key:keyOf(id,k),n:id,p:P.get(id),k,amt:'',at:'',by:['cart'],eve:[],keys:[],days:[],for:[]});
  for(const x of evb)put(x.n,x.p,'eve',{eve:x.days});
  for(const x of lkb)put(x.n,x.p,'lack',{for:x.for});
  const [A,B]=L.share(wkb.buy,lwb.buy);
  for(const [X,by,at] of [[B,'lw','h'],[A,'wk','w']])for(const x of X){const f=W.FRESH.includes(x.n);put(x.n,x.p,by,{amt:x.amt||'',keys:x.keys,days:x.days},f?at:'')}
  const soon=now.getDay()<3;const out=[...M.values()].map(r=>({...r,aisle:aisle(r.n,r.p),later:soon&&r.by.every(b=>b==='wk')&&r.keys.every(k=>!W.school(k)),on:!!S.bag[r.key]}));
  for(const [n,t] of Object.entries(S.house))if(t>0)out.push({key:HOUSE+n,n,p:null,k:'',amt:'',at:'',by:['house'],eve:[],keys:[],days:[],for:[],aisle:'home',later:false,on:!!S.bag[HOUSE+n]});
  const C=new Map([...P.keys()].map((id,i)=>[id,i])),place=r=>r.p?r.p.cat*1e3+(C.get(r.p.id)||0):-1;
  out.sort((a,b)=>place(a)-place(b));
  return {rows:out,evb,wkb,lwb,lkb,check:soon&&!out.some(r=>!r.later&&r.by.includes('wk'))?[lwb.check,wkb.check]:[[...lwb.check,...wkb.check],[]]}};
// What is in the cart, also when the meal that asked for it has changed since.
const bag=(S,list)=>Object.keys(S.bag).sort((a,b)=>S.bag[b]-S.bag[a]).map(key=>{const r=list.find(r=>r.key===key);if(r)return r;const h=key.startsWith(HOUSE),{n,k}=h?{n:key.slice(HOUSE.length),k:''}:split(key);return {key,n,k,p:h?null:R.all(S).find(p=>p.id===n)||null,amt:'',on:true}});
const tick=(S,key,now)=>{if(S.bag[key])delete S.bag[key];else S.bag[key]=now};
// The shopping is over: everything in the cart is at home now.
const finish=(S,now)=>{const t=now.getTime(),K=Object.keys(S.bag);S.bag={};for(const key of K){if(key.startsWith(HOUSE)){S.house[key.slice(HOUSE.length)]=-t;continue}const {n,k,at}=split(key);if(at)(at==='h'?L:W).got(S,n,true,now);else if(k)R.hasKind(S,n,k,true,t);else E.got(S,n,true,t)}return K.length};
// Forgotten in the cart: after three quiet hours it counts as bought, so the children see what there is.
const settle=(S,now)=>{const T=Object.values(S.bag);return T.length>0&&now.getTime()-Math.max(...T)>HOURS*36e5?finish(S,now):0};
const drop=(S,r,now)=>{const t=now.getTime();delete S.bag[r.key];if(r.by.includes('house'))return void delete S.house[r.n];if(r.by.includes('cart'))r.k?R.wantKind(S,r.n,r.k,false,t):R.decline(S,r.n,t);if(r.by.includes('eve'))E.skip(S,now,r.n);if(r.by.includes('wk')||r.by.includes('lw')&&!r.at)W.skip(S,now,r.n);if(r.by.includes('lw')||r.by.includes('wk')&&!r.at)L.skip(S,now,r.n)};
// Written by a parent. The name of a product we know goes to the food list; anything else is for the house.
const clean=t=>String(t).replace(/\s+/g,' ').trim().slice(0,40);
const add=(S,text,now)=>{const n=clean(text),t=now.getTime();if(!n||n==='__proto__')return '';const p=R.all(S).find(p=>p.n===n&&!p.from);if(p){if(!R.coming(S,p.id)){if(S.stock.includes(p.id)||S.off.includes(p.id))R.setStock(S,[p.id],'out',t);R.buy(S,p.id,t)}return 'food'}S.house[n]=t;delete S.bag[HOUSE+n];trim(S);return 'house'};
const trim=S=>{const X=Object.entries(S.house);if(X.length>MOST)for(const [n] of X.filter(([,t])=>t<0).sort((a,b)=>b[1]-a[1]).slice(0,X.length-MOST))delete S.house[n]};
// bought before, the last first
const again=(S,q='')=>{const w=clean(q);return Object.entries(S.house).filter(([n,t])=>t<0&&(!w||n.split(' ').some(x=>x.startsWith(w))||n.startsWith(w))).sort((a,b)=>a[1]-b[1]).slice(0,5).map(x=>x[0])};
const name=r=>r.p&&r.p.mine?r.p.n:E.label(r.n);
const text=list=>AISLES.map(([a,t])=>[t,list.filter(r=>r.aisle===a&&!r.on)]).filter(x=>x[1].length).map(([t,X])=>t+':\n'+X.map(r=>'- '+[name(r),r.k,r.amt].filter(Boolean).join(' ')).join('\n')).join('\n\n');
const api={AISLES,aisle,rows,bag,tick,finish,settle,drop,add,again,name,text,split,keyOf,HOUSE,HOURS,MOST};
if(node)module.exports=api;else window.Shop=api;
}
