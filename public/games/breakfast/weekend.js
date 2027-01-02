// Friday and Saturday: six meals, planned ahead. First where the family eats; then at least one cooked meal on every day that has lunch or dinner at home, and light meals (evening.js) for the rest.
// The parts that every cooked meal needs (dishes, what fits, amounts, shopping) also serve the weekday lunches (lunch.js): a key like '2027-01-03.l' is a Sunday lunch.
// Friday's pot is made for two meals when Saturday can use it. From the plan come the shopping, with amounts for four, and what to prepare on which day.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,E=node?require('./evening.js'):window.Evening,{FRESH,D,SD,VG,LONG}=node?require('./mains.js'):window.Mains;
const parse=x=>x.split(';').filter(Boolean).map(t=>{const nice=t[0]==='?',[L,q,u]=t.replace(/^\?/,'').split(':');return {nice,L:R.EGGS.includes(L)?R.EGGS:L.split(','),q:+q||0,u:u||''}});
const MAINS=D.split('\n').map(l=>{const [id,n,m,all,f,keep,has,x,t,thu,warm,sides]=l.split('|'),[pre,pm]=thu.split(':');return {id,n,m:+m,all:+all,f,keep:!!keep,has,x:parse(x),t:t.split('~'),pre,pm:+pm||0,warm,sides:sides?sides.split(','):[]}});
const part=l=>{const [id,n,pic,x,how,cold]=l.split('|');return {id,n,pic,x:parse(x),how,cold:!!cold}},SIDES=SD.split('\n').map(part),VEGS=VG.split('\n').map(part);
const WORK=[15,30,60],PEOPLE=4,KEEP=70,LATE=21,PARTS=['b','l','d'],NAME={b:'בוקר',l:'צהריים',d:'ערב'},OVER={b:11,l:16,d:21},WHERE=['','guest','out'];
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
const wd=key=>new Date(key.slice(0,10)+'T12:00').getDay(),school=key=>wd(key)<5;
// the week a meal belongs to: the Friday of a weekend, the Sunday of the school days. group: all the meals that are planned together with it
const base=key=>{const w=wd(key);return plus(key.slice(0,10),w>4?5-w:-w)},group=key=>school(key)?[0,1,2,3,4].map(i=>plus(base(key),i)+'.l'):keys(base(key));
const keys=fri=>[fri,plus(fri,1)].flatMap(d=>PARTS.map(p=>d+'.'+p));
const over=(key,now)=>{const [d,p]=key.split('.'),t=R.ymd(now);return d<t||d===t&&now.getHours()>=OVER[p]};
const ahead=now=>keys(friday(now)).filter(k=>!over(k,now));
const home=(S,key)=>{const e=S.meal[key];return e&&e.at?e.at==='home':!school(key)||!!e||S.lun.days.includes(wd(key))};   // at 'home': a lunch on a day that is not one of the usual ones
const lunch=key=>!key.endsWith('.b');
const any=(S,id)=>find(S,id)||E.find(S,id);   // a cooked dish or a light one
const kind=(S,key)=>{const e=S.meal[key];if(!e||e.at==='home')return '';if(e.at)return e.at;if(e.m)return find(S,e.m)?'cook':'';if(e.from){const s=S.meal[e.from],d=s&&s.m&&find(S,s.m);return d&&d.keep&&e.from<key&&R.gap(key.slice(0,10),e.from.slice(0,10))<=2?'left':''}const L=(e.opts||[]).filter(id=>any(S,id));return e.pick?E.find(S,e.pick)?'light':'':L.length>1?'ask':''};
const tidy=(S,day)=>{const old=plus(day,-KEEP),o2=plus(day,-14);for(const k in S.meal){const e=S.meal[k];if(k.slice(0,10)<old||k.slice(0,10)<o2&&!e.m)delete S.meal[k];else if(k.slice(0,10)<o2&&(e.v||[]).length)S.meal[k]={m:e.m,...(e.s?{s:e.s}:{}),v:[],...(e.ok!=null?{ok:e.ok}:{})}}for(const k in S.tick)if(k.slice(0,10)<o2)delete S.tick[k]};
// the lunch of that day, for the evening after it: which protein, and meat when the family keeps the evening without milk
E.noon=(S,day)=>{const key=day+'.l',e=S.meal[key],K=school(key)?kind(S,key):'',d=K==='cook'?find(S,e.m):K==='left'?find(S,S.meal[e.from].m):null;return d?{f:d.f,meat:!!S.lun.sep&&/red|poul/.test(d.f)}:null};
const put=(S,key,e)=>{tidy(S,key.slice(0,10));if(e)S.meal[key]=e;else delete S.meal[key]};
const eaters=(S,key)=>group(key).filter(k=>k!==key&&(S.meal[k]||{}).from===key&&kind(S,k)==='left');

/* ---------- what fits this family ---------- */
const uses=(S,x,W)=>{const L=[];for(const g of x){const may=g.L.filter(W.may),at=may.find(W.home),n=at||may[0];if(!n){if(g.nice)continue;return null}if(g.nice&&!at)continue;L.push({n,q:g.q,u:g.u,nice:g.nice})}return L};
const has=(L,W,f)=>L.some(u=>{const p=W.P.get(u.n);return p?p[f]:f==='meat'?R.meaty([u.n]):R.tells([u.n]).includes('חלב')});
const fits=(S,d,W=E.world(S))=>{const L=uses(S,d.x,W);return !!L&&!(S.kosher&&has(L,W,'meat')&&has(L,W,'milk'))};
const extra=(S,L,W=E.world(S))=>L.filter(x=>uses(S,x.x,W));
const sidesFor=(S,d)=>d.has.includes('s')?[]:extra(S,d.sides.map(side)),vegsFor=S=>extra(S,VEGS);
const hash=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296};
// cooked meals of the weeks before and of this weekend: [{d, weeks}]
const weekOf=key=>friday(new Date(key.slice(0,10)+'T12:00'));
const past=(S,key)=>{const fri=friday(new Date(key.slice(0,10)+'T12:00'));return Object.keys(S.meal).filter(k=>k!==key&&S.meal[k].m).map(k=>({k,d:find(S,S.meal[k].m),id:S.meal[k].m,s:S.meal[k].s,w:Math.round(R.gap(fri,friday(new Date(k.slice(0,10)+'T12:00')))/7),ok:S.meal[k].ok})).filter(x=>x.d&&x.w>=0)};
// Mains for one meal, the best first: what was tasty, what was not eaten for the longest time, another protein than the other meals of the week, beef once a week, and good for two meals when a later day can use it.
const milky=(S,d,W=E.world(S))=>E.see(S,d,W).uses.some(u=>{const p=W.P.get(u.n);return p&&p.milk});
const mains=(S,key,twice=false)=>{const W=E.world(S),G=E.gain(S,key,W),P=past(S,key),day=key.slice(0,10),sc=school(key),fish=Object.keys(S.eve).some(d=>Math.abs(R.gap(day,d))<=(sc?4:7)&&S.eve[d].pick&&(E.find(S,S.eve[d].pick)||{}).f==='fish'),rate={};for(const x of P)if(x.ok!=null)rate[x.id]=(rate[x.id]||0)+(x.ok?1:-3);
  const e=S.eve[day]||{},eve=sc&&key.endsWith('.l')?(e.pick?[e.pick]:e.opts||[]).map(id=>E.find(S,id)).filter(Boolean):[],dairy=S.lun.sep&&e.pick&&eve.some(d=>milky(S,d,W)),next=P.filter(x=>Math.abs(R.gap(day,x.k.slice(0,10)))<=1).map(x=>x.d.f);
  return all(S).filter(d=>!S.hide.includes(d.id)&&!(sc&&LONG.includes(d.id))&&fits(S,d,W)).map(d=>{const same=P.filter(x=>x.id===d.id).reduce((a,x)=>Math.min(a,x.w),99),now=P.filter(x=>x.w===0&&x.d.f===d.f).length,last=P.some(x=>x.w===1&&x.d.f===d.f),meat=/red|poul/.test(d.f);
    let s=-(same<=1?22:same<=2?20:same<10?18-1.7*same:0)-(d.f==='red'?now?18:last?3:0:now*(d.f==='poul'?2:3)+(last&&!sc?1.5:0))+Math.max(-9,Math.min(3,2*(rate[d.id]||0)))+(twice&&d.keep?5:0)+(d.mine?1:0)+hash(key+d.id)*2.5;
    const rare=d.f==='fish'&&!fish&&!now||sc&&d.f==='leg'&&!now;if(rare)s+=1.5;if(next.includes(d.f))s-=2;if(eve.some(x=>x.f===d.f))s-=e.pick?3:1;if(dairy&&meat)s-=12;const U=uses(S,d.x,W),g=G(U.map(u=>u.n)),miss=[...new Set(U.filter(u=>!W.home(u.n)).map(u=>u.n))];s+=E.GAIN*g.s-(S.near?4*miss.length:0);return {d,s,adds:g.adds,more:g.more,miss,uses:U,liked:(rate[d.id]||0)>0,rare}}).sort((a,b)=>b.s-a.s)};
// The side and the vegetables that go with a main: one cooked and one fresh, or only a fresh one when the vegetables are already in the pot. Not those of last week.
const around=(S,d,key)=>{const P=past(S,key),W=E.world(S),G=E.gain(S,key,W),n0=uses(S,d.x,W).map(u=>u.n),g0=G(n0).s,plus=x=>2*(G([...n0,...(uses(S,x.x,W)||[]).map(u=>u.n)]).s-g0),best=(L,t)=>L.map((x,i)=>[hash(key+t+x.id)+plus(x)+(P.some(y=>y.w<=1&&y.s===x.id)?-1:0)-.12*i,x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1].id)[0],V=vegsFor(S),inside=d.x.map(g=>g.L[0]),hot=best(V.filter(v=>!v.cold&&!v.x.some(g=>inside.includes(g.L[0]))),'h'),cold=best(V.filter(v=>v.cold),'c'),s=d.mine?'':best(sidesFor(S,d),'s');   // a dish of their own may be a whole meal, so they add a side by themselves
  return {...(s?{s}:{}),v:[d.has.includes('v')?'':hot,cold].filter(Boolean)}};
const cook=(S,key,id)=>{const d=find(S,id);if(d)put(S,key,{m:id,...around(S,d,key)});mend(S,key)};
const lightIds=(S,key)=>{const b=key.endsWith('.b'),used=new Set(Object.keys(S.meal).filter(k=>k!==key&&Math.abs(R.gap(k.slice(0,10),key.slice(0,10)))<=1).flatMap(k=>S.meal[k].pick?[S.meal[k].pick]:S.meal[k].opts||[])),L=E.ideas(S,key.slice(0,10),30,null,key).filter(x=>b?MORNING.includes(x.d.id):x.d.id!=='panc');return [...L.filter(x=>!used.has(x.d.id)),...L.filter(x=>used.has(x.d.id))]};
const light=(S,key,ids)=>{put(S,key,ids.length>1?{opts:ids.slice(0,3)}:{opts:ids,pick:ids[0]});mend(S,key)};
const pick=(S,key,id,by='')=>{const e=S.meal[key];if(!e||!(e.opts||[]).includes(id))return false;const d=find(S,id);S.meal[key]={...(d?{m:id,...around(S,d,key)}:{}),opts:e.opts,pick:id,...(by?{by}:{})};return true};
const offer=(S,key,ids)=>{if(ids.length>1)put(S,key,{opts:ids.slice(0,3)});else if(ids[0])cook(S,key,ids[0]);mend(S,key)};
const rest=(S,key,from)=>put(S,key,{from,v:[extra(S,VEGS).filter(v=>v.cold).map(v=>v.id)].flatMap(L=>L.slice(0,1))});
// a pot for this meal: an earlier cooked meal of this weekend that is good again the next day
const pot=(S,key)=>{const [d]=key.split('.');if(school(key))return group(key).filter(k=>k<key&&R.gap(d,k.slice(0,10))<=2&&kind(S,k)==='cook'&&find(S,S.meal[k].m).keep).pop()||'';return [plus(d,-1)+'.l',plus(d,-1)+'.d'].filter(k=>new Date(d+'T12:00').getDay()===6&&kind(S,k)==='cook'&&find(S,S.meal[k].m).keep).pop()||''};
// what lost its pot gets another one, or a cooked meal of its own
const mend=(S,key,own=true)=>{for(const k of group(key)){const e=S.meal[k];if(!e||e.at||kind(S,k))continue;delete S.meal[k];if(own&&e.from&&k!==key){const p=pot(S,k),m=mains(S,k)[0];if(p)rest(S,k,p);else if(m)cook(S,k,m.d.id)}}};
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
// tick: under the week of the task
const weekTick=(S,key,t,id)=>S.tick[base(key)+'|'+t+'|'+id];
const at=(S,fri,n,W)=>FRESH.includes(n)?!!S.tick[fri+'|b|'+n]:W.home(R.EGGS.includes(n)?R.EGGS.find(W.home)||n:n);
// what one meal needs: [{n, q, u, nice, home}]
const people=(S,key)=>school(key)?Math.min(PEOPLE,Math.max(2,S.kids.length+({kids:0,one:1,all:2}[S.lun.who]||0))):PEOPLE;   // a small portion still needs half of the recipe
const some=(q,u)=>{const step=u==='גרם'?50:u.startsWith('כוס')?.5:1;return Math.ceil(q/step-1e-9)*step};
const needs=(S,key,W=E.world(S))=>{const e=S.meal[key],K=kind(S,key),fri=base(key),n=people(S,key)/PEOPLE,L=[],add=(x,k)=>{for(const u of uses(S,x,W)||[])L.push({...u,q:u.q&&(n*k===1?u.q:some(u.q*k*n,u.u)),twice:k>1})};
  if(K==='cook'){const k=1+eaters(S,key).length;add(find(S,e.m).x,k);if(e.s&&side(e.s))add(side(e.s).x,k);for(const v of e.v||[])if(veg(v))add(veg(v).x,veg(v).cold?1:k)}
  else if(K==='left')for(const v of e.v||[]){if(veg(v))add(veg(v).x,1)}
  else if(K==='light')for(const u of E.see(S,E.find(S,e.pick),W).uses)L.push({n:u.n,q:0,u:'',nice:u.nice});
  return join(L).map(u=>({...u,home:at(S,fri,u.n,W)}))};
const join=L=>{const M=new Map();for(const u of L){const n=R.EGGS.includes(u.n)?R.EGGS[0]:u.n,o=M.get(n);if(!o)M.set(n,{...u,n});else{if(!o.q||!u.q||o.u===u.u||!u.u&&!o.u)o.q+=u.q,o.u=o.u||u.u;o.nice=o.nice&&u.nice;o.twice=o.twice||u.twice}}return [...M.values()]};
// {buy: [{n, p, amt, days}], check: at home, but worth a look because a lot is needed}
const list=(S,now,A=ahead(now))=>{const W=E.world(S),M=new Map(),C=new Map(),fri=friday(now);for(const key of A)for(const u of needs(S,key,W)){if(u.nice)continue;const e=S.meal[key];if((e.no||[]).includes(u.n))continue;const T=u.home?C:M,o=T.get(u.n)||{n:u.n,p:W.P.get(u.n)||null,q:0,u:'',days:[],keys:[]};o.keys.push(key);if(u.q&&(!o.q||o.u===u.u)){o.q+=u.q;o.u=u.u}for(const d of [key,...(u.twice?eaters(S,key):[])].map(k=>k.slice(0,10)))if(!o.days.includes(d))o.days.push(d);T.set(u.n,o)}
  const out=T=>[...T.values()].map(o=>({n:o.n,p:o.p,q:o.q,u:o.u,amt:amount(o.q,o.u),keys:o.keys,days:o.days.sort()}));return {fri,buy:out(M),check:out(C).filter(x=>x.amt)}};
const got=(S,n,on,now,A=keys(friday(now)))=>{if(FRESH.includes(n))for(const b of new Set(A.map(base))){const k=b+'|b|'+n;if(on)S.tick[k]=1;else delete S.tick[k]}else E.got(S,n,on,now);if(on)for(const k of A)if(S.meal[k]&&(S.meal[k].no||[]).includes(n))S.meal[k]={...S.meal[k],no:S.meal[k].no.filter(x=>x!==n)}};
const skip=(S,now,n,A=ahead(now))=>{for(const k of A)if(['cook','left','light'].includes(kind(S,k))&&needs(S,k).some(u=>u.n===n))S.meal[k]={...S.meal[k],no:[...new Set([...(S.meal[k].no||[]),n])]}};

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
const api={take:uses,lunch,FRESH,LONG,base,group,school,any,offer,people,past,weekOf,milky,weekTick,MAINS,SIDES,VEGS,WORK,PEOPLE,PARTS,NAME,WHERE,OVER,MORNING,amount,all,find,text,write,newId,side,veg,plus,friday,keys,over,ahead,home,kind,eaters,fits,sidesFor,vegsFor,mains,cook,lightIds,light,pick,rest,pot,put,mend,arrange,where,waiting,unrated,needs,list,got,skip,tasks,move,tick,late};
if(node)module.exports=api;else window.Weekend=api;
}
