// Small riddles built from the food at home, so they rarely look the same twice. Rules and content only, no DOM.
// The test for every riddle: what can the child choose differently in the box because of it? No score, and no riddle about trivia.
// miss: what is missing in the box | swap: what to replace | pair: two that look alike | guess: the child picks a secret and the pet asks what the food does
{
const N=typeof module!=='undefined',R=N?require('./rules.js'):window.Rules,C=N?require('./clues.js'):window.Clues,L=N?require('./learn.js'):window.Learn;
const KINDS=['miss','swap','pair','guess'],KEEP=4;   // KEEP: for how many days the pet reminds what was discovered
const ASK={miss:['הכוח שלי נגמר לפני הצהריים. מה חסר בקופסה?','מה עוד נשים כאן, כדי שאגיע עד הצהריים?'],whole:'שניהם דומים. מי מהם ישמור לי על הכוח יותר זמן?',prot:'שניהם דומים. במי מהם יש יותר חלבון?'};
const SWAP=n=>`עזרו לי להגיע רחוק יותר! מה נוציא, כדי לשים ${n}?`;
// Up to age 5: what is seen and tasted, not what it is good for (learn.js)
const LITTLE={miss:'מה חסר בקופסה?',swap:n=>`מה נוציא, כדי לשים ${n}?`,whole:'שניהם דומים. מי מהם יותר חום?',fresh:'מי מהם יותר פריך?'};
const GRAIN='דגנים נותנים לגוף אנרגיה לזוז ולחשוב!',PLANT='גם בצמחים כמו חומוס ועדשים יש חלבון!';
// The first one has more. Protein per 100 g in food tables: cottage 11 and sour cream 2 to 3, Greek yogurt 9 to 10 and plain 4 to 6, hummus 7 to 8 and eggplant dip 4 or less.
const PAIRS=[['whole','פיתה מלאה','פיתה רגילה'],['whole','לחמנייה מלאה','לחמנייה רגילה'],['whole','טורטייה מלאה','טורטייה רגילה'],['whole','לחם כוסמין מלא','לחם רגיל'],
 ['prot',"קוטג'",'שמנת חמוצה'],['prot','גבינה לבנה','שמנת חמוצה'],['prot','יוגורט יווני','יוגורט טבעי'],['prot','ממרח חומוס','ממרח חצילים'],['prot','גרגרי חומוס מבושלים','תירס'],['prot','אדממה','שעועית ירוקה מאודה'],
 // up to age 5, instead of protein: which one is crunchier
 ['fresh','גזר','בטטה אפויה'],['fresh','תפוח','בננה'],['fresh','גמבה אדומה','עגבנייה'],['fresh','קולרבי','תירס'],['fresh','חסה','ברוקולי מאודה']];
const plant=/חומוס|עדש|פלאפל|אדממה|שעועית לבנה|טופו/,RED=['עגבנייה','עגבניות שרי','גמבה אדומה','פלפל כתום','גזר','בטטה אפויה','דלעת אפויה','קלמנטינה','תפוז','תות שדה','אבטיח'],PALE=['מלפפון','חסה','קולרבי','כרוב לבן','ברוקולי מאודה','כרובית אפויה','קישוא','בננה','אגס','קיווי'];
const is={whole:R.isWhole,plain:p=>R.plain(p),prot:p=>p.slot==='prot'&&p.cat===1&&p.id!==R.SOME,fresh:R.isFresh,bread:p=>/^לחם/.test(p.id)&&(R.isWhole(p)||p.id==='לחם ללא גלוטן')};
// White bread that the family bakes from whole flour (wg) is left out: its picture would confuse. Foods for one place in a riddle: what is at home now first, otherwise anything this child may eat and the family keeps.
const pool=(S,kid,f)=>{const P=R.all(S).filter(p=>p.pic&&!p.wg&&f(p)&&!R.blocked(p,kid)&&!S.off.includes(p.id)&&!(S.kosher&&p.meat)),H=P.filter(p=>R.available(p,S)&&!R.resting(p,S,kid));return H.length?H:P};
const boxOf=P=>{const box={water:true};for(const p of P)if(p.slot==='grain'){if(!box.grain||!is.whole(R.catalog.find(x=>x.id===box.grain)||{}))box.grain=p.id}else box[p.slot]=[...(box[p.slot]||[]),p.id];return box};
const go=(S,kid,P)=>{const r=R.road(S,{...kid,box:boxOf(P),dish:null});return r.at+r.more/2};
// One from each named group, never the same or a second cheese
const deal=(S,kid,d,groups,not=[])=>{const out=[];for(const g of groups){const p=d.one(pool(S,kid,is[g]).filter(p=>![...not,...out].some(x=>x.id===p.id||R.twin(p.id,[x.id]))));if(!p)return null;out.push(p)}return out};
const ready=(kid,t)=>L.step(kid,t)>0;   // first the pet explains an idea, only then riddles about it
const why=(g,kid)=>g==='grain'?L.small(kid)?L.topic('mix',kid).tip:GRAIN:L.topic(g,kid).tip;
const make={
 miss(S,kid,d){for(const [g,t] of d.mix([['prot','prot'],['fresh','fresh'],['grain','mix']])){if(!ready(kid,t))continue;
  const has=['whole','prot','fresh'].filter(x=>x!==(g==='grain'?'whole':g)),show=deal(S,kid,d,has),right=show&&deal(S,kid,d,[g==='grain'?'whole':g],show),wrong=right&&deal(S,kid,d,R.level(kid)>1?has:[d.one(has)],[...show,...right]);if(!wrong)continue;
  const opts=d.mix([...right,...wrong]),ends=opts.map(p=>Math.floor(go(S,kid,[...show,p]))),yes=opts.map((p,i)=>i).filter(i=>ends[i]===R.WAY);if(yes.length!==1||opts[yes[0]]!==right[0])continue;
  return {T:t,q:L.small(kid)?LITTLE.miss:d.one(ASK.miss),show,L:opts.map(p=>[p]),yes,ends,why:why(g,kid),idea:right[0].id}}return null},
 swap(S,kid,d){for(const [t,box,g] of d.mix([['prot',['whole','fresh','fresh'],'prot'],['whole',['plain','prot','fresh'],'whole'],['fresh',['whole','prot','prot'],'fresh'],['mix',['prot','prot','fresh'],'whole']])){if(!ready(kid,t))continue;
  const got=deal(S,kid,d,box),add=got&&deal(S,kid,d,[g],got);if(!add)continue;
  const have=d.mix(got),score=have.map((x,i)=>go(S,kid,[...have.filter((y,j)=>j!==i),...add])),top=Math.max(...score),yes=score.map((x,i)=>i).filter(i=>score[i]===top);if(top<R.WAY||yes.length===have.length)continue;
  return {T:t,q:L.small(kid)?LITTLE.swap(add[0].n):SWAP(add[0].n),show:add,add:add[0],L:have.map(p=>[p]),yes,ends:score.map(Math.floor),why:why(t==='mix'?'grain':t,kid),idea:add[0].id}}return null},
 pair(S,kid,d){const get=n=>R.all(S).find(p=>p.id===n),may=n=>pool(S,kid,p=>p.id===n).length>0,seen=((kid.turn||{}).seen||'').split(','),P=PAIRS.filter(([t,a,b])=>t!==(L.small(kid)?'prot':'fresh')&&ready(kid,t)&&may(a)&&may(b)),old=x=>seen.indexOf(x[1]+x[2]),fresh=P.filter(x=>old(x)<0),home=fresh.filter(x=>R.available(get(x[1]),S)),x=home.length?d.one(home):fresh.length?d.one(fresh):P.sort((a,b)=>old(a)-old(b))[0];if(!x)return null;
  const opts=d.mix([x[1],x[2]]);return {T:x[0],q:(L.small(kid)?LITTLE:ASK)[x[0]],L:opts.map(n=>[get(n)]),yes:[opts.indexOf(x[1])],why:why(x[0],kid),idea:x[1]}},
 guess(S,kid,d){if(!ready(kid,'prot'))return null;const one=f=>d.one(pool(S,kid,f)),big=R.level(kid)>1;
  // small ones do not keep a secret in mind: they mark it while the pet's eyes are closed
  if(!big){const L=[one(p=>is.prot(p)&&!plant.test(p.id)),one(is.bread),one(is.fresh)];return L.every(Boolean)?{T:null,easy:true,q:'בחרו מאכל אחד. העיניים שלי עצומות!',L:d.mix(L)}:null}
  const all=[one(p=>is.prot(p)&&!plant.test(p.id)),one(is.whole),one(p=>RED.includes(p.id)),one(p=>PALE.includes(p.id)),one(p=>is.prot(p)&&plant.test(p.id)),one(is.plain)].filter(Boolean);
  return all.length<4?null:{T:null,q:'בחרו מאכל אחד בסוד, ואל תגלו לי!',L:d.mix(all)}}};
// What the pet asks, in order. Every question is about what the food gives. Only one that still helps to decide is asked.
const QUESTIONS=[['זה בונה את השרירים?',is.prot],['זה ירק או פרי?',is.fresh],['זה חלבון שבא מצמח?',p=>plant.test(p.id)],['הצבע שלו אדום או כתום?',p=>RED.includes(p.id)],['זה דגן מלא?',p=>is.whole(p)]];
const EASY=[['זה ירק או פרי?',is.fresh],['זה לחם?',is.bread]];
const question=(left,easy)=>(easy?EASY:QUESTIONS).find(([,f])=>left.some(f)&&!left.every(f))||null;
const about=(p,kid)=>is.prot(p)?plant.test(p.id)&&!L.small(kid)?PLANT:why('prot',kid):is.fresh(p)?why('fresh',kid):p.id==='לחם ללא גלוטן'?why('grain',kid):why('whole',kid);
const secret=(kid,p)=>{L.meet(kid,is.prot(p)?'prot':is.fresh(p)?'fresh':'whole')};
// After the box is closed there is one small thing a day. The kind that was not here for the longest time comes next, so the same kind never comes twice in a row while another one is possible.
const last=(kid,k)=>k==='clue'?(kid.det||{}).day||'':k==='q'?kid.quiz||'':(kid.turn||{})[k]||'';
const slot=(S,kid)=>{const all=['clue','q',...KINDS];if(all.some(k=>last(kid,k)===kid.day))return null;const s=C.hash(kid.id)%all.length,turn=[...all.slice(s),...all.slice(0,s)].sort((a,b)=>last(kid,a)<last(kid,b)?-1:last(kid,a)>last(kid,b)?1:0);
  for(const k of turn){if(k==='clue'){const c=C.next(S,kid);if(c)return {kind:'clue',c}}else if(S.ask){const w=k==='q'?L.due(S,kid):make[k](S,kid,C.dice(kid,k));if(w)return k==='q'?w:{kind:k,...w}}}return null};
const done=(kid,k)=>{kid.turn={...kid.turn,[k]:kid.day}};   // turn.seen: the pairs already shown, oldest first
const answer=(kid,w,i)=>{const ok=w.yes.includes(i);done(kid,w.kind);if(w.kind==='pair'){const me=PAIRS.find(x=>x[1]===w.idea&&w.L.some(p=>p[0].id===x[2])),id=me[1]+me[2];kid.turn.seen=[...(kid.turn.seen||'').split(',').filter(x=>x&&x!==id),id].join(',')}L.practice(kid,w.T,ok);return ok};
// What was discovered waits for the next box: only something that is at home and fits this child. A reminder, never a must.
const keep=(kid,id)=>{if(id)kid.idea={id,day:kid.day}};
const remind=(S,kid)=>{const x=kid.idea;if(!x||x.day>=kid.day||R.gap(kid.day,x.day)>KEEP)return null;const p=R.all(S).find(p=>p.id===x.id);return p&&!R.plain(p)&&p.id!==R.SOME&&R.takes(p.slot,p)&&R.offers(S,kid,p.slot).some(o=>o.id===p.id)?p:null};
const ofClue=C.leads;
/* The tasting ladder. A new taste often needs 8 to 10 tries, so a vegetable or fruit that was tasted and not liked yet comes back as a small bite: one food at a time, on every third day, never two boxes in a row, next to something they like.
   After LADDER tries it rests, and a food that became tasty leaves by itself. Nothing new is saved: it all comes from kid.log and kid.ate. */
const LADDER=10;
const bite=(kid,p)=>{const e=R.isFresh(p)&&(kid.log||{})[p.id];return e&&!e.l&&e.t<LADDER?e.t:0};
const again=(S,kid)=>{if(R.gap(kid.day,'2026-01-01')%3)return null;const P=R.parts(kid);if(R.all(S).some(p=>P.includes(p.id)&&bite(kid,p)))return null;const was=p=>(kid.ate||{})[p.id],L=['veg','fruit'].flatMap(s=>R.options(S,kid,s).filter(p=>p.slot===s&&p.pic&&!p.from&&bite(kid,p)&&(!was(p)||R.gap(kid.day,was(p))>1)));
  return L.sort((a,b)=>bite(kid,b)-bite(kid,a)||C.hash(kid.id+a.id)-C.hash(kid.id+b.id))[0]||null};
/* Variety between days: a colour, or another protein, that was not in the box all week. An invitation, only from what is at home, and only after there are a few days to look at. */
const COLOR=new Map(Object.entries({'אדום':'עגבנייה|עגבניות שרי|גמבה אדומה|תות שדה|אבטיח|דובדבנים|רימון|פטל','כתום':'גזר|בטטה אפויה|דלעת אפויה|פלפל כתום|קלמנטינה|תפוז|משמש|אפרסמון|פפאיה|מנגו','צהוב':'פלפל צהוב|תירס|בננה|אננס','ירוק':'מלפפון|חסה|תרד|ברוקולי מאודה|שעועית ירוקה מאודה|אפונה ירוקה|קישוא|קיווי|סלרי','סגול':'כרוב סגול|סלק מבושל|אוכמניות|שזיף','לבן':'קולרבי|כרוב לבן|כרובית אפויה|שומר|פטריות'}).flatMap(([c,L])=>L.split('|').map(id=>[id,c]))),WEEK=7,ENOUGH=3;
const invite=(S,kid,slot)=>{if(!['veg','fruit','prot'].includes(slot))return null;const r=remind(S,kid);if(r&&r.slot===slot)return null;
  const T=again(S,kid);if(T&&T.slot===slot&&R.more(S,kid,slot))return {p:T,tag:'ביס קטן',say:`רוצים לטעום שוב ${T.n}? מספיק ביס קטן, ליד משהו שאתם אוהבים.`};
  if(R.holds(S,kid,slot))return null;const in7=d=>{const g=R.gap(kid.day,d);return g>0&&g<=WEEK};
  const days=Object.keys(kid.hist||{}).filter(in7),since=(kid.ate||{})['#'];if(!since||days.length<ENOUGH||days.some(d=>d<since))return null;
  const had=Object.keys(kid.ate||{}).filter(id=>in7(kid.ate[id])),L=R.offers(S,kid,slot).filter(p=>p.slot===slot&&p.pic&&!p.from&&!had.includes(p.id)),first=P=>P.map(p=>[C.hash(kid.day+kid.id+p.id),p]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])[0];
  if(slot==='prot'){const P=R.all(S).filter(p=>p.slot==='prot'&&had.includes(p.id));if(P.length!==1)return null;const p=first(L.filter(p=>is.prot(p)&&!R.twin(p.id,had)));return p?{p,tag:'לגוון',say:`רוצים לגוון את החלבון? יש לנו בבית ${p.n}!`}:null}
  const C7=new Set([...had,...R.parts(kid)].map(id=>COLOR.get(id))),p=first(L.filter(p=>COLOR.has(p.id)&&!C7.has(COLOR.get(p.id))));return p?{p,tag:'צבע חדש',say:`השבוע עוד לא היה בקופסה משהו ${COLOR.get(p.id)}. רוצים ${p.n}?`}:null};
const TALK=['שניהם דומים','מי מהם ישמור לי על הכוח יותר זמן','במי מהם יש יותר חלבון','הכוח שלי נגמר לפני הצהריים','מה חסר בקופסה',ASK.miss[1],'עזרו לי להגיע רחוק יותר','מה נוציא כדי לשים',GRAIN,PLANT,'בחרו מאכל אחד בסוד ואל תגלו לי',...QUESTIONS.map(q=>q[0]),'אולי בחרתם','ניחשתי','אז מה בחרתם','זוכרים מה גילינו','יש לנו בבית','רוצים','בקופסה הבאה'];
const api={LADDER,bite,again,COLOR,plant,invite,KINDS,PAIRS,TALK,is,make,question,about,secret,slot,done,answer,keep,remind,ofClue,go};
if(N)module.exports=api;else window.Riddles=api;
}
