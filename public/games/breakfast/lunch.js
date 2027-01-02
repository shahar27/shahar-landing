// Weekday lunches, Sunday to Thursday. Most families do not eat lunch at home every day, so nothing is shown until the parents mark their days (S.lun.days), and one week can be different.
// The dishes, what fits the family, amounts and shopping are those of weekend.js. Here: which days, one pot for two lunches, and what to do the evening before.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,E=node?require('./evening.js'):window.Evening,W=node?require('./weekend.js'):window.Weekend;
const LATE=21,SAMEDAY=35,DAYS=[0,1,2,3,4];
const {plus,kind,home,find}=W,day=k=>k.slice(0,10),wd=d=>new Date(d+'T12:00').getDay();

/* ---------- the week ---------- */
// The Sunday of the week that is planned now: from Thursday at 21:00 it is the next one. next: one week later, because the shops are closed before Sunday
const sunday=(now,next=false)=>{const t=R.ymd(now),w=now.getDay();return plus(t,(w>4||w===4&&now.getHours()>=LATE?7:0)-w+(next?7:0))};
const keys=sun=>DAYS.map(i=>plus(sun,i)+'.l');
const ahead=(sun,now)=>keys(sun).filter(k=>!W.over(k,now));
const evenings=(sun,now)=>DAYS.map(i=>plus(sun,i)).filter(d=>d>R.ymd(now)||d===R.ymd(now)&&now.getHours()<LATE);
// every lunch that is still to come, this week and the next
const coming=now=>[...ahead(sunday(now),now),...ahead(sunday(now,true),now)];
const on=(S,now)=>S.lun.days.length>0||coming(now).some(k=>S.meal[k]);
const open=(S,sun,now)=>ahead(sun,now).filter(k=>home(S,k)&&!kind(S,k));

/* ---------- which dishes ---------- */
// Cooked the evening before: dishes that are good again the next day. Cooked on the same day: quick ones. With too few left, everything is offered.
const suits=(S,d)=>S.lun.when==='both'||(S.lun.when==='eve'?d.keep:(d.all||d.m)<=SAMEDAY);
const mains=(S,key,twice=false)=>{const L=W.mains(S,key,twice),F=L.filter(x=>suits(S,x.d));return F.length>=4?[...F,...L.filter(x=>!F.includes(x)).map(x=>({...x,other:true}))]:L};
// two for the children, never the same protein when there is another
const pair=L=>{const a=L[0];if(!a)return [];const b=L.slice(1).find(x=>!x.other&&x.d.f!==a.d.f)||L[1];return b?[a.d.id,b.d.id]:[a.d.id]};
/* One tap: every lunch at home that is still open gets a dish. A pot is eaten again after two days, or on the next day when it is the last chance. */
const arrange=(S,sun,now)=>{const did=[],A=ahead(sun,now);for(const k of A)if(S.meal[k]&&!kind(S,k)&&S.meal[k].at!=='home')delete S.meal[k];
  const free=k=>A.includes(k)&&home(S,k)&&!kind(S,k),at=(k,n)=>plus(day(k),n)+'.l';
  for(const k of A){if(!free(k))continue;const pot=n=>{const p=at(k,-n);return kind(S,p)==='cook'&&find(S,S.meal[p].m).keep&&!W.eaters(S,p).length?p:''};
    const p=S.lun.twice?pot(2)||(wd(day(k))===4||!free(at(k,1))?pot(1):''):'';
    if(p)W.rest(S,k,p);else{const m=mains(S,k,!!S.lun.twice&&(free(at(k,1))||free(at(k,2))))[0];if(!m)continue;W.cook(S,k,m.d.id)}did.push(k)}return did};
// at: '' eaten at home | 'out'. The usual days stay as they are
const where=(S,key,at,now)=>{const usual=S.lun.days.includes(wd(day(key))),made=W.group(key).some(k=>k!==key&&/cook|left/.test(kind(S,k)));W.put(S,key,at?(usual?{at:'out'}:null):usual?null:{at:'home'});W.mend(S,key);if(!at&&made)arrange(S,W.base(key),now)};
const waiting=(S,now)=>coming(now).find(k=>kind(S,k)==='ask')||'';

/* ---------- shopping ---------- */
const list=(S,now)=>W.list(S,now,coming(now));
const got=(S,n,v,now)=>W.got(S,n,v,now,coming(now)),skip=(S,now,n)=>W.skip(S,now,n,coming(now));
// A product that both lists need is written once, where it is needed first, with the whole amount. Meat is bought for each part by itself.
const share=(a,b)=>{const A=a.map(x=>({...x})),B=b.map(x=>({...x})),gone=new Set();for(const x of A){const y=B.find(o=>o.n===x.n);if(!y||W.FRESH.includes(x.n))continue;const [to,from,L]=x.days[0]<=y.days[0]?[x,y,B]:[y,x,A];if(from.q&&(!to.q||to.u===from.u)){to.q+=from.q;to.u=from.u;to.amt=W.amount(to.q,to.u)}to.days=[...new Set([...to.days,...from.days])].sort();to.keys=[...to.keys,...from.keys];gone.add(from)}return [A.filter(x=>!gone.has(x)),B.filter(x=>!gone.has(x))]};
// raw meat or fish that waits more than two days in the fridge should be frozen, or bought closer to the day
const RAW=/בשר|עוף|פרגיות|הודו|דג|סלמון/,early=(L,now)=>L.filter(x=>RAW.test(x.n)&&(!x.p||x.p.id==='סלמון אפוי')&&x.days.some(d=>R.gap(d,R.ymd(now))>2)).map(x=>x.n);

/* ---------- what to prepare, and when ---------- */
// [{slot: '2027-01-03.e' the evening before | key of the lunch, id, t, sub, m, who, move, on}]
const tasks=(S,sun,now)=>{const out=[],today=R.ymd(now),kids=[...S.kids].sort((a,b)=>a.age-b.age);ahead(sun,now).forEach(key=>{const K=kind(S,key),e=S.meal[key];if(K!=='cook'&&K!=='left')return;
  const d=find(S,K==='cook'?e.m:S.meal[e.from].m),two=K==='cook'&&W.eaters(S,key).length?'כמות לשתי ארוחות':'',eve=plus(day(key),-1),late=eve<today,V=(e.v||[]).map(W.veg).filter(Boolean);
  const add=(when,id,t,sub,m,o={})=>{const w=W.weekTick(S,key,'w',key+'~'+id),can=!o.fix&&!late,at=late?'day':can&&w||when;out.push({slot:at==='eve'?eve+'.e':key,for:key,id:key+'~'+id,t,sub,m,...o,move:can?at==='eve'?'day':'eve':'',on:!!W.weekTick(S,key,'t',key+'~'+id)})};
  const before=d.keep&&(S.lun.when==='eve'||S.lun.when==='both'&&(d.all||d.m)>SAMEDAY)?'eve':'day';
  if(K==='cook'){if(before==='day'&&d.pre&&!late)add('eve','pre',d.pre,two,d.pm);add(before,'main','לבשל '+d.n,[two,d.all?`${d.all} דקות בסך הכול`:''].filter(Boolean).join(', '),d.m,{dish:d.id});
    const s=e.s&&W.side(e.s);if(s)add(before,'side',s.n,[s.how,two].filter(Boolean).join('. '),10);for(const v of V)if(!v.cold)add(before,v.id,v.n,[v.how,two].filter(Boolean).join('. '),10)}
  const main=out.find(t=>t.id===key+'~main');if(K==='left'||main.slot!==key)add('day','warm',d.warm||'לחמם את '+d.n,'עד שהכול חם מאוד גם באמצע',5,{fix:1});
  const cold=V.filter(v=>v.cold);if(cold.length&&kids.length)add('day','wash','לשטוף ירקות לסלט','',5,{who:kids[wd(day(key))%kids.length],fix:1});for(const v of cold)add('day',v.id,v.n,v.how,10,{fix:1})});
  return out};
const keyOf=id=>id.split('~')[0];
const tick=(S,id,v)=>{const k=W.base(keyOf(id))+'|t|'+id;if(v)S.tick[k]=1;else delete S.tick[k]};
const move=(S,sun,now,id)=>{const t=tasks(S,sun,now).find(x=>x.id===id);if(t&&t.move)S.tick[W.base(keyOf(id))+'|w|'+id]=t.move};
// this evening, for tomorrow's lunch: what is not done yet
const tonight=(S,now)=>{const t=plus(R.ymd(now),1)+'.l';return W.school(t)?tasks(S,W.base(t),now).filter(x=>x.slot===R.ymd(now)+'.e'&&!x.on):[]};
const api={DAYS,SAMEDAY,sunday,keys,ahead,evenings,coming,on,open,suits,mains,pair,arrange,where,waiting,list,got,skip,share,early,tasks,tick,move,tonight};
if(node)module.exports=api;else window.Lunch=api;
}
