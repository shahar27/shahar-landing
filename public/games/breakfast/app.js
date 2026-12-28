// Screens: the child's lunchbox and the parent area. Rules live in rules.js, the pet in pet3d.js.
{
const R=window.Rules,$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
let S=R.load(read('buddy2'),read('buddy1')),canSave=true;
const save=()=>{try{localStorage.setItem('buddy2',JSON.stringify(S));canSave=true}catch(e){canSave=false}};
const kid=()=>S.kids[S.cur];
const find=id=>R.all(S).find(p=>p.id===id);
const DAY=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],DL=['א','ב','ג','ד','ה','ו','ש'];
const COL={sky:['תכלת','#8dbbd0','#5f8fa8','#c3e0ea'],berry:['ורוד','#e2a7ad','#b9777f','#f6d3d4'],mango:['אפרסק','#e8b78f','#bd8559','#f8dcc2'],lilac:['סגול','#b5a6d2','#8475a8','#dcd2ec'],mint:['מנטה','#9cc7b2','#6b9a83','#d0e8dc']};
const ACC={none:'בלי',flower:'פרח',cap:'כובע',glasses:'משקפיים',crown:'כתר',bow:'פפיון'};
const SL={grain:['דגן','לאנרגיה'],prot:['חלבון','לבנייה'],veg:['ירק','לצבע ופריכות'],fruit:['פרי','למתיקות'],extra:['תוספת','ממרח או טעם, לא חובה'],water:['מים','לא לשכוח לשתות']};
const LINE={tired:'אוף, נגמר לי הכוח מכל המשחקים. עוזרים לי למלא קופסה?',hungry:'גררר! זו הבטן שלי. מה עוד נוסיף?',happy:'יאמי, נראה טעים! {אני כמעט מוכן|אני כמעט מוכנה}!',soccer:'תראו אותי! {אלוף|אלופת} הקפצות!',dance:'הרגליים שלי רוקדות לבד!',jump:'בוינג! בוינג! בוינג!',silly:'גלגוווול! אופס, איפה הלמעלה?'};
const PARTY=['soccer','dance','jump','silly'];
let slot='grain',mood='tired',party=0,line='',shop=false,aisle=3,say='',marks={},feast=0,naming=false,wipe=false;
const byPic=k=>`<img src="food/${k}.webp" alt="" width="200" height="200" loading="lazy">`;
// repaint without losing keyboard focus
const paint=(el,html)=>{const id=document.activeElement&&el.contains(document.activeElement)?document.activeElement.id:'';el.innerHTML=html;if(id&&$(id))$(id).focus()};
const btn=(id,label,on,attrs='')=>`<button id="${id}" ${attrs} aria-pressed="${!!on}">${label}</button>`;
const pic=(p,w)=>w?`<img src="food/water.webp" alt="" width="200" height="200">`:p.pic?byPic(p.pic):`<span class="txt" aria-hidden="true">${esc(p.n[0])}</span>`;

/* ---------- child ---------- */
const roll=()=>{R.tidy(S,Date.now());const k=kid();if(R.settle(S,k,new Date())){marks={};slot='grain';save()}
  if(!k.done){let ch=false;for(const s in k.box){if(s==='water')continue;const p=find(k.box[s]);if(!p||!R.available(p,S)||R.blocked(p,k)){delete k.box[s];ch=true}}if(R.checkDish(S,k))ch=true;if(ch)save()}if(mk&&(k.done||!R.dishes(S,mk.d.base).length||k.box.grain!==mk.d.base))stopMake()};
/* reading aloud with the device's own Hebrew voice */
const synth=window.speechSynthesis,hebrew=()=>{try{return synth.getVoices().find(v=>/^(he|iw)/i.test(v.lang))}catch(e){return null}};
let spoken='',touched=false,now='';
// A little squeak made in the browser, so the pet sounds cute even where the device ignores pitch.
let audio=null,later=0;
const wake=()=>{try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch(e){audio=null}
  try{if(synth&&!wake.done){wake.done=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}}catch(e){}};   // phones allow sound only after a touch
const squeak=()=>{if(!audio)return 0;try{const t0=audio.currentTime+.01,n=2+(Math.random()*2|0);let t=t0;
  for(let i=0;i<n;i++){const o=audio.createOscillator(),g=audio.createGain(),f=950+Math.random()*450,d=.08+Math.random()*.05;o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(i===n-1?1.55:1.25),t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.02);t+=d+.025}
  return (t-t0)*1000}catch(e){return 0}};
// recorded clips first (voice/N.mp3), the device voice only when there are none
let clipsOk=false,turn=0,playing=[];const saved=new Map();
const clip=i=>{if(!saved.has(i))saved.set(i,fetch(`voice/${i}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>audio.decodeAudioData(b)).catch(()=>{saved.delete(i);return null}));return saved.get(i)};
fetch('voice/0.mp3',{method:'HEAD'}).then(r=>{clipsOk=r.ok&&/audio|octet/.test(r.headers.get('content-type')||'');if(clipsOk)$('hear').hidden=false}).catch(()=>{});
const quiet=()=>{turn++;clearTimeout(later);playing.forEach(x=>{try{x.stop()}catch(e){}});playing=[];try{synth.cancel()}catch(e){}};
const sing=async(ids)=>{const me=turn,B=await Promise.all(ids.map(clip));if(me!==turn||!audio)return;let at=audio.currentTime+.03;for(const b of B){if(!b)continue;const n=audio.createBufferSource();n.buffer=b;n.connect(audio.destination);n.start(at);at+=b.duration+.04;playing.push(n)}};
const speak=t=>{quiet();if(clipsOk&&audio){const ids=Voice.clips(t);if(ids.length)sing(ids);return true}
  const wait=squeak(),v=synth&&hebrew();if(!v)return false;
  later=setTimeout(()=>{try{const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang='he-IL';u.rate=1;u.pitch=1.85;synth.speak(u)}catch(e){}},wait);return true};
const hush=quiet;
if(synth&&synth.addEventListener)synth.addEventListener('voiceschanged',()=>{$('hear').hidden=!clipsOk&&!hebrew()});
const STEP={grain:'מה יהיה הבסיס שלנו?',prot:'מה נוסיף בצד?',veg:'איזה ירק נצרף?',fruit:'איזה פרי נצרף?',extra:'רוצים להוסיף טעם?',water:'ומה שותים?'};
const WHY={grain:'דגן מלא מתפרק לאט, ולכן האנרגיה ממנו מחזיקה יותר זמן.',prot:'חלבון הוא חומר הבנייה של השרירים, העור והשיער.',veg:'בכל צבע של ירק יש תערובת אחרת של ויטמינים. לכן כיף לגוון.',fruit:'בפרי שלם יש גם סיבים, ולכן הוא משביע יותר ממיץ.',extra:'שומן טוב, כמו באבוקדו ובטחינה, עוזר לגוף לקלוט חלק מהוויטמינים.',water:'יותר מחצי מהגוף שלנו הוא מים, והם עוזרים לו להתקרר.'};
const minis=box=>`<span class="minis">${Object.keys(box).filter(s=>s!=='water').map(s=>find(box[s])).filter(Boolean).map(p=>pic(p)).join('')}</span>`;
const ideas=k=>{const L=R.level(k);if(L<2)return '';const C=R.combos(S,k),own=k.own.filter(o=>R.fits(S,k,o.box,o.dish)),wait=k.own.length-own.length;
  return `${L>2?`<p class="why"><b>למה זה טוב?</b> ${WHY[slot]}</p>`:''}${C.length?`<h3>שילובים לניסיון</h3><div class="combos">${C.map((c,i)=>`<button id="co${i}" data-combo="${i}">${minis(c.box)}${c.n}${k.found.includes(c.n)?'<small>כבר גיליתי</small>':''}</button>`).join('')}</div>`:''}
  ${L>2?`<h3>המתכונים שלי</h3><div class="combos">${own.map(o=>`<button id="ow${k.own.indexOf(o)}" data-own="${k.own.indexOf(o)}">${minis(o.box)}${esc(o.n)}</button>`).join('')}</div>${wait?`<p>${wait===1?'מתכון אחד מחכה':wait+' מתכונים מחכים'} למוצר שאין עכשיו בבית.</p>`:''}
  ${naming?`<div class="row"><input id="rn" maxlength="18" autocomplete="off" aria-label="שם המתכון" placeholder="איך נקרא למתכון?" style="flex:1 1 160px;width:auto"><button id="rsave" class="main">שמירה</button></div>`:Object.keys(k.box).filter(s=>s!=='water').length>1&&k.own.length<12?'<button id="rnew">לשמור את הקופסה כמתכון</button>':k.own.length?'':'<p>ממלאים קופסה, ואפשר לשמור אותה כמתכון עם שם משלכם.</p>'}
  ${k.own.length?`<button id="rwipe" aria-pressed="${wipe}" style="margin-top:8px">${wipe?'סיום':'מחיקת מתכון'}</button>`:''}${wipe&&k.own.length?`<div class="row" style="margin-top:8px">${k.own.map((o,i)=>`<button id="rd${i}" data-rdel="${i}">למחוק את ${esc(o.n)}</button>`).join('')}</div>`:''}`:''}`};
const HOW=['עוד לא','טעמתי','טעים לי!'];
const tasting=k=>{const d=new Date(k.last.day+'T00:00');mood='happy';const ago=Math.round((new Date().setHours(0,0,0,0)-d)/864e5);line=say||`מה טעמתם ${ago===0?'היום':ago===1?'אתמול':'ביום '+DAY[d.getDay()]}?`;
  paint($('taste'),`<div class="lunch"><div class="wish">${k.last.ids.map((id,i)=>{const p=find(id),m=marks[id]||0;return `<button id="ta${i}" data-taste="${esc(id)}" class="m${m}" aria-pressed="${m>0}">${pic(p)}<b>${esc(p.n)}</b><small>${HOW[m]}</small></button>`}).join('')}</div></div><p style="margin:12px 0 0">לחיצה אחת: טעמתי. עוד לחיצה: טעים לי. גם ביס קטן נחשב.</p><button id="tdone" class="main ok">זהו!</button><button id="tskip" style="margin-top:8px">לדלג</button>`)};
/* the kitchen: layers of pictures from make/, put together in the browser */
let mk=null,bake=0;
const stopMake=()=>{clearTimeout(bake);mk=null};
const im=(n,c='',st='')=>`<img src="make/${n}.webp" alt="" class="${c}" style="${st}" width="300" height="300">`;
const HOT={chs:'melt',moz:'melm'},CONE=[[21,0,-14],[45,-1,12],[33,-5,3],[25,9,-6],[42,9,8]];   // cheese that melts in the oven; places at the mouth of a rolled tortilla
const POCKET=[[3,9,-14],[50,7,12],[27,0,3],[10,20,-6],[45,21,8]];
// open: while filling; otherwise closed, and baked when it is a hot dish
const art=(d,open)=>{const L=d.in.map(id=>R.FILL.get(id)).filter(Boolean).map(x=>x.look),bun=d.base==='לחמנייה מלאה',flat=L.map(l=>im(l)).join('');
  const inside=d.t==='pita'?im('pback')+L.map((l,i)=>im(l,'pk',`left:${POCKET[i][0]}%;top:${POCKET[i][1]}%;rotate:${POCKET[i][2]}deg`)).join('')+im('pfront')
   :d.t==='pizza'?im(d.base==='טורטייה מלאה'?'tort':'pitab')+(open?flat:L.map(l=>im(HOT[l]||l)).join(''))
   :d.t==='wrap'?open?im('tort')+flat:im('wback')+L.map((l,i)=>im(l,'pk wk',`left:${CONE[i][0]}%;top:${CONE[i][1]}%;rotate:${CONE[i][2]}deg`)).join('')+im('wfront')
   :open?im(bun?'bunb':'bread')+flat:`<span class="low">${im(bun?'bunb':d.t==='toast'?'toast':'bread')}${L.map(l=>im(d.t==='toast'&&HOT[l]||l)).join('')}</span>${im(bun?'bunt':d.t==='toast'?'toast':'bread','lidt')}`;
  return `<span class="art ${d.t==='pita'?'pit':''} ${open?'':'shut'} ${!open&&R.DISH[d.t].hot?'hot':''}">${inside}</span>`};
const SHOW={sand:['חסה','עגבנייה'],toast:['גבינה צהובה','עגבנייה'],pita:['חסה','עגבנייה','מלפפון'],pizza:['רוטב עגבניות','גבינה צהובה','זיתים'],wrap:['חסה','עגבנייה']};
const kitchen=k=>{const d=mk.d,D=d.t&&R.DISH[d.t];
  if(mk.st==='kind')return paint($('make'),`<p class="hint"><b>מה מכינים?</b></p><div class="kinds">${R.dishes(S,d.base).map(t=>`<button id="mk-${t}" data-kind="${t}">${art({base:d.base,t,in:SHOW[t]})}<b>${R.DISH[t].n}</b></button>`).join('')}</div><button id="mk-skip" style="margin-top:12px">בלי להרכיב</button>`);
  if(mk.st==='oven')return paint($('make'),`<div class="oven">${im('ovenb')}<div class="tray2">${art(d)}</div><div class="glow"></div>${im('ovenf','door')}</div><p class="hint">בבית, רק מבוגר מפעיל את התנור.</p>`);
  if(mk.st==='ready')return paint($('make'),`<div class="board done">${art(d)}</div><button id="mk-box" class="main ok">לשים בקופסה</button><button id="mk-more" style="margin-top:8px">לשנות משהו</button>`);
  const F=R.fillings(S,k,d,k.day);
  paint($('make'),`<div class="board" id="board"><button id="bd" data-last ${d.in.length?'':'disabled'} aria-label="${d.in.length?'להוציא '+esc(find(d.in[d.in.length-1]).n):'עוד ריק'}">${art(d,true)}</button></div>
  <p class="hint"><b>${d.in.length} מתוך ${R.MAX_IN}.</b> גוררים פנימה, או החוצה כדי להחליף.</p>
  <div class="pick" id="fills">${F.map(p=>`<button id="fl-${esc(p.id)}" data-fill="${esc(p.id)}" aria-pressed="${d.in.includes(p.id)}"><img src="make/${R.FILL.get(p.id).look}.webp" alt="" width="200" height="200">${esc(p.n)}</button>`).join('')||'<p>אין כרגע בבית משהו שמתאים לכאן.</p>'}</div>
  <div class="row" style="margin-top:10px"><button id="mk-go" class="main" ${d.in.length?'':'disabled'}>${D.hot?'לתנור!':d.t==='wrap'?'לגלגל':d.t==='pita'?'מוכן':'לסגור'}</button><button id="mk-back">חזרה</button></div>`)};
const ding=()=>{if(audio)try{const t=audio.currentTime;for(const [f,s] of [[1568,0],[2093,.16]]){const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,t+s);g.gain.exponentialRampToValueAtTime(.0001,t+s+.9);o.connect(g).connect(audio.destination);o.start(t+s);o.stop(t+s+1)}}catch(e){}};
const makeClick=(b,d,k)=>{
  if(d.kind){mk.d.t=d.kind;mk.d.in=[];mk.st='fill';say=`${R.DISH[d.kind].n}! ${d.kind==='pizza'?'מה נשים על הפיצה?':'מה נשים בפנים?'}`}
  else if(b.id==='mk-skip'){stopMake();k.dish=null;say='';next();if(R.level(k)===1)say=STEP[slot]}
  else if(b.id==='mk-back'){mk.st='kind';say='מה מכינים?'}
  else if(d.fill||'last' in d){const id=d.fill||mk.d.in[mk.d.in.length-1],x=$('fills').scrollLeft,v=id&&R.fill(S,k,mk.d,id);say={on:`${find(id).n}! עוד משהו?`,off:'טוב, הורדתי.',full:'זה כבר מלא. אפשר להוציא משהו ולהחליף.'}[v]||'';child();$('fills').scrollLeft=x;return}
  else if(b.id==='mk-go'){if(R.DISH[mk.d.t].hot){mk.st='oven';say='לתוך התנור! מחכים שיתחמם.';bake=setTimeout(()=>{if(!mk)return;mk.st='ready';say='דינג! מוכן! איזה ריח טוב.';if($('kid').hidden)return;child();ding()},5000)}else{mk.st='ready';say='איזו יצירה!'}}
  else if(b.id==='mk-more'){mk.st='fill';say='מה נשים בפנים?'}
  else if(b.id==='mk-box'){k.dish={base:mk.d.base,t:mk.d.t,in:[...mk.d.in]};stopMake();const s=['veg','prot','fruit'].find(s=>!k.box[s]&&R.options(S,k,s).length);if(s)slot=s;else next();say=s?'איזו יצירה! מה נוסיף בצד?':'איזו יצירה!';mood='';done()}
  save();child()};
const child=()=>{roll();const k=kid(),open=R.isOpen(S,new Date()),d=R.target(S,new Date()),g=R.goals(S,k),n=g.filter(Boolean).length,full=n===g.length,any=Object.keys(k.box).length;
  mood=full?(PARTY.includes(mood)?mood:PARTY[party++%4]):n&&n>=g.length-1?'happy':any?'hungry':'tired';
  line=k.done?'הקופסה מוכנה! תודה שבחרתם איתי, נתראה בפעם הבאה.':!open?`בוחרים יחד בשעה ${S.from}. נתראה!`:'';if(!open&&!k.done)mood='happy';if(!open)shop=false;
  const home=S.req.filter(q=>q.k===k.id&&q.st==='home').map(q=>find(q.id).n);if(shop){mood='happy';line=say||(S.cap?'מה נבקש מהסופר?':'')}else if(home.length&&open&&!any){mood='dance';line=`${home.join(', ').replace(/, ([^,]*)$/,' ו$1')} ${home.length>1?'הגיעו':'כאן'} בבית! רוצים לטעום?`}
  const t=!!k.last&&!feast,small=R.level(k)===1;if(t||feast||shop||!open)stopMake();$('taste').hidden=!t;$('make').hidden=!mk;document.querySelector('.tools').hidden=!!mk;if(mk){kitchen(k);mood=mk.st==='oven'?'dance':mk.st==='ready'?'happy':mood}$('kid').classList.toggle('small',small);
  if(feast){mood=PARTY[party%4];line=say}else if(t)tasting(k);else if(mk)line=say||'מה מכינים?';else if(!shop&&open&&!k.done){if(say)line=say;else if(small&&n&&!full||small&&!any&&!home.length)line=STEP[slot]}
  $('ttl').textContent=t||feast?'איך היה?':`מה ניקח ביום ${DAY[d.getDay()]}?`;
  paint($('who'),S.kids.length>1?S.kids.map((x,i)=>btn('w'+i,esc(x.n||'דמות '+(i+1)),i===S.cur,`data-who="${i}"`)).join(''):'');
  $('modes').hidden=t||!!mk||!open||!S.cap;paint($('modes'),btn('m-box','הקופסה',!shop,'data-mode="box"')+btn('m-shop','לבקש מהסופר',shop,'data-mode="shop"'));$('boxside').hidden=t||shop||!!mk;$('shop').hidden=t||!shop;if(shop&&!t)store(k);
  const lock=k.done||!open;
  paint($('tray'),Object.keys(SL).map(s=>{const w=s==='water',p=w?k.box.water&&{n:'מים'}:k.box[s]&&find(k.box[s]);return `<button id="s-${s}" class="slot cell-${s} ${p?'full':''}" data-s="${s}" ${lock?'disabled':''} aria-pressed="${!lock&&slot===s}" aria-label="${SL[s][0]}: ${p?(s==='grain'&&k.dish?R.DISH[k.dish.t].n+', ':'')+esc(p.n):'ריק'}">${p?s==='grain'&&k.dish?art(k.dish):(w||p.pic?pic(p,w):`<span>${esc(p.n)}</span>`):w?pic({},1):`<span>${SL[s][0]}${R.holds(S,k,s)?'<small>יש בפנים</small>':''}</span>`}</button>`}).join('')+(k.done?'<div class="lid"></div>':''));
  $('kid').classList.toggle('packing',!t&&!feast&&(shop||!lock));$('kid').classList.toggle('shopping',(shop||!!mk)&&!t);$('step').textContent=STEP[slot];const canMake=!lock&&slot==='grain'&&k.box.grain&&R.dishes(S,k.box.grain).length>0;$('mk-open').hidden=!canMake;$('mk-open').textContent=k.dish?`לשנות את ה${R.DISH[k.dish.t].n}`:'להרכיב כריך או משהו חם';
  $('choose').hidden=lock;
  if(!lock){paint($('ideas'),ideas(k));const o=slot==='water'?[]:R.offer(S,k,slot,k.day);paint($('pick'),slot==='water'?`<button id="p-w" data-water aria-pressed="${!!k.box.water}">${pic({},1)}מים</button>`:o.map((p,i)=>`<button id="p-${slot}-${i}" data-f="${esc(p.id)}" aria-pressed="${k.box[slot]===p.id}">${pic(p)}${esc(p.n)}</button>`).join('')||'<p>אין כרגע משהו מתאים כאן. אפשר להמשיך הלאה.</p>')}
  $('done').hidden=!any||(!k.done&&!open)||(k.done&&!open);$('done').textContent=k.done?'רוצה לשנות משהו':'סיימנו, זו הקופסה!';
  $('nm').value!==k.n&&document.activeElement!==$('nm')&&($('nm').value=k.n);
  paint($('gen'),[['f','בת'],['m','בן']].map(([v,t])=>btn('g-'+v,t,k.g===v,`data-g="${v}"`)).join(''));
  paint($('col'),Object.keys(COL).map(c=>`<button id="c-${c}" class="sw" data-c="${c}" aria-label="${COL[c][0]}" aria-pressed="${k.c===c}" style="background:${COL[c][1]}"></button>`).join(''));
  paint($('acc'),Object.keys(ACC).map(a=>btn('a-'+a,ACC[a],k.a===a,`data-a="${a}"`)).join(''));pet()};
const STAT={new:'מחכה לתשובה',ok:'אושר, ברשימה!',no:'לא הפעם',home:'כבר בבית!'},AISLE=[['wheat','דגנים'],['egg','חלבונים'],['broc','ירקות'],['grapes','פירות'],['avo','ממרחים'],0,['mint','טעמים']];
const store=k=>{const mine=S.req.filter(q=>q.k===k.id),L=['0','1','2','3','4','6'].flatMap(c=>R.few(R.shelf(S,k).filter(p=>p.cat===+c),k,k.day,6,p=>!!R.asked(S,k,p.id),R.rank));if(!L.some(p=>p.cat===aisle))aisle=(L[0]||{cat:3}).cat;
  const cart=mine.filter(q=>q.st==='new'||q.st==='ok'),names=st=>mine.filter(q=>q.st===st).map(q=>esc(find(q.id).n)).join(', ');
  paint($('shop'),`<div class="cart" id="cart">${cart.map((q,i)=>{const p=find(q.id);return `<button id="ct-${i}" class="in-${i} ${q.st}" data-ask="${esc(p.id)}" aria-label="${esc(p.n)}: ${STAT[q.st]}">${p.pic?pic(p):`<span>${esc(p.n)}</span>`}${q.st==='ok'?'<i>אושר</i>':''}</button>`}).join('')}<div class="front"></div></div>
  <p class="hint"><b>${cart.length} מתוך ${Math.max(S.cap,cart.length)} בעגלה.</b> גוררים פנימה, או החוצה כדי להחליף.</p>
  <div class="scroll" id="aisles">${AISLE.map((a,i)=>a&&L.some(p=>p.cat===i)?`<button id="ai-${i}" class="ai" data-aisle="${i}" aria-pressed="${aisle===i}">${byPic(a[0])}${a[1]}</button>`:'').join('')}</div>
  <div class="pick" id="shelf">${L.filter(p=>p.cat===aisle).map((p,i)=>`<button id="sh-${aisle}-${i}" data-ask="${esc(p.id)}" aria-pressed="${!!R.asked(S,k,p.id)}">${pic(p)}${esc(p.n)}${R.season(p)==='now'?'<small class="sea">בעונה</small>':''}</button>`).join('')||'<p>כבר יש לנו הכול בבית!</p>'}</div>
  ${names('home')?`<p class="hint"><b>${STAT.home}</b> ${names('home')}</p>`:''}${names('no')?`<p class="hint"><b>${STAT.no}:</b> ${names('no')}</p>`:''}`)};
const pet=()=>{const k=kid();window.petState={mood,fur:(COL[k.c]||COL.berry).slice(1),acc:k.a};if(window.petChanged)petChanged();
  const t=(line||LINE[mood]).replace(/\{(.*?)\|(.*?)\}/g,(_,m,f)=>k.g==='f'?f:m);$('say').textContent=(k.n?k.n+': ':'')+t;now=t;$('hear').hidden=!clipsOk&&!hebrew();if(R.speaks(k)&&t!==spoken&&!$('kid').hidden){spoken=t;if(touched)speak(t)}};
const done=()=>{const f=R.match(kid()).filter(c=>!kid().found.includes(c.n));if(!f.length)return;kid().found.push(...f.map(c=>c.n));say=`גיליתם שילוב: ${f[0].n}!`};
let dance=0;
const party4=t=>{feast=1;say=t;party=0;clearInterval(dance);dance=setInterval(()=>{if(++feast>4){clearInterval(dance);feast=0;say='';party=0}else party++;if(!$('kid').hidden)child()},3600)};
const endParty=()=>{clearInterval(dance);feast=0;say=''};
const next=()=>{const k=kid(),n=['grain','prot','veg','fruit','water'].find(s=>!R.holds(S,k,s)&&(s==='water'||R.options(S,k,s).length));if(n)slot=n};
/* dragging: from the shelf into the box, or out of the box to take it away. A plain tap still works, also from a keyboard. */
let drag=null,justDragged=false,later2=0;
const zone=()=>$(mk?'board':shop?'cart':'tray');
const over=(e,pad)=>{const r=zone().getBoundingClientRect();return e.clientX>r.left-pad&&e.clientX<r.right+pad&&e.clientY>r.top-pad&&e.clientY<r.bottom+pad};
const endDrag=()=>{if(drag&&drag.ghost)drag.ghost.remove();document.querySelectorAll('.aim,.lifted').forEach(x=>x.classList.remove('aim','lifted'));drag=null};
for(const side of [$('boxside'),$('shop'),$('make')]){
side.addEventListener('pointerdown',e=>{justDragged=false;const b=e.target.closest('button');if(!b||b.disabled||e.button||!e.isPrimary)return;endDrag();drag={id:b.id,p:e.pointerId,x:e.clientX,y:e.clientY,out:!b.closest('.pick'),can:b.matches('#pick button,#shelf button,#fills button,#tray .full,#cart button,#bd'),b};b.addEventListener('touchend',ev=>{if(justDragged&&ev.cancelable)ev.preventDefault()},{once:true})});
side.addEventListener('dragstart',e=>e.preventDefault());
side.addEventListener('click',e=>{if(justDragged&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true);
}
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.p)return;
  if(!drag.ghost){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;if(!drag.can){drag.moved=true;return}const g=drag.ghost=document.createElement('div');g.className='ghost';g.append(drag.b.id==='bd'?drag.b.querySelector('.art').lastElementChild.previousElementSibling&&mk.d.t==='pita'?drag.b.querySelector('.pk:nth-last-child(2)').cloneNode():drag.b.querySelector('.art').lastElementChild.cloneNode():(drag.b.querySelector('.art')||drag.b.querySelector('img,.txt,span')||drag.b).cloneNode(true));document.body.append(g);drag.b.classList.add('lifted')}
  drag.ghost.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-60%)`;(mk?$('board'):shop?$('cart'):$('s-'+slot)).classList.toggle('aim',!drag.out&&over(e,24))});
addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.p)return;const {id,out,ghost,moved}=drag;endDrag();if(!ghost&&(moved||e.pointerType==='mouse'))return;const b=$(id);   // the browser can swallow a quick tap after a drag, so touch taps are handled here
  clearTimeout(later2);later2=setTimeout(()=>justDragged=false,400);if(!b)return;if(!ghost){justDragged=false;b.click();justDragged=true;return}justDragged=true;
  if(out){if(over(e,10))return;if(shop||mk){justDragged=false;b.click();justDragged=true}else{delete kid().box[b.dataset.s];slot=b.dataset.s;say='';hush();save();child()}}else if(over(e,24)&&b.getAttribute('aria-pressed')!=='true'){justDragged=false;b.click();justDragged=true}});
addEventListener('pointercancel',e=>{if(drag&&e.pointerId===drag.p)endDrag()});
$('kid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,k=kid();
  touched=true;wake();if(b.id==='toParent'){hush();stopMake();return enter()}
  if(b.id==='hear')return void speak(now);
  if(feast)endParty();
  if(d.ask==null)say='';
  if(mk&&b.closest('#make'))return makeClick(b,d,k);
  if(b.id==='mk-open'){mk={d:k.dish?{...k.dish,in:[...k.dish.in]}:{base:k.box.grain,t:null,in:[]},st:k.dish?'fill':'kind'};say=k.dish?'מה נשים בפנים?':'מה מכינים?';return child()}
  if(d.mode){shop=d.mode==='shop';if(!shop&&!Object.keys(k.box).length)slot='grain'}
  else if(d.aisle){aisle=+d.aisle;const x=$('aisles').scrollLeft;child();$('aisles').scrollLeft=x;return}
  else if(d.ask){const x=$('aisles').scrollLeft,y=$('shelf').scrollLeft,p=find(d.ask),v=R.ask(S,k,d.ask,Date.now());say={on:`${p.n}! רשמתי לבקש.`,off:'טוב, הורדתי.',full:`כבר ביקשנו ${S.cap===1?'דבר אחד':S.cap+' דברים'}. אפשר להוריד אחד ולהחליף.`,fixed:'זה כבר ברשימת הקניות!'}[v]||'';save();child();$('aisles').scrollLeft=x;$('shelf').scrollLeft=y;return}
  else if(d.taste){marks[d.taste]=((marks[d.taste]||0)+1)%3;say=marks[d.taste]?find(d.taste).n+', '+HOW[marks[d.taste]]:''}
  else if(b.id==='tskip'){k.last=null;marks={}}
  else if(b.id==='tdone'){const any=Object.values(marks).some(Boolean),first=R.taste(k,marks);marks={};save();if(any){const fresh=first.map(find).find(p=>p.slot==='veg'||p.slot==='fruit');party4(fresh?`טעם חדש: ${fresh.n}! בואו נחגוג!`:'איזה כיף שטעמתם! בואו נחגוג!')}else say='בסדר גמור. ננסה שוב בפעם אחרת.'}
  else if(d.combo||d.own){const c=d.combo?R.combos(S,k)[+d.combo]:k.own[+d.own];if(c&&R.fits(S,k,c.box,c.dish)){k.dish=c.dish?{...c.dish,in:[...c.dish.in]}:null;k.box={...c.box,...(k.box.water?{water:true}:{})};mood='';slot=k.box.water?'grain':'water';done()}}
  else if(b.id==='rnew')naming=true;else if(b.id==='rwipe')wipe=!wipe;
  else if(b.id==='rsave'){const n=$('rn').value.trim();if(!n)return $('rn').focus();const {water,...box}=k.box;k.own=k.own.filter(o=>o.n!==n);k.own.push({n,box,...(k.dish?{dish:{...k.dish,in:[...k.dish.in]}}:{})});naming=false;say=`${n}! שמרתי את המתכון.`}
  else if(d.rdel){k.own.splice(+d.rdel,1)}
  else if(d.who){S.cur=+d.who;marks={};naming=wipe=false;shop=false;slot='grain';mood='tired'}
  else if(d.s){slot=d.s;if(d.s==='water')k.box.water?delete k.box.water:k.box.water=true}
  else if('water' in d)k.box.water?delete k.box.water:k.box.water=true;
  else if(d.f){if(k.box[slot]===d.f)delete k.box[slot];else{k.box[slot]=d.f;const nm=find(d.f).n;if(slot==='grain'){k.dish=null;if(R.dishes(S,d.f).length){mk={d:{base:d.f,t:null,in:[]},st:'kind'};say=`${nm}! מה מכינים?`;save();return child()}}if(slot!=='extra')next();if(R.level(k)===1&&R.goals(S,k).some(x=>!x))say=`${nm}! ${STEP[slot]}`;done()}}
  else if(d.g){k.g=d.g;k.c=d.g==='m'?'sky':'berry';k.a=d.g==='m'?'cap':'flower'}
  else if(d.c)k.c=d.c;else if(d.a)k.a=d.a;
  else if(b.id==='clear'){k.dish=null;k.box={};slot='grain'}
  else if(b.id==='surprise'){k.dish=null;k.box={};for(const s of ['grain','prot','veg','fruit']){const o=R.offer(S,k,s,k.day);if(o.length)k.box[s]=o[Math.random()*o.length|0].id}k.box.water=true;mood='';done()}
  else if(b.id==='done')k.done=!k.done;
  save();child()});
$('nm').oninput=()=>{kid().n=$('nm').value.trim();save();pet()};

/* ---------- parent gate: keeps small hands out, it is not data security ---------- */
let unlocked=false,tries=0,waitTo=0,sum=null,hiddenAt=0,tab='prep';
const show=p=>{$('kid').hidden=p;$('parent').hidden=!p;scrollTo(0,0)};
const enter=()=>{show(true);unlocked?draw():gate()};
const leave=()=>{stopMake();unlocked=false;endParty();naming=wipe=false;shop=false;say='';sum=null;show(false);child()};
const gate=(msg='')=>{$('panel').hidden=true;$('gate').hidden=false;const first=!S.pin;
  $('gate').innerHTML=`<form class="gate panel" id="gf"><h2>${first?'בחירת קוד הורים':sum?'איפוס הקוד':'כניסת הורים'}</h2><p>${first?'ארבע ספרות שהילדים לא יודעים.':sum?`כמה זה ${sum[0]} כפול ${sum[1]}?`:'הקוד בן ארבע הספרות'}</p>
  <input id="code" type="${first||sum?'text':'password'}" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${sum?'תשובה':'קוד'}"><p class="warn" role="alert">${msg}</p><div class="row" style="justify-content:center"><button class="main">${first?'שמירה':'כניסה'}</button><button type="button" id="gback">חזרה</button>${first||sum?'':'<button type="button" id="forgot">שכחתי</button>'}</div></form>`;
  $('code').focus();$('gback').onclick=leave;if($('forgot'))$('forgot').onclick=()=>{sum=[13+(Math.random()*6|0),6+(Math.random()*4|0)];gate()};
  $('gf').onsubmit=e=>{e.preventDefault();const v=$('code').value.trim();if(Date.now()<waitTo)return gate('כמה ניסיונות ברצף. אפשר לנסות שוב בעוד חצי דקה.');
    const bad=m=>{if(++tries>=5){tries=0;waitTo=Date.now()+30000}gate(m)};
    if(first){if(!/^\d{4}$/.test(v))return gate('צריך בדיוק ארבע ספרות.');S.pin=v;save()}
    else if(sum){if(+v!==sum[0]*sum[1]){sum=null;return bad('לא מדויק.')}sum=null;S.pin='';save();return gate()}
    else if(v!==S.pin)return bad('הקוד לא נכון.');
    tries=0;unlocked=true;draw()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();hush()}else if(unlocked&&Date.now()-hiddenAt>120000)leave();else if($('parent').hidden)child()});

/* ---------- parent panels ---------- */
const TABS={prep:'מה להכין',shop:'קניות',stock:'המלאי',kids:'הילדים',set:'הגדרות'};
let q='',filt='all',cat=-1;
let sure=-1;
const names=id=>S.req.filter(q=>q.id===id&&(q.st==='new'||q.st==='ok')).map(q=>S.kids.find(k=>k.id===q.k)).filter(Boolean).map(k=>k.n||'דמות');
const panel=()=>{R.tidy(S,Date.now());$('gate').hidden=true;$('panel').hidden=false;paint($('tabs'),Object.keys(TABS).map(t=>btn('t-'+t,TABS[t]+((n=>t==='shop'&&n?` (${n})`:'')(new Set(S.req.filter(q=>q.st==='new').map(q=>q.id)).size)),t===tab,`data-tab="${t}"`)).join(''));paint($('view'),(canSave?'':'<p class="warn">הדפדפן לא מאפשר לשמור. השינויים יימחקו בסגירת הדף.</p>')+VIEW[tab]())};
const prepText=()=>S.kids.map((k,i)=>{const L=lines(k);return `${k.n||'ילד '+(i+1)}: ${L.length?L.map(l=>l.n+(l.note?` (${l.note})`:'')).join(', '):'עוד לא נבחר'}`}).join('\n');
const lines=k=>k.day!==R.ymd(R.target(S,new Date()))?[]:Object.keys(SL).filter(s=>k.box[s]).flatMap(s=>{const D=k.dish&&k.box.grain===k.dish.base&&k.dish;if(s==='grain'&&D){const X=R.DISH[D.t],one=(id,pre)=>{const p=find(id);return p?{n:pre+p.n,note:p.note,bad:R.blocked(p,k)||(R.available(p,S)?'':'כבר לא במלאי')}:{n:pre+id,note:'',bad:'הוסר מהרשימה'}};const g=one(D.base,X.n+' על ');return [{...g,note:[X.hot?'להכין בבוקר בטוסטר או בתנור, ולארוז אחרי שהתקרר קצת':'',g.note].filter(Boolean).join('. ')},...D.in.map(id=>one(id,'בפנים: '))]}
  const pre=D&&s!=='water'?'בצד: ':'';if(s==='water')return {n:'בקבוק מים',note:''};const p=find(k.box[s]);if(!p)return {n:k.box[s],note:'',bad:'הוסר מהרשימה'};
  return {n:pre+p.n,note:p.note,bad:R.blocked(p,k)||(R.available(p,S)?'':'כבר לא במלאי')}});
const VIEW={
prep:()=>`<h2>ליום ${DAY[R.target(S,new Date()).getDay()]}</h2><div class="cols">${S.kids.map((k,i)=>{const L=lines(k);return `<div class="panel"><h3>${esc(k.n||'ילד '+(i+1))}</h3>${L.length?`<p>${k.done?'הבחירה הסתיימה.':'עדיין באמצע הבחירה.'}</p><ul>${L.map(l=>`<li><b>${esc(l.n)}</b>${l.note?`<br>${esc(l.note)}`:''}${l.bad?`<br><span class="warn">${esc(l.bad)}. צריך לבחור משהו אחר.</span>`:''}</li>`).join('')}</ul>${k.done?`<button id="re${i}" data-reopen="${i}">לפתוח לבחירה מחדש</button>`:''}`:'<p>עוד לא נבחר כלום.</p>'}</div>`}).join('')}</div><button id="cp" class="main" data-copy="prep">העתקה לשליחה</button><textarea id="out" rows="5" hidden aria-label="טקסט להעתקה" style="margin-top:10px"></textarea>`,
shop:()=>{const N=[...new Set(S.req.filter(q=>q.st==='new').map(q=>q.id))].map(find),X=S.cart.map(find);
  const one=(p,b)=>{const w=names(p.id),hid=S.kids.map(k=>[k.n,R.blocked(p,k)]).filter(x=>x[1]);return `<div class="pr">${`<span class="pi"><i>${pic(p)}</i><span><b>${esc(p.n)}</b>${w.length?`<small>ביקשו: ${esc(w.join(', '))}</small>`:''}${R.SEASON.has(p.id)?seas(p):''}${p.has.length?`<small>אלרגנים: ${p.has.join(', ')}</small>`:''}${p.note?`<small>${esc(p.note)}</small>`:''}${hid.map(h=>`<small class="warn">לא מתאים ל${esc(h[0]||'ילד אחר')}: ${h[1]}</small>`).join('')}</span></span>`}<span class="row acts">${b}</span></div>`};
  return `<h2>בקשות וקניות</h2>${N.length?`<h3 style="margin:14px 0 8px">בקשות חדשות</h3><div class="inv">${N.map((p,i)=>one(p,`<button id="by${i}" class="main" data-buy="${esc(p.id)}">לקנות</button><button id="nb${i}" data-nobuy="${esc(p.id)}">לא הפעם</button>`)).join('')}</div>`:'<p>אין כרגע בקשות שמחכות לתשובה.</p>'}
  <h3 style="margin:24px 0 8px">רשימת הקניות</h3>${X.length?R.CATS.map((c,i)=>X.filter(p=>p.cat===i)).filter(a=>a.length).map((a,j)=>`<div class="inv" style="margin-bottom:8px">${a.map((p,i)=>one(p,`<button id="gt${j}-${i}" class="main" data-got="${esc(p.id)}">קנינו</button><button id="ng${j}-${i}" data-nobuy="${esc(p.id)}">הסרה</button>`)).join('')}</div>`).join('')+'<button id="cp" data-copy="shop" class="main" style="margin-top:8px">העתקת הרשימה</button><textarea id="out" rows="5" hidden aria-label="טקסט להעתקה" style="margin-top:10px"></textarea>':'<p>הרשימה ריקה. אפשר להוסיף אליה גם ממסך המלאי, ליד מוצר שמסומן "אין".</p>'}
  <div class="panel" style="margin-top:24px"><h3>כמה מוצרים כל ילד יכול לשים בעגלה</h3><div class="row">${[0,1,2,3,4,5].map(n=>btn('cap'+n,n||'בלי בקשות',S.cap===n,`data-cap="${n}"`)).join('')}</div><p style="margin:12px 0 0">ילד יכול להוציא מוצר ולהחליף אותו עד שאישרתם. הילדים רואים רק מוצרים שמתאימים להם ושאין בבית. מתוקים ושתייה לא מופיעים אצלם, ואפשר להוסיף אותם לרשימה מהמלאי. מוצר שקיבל "לא הפעם" חוזר למדף אחרי שבוע.</p></div>`},
stock:()=>`<h2>מה יש בבית</h2><p>${S.ready?'':'התחלנו עם מוצרים נפוצים, כדאי לעדכן. '}הילדים בוחרים רק מתוך מה שמסומן "יש". "לא אצלנו" מסתיר את המוצר לגמרי.</p>
<div class="find"><input id="q" type="search" aria-label="חיפוש מוצר" placeholder="חיפוש מוצר" value="${esc(q)}"><div class="scroll" style="margin-top:8px">${[['all','הכול'],['in','יש'],['out','אין'],['off','לא אצלנו'],['now','בעונה עכשיו']].map(([f,t])=>btn('f-'+f,t,filt===f,`data-filt="${f}"`)).join('')}</div></div>
<div class="scroll">${btn('k--1','כל הקטגוריות',cat===-1,'data-cat="-1"')}${R.CATS.map((c,i)=>i===7?'':btn('k-'+i,c.name,cat===i,`data-cat="${i}"`)).join('')}</div><p id="cnt" aria-live="polite"></p><div id="inv"></div>
<form class="panel" id="add" style="margin-top:18px"><h3>הוספת מוצר</h3><div class="row"><input id="new" maxlength="40" autocomplete="off" aria-label="שם המוצר" placeholder="שם המוצר" style="flex:1 1 200px;width:auto"><select id="newc" aria-label="קטגוריה">${R.CATS.map((c,i)=>i===7?'':`<option value="${i}">${c.name}</option>`).join('')}</select><button class="main">הוספה</button></div><p class="warn" id="addmsg" role="alert" style="margin:8px 0 0"></p><p style="margin:8px 0 0">מוצר שהוספתם לא נבדק מול האלרגיות, הגיל או בשר וחלב. הוסיפו רק מה שמתאים לכולם.</p></form>
<button id="cp" data-copy="stock">העתקת סיכום הרשימה</button><textarea id="out" rows="5" hidden aria-label="טקסט להעתקה" style="margin-top:10px"></textarea>`,
kids:()=>`<h2>הילדים</h2><p>לכל ילד וילדה דמות, גיל ואלרגיות משלהם. אין צורך בשם אמיתי, הדמות מזהה אותם. בגיל 3 עד 5 מוצגות עד שלוש אפשרויות בכל שלב, מגיל 6 נפתחים שילובים, ומגיל 8 גם הסברים ומתכונים.</p><div class="cols">${S.kids.map((k,i)=>`<div class="panel"><h3>${esc(k.n||'דמות '+(i+1))}</h3>
<p class="lbl"><label for="n${i}">שם הדמות</label></p><input id="n${i}" data-name="${i}" maxlength="14" autocomplete="off" value="${esc(k.n)}"><p class="lbl" style="margin-top:12px"><label for="age${i}">גיל</label></p><select id="age${i}" data-age="${i}">${[3,4,5,6,7,8,9,10].map(a=>`<option ${a===k.age?'selected':''}>${a}</option>`).join('')}</select>
<p class="lbl" style="margin-top:12px">אלרגיות, של הילד או של הגן והכיתה</p><div class="row">${R.ALLERGENS.map((a,j)=>btn(`al${i}-${j}`,a,k.alg.includes(a),`data-alg="${i}" data-v="${a}"`)).join('')}</div>
<p style="margin-top:12px">${(n=>n?`${n} מוצרים מוסתרים בגלל גיל או אלרגיה.`:'שום מוצר לא מוסתר.')(R.catalog.filter(p=>R.blocked(p,k)).length)}</p><p class="lbl">הקראה בקול</p><div class="row">${btn('vy'+i,'עם הקראה',R.speaks(k),`data-voice="${i}" data-v="1"`)}${btn('vn'+i,'בלי',!R.speaks(k),`data-voice="${i}" data-v="0"`)}<button id="vt${i}" data-try>לשמוע דוגמה</button></div><p class="warn" id="vm${i}" role="alert" style="margin:8px 0 12px"></p>
${(L=>L.length?`<details><summary>מה כבר טעמו (${L.length})</summary><ul>${L.map(([p,e])=>`<li>${esc(p.n)}: ${e.t===1?'פעם אחת':e.t===2?'פעמיים':e.t+' פעמים'}${e.l?', אהבו':''}</li>`).join('')}</ul><p>לפעמים צריך 8 עד 10 טעימות ויותר עד שטעם חדש נעים. אין צורך ללחוץ.</p></details>`:'')(Object.keys(k.log).map(id=>[find(id),k.log[id]]).filter(x=>x[0]).sort((a,b)=>b[1].t-a[1].t))}${S.kids.length>1?(sure===i?`<div class="row"><button id="dy${i}" class="main" data-del="${i}">כן, למחוק</button><button id="dn${i}" data-keep>ביטול</button></div>`:`<button id="dl${i}" data-ask="${i}">מחיקת הדמות</button>`):''}</div>`).join('')}</div>
<p>הסינון לפי הרכב כללי ולא לפי תווית של יצרן מסוים. באלרגיה תמיד בודקים את האריזה.</p>${S.kids.length<6?'<button id="addkid" class="main">הוספת ילד או ילדה</button>':''}`,
set:()=>`<h2>הגדרות</h2><div class="cols"><div class="panel"><h3>מתי בוחרים</h3><div class="row">${btn('wh-a','תמיד פתוח',S.when==='always','data-when="always"')}${btn('wh-h','בשעות קבועות',S.when==='hours','data-when="hours"')}</div>${S.when==='hours'?`<div class="row" style="margin-top:12px"><label for="from">מ־</label><input id="from" type="time" value="${S.from}" style="width:auto"><label for="to">עד</label><input id="to" type="time" value="${S.to}" style="width:auto"></div>`:''}<p style="margin:12px 0 0">אחר הצהריים מספרים מה טעמו היום ובוחרים ליום הלימודים הבא. עד 12:00 מסך "מה להכין" מציג את הקופסה של היום.</p></div>
<div class="panel"><h3>ימי גן ובית ספר</h3><div class="row">${DL.map((d,i)=>`<button id="d${i}" data-day="${i}" aria-label="יום ${DAY[i]}" aria-pressed="${S.days.includes(i)}" style="width:44px;padding:0">${d}</button>`).join('')}</div></div>
<div class="panel"><h3>בשר וחלב</h3><p>כשההפרדה פעילה, מי שבחר מוצר בשרי לא יראה מוצרים חלביים באותה קופסה, ולהפך.</p><div class="row">${btn('ko-1','עם הפרדה',S.kosher,'data-kosher="1"')}${btn('ko-0','בלי הפרדה',!S.kosher,'data-kosher="0"')}</div></div>
<div class="panel"><h3>טוסט ופיצה</h3><p>הילדים יכולים לבחור מנה שמכינים בטוסטר או בתנור. אם אין זמן לזה בבוקר, אפשר לכבות, ויישארו כריך, פיתה וטורטייה.</p><div class="row">${btn('ho-1','עם מנות חמות',S.hot,'data-hot="1"')}${btn('ho-0','בלי',!S.hot,'data-hot="0"')}</div></div>
<div class="panel"><h3>קוד הורים</h3><p>הקוד עוצר ילדים, הוא לא הגנה על מידע. הכול נשמר רק בדפדפן הזה, ולכן טלפון אחר לא יראה את אותם נתונים.</p><button id="newpin">החלפת קוד</button></div>
<div class="panel"><h3>גיבוי ומעבר למכשיר אחר</h3><p>מעתיקים את הגיבוי, שולחים לעצמכם, ומדביקים כאן במכשיר השני. יש בו מלאי, דמויות ואלרגיות, בלי קוד ההורים.</p><div class="row"><button id="bkcopy">העתקת הגיבוי</button></div><label class="lbl" for="bk" style="display:block;margin-top:14px">שחזור מגיבוי</label><textarea id="bk" rows="3" dir="ltr" autocomplete="off" spellcheck="false" placeholder=""></textarea><button id="bkload" style="margin-top:8px">שחזור</button><p id="bkmsg" role="status" style="margin:10px 0 0"></p></div>
${window.Pwa?Pwa.panel():''}<div class="panel"><h3>קרדיטים</h3><p style="margin:0">הקול נוצר עם BlueTTS ומודל BlueV3, לפי קול מתוך מאגר LibriTTS-R (CC BY 4.0), ועובד לקול מצויר. תלת ממד: three.js. גופנים: Assistant ו-Fredoka (OFL).</p></div></div>`};
const state=p=>S.off.includes(p.id)?'off':S.stock.includes(p.id)?'in':'out';
const inv=()=>{const L=R.all(S).filter(p=>p.cat!==7&&(q?p.n.includes(q)||p.has.join().includes(q):(cat<0||p.cat===cat)&&(filt==='all'||(filt==='now'?R.season(p)==='now':state(p)===filt))));
  $('inv').innerHTML=R.CATS.map((c,i)=>{const X=L.filter(p=>p.cat===i);return X.length?`<div class="cat" style="margin-top:6px"><h3 style="margin-bottom:10px">${c.name}</h3><div class="inv">${X.map(row).join('')}</div></div>`:''}).join('')||'<p>אין מוצרים שמתאימים לחיפוש.</p>';count()};
const MON=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const seas=p=>{const v=R.season(p),r=R.SEASON.get(p.id);return v==='all'?'<small>כל השנה</small>':r?`<small class="${v==='now'?'sea':''}">${v==='now'?'בעונה עכשיו':'לא בעונה עכשיו'}: ${MON[r[0]-1]} עד ${MON[r[1]-1]}</small>`:''};
const row=p=>{const s=state(p),who=S.kids.map(k=>[k.n,R.blocked(p,k)]).filter(x=>x[1]);return `<div class="pr"><span><b>${esc(p.n)}</b>${seas(p)}${p.has.length?`<small>אלרגנים: ${p.has.join(', ')}</small>`:''}${p.note?`<small>${esc(p.note)}</small>`:''}${who.map(w=>`<small class="warn">מוסתר אצל ${esc(w[0]||'הילד')}: ${w[1]}</small>`).join('')}${s==='out'?`<button data-cart="${esc(p.id)}" aria-pressed="${S.cart.includes(p.id)}" class="mini">${S.cart.includes(p.id)?'ברשימת הקניות':'להוסיף לקניות'}</button>`:''}${p.mine?`<button data-rm="${esc(p.id)}" style="margin-top:6px">מחיקה</button>`:''}</span><span class="seg" role="group" aria-label="${esc(p.n)}">${[['in','יש'],['out','אין'],['off','לא אצלנו']].map(([v,t])=>`<button data-st="${v}" data-id="${esc(p.id)}" aria-pressed="${s===v}">${t}</button>`).join('')}</span></div>`};
const count=()=>{const A=R.all(S).filter(p=>p.cat!==7),n=s=>A.filter(p=>state(p)===s).length;$('cnt').textContent=`${n('in')} יש בבית, ${n('out')} אין, ${n('off')} לא אצלנו`};
const copy=async(b,t)=>{try{await navigator.clipboard.writeText(t);const o=b.textContent;b.textContent='הועתק';setTimeout(()=>b.textContent=o,1600)}catch(e){$('out').hidden=false;$('out').value=t;$('out').select()}};
const draw=()=>{panel();if(tab==='stock')inv()};
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id==='toKid')return leave();
  const fresh=(sel)=>{const id=d.id||d.cart,box=b.closest('.pr');box.outerHTML=row(find(id));const n=[...document.querySelectorAll(sel)].find(x=>(x.dataset.id||x.dataset.cart)===id);if(n)n.focus();count()};
  if(d.cart){S.cart.includes(d.cart)?R.decline(S,d.cart,Date.now()):R.buy(S,d.cart,Date.now());save();return fresh('[data-cart]')}
  if(d.st==='in'){R.arrived(S,d.id,Date.now());S.ready=true;save();return fresh('[data-st=in]')}
  if(d.st){S.stock=S.stock.filter(x=>x!==d.id);S.off=S.off.filter(x=>x!==d.id);if(d.st==='off')S.off.push(d.id);S.ready=true;R.tidy(S,Date.now());save();return fresh(`[data-st=${d.st}]`)}
  if(d.copy)return copy(b,d.copy==='prep'?prepText():d.copy==='shop'?'רשימת קניות:\n'+R.CATS.map((c,i)=>S.cart.map(find).filter(p=>p.cat===i).map(p=>'- '+p.n)).flat().join('\n'):`יש בבית: ${S.stock.map(x=>x.replace(/^m:/,'')).join(', ')}\nלא אצלנו: ${S.off.map(x=>x.replace(/^m:/,'')).join(', ')||'כלום'}\nהוספתי: ${S.mine.map(m=>m.n).join(', ')||'כלום'}`);
  if(!b.id&&!d.rm)return;                       // submit buttons
  if(d.ask==null)sure=-1;
  if(d.tab){tab=d.tab;q='';scrollTo(0,0)}
  else if(d.buy)R.buy(S,d.buy,Date.now());else if(d.nobuy)R.decline(S,d.nobuy,Date.now());else if(d.got)R.arrived(S,d.got,Date.now());else if(d.cap!=null)S.cap=+d.cap;
  else if(d.filt)filt=d.filt;else if(d.cat)cat=+d.cat;
  else if(d.rm){S.mine=S.mine.filter(m=>'m:'+m.n!==d.rm);S.stock=S.stock.filter(x=>x!==d.rm);S.off=S.off.filter(x=>x!==d.rm)}
  else if(d.reopen)S.kids[+d.reopen].done=false;
  else if(d.alg){const k=S.kids[+d.alg];k.alg=k.alg.includes(d.v)?k.alg.filter(x=>x!==d.v):[...k.alg,d.v]}
  else if(d.ask)sure=+d.ask;else if(d.del){S.kids.splice(+d.del,1);S.cur=0}
  else if(b.id==='addkid'){const k=R.newKid(S.kids.length%2?'m':'f');k.n=['פומפון','צמרון','פלומה','קוקו','בולי','נוצי'].find(n=>!S.kids.some(x=>x.n===n))||'';S.kids.push(k)}
  else if(d.voice)S.kids[+d.voice].voice=d.v==='1';
  else if('try' in d){wake();const m=$(b.id.replace('vt','vm'));m.textContent=speak('היי! מה ניקח מחר לאכול?')?(clipsOk?'':'אם לא שומעים עברית, אפשר לכבות את ההקראה.'):'לא נמצא קול עברי במכשיר הזה. אפשר להוסיף אותו בהגדרות המכשיר.';return}
  else if(b.id==='bkcopy'){const t=R.backup(S),m=$('bkmsg'),hand=()=>{const x=$('bk');x.value=t;x.focus();x.select();m.textContent='לא הצלחנו להעתיק לבד. הטקסט מסומן בתיבה, אפשר להעתיק אותו.'};try{navigator.clipboard.writeText(t).then(()=>{m.textContent='הגיבוי הועתק.'},hand)}catch(e){hand()}return}
  else if(b.id==='bkload'){const N=R.restore($('bk').value.trim(),S),m=$('bkmsg');if(!N){m.textContent='זה לא נראה כמו גיבוי שלנו. כדאי להעתיק שוב את כל הטקסט.';return}
    if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='להחליף את כל הנתונים כאן';m.textContent=`בגיבוי: ${N.kids.map(k=>k.n||'דמות').join(', ')}. השחזור מחליף את מה ששמור במכשיר הזה.`;return}S=N;save();draw();$('bkmsg').textContent='השחזור הושלם.';return}
  else if(b.id==='inst'){Pwa.install();return}
  else if(d.when)S.when=d.when;else if(d.kosher)S.kosher=d.kosher==='1';else if(d.hot)S.hot=d.hot==='1';
  else if(d.day){const v=+d.day;if(S.days.includes(v)){if(S.days.length>1)S.days=S.days.filter(x=>x!==v)}else S.days.push(v)}
  else if(b.id==='newpin'){S.pin='';save();unlocked=false;return gate()}
  save();draw()});
$('panel').addEventListener('input',e=>{const t=e.target;if(t.id==='q'){q=t.value.trim();inv()}else if(t.dataset.name!=null){S.kids[+t.dataset.name].n=t.value.trim();save()}});
$('panel').addEventListener('change',e=>{const t=e.target;if(t.dataset.age!=null){S.kids[+t.dataset.age].age=+t.value;save();draw()}else if((t.id==='from'||t.id==='to')&&t.value){S[t.id]=t.value;save()}});
$('panel').addEventListener('submit',e=>{e.preventDefault();const n=$('new').value.trim(),c=+$('newc').value;if(!n)return;if(R.all(S).some(p=>p.n===n)){$('addmsg').textContent='המוצר כבר ברשימה.';return}S.mine.push({n,c});S.stock.push('m:'+n);save();q='';filt='all';cat=c;draw();$('add').scrollIntoView({block:'center'});$('addmsg').textContent=`"${n}" נוסף ומסומן "יש".`});
// another tab changed something, or the clock moved into a new window or day
addEventListener('pwa',()=>{if(tab==='set'&&unlocked&&!$('parent').hidden&&!$('bk').value)draw()});
addEventListener('storage',e=>{if(e.key!=='buddy2')return;S=R.load(read('buddy2'));unlocked&&!$('parent').hidden?draw():$('parent').hidden&&child()});
let tick='';setInterval(()=>{const n=new Date(),k=R.isOpen(S,n)+R.ymd(R.target(S,n));if(k!==tick){tick=k;if($('parent').hidden)child()}},20000);
child();
}
