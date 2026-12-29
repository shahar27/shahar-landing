// Small riddles built from the food at home, so they rarely look the same twice. Rules and content only, no DOM.
// The test for every riddle: what can the child choose differently in the box because of it? No score, and no riddle about trivia.
// miss: what is missing in the box | swap: what to replace | pair: two that look alike | guess: the child picks a secret and the pet asks what the food does
{
const N=typeof module!=='undefined',R=N?require('./rules.js'):window.Rules,C=N?require('./clues.js'):window.Clues,L=N?require('./learn.js'):window.Learn;
const KINDS=['miss','swap','pair','guess'],KEEP=4;   // KEEP: for how many days the pet reminds what was discovered
const ASK={miss:['הכוח שלי נגמר לפני הצהריים. מה חסר בקופסה?','מה עוד נשים כאן, כדי שאגיע עד הצהריים?'],whole:'שניהם דומים. מי מהם ישמור לי על הכוח יותר זמן?',prot:'שניהם דומים. במי מהם יש יותר חלבון?'};
const SWAP=n=>`עזרו לי להגיע רחוק יותר! מה נוציא, כדי לשים ${n}?`;
const GRAIN='דגנים נותנים לגוף אנרגיה לזוז ולחשוב!',PLANT='גם בצמחים כמו חומוס ועדשים יש חלבון!';
// The first one has more. Protein per 100 g in food tables: cottage 11 and sour cream 2 to 3, Greek yogurt 9 to 10 and plain 4 to 6, hummus 7 to 8 and eggplant dip 4 or less.
const PAIRS=[['whole','פיתה מלאה','פיתה רגילה'],['whole','לחמנייה מלאה','לחמנייה רגילה'],['whole','טורטייה מלאה','טורטייה רגילה'],['whole','לחם כוסמין מלא','לחם רגיל'],
 ['prot',"קוטג'",'שמנת חמוצה'],['prot','גבינה לבנה','שמנת חמוצה'],['prot','יוגורט יווני','יוגורט טבעי'],['prot','ממרח חומוס','ממרח חצילים'],['prot','גרגרי חומוס מבושלים','תירס'],['prot','אדממה','שעועית ירוקה מאודה']];
const plant=/חומוס|עדש|פלאפל|אדממה|שעועית לבנה|טופו/,RED=['עגבנייה','עגבניות שרי','גמבה אדומה','פלפל כתום','גזר','בטטה אפויה','דלעת אפויה','קלמנטינה','תפוז','תות שדה','אבטיח'],PALE=['מלפפון','חסה','קולרבי','כרוב לבן','ברוקולי מאודה','כרובית אפויה','קישוא','בננה','אגס','קיווי'];
const is={whole:R.isWhole,plain:p=>R.PLAIN.has(p.id),prot:p=>p.slot==='prot'&&p.cat===1&&p.id!==R.SOME,fresh:p=>(p.slot==='veg'||p.slot==='fruit')&&p.id!=='מלפפון חמוץ'};
// Foods for one place in a riddle: what is at home now first, otherwise anything this child may eat and the family keeps.
const pool=(S,kid,f)=>{const P=R.all(S).filter(p=>p.pic&&f(p)&&!R.blocked(p,kid)&&!S.off.includes(p.id)&&!(S.kosher&&p.meat)),H=P.filter(p=>R.available(p,S)&&!R.resting(p,S,kid));return H.length?H:P};
const boxOf=P=>{const box={water:true};for(const p of P)if(p.slot==='grain'){if(!box.grain||!is.whole(R.catalog.find(x=>x.id===box.grain)||{}))box.grain=p.id}else box[p.slot]=[...(box[p.slot]||[]),p.id];return box};
const go=(S,kid,P)=>{const r=R.road(S,{...kid,box:boxOf(P),dish:null});return r.at+r.more/2};
// One from each named group, never the same or a second cheese
const deal=(S,kid,d,groups,not=[])=>{const out=[];for(const g of groups){const p=d.one(pool(S,kid,is[g]).filter(p=>![...not,...out].some(x=>x.id===p.id||R.twin(p.id,[x.id]))));if(!p)return null;out.push(p)}return out};
const ready=(kid,t)=>L.step(kid,t)>0;   // first the pet explains an idea, only then riddles about it
const why=g=>g==='grain'?GRAIN:L.topic(g).tip;
const make={
 miss(S,kid,d){for(const [g,t] of d.mix([['prot','prot'],['fresh','fresh'],['grain','mix']])){if(!ready(kid,t))continue;
  const has=['whole','prot','fresh'].filter(x=>x!==(g==='grain'?'whole':g)),show=deal(S,kid,d,has),right=show&&deal(S,kid,d,[g==='grain'?'whole':g],show),wrong=right&&deal(S,kid,d,R.level(kid)>1?has:[d.one(has)],[...show,...right]);if(!wrong)continue;
  const opts=d.mix([...right,...wrong]),ends=opts.map(p=>Math.floor(go(S,kid,[...show,p]))),yes=opts.map((p,i)=>i).filter(i=>ends[i]===R.WAY);if(yes.length!==1||opts[yes[0]]!==right[0])continue;
  return {T:t,q:d.one(ASK.miss),show,L:opts.map(p=>[p]),yes,ends,why:why(g),idea:right[0].id}}return null},
 swap(S,kid,d){for(const [t,box,g] of d.mix([['prot',['whole','fresh','fresh'],'prot'],['whole',['plain','prot','fresh'],'whole'],['fresh',['whole','prot','prot'],'fresh'],['mix',['prot','prot','fresh'],'whole']])){if(!ready(kid,t))continue;
  const got=deal(S,kid,d,box),add=got&&deal(S,kid,d,[g],got);if(!add)continue;
  const have=d.mix(got),score=have.map((x,i)=>go(S,kid,[...have.filter((y,j)=>j!==i),...add])),top=Math.max(...score),yes=score.map((x,i)=>i).filter(i=>score[i]===top);if(top<R.WAY||yes.length===have.length)continue;
  return {T:t,q:SWAP(add[0].n),show:add,add:add[0],L:have.map(p=>[p]),yes,ends:score.map(Math.floor),why:why(t==='mix'?'grain':t),idea:add[0].id}}return null},
 pair(S,kid,d){const get=n=>R.all(S).find(p=>p.id===n),may=n=>pool(S,kid,p=>p.id===n).length>0,seen=((kid.turn||{}).seen||'').split(','),P=PAIRS.filter(([t,a,b])=>ready(kid,t)&&may(a)&&may(b)),old=x=>seen.indexOf(x[1]+x[2]),fresh=P.filter(x=>old(x)<0),home=fresh.filter(x=>R.available(get(x[1]),S)),x=home.length?d.one(home):fresh.length?d.one(fresh):P.sort((a,b)=>old(a)-old(b))[0];if(!x)return null;
  const opts=d.mix([x[1],x[2]]);return {T:x[0],q:ASK[x[0]],L:opts.map(n=>[get(n)]),yes:[opts.indexOf(x[1])],why:why(x[0]),idea:x[1]}},
 guess(S,kid,d){if(!ready(kid,'prot'))return null;const one=f=>d.one(pool(S,kid,f)),big=R.level(kid)>1,all=[one(p=>is.prot(p)&&!plant.test(p.id)),one(is.whole),one(p=>RED.includes(p.id)),one(p=>PALE.includes(p.id)),big&&one(p=>is.prot(p)&&plant.test(p.id)),big&&one(is.plain)].filter(Boolean);
  return all.length<4?null:{T:null,q:'בחרו מאכל אחד בסוד, ואל תגלו לי!',L:d.mix(all)}}};
// What the pet asks, in order. Every question is about what the food gives. Only one that still helps to decide is asked.
const QUESTIONS=[['זה בונה את השרירים?',is.prot],['זה ירק או פרי?',is.fresh],['זה חלבון שבא מצמח?',p=>plant.test(p.id)],['הצבע שלו אדום או כתום?',p=>RED.includes(p.id)],['זה דגן מלא?',p=>is.whole(p)]];
const question=left=>QUESTIONS.find(([,f])=>left.some(f)&&!left.every(f))||null;
const about=p=>is.prot(p)?plant.test(p.id)?PLANT:why('prot'):is.fresh(p)?why('fresh'):why('whole');
const secret=(kid,p)=>{L.meet(kid,is.prot(p)?'prot':is.fresh(p)?'fresh':'whole')};
// After the box is closed there is one small thing a day. The kind that was not here for the longest time comes next, so the same kind never comes twice in a row while another one is possible.
const last=(kid,k)=>k==='clue'?(kid.det||{}).day||'':k==='q'?kid.quiz||'':(kid.turn||{})[k]||'';
const slot=(S,kid)=>{const all=['clue','q',...KINDS];if(all.some(k=>last(kid,k)===kid.day))return null;const s=C.hash(kid.id)%all.length,turn=[...all.slice(s),...all.slice(0,s)].sort((a,b)=>last(kid,a)<last(kid,b)?-1:last(kid,a)>last(kid,b)?1:0);
  for(const k of turn){if(k==='clue'){const c=C.next(S,kid);if(c)return {kind:'clue',c}}else if(S.ask){const w=k==='q'?L.due(S,kid):make[k](S,kid,C.dice(kid,k));if(w)return k==='q'?w:{kind:k,...w}}}return null};
const done=(kid,k)=>{kid.turn={...kid.turn,[k]:kid.day}};   // turn.seen: the pairs already shown, oldest first
const answer=(kid,w,i)=>{const ok=w.yes.includes(i);done(kid,w.kind);if(w.kind==='pair'){const me=PAIRS.find(x=>x[1]===w.idea&&w.L.some(p=>p[0].id===x[2])),id=me[1]+me[2];kid.turn.seen=[...(kid.turn.seen||'').split(',').filter(x=>x&&x!==id),id].join(',')}L.practice(kid,w.T,ok);return ok};
// What was discovered waits for the next box: only something that is at home and fits this child. A reminder, never a must.
const keep=(kid,id)=>{if(id)kid.idea={id,day:kid.day}};
const remind=(S,kid)=>{const x=kid.idea;if(!x||x.day>=kid.day||(new Date(kid.day+'T12:00')-new Date(x.day+'T12:00'))/864e5>KEEP)return null;const p=R.all(S).find(p=>p.id===x.id);return p&&!R.PLAIN.has(p.id)&&p.id!==R.SOME&&R.takes(p.slot,p)&&R.offers(S,kid,p.slot).some(o=>o.id===p.id)?p:null};
const ofClue=c=>c.id==='yogurt'?c.b.n:c.a.n;
const TALK=['שניהם דומים','מי מהם ישמור לי על הכוח יותר זמן','במי מהם יש יותר חלבון','הכוח שלי נגמר לפני הצהריים','מה חסר בקופסה',ASK.miss[1],'עזרו לי להגיע רחוק יותר','מה נוציא כדי לשים',GRAIN,PLANT,'בחרו מאכל אחד בסוד ואל תגלו לי',...QUESTIONS.map(q=>q[0]),'אולי בחרתם','ניחשתי','אז מה בחרתם','זוכרים מה גילינו','יש לנו בבית','רוצים','בקופסה הבאה'];
const api={KINDS,PAIRS,TALK,is,make,question,about,secret,slot,done,answer,keep,remind,ofClue,go};
if(N)module.exports=api;else window.Riddles=api;
}
