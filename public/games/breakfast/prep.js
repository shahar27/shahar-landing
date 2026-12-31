// What a parent makes in the morning, as pictures: first what several children asked for, once for all of them, and then each child's box, what goes inside the dish and what goes beside it.
// Only a view of the boxes. Nothing here changes a box, and what was ticked as ready is kept on the phone of whoever is cooking.
{
const node=typeof module!=='undefined',R=node?require('./rules.js'):window.Rules,Q=node?require('./riddles.js'):window.Riddles;
const find=(S,id)=>R.all(S).find(p=>p.id===id);
// what doing it together saves
const DO=new Map(Object.entries({'לשטוף ולחתוך':'מלפפון|עגבנייה|עגבניות שרי|גמבה אדומה|פלפל צהוב|פלפל כתום|צנונית|סלרי|שומר|כרוב לבן|כרוב סגול|תפוח|אגס|אפרסק|נקטרינה|משמש|שזיף','לשטוף':'חסה|תרד|ענבים|תות שדה|אוכמניות|פטל|דובדבנים|נענע|פטרוזיליה|שמיר','לקלף ולחתוך':'גזר|קולרבי|מנגו|אננס|קיווי','לחתוך':'אבטיח|מלון|אבוקדו|פפאיה','לטגן יחד':'חביתה|ביצה מקושקשת|ביצת עין','לבשל יחד':'ביצה קשה'}).flatMap(([t,L])=>L.split('|').map(id=>[id,t])));
const slicesText=n=>n===1?'פרוסה אחת':n+' פרוסות';
// how many slices this child chose for the cheese snack, never more than a parent allows now; 0: not known, for example from a saved recipe
const count=(S,k)=>Math.min(k.crisp||0,S.crisp);
const slices=(S,k)=>count(S,k)?slicesText(count(S,k)):'עד '+slicesText(S.crisp);
// from a product's note, only what must be seen while cooking for this child; the rest waits under "more"
const SMALL=/לקטנים|גיל 5|להשגיח|לשיניים/,EVER=/גלעין|גרעינים|עצמות|אלרגי|תרמיל|החלמון|תרופות/;
const care=(p,k)=>p.note.split('. ').flatMap(s=>/^(חלבי|בשרי|קירור)/.test(s)?s.split(', '):[s]).filter(s=>EVER.test(s)||k.age<6&&SMALL.test(s)||k.alg.length&&/לבדוק/.test(s)).join('. ');
// a food the child is still getting used to
const taste=(k,p)=>{const T=Q.bite(k,p);return T?`מספיק לארוז ביס או שניים, ליד משהו שאוהבים. טעמו עד עכשיו ${T===1?'פעם אחת':T===2?'פעמיים':T+' פעמים'}, ועוד מתרגלים לטעם`:''};
const ready=(S,k)=>k.day===R.ymd(R.target(S,new Date()));
const dishOf=k=>k.dish&&k.box.grain===k.dish.base&&R.DISH[k.dish.t]?k.dish:null;
// which fat percent goes better with the rest of this box, when there are several at home
const lean=(S,k,id)=>{const f=R.leaner(S,k,id);return f&&'עדיף '+f};
const one=(S,k,at,id)=>{const p=find(S,id),bad=!p?'הוסר מהרשימה':R.blocked(p,k)||(R.available(p,S)?'':'כבר לא במלאי'),bite=!!p&&!!Q.bite(k,p);
  return {key:[k.id,at,id].join('|'),id,at,p:p||{id,n:id.replace(/^m:/,''),note:'',pic:''},bad,sub:bad?'':id===R.CRISP?slices(S,k):bite?'ביס או שניים':lean(S,k,id)}};
// every bite of one box: {dish, inside, side, water}, or null when nothing was chosen for the coming day
const boxOf=(S,k)=>{if(!ready(S,k))return null;const D=dishOf(k),side=['grain','prot','veg','fruit','extra'].flatMap(s=>s==='grain'&&D?[]:R.inside(k.box,s)).map(id=>one(S,k,'side',id));
  if(!D&&!side.length&&!k.box.water)return null;return {dish:D,base:D&&one(S,k,'base',D.base),inside:D?D.in.map(id=>one(S,k,'in',id)):[],side,water:k.box.water?{key:k.id+'|side|water',water:true}:null}};
const like=d=>[d.base,d.t,...[...d.in].sort()].join('|');
const plan=S=>{const B=S.kids.map((k,i)=>({k,i,...boxOf(S,k)})),fine=b=>b.dish&&!b.base.bad&&!b.inside.some(x=>x.bad);
  const same=new Map();for(const b of B)if(fine(b)){const n=like(b.dish);same.set(n,[...(same.get(n)||[]),b])}
  // the same dish for several children is made once, above, and only laid in each box
  const dishes=[...same].filter(([,L])=>L.length>1).map(([n,L])=>{for(const b of L)b.shared=true;return {key:'all|dish|'+n,dish:L[0].dish,base:L[0].base,inside:L[0].inside.map((x,i)=>({...x,sub:L.map(b=>b.inside[i]&&b.inside.find(y=>y.id===x.id).sub).find(Boolean)||'',key:['all',n,x.id].join('|')})),kids:L.map(b=>b.k)}});
  const by=new Map();for(const b of B)for(const x of [...(b.shared?[]:b.inside||[]),...(b.side||[])])if(!x.bad&&x.id!==R.SOME&&x.p.cat!==0)by.set(x.id,[...(by.get(x.id)||[]),{k:b.k,x}]);
  const items=[...by].filter(([,L])=>L.length>1).map(([id,L])=>{const n=L.map(o=>id===R.CRISP?count(S,o.k):0),all=n.reduce((a,b)=>a+b,0),mixed=new Set(L.map(o=>o.x.at)).size>1;
    return {key:'all|'+id,id,p:L[0].x.p,todo:id===R.CRISP?'במיקרו, '+(n.every(Boolean)?slicesText(all):'עד '+slicesText(L.length*S.crisp)):DO.get(id)||'',kids:L.map((o,i)=>({k:o.k,sub:n[i]||[mixed?o.x.at==='in'?'בפנים':'בצד':'',lean(S,o.k,id)].filter(Boolean).join(', ')}))}});
  return {dishes,items,kids:B.map(b=>({k:b.k,i:b.i,none:!b.side,dish:b.dish&&!b.shared?b.dish:null,base:b.base,inside:b.shared?[]:b.inside||[],
    side:[...(b.shared?[{key:b.k.id+'|side|dish',made:b.dish}]:[]),...(b.side||[]),...(b.water?[b.water]:[])],
    care:b.side?[...(b.base?[b.base]:[]),...b.inside,...b.side].map(x=>[x.p.n,care(x.p,b.k)]).filter(x=>x[1]):[],
    more:b.side?[...(b.base?[b.base]:[]),...b.inside,...b.side].map(x=>[x.p.n,[taste(b.k,x.p),care(x.p,b.k)===x.p.note?'':x.p.note].filter(Boolean).join('. ')]).filter(x=>x[1]):[]}))}};
// the keys of one block, to know when all of it is ready
const keys={all:P=>[...P.dishes.flatMap(d=>d.inside.map(x=>x.key)),...P.items.map(x=>x.key)],kid:b=>[...b.inside,...b.side].map(x=>x.key)};
const api={plan,keys,lean,slices,care,count,taste};
if(node)module.exports=api;else window.Prep=api;
}
