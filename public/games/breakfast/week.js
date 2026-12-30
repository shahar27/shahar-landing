// The planner, from age 8: the child decides ahead what the next boxes will hold, and what is not at home becomes a request to the supermarket.
// A plan is an idea and not a box. Every rule is the box's own (rules.js), checked again on the day itself, so a parent's limit always wins.
// Saved: kid.plan = {'2027-01-05': {grain, prot, fresh, q}}, only for the days ahead. q: what was asked for because of this plan, so a change of mind takes the request back.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,Q=node?require('./riddles.js'):window.Riddles;
const AHEAD=5,PARTS=['grain','prot','fresh'];
const grown=kid=>R.level(kid)===3;
const find=(S,id)=>R.all(S).find(p=>p.id===id);
const slotOf=part=>part==='fresh'?'fruit':part;   // a vegetable may also go where the fruit goes
// the next school days after the box that is being chosen now
const days=(S,kid)=>{const out=[],d=new Date(kid.day+'T12:00');for(let i=0;kid.day&&S.days.length&&i<7*AHEAD&&out.length<AHEAD;i++){d.setDate(d.getDate()+1);if(S.days.includes(d.getDay()))out.push(R.ymd(d))}return out};
const entry=(kid,day)=>(kid.plan||{})[day]||{};
// what the child sees when planning: home, and what may be asked for
const house=(S,kid)=>S.cap?{...S,stock:[...S.stock,...R.shelf(S,kid).map(p=>p.id)]}:S;
// the child as on that day, with that box, so that the weekly limits count the other planned days too
const as=(S,kid,day,skip)=>{const e=entry(kid,day),box={water:true},wh=[...kid.wh];for(const x of PARTS)if(e[x]&&x!==skip)box[slotOf(x)]=x==='grain'?e[x]:[e[x]];
  const white=id=>R.plain(find(S,id));if(white(kid.box.grain))wh.push(kid.day);for(const d in kid.plan)if(d!==day&&white(kid.plan[d].grain))wh.push(d);return {...kid,day,box,dish:null,wh:[...new Set(wh)]}};
const home=(S,id)=>{const p=find(S,id);return !!p&&R.available(p,S)};
// Everything that fits this part of this day: what is at home first, then what can be asked for. Sausage is never offered here.
const options=(S,kid,day,part)=>{const H=house(S,kid),k=as(S,kid,day,part),s=slotOf(part),L=R.offers(H,k,s).filter(p=>p.id!==R.SOME&&p.id!==R.CRISP&&(part!=='fresh'||R.isFresh(p))&&(R.available(p,S)||!p.from&&p.id!==R.HALF)),at=L.filter(p=>R.available(p,S));
  return [...at,...L.filter(p=>!at.includes(p)).sort((a,b)=>!a.pic-!b.pic||R.rank(a)-R.rank(b))]};
// home | new | ok | no | out, for the small word under the picture
const state=(S,kid,id)=>{if(home(S,id))return 'home';const q=R.asked(S,kid,id);return R.coming(S,id)?'ok':q&&q.st!=='home'?q.st:'out'};
const used=(kid,id,but)=>Object.entries(kid.plan||{}).some(([d,e])=>d!==but&&PARTS.some(x=>e[x]===id));
const store=(kid,day,e)=>{const plan={...kid.plan};if(PARTS.some(x=>e[x]))plan[day]=e;else delete plan[day];kid.plan=plan};
// Tap: on | ask (also asked for) | off | full (the cart is full, nothing changed) | no
const set=(S,kid,day,part,id,now)=>{if(!days(S,kid).includes(day)||!PARTS.includes(part))return 'no';const e={...entry(kid,day)},was=e[part];let q=[...(e.q||[])];
  const free=was&&q.includes(was)&&(R.asked(S,kid,was)||{}).st==='new'&&!used(kid,was,day);
  const drop=()=>{if(free)R.ask(S,kid,was,now);q=q.filter(x=>x!==was)},keep=()=>{delete e.q;if(q.length)e.q=q;store(kid,day,e)};
  if(was===id){drop();delete e[part];keep();return 'off'}
  if(!options(S,kid,day,part).some(p=>p.id===id))return 'no';
  const need=['out','no'].includes(state(S,kid,id));if(need&&R.openAsks(S,kid)-(free?1:0)>=S.cap)return 'full';
  drop();if(need){S.req=S.req.filter(x=>!(x.k===kid.id&&x.id===id));if(R.ask(S,kid,id,now)==='on')q.push(id)}e[part]=id;keep();return need?'ask':'on'};
// Old days go, and so does what a parent hid or what this child may not eat.
const trim=(S,kid)=>{if(!kid.plan||!Object.keys(kid.plan).length)return false;const flat=o=>JSON.stringify(Object.keys(o).sort().map(d=>[d,PARTS.map(x=>o[d][x]||''),(o[d].q||[]).join()])),was=flat(kid.plan),ok=[kid.day,...days(S,kid)],plan={};
  for(const d of ok){const e=kid.plan[d];if(!e)continue;const n={};for(const x of PARTS){const p=e[x]&&find(S,e[x]);if(p&&(R.available(p,S)||!S.off.includes(p.id)&&!S.off.includes(p.from))&&!R.blocked(p,kid)&&R.takes(slotOf(x),p))n[x]=p.id}const q=(e.q||[]).filter(id=>PARTS.some(x=>n[x]===id));if(q.length)n.q=q;if(PARTS.some(x=>n[x]))plan[d]=n}
  kid.plan=plan;return flat(plan)!==was};
const full=(kid,day)=>PARTS.every(x=>entry(kid,day)[x]);
// how far that morning goes, by the same road as the box
const road=(S,kid,day)=>PARTS.some(x=>entry(kid,day)[x])?R.road(house(S,kid),as(S,kid,day)):{at:0,more:0};
// The day has come: what was planned for the box that is chosen now. yes: can go in, no: not at home, or not for today.
const today=(S,kid)=>{const e=entry(kid,kid.day),L=PARTS.map(x=>e[x]&&find(S,e[x])).filter(Boolean),k={...kid,box:{},dish:null},yes=[],no=[];
  for(const p of L){const v=R.put(S,k,p.slot,p.id);(v==='on'?yes:no).push(p)}return {yes,no,box:k.box}};
const pack=(S,kid)=>{const t=today(S,kid);if(t.yes.length&&!Object.keys(kid.box).length){kid.box=t.box;kid.dish=null}return t};

/* One idea for the planner, another every week. Not a task and not a score: it only shows what a varied week looks like, and only when this home can do it. */
const kind=id=>R.twin(id,[id])||id,uniq=L=>[...new Set(L)];
const plant=p=>p.slot==='prot'&&Q.plant.test(p.id);
// of: from the products of all the days to a list of what counts. day: one for each day at most
const IDEAS=[
 {id:'prot',n:3,q:'שלושה חלבונים שונים',why:'בכל חלבון יש תערובת אחרת!',of:P=>uniq(P.filter(p=>p.slot==='prot').map(p=>kind(p.id)))},
 {id:'color',n:4,q:'ירקות ופירות בארבעה צבעים',why:'בכל צבע של ירק ופרי יש תערובת אחרת של ויטמינים!',of:P=>uniq(P.map(p=>Q.COLOR.get(p.id)).filter(Boolean))},
 {id:'whole',n:3,day:true,q:'דגן מלא בשלושה ימים',why:'בדגן מלא יש יותר סיבים, ולכן הכוח ממנו מחזיק יותר זמן!',of:P=>P.filter(R.isWhole).slice(0,1)},
 {id:'plant',n:1,q:'יום אחד עם חלבון שבא מצמח',why:'בחומוס, בעדשים ובשעועית יש גם חלבון וגם סיבים!',of:P=>uniq(P.filter(plant).map(p=>p.id))},
 {id:'season',n:2,q:'שני ירקות או פירות שבעונה עכשיו',why:'מה שבעונה גדל עכשיו בארץ!',of:P=>uniq(P.filter(p=>R.isFresh(p)&&R.season(p)==='now').map(p=>p.id))},
 {id:'new',n:1,q:'ירק או פרי שעוד לא טעמתם',why:'ככה מגלים טעמים חדשים!',of:(P,kid)=>uniq(P.filter(p=>R.isFresh(p)&&!kid.log[p.id]).map(p=>p.id))}];
const count=(I,B,kid)=>Math.min(I.n,I.day?B.reduce((n,P)=>n+I.of(P,kid).length,0):I.of(B.flat(),kid).length);
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const idea=(S,kid)=>{if(!kid.day)return null;const H=house(S,kid),pool=R.all(H).filter(p=>R.available(p,H)&&!R.blocked(p,kid)&&p.id!==R.SOME&&(R.available(p,S)||!p.from)),week=Math.floor(R.gap(kid.day,'2026-01-04')/7),at=week+hash(kid.id);
  const I=IDEAS.map((_,i)=>IDEAS[(at+i)%IDEAS.length]).find(I=>I.day?I.of(pool,kid).length:I.of(pool,kid).length>=I.n);if(!I)return null;
  const get=L=>L.map(id=>id&&find(S,id)).filter(Boolean),B=[get(R.parts(kid)),...days(S,kid).map(d=>get(PARTS.map(x=>entry(kid,d)[x])))],have=count(I,B,kid);return {id:I.id,q:I.q,why:I.why,n:I.n,have,done:have>=I.n}};
const api={AHEAD,PARTS,IDEAS,grown,days,entry,options,state,set,trim,full,road,today,pack,idea};
if(node)module.exports=api;else window.Week=api;
}
