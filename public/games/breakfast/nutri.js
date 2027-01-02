// The balance of all the meals together: the box, lunch, the evening and the weekend, for one day and for one week.
// A day is measured by the food groups of the Israeli Ministry of Health, a week by vitamins and minerals, shown by the systems of the body they serve. No calories, no grades, and a child never sees any of it.
// foods.js holds what one portion for a child gives. The sums are an estimate, so the screen speaks in words ("covered", "almost", "worth adding"), never in numbers. Sources and limits: README, "איזון".
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,E=node?require('./evening.js'):window.Evening,W=node?require('./weekend.js'):window.Weekend,L=node?require('./lunch.js'):window.Lunch,D=node?require('./foods.js'):window.Foods;
const KEYS=['ca','d','e','fib','a','fol','c','fe','zn','mg','k','b12','na'];
const FOOD=new Map(D.split('\n').map(l=>{const [n,g,v]=l.split('|');return [n,{g:+g,v:v.split(' ').map(Number)}]}));
/* need: what half of the healthy children need in a day, at 4-8 and at 9-13 (fibre and potassium: the recommended amount). low: how many children in Israel get less than that, so what is often missing counts more. part: how much of it food alone can be asked to give. */
const NUT={ca:{n:'סידן',need:[800,1100],low:.78},d:{n:'ויטמין D',need:[10,10],low:.96,part:.5},e:{n:'ויטמין E',need:[6,9],low:.64},fib:{n:'סיבים',need:[25,26],low:.88},a:{n:'ויטמין A',need:[275,420],low:.55},fol:{n:'חומצה פולית',need:[160,250],low:.33},c:{n:'ויטמין C',need:[22,39],low:.3},
 fe:{n:'ברזל',need:[4.1,5.7],low:.3},zn:{n:'אבץ',need:[4,7],low:.24},mg:{n:'מגנזיום',need:[110,200],low:.15},k:{n:'אשלגן',need:[2300,2300],low:.5},b12:{n:'B12',need:[1,1.5],low:.17}},NK=Object.keys(NUT);
const SYS=[['bone','עצמות ושיניים','חלב','ca,d'],['gut','עיכול','שיבולת שועל','fib'],['heart','לב ושרירים','בננה','k,mg'],['eye','ראייה','גזר','a'],['blood','דם ועצבים','עדשים מבושלות','fe,b12,fol'],['imm','מערכת החיסון','גמבה אדומה','c,zn'],['cell','הגנה על התאים','שקדים','e']].map(([id,n,pic,k])=>({id,n,pic,k:k.split(',')}));
// What the Ministry of Health asks for every day. tell: a word for "adds ..."
const SALTY=/^(זיתים|מלפפון חמוץ)$/,FATTY=/^(גבינת שמנת|גבינת שמנת זיתים|שמנת חמוצה)$/;
const GROUPS=[{id:'fresh',n:'ירקות ופירות',tell:'ירקות',pic:'סלט ירקות קצוץ'},{id:'whole',n:'דגן מלא',tell:'דגן מלא',pic:'לחם חיטה מלאה'},{id:'leg',n:'קטניות',tell:'קטניות',pic:'גרגרי חומוס מבושלים'},{id:'fat',n:'שומן מהצומח',tell:'שומן מהצומח',pic:'אבוקדו'},{id:'dai',n:'חלב או תחליף',tell:'חלב',pic:'יוגורט טבעי'}];
const LEG=/חומוס|עדש|שעועית (?!ירוקה)|פלאפל|אדממה|טופו|אפונה|סויה/,FAT=/טחינה|אבוקדו|שמן זית|חמאת בוטנים|שקדים|אגוזי|גרעיני|זיתים|פשתן|צ'יה|פסטו/,DAI=/גבינ|קוטג|יוגורט|לאבנה|מוצרלה|ריקוטה|חלומי|טופו|^חלב$|משקה סויה|משקה שיבולת/,GRAIN=/מלא|בורגול|קינואה|כוסמת|שיבולת/;
const groupsOf=(n,p)=>{const o=[];if(p?R.isFresh(p)||p.cat===2&&!SALTY.test(n):/^בצל$|עגבניות/.test(n))o.push('fresh');if(p?p.wg||R.isWhole(p)&&!/תירס/.test(n):GRAIN.test(n))o.push('whole');if(LEG.test(n))o.push('leg');if(FAT.test(n))o.push('fat');if(DAI.test(n)&&!FATTY.test(n))o.push('dai');return o};

/* ---------- one meal ---------- */
const NONE=KEYS.map(()=>0),val=n=>{const f=FOOD.get(n)||FOOD.get(R.EGGS.includes(n)?R.EGGS[0]:'');return f?f.v:NONE};
const sumOf=(L,k=1)=>{const s=NONE.slice();for(const n of new Set(L)){const v=val(n);for(let i=0;i<v.length;i++)s[i]+=v[i]*k}return s};
const at=(s,k)=>s[KEYS.indexOf(k)];
// how much of a day each meal is. What is eaten outside these meals is not counted, and not asked for
const SHARE={box:.25,b:.2,l:.3,d:.25};
const light=(S,d,X)=>E.see(S,d,X).uses.map(u=>u.n),of=(S,x,X)=>(W.take(S,x,X)||[]).map(u=>u.n);
const dish=(S,id,X)=>{const d=W.find(S,id)||E.find(S,id);return !d?[]:/^(w-|c:)/.test(id)?of(S,d.x,X):light(S,d,X)};
const plate=(S,key,X)=>{const K=W.kind(S,key),e=S.meal[key];if(K==='light')return [e.pick,light(S,E.find(S,e.pick),X)];if(K!=='cook'&&K!=='left')return null;const m=K==='cook'?e:S.meal[e.from],s=m.s&&W.side(m.s);return [m.m,[...dish(S,m.m,X),...(s?of(S,s.x,X):[]),...(e.v||[]).map(W.veg).filter(Boolean).flatMap(v=>of(S,v.x,X))]]};
// what was, or is now, in the box of one child on one day
const boxOf=(k,day)=>k.day===day?R.parts(k):k.had&&k.had[day]?k.had[day]:k.last&&k.last.day===day?k.last.ids:Object.keys(k.ate||{}).filter(id=>id!=='#'&&k.ate[id]===day);
/* Every meal of these days that is known: [{day, part, key, names, sum, share, title, kid}]. A box counts as one part of all the children's boxes. open: also meals that wait for a child, as the average of the choices */
const days=sun=>[0,1,2,3,4,5,6].map(i=>W.plus(sun,i));
const meals=(S,D,open=false,X=E.world(S))=>{const out=[],add=(day,part,key,names,title,kid=null)=>{if(names.length){const n=kid?S.kids.length:1;out.push({day,part,key,names:[...new Set(names)],sum:sumOf(names,1/n),share:SHARE[part]/n,title,kid})}};
  const wait=(day,part,key,ids)=>{const L=ids.map(id=>[id,dish(S,id,X)]).filter(x=>x[1].length);if(open&&L.length){const all=L.map(x=>sumOf(x[1],1/L.length));out.push({day,part,key,names:L[0][1].filter(n=>L.every(x=>x[1].includes(n))),sum:NONE.map((_,i)=>all.reduce((a,s)=>a+s[i],0)),share:SHARE[part],title:'',kid:null})}};
  for(const day of D){for(const k of S.kids)add(day,'box',day+'.box',boxOf(k,day),'',k);
    for(const p of ['b','l']){const key=day+'.'+p,e=S.meal[key],x=plate(S,key,X);if(x)add(day,p,key,x[1],x[0]);else if(e&&W.kind(S,key)==='ask')wait(day,p,key,e.opts)}
    const key=day+'.d',x=plate(S,key,X),e=S.eve[day];if(x)add(day,'d',key,x[1],x[0]);else if(e&&e.pick)add(day,'d',key,dish(S,e.pick,X),e.pick);else if(e)wait(day,'d',key,e.opts)}
  return out};
// what this family needs in a day, the average of the children
const needs=S=>Object.fromEntries(NK.map(k=>[k,S.kids.reduce((a,c)=>a+NUT[k].need[c.age>8?1:0],0)/S.kids.length*(NUT[k].part||1)]));
const total=M=>M.reduce((s,m)=>s.map((v,i)=>v+m.sum[i]),NONE);

/* ---------- the week, by systems of the body ---------- */
const FULL=.95,NEAR=.68,ENOUGH=.75;   // ENOUGH: with less than three meals there is nothing to say yet
// {n: how many meals are known, sys: [{id, n, pic, k, st: 2 covered | 1 almost | 0 worth adding | -1 too early, low: what is missing the most}]}
const week=(S,sun)=>{const M=meals(S,days(sun)),s=total(M),part=M.reduce((a,m)=>a+m.share,0),N=needs(S),r=Object.fromEntries(NK.map(k=>[k,part?at(s,k)/(N[k]*part):0]));
  return {M,part,r,sys:SYS.map(y=>{const low=[...y.k].sort((a,b)=>r[a]-r[b]),v=r[low[0]];return {...y,low:low.filter(k=>r[k]<FULL),st:part<ENOUGH?-1:v>=FULL?2:v>=NEAR?1:0}})}};
// which meals gave the most of it: [{m, k}]
const gave=(S,M,keys,n=3)=>{const N=needs(S),L=[];for(const m of M)for(const k of keys)L.push({m,k,v:at(m.sum,k)/N[k]/(m.kid?1/S.kids.length:1)});const seen=new Set();return L.sort((a,b)=>b.v-a.v).filter(x=>{const id=x.m.title||x.m.key;if(x.v<.15||seen.has(id))return false;seen.add(id);return true}).slice(0,n)};

/* ---------- one day, by food groups ---------- */
// [{id, n, pic, st: 1 there is | 0 not yet, some: only in a part of the boxes, by: [{part, names}]}]
const day=(S,d,X=E.world(S),M=meals(S,[d],false,X))=>GROUPS.map(g=>{const by=[];let some=false,ok=false;const hit=m=>m.names.filter(n=>groupsOf(n,X.P.get(n)).includes(g.id)),boxes=M.filter(m=>m.kid),with_=boxes.filter(m=>hit(m).length);
  if(with_.length){by.push({part:'box',names:[...new Set(with_.flatMap(hit))]});if(with_.length===S.kids.length)ok=true;else some=true}
  for(const m of M)if(!m.kid&&hit(m).length){ok=true;by.push({part:m.part,names:hit(m)})}
  return {...g,st:ok?1:0,some:some&&!ok,by}});

/* ---------- what a meal would add ---------- */
const GOAL=4;   // the part of the week these meals cover when everything is planned, in days
/* For one meal (key) a function: names -> {s: how much it helps, adds: groups this day does not have yet, more: what the week is short of and this dish has a lot of}.
   Every nutrient counts only until it is full, and what is emptiest counts the most, so there is no prize for more of the same. A very salty dish loses a little. */
const gain=(S,key,X=E.world(S))=>{const d=key.slice(0,10),sun=R.weekOf(d),M=meals(S,days(sun),true,X).filter(m=>m.key!==key),s=total(M),N=needs(S),H=new Set(day(S,d,X,M.filter(m=>m.day===d)).filter(g=>g.st).map(g=>g.id)),part=M.reduce((a,m)=>a+m.share,0),full=(k,x)=>Math.min(1,x/(N[k]*GOAL)),now=Object.fromEntries(NK.map(k=>[k,full(k,at(s,k))]));
  return names=>{const v=sumOf(names),G=new Set(names.flatMap(n=>groupsOf(n,X.P.get(n)))),adds=GROUPS.filter(g=>G.has(g.id)&&!H.has(g.id));let p=0;for(const k of NK)p+=(full(k,at(s,k)+at(v,k))-now[k])*(1.6-now[k])*NUT[k].low*3;
    const more=NK.filter(k=>NUT[k].low>.4&&(part<ENOUGH||at(s,k)/(N[k]*part)<FULL)&&at(v,k)/N[k]>=.3).sort((a,b)=>at(v,b)/N[b]-at(v,a)/N[a]).slice(0,2);
    return {s:p+adds.reduce((a,g)=>a+(/leg|fat|dai/.test(g.id)?.35:.15),0)-Math.max(0,at(v,'na')-500)/2500,adds,more}}};
// the same for the box: the products that suit this child's day and week best, without the salty ones
const first=(S,kid,slot,L,n=2)=>{if(!kid.day||slot==='grain'||slot==='water'||L.length<3)return [];const star=starred(S,kid.day).filter(id=>L.some(p=>p.id===id)),X=E.world(S),key=kid.day+'.box',side=R.parts(kid,slot),g=gain({...S,kids:[{...kid,day:'',last:null,had:{...kid.had,[kid.day]:[]}}]},key,X),base=g(side).s;
  return [...new Set([...star,...L.filter(p=>!SALTY.test(p.id)&&!FATTY.test(p.id)&&!R.isSweet(p)&&R.season(p)!=='out').map(p=>[g([...side,p.id]).s-base,p.id]).filter(x=>x[0]>.05).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])])].slice(0,n+star.length)};
// A product that the parents asked to offer, until the end of that week: 'name|2027-01-09'
const starred=(S,d)=>S.star.filter(x=>x.slice(-10)>=d).map(x=>x.slice(0,-11)),star=(S,id,sun)=>{S.star=[...S.star.filter(x=>x.slice(0,-11)!==id),id+'|'+W.plus(sun,6)].slice(-20)};

/* ---------- one change that helps ---------- */
// For one system: up to three changes, each of another kind: a dish in the evening or at lunch, a vegetable beside a cooked meal, a product in the box.
const fixes=(S,id,now,sun)=>{const y=week(S,sun),sy=y.sys.find(x=>x.id===id),K=sy.low.length?sy.low:sy.k,X=E.world(S),N=needs(S),much=names=>{const v=sumOf(names);return K.reduce((a,k)=>a+at(v,k)/N[k]*(1.4-Math.min(1,y.r[k])),0)},best=names=>{const v=sumOf(names);return K.filter(k=>at(v,k)/N[k]>=.1).sort((a,b)=>at(v,b)/N[b]-at(v,a)/N[a]).slice(0,2)},out=[],top=L=>L.sort((a,b)=>b.v-a.v)[0];
  const E7=L.evenings(sun,now).filter(d=>{const e=S.eve[d];return !e||e.pick&&!e.by}),eve=E7.flatMap(d=>{const was=(S.eve[d]||{}).pick,a=was?much(dish(S,was,X)):0,b=was?0:.12;return E.ideas(S,d,30).slice(0,9).filter(x=>x.d.id!==was).map(x=>({t:'eve',day:d,id:x.d.id,was:was||'',names:x.uses.map(u=>u.n),miss:x.miss,v:much(x.uses.map(u=>u.n))-a-b}))});
  const keys=[...L.ahead(sun,now),...W.ahead(now).filter(k=>R.weekOf(k.slice(0,10))===sun)].filter(k=>W.home(S,k)&&!(S.meal[k]||{}).by),veg=keys.filter(k=>/cook|left/.test(W.kind(S,k))).flatMap(k=>{const e=S.meal[k];return W.vegsFor(S).filter(v=>!(e.v||[]).includes(v.id)&&(W.kind(S,k)==='cook'||v.cold)&&(e.v||[]).length<3).map(v=>({t:'veg',key:k,id:v.id,names:of(S,v.x,X),miss:of(S,v.x,X).filter(n=>!X.home(n)),v:much(of(S,v.x,X))}))});
  const main=keys.filter(k=>W.lunch(k)&&W.kind(S,k)==='cook'&&!W.eaters(S,k).length).flatMap(k=>{const was=S.meal[k].m,a=much(dish(S,was,X));return (W.school(k)?L.mains(S,k):W.mains(S,k)).slice(0,8).filter(x=>x.d.id!==was).map(x=>{const n=of(S,x.d.x,X);return {t:'main',key:k,id:x.d.id,was,names:n,miss:n.filter(z=>!X.home(z)),v:much(n)-a}})});
  const on=starred(S,R.ymd(now)),box=[...X.P.values()].filter(p=>[1,2,3,4].includes(p.cat)&&!p.mine&&FOOD.has(p.id)&&!S.off.includes(p.id)&&!on.includes(p.id)&&!SALTY.test(p.id)&&!FATTY.test(p.id)&&p.id!==R.SOME&&p.id!==R.CRISP&&(p.cat!==4||/טחינה מוכנה|אבוקדו|בוטנים|שקדים|גרעיני/.test(p.id))&&R.season(p)!=='out'&&S.kids.every(k=>!R.blocked(p,k))&&!(p.from&&!S.hot)).map(p=>({t:'box',id:p.id,names:[p.id],miss:X.home(p.from||p.id)?[]:[p.from||p.id],v:much([p.id])}));
  for(const c of [top(eve),top([...main,...veg]),top(box)])if(c&&c.v>=.06)out.push({...c,k:best(c.names)});return out.sort((a,b)=>b.v-a.v)};
const apply=(S,c,now,sun)=>{if(c.t==='eve')E.offer(S,c.day,[c.id]);else if(c.t==='veg'){const e=S.meal[c.key];S.meal[c.key]={...e,v:[...(e.v||[]),c.id]}}else if(c.t==='main')W.cook(S,c.key,c.id);else{star(S,c.id,sun);for(const n of c.miss)if(!R.coming(S,n))R.buy(S,n,now.getTime())}};

E.gain=(S,key,X)=>gain(S,key,X);
const api={NUT,SYS,GROUPS,FOOD,KEYS,SHARE,groupsOf,sumOf,at,needs,meals,days,week,day,gave,gain,first,star,starred,fixes,apply};
if(node)module.exports=api;else window.Nutri=api;
}
