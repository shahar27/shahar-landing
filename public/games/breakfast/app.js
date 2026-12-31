// Screens: the child's lunchbox and the parent area. Rules live in rules.js, the pet in pet3d.js.
{
const R=window.Rules,$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
let S=R.load(read('buddy2'),read('buddy1')),canSave=true,link=null;   // link: the other phones of the family, only on the site (sync.js)
const save=()=>{try{localStorage.setItem('buddy2',JSON.stringify(S));canSave=true}catch(e){canSave=false}if(link)link.changed()};
const kid=()=>S.kids[S.cur];
const find=id=>R.all(S).find(p=>p.id===id);
const DAY=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],DL=['א','ב','ג','ד','ה','ו','ש'];
const COL={sky:['תכלת','#8dbbd0','#5f8fa8','#c3e0ea'],berry:['ורוד','#e2a7ad','#b9777f','#f6d3d4'],mango:['אפרסק','#e8b78f','#bd8559','#f8dcc2'],lilac:['סגול','#b5a6d2','#8475a8','#dcd2ec'],mint:['מנטה','#9cc7b2','#6b9a83','#d0e8dc']};
const ACC={none:'בלי',flower:'פרח',cap:'כובע',glasses:'משקפיים',crown:'כתר',bow:'פפיון'};
const SL={grain:['דגן','לאנרגיה'],prot:['חלבון','לבנייה'],veg:['ירק','לצבע ופריכות'],fruit:['פרי','למתיקות'],extra:['תוספת','ממרח או טעם, לא חובה'],water:['מים','לא לשכוח לשתות']};
const LINE={run:'קדימה!',back:'חוזרים קצת.',paint:'איזה כיף!',read:'איזה כיף!',tired:'אוף, נגמר לי הכוח מכל המשחקים. עוזרים לי למלא קופסה?',hungry:'גררר! זו הבטן שלי. מה עוד נוסיף?',happy:'יאמי, נראה טעים! {אני כמעט מוכן|אני כמעט מוכנה}!',soccer:'תראו אותי! {אלוף|אלופת} הקפצות!',dance:'הרגליים שלי רוקדות לבד!',jump:'בוינג! בוינג! בוינג!',silly:'גלגוווול! אופס, איפה הלמעלה?',
  bounce:'הופה! עוד פעם!',tickle:'הי הי, זה מדגדג!',rope:'הופ, הופ! קופצים בחבל!',hiphop:'יו יו! רוקדים היפ הופ!',hula:'החישוק מסתובב סביבי!',balloon:'הבלון באוויר! לא נותנים לו ליפול!',skate:'סקייטבורד! איזה כיף!'};
const PLAY={rope:'חבל',hiphop:'היפ הופ',hula:'חישוק',balloon:'בלון',skate:'סקייטבורד',soccer:'כדורגל',dance:'ריקוד',jump:'קפיצות',silly:'גלגולים'},PARTY=Object.keys(PLAY);   // the games, in the order they come up
const BOX={sand:['חול','#d9c9b4'],sky:['תכלת','#a9c4d6'],rose:['ורוד','#e2b6b8'],mint:['מנטה','#afcfb8'],lilac:['סגול','#c4b8dc'],sun:['צהוב','#ecd08c']};
let fed=0;   // 0 hungry, 1 content: can be tickled, 2 the box is complete: every game
let slot='grain',mood='tired',party=0,line='',shop=false,play=false,wk=false,wd='',wp='grain',wpast=[],seenFull='',aisle=3,say='',marks={},feast=0,naming=false,wipe=false,kq='',seek=false;   // kq: what a child typed in the search box; wk: the planner is open, wd wp: which day and part of it, wpast: its steps back
const byPic=k=>`<img src="food/${k}.webp" alt="" width="200" height="200" loading="lazy">`;
// repaint without losing keyboard focus
const paint=(el,html)=>{const id=document.activeElement&&el.contains(document.activeElement)?document.activeElement.id:'';el.innerHTML=html;if(id&&$(id))$(id).focus()};
const btn=(id,label,on,attrs='')=>`<button id="${id}" ${attrs} aria-pressed="${!!on}">${label}</button>`;
const pic=(p,w)=>w?`<img src="food/water.webp" alt="" width="200" height="200">`:p.pic?byPic(p.pic):`<span class="txt" aria-hidden="true">${esc(p.n[0])}</span>`;

// one search box for every place where something is chosen; typing repaints only the list under it
// small line pictures, so that children who do not read yet can choose too
const ICO={moon:'M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z',week:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2',talk:'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 11h.01M12 11h.01M16 11h.01',spy:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM15.200 15.200 21 21',tickle:'M20 4C12 4 7 9 7 16l-3 4M7 16c7 1 12-4 13-12M10 13l5-5',book:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',drop:'M12 3c-4 5-6 7-6 11a6 6 0 0 0 12 0c0-4-2-6-6-11z',prep:'M4 11h16a8 8 0 0 1-16 0zM9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4M8 21h8',stock:'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM5 10h14M9 6v1.5M9 13v3',kids:'M12.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM3 20c.3-4 2.600-6 6-6s5.700 2 6 6M16 5a3.300 3.300 0 0 1 0 6.400M18 14.5c1.900.8 2.900 2.600 3 5.5',set:'M4 7h9M17 7h3M4 17h3M11 17h9M17 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM11 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',hide:'M4 4l16 16M9.5 5.5C15 4 19.5 8 21.5 12c-.7 1.4-1.7 2.7-2.900 3.800M6 7.5C4.400 8.700 3.200 10.300 2.5 12c2.5 5 7.5 8 12.5 6.300',sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v5l3 2',split:'M12 3v18M4 8h5M4 12h5M4 16h5M15 8h5M15 12h5M15 16h5',bread:'M6 20V11a4 4 0 0 1 1-7h10a4 4 0 0 1 1 7v9z',heart:'M12 20C5 15 3 12 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 12 19 15 12 20z',fork:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-3 8 0 10',ask:'M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',map:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',oven:'M4 4h16v16H4zM4 9h16M8 6.5h.01M12 6.5h.01M8 13h8',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',phone:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',copy:'M9 9h11v11H9zM5 15H4V4h11v1',down:'M12 4v11M7 11l5 5 5-5M5 20h14',info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 11v5M12 8h.01',close:'M6 6l12 12M18 6L6 18',plus:'M12 5v14M5 12h14',hop:'M12 14V4M8 8l4-4 4 4M5 20h14M8 17h8',rope:'M5 3v6M19 3v6M5 9c0 15 14 15 14 0',hiphop:'M5 9h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 9V5h10v4M10.5 14.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM18.5 14.500a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',hula:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0z',balloon:'M18 9c0 4-3 7-6 7s-6-3-6-7a6 6 0 0 1 12 0zM12 16c-2 2 2 4 0 6',skate:'M2 8c1 3 3 4 5 4h10c2 0 4-1 5-4M9 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM19 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',soccer:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 8l4 3-1.5 4.500h-5L8 11zM12 8V3M16 11l4.6-1.500M14.5 15.500l3 4M9.5 15.500l-3 4M8 11 3.400 9.5',dance:'M9 18V6l11-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM20 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',jump:'M3 19c1-10 7-10 8 0M11 19c1-7 5-7 6 0M17 19c0-4 3-4 4-1',silly:'M20 12a8 8 0 1 1-2.5-5.800M20 3v5h-5',hear:'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6a8 8 0 0 1 0 12',box:'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 12h18M9 12v7M13 5v7',cart:'M2 4h3l3 11h9l3-8H6M10 19a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM18 19a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z',play:'M8 5v14l11-7z',lucky:'M12 3l2.5 6.500L21 12l-6.5 2.500L12 21l-2.5-6.500L3 12l6.5-2.500z',clear:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',home:'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6',draw:'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',book:'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14',plate:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1-4 5-4 9h4',undo:'M4 9h10a5 5 0 0 1 0 11H8M8 5 4 9l4 4'};
const face=k=>`<img class="face" src="food/face-${COL[k.c]?k.c:'berry'}-${ACC[k.a]?k.a:'none'}.webp" alt="" width="132" height="132">`;
// a way to another screen: a round button with one word under it on a phone, the full words on a wide screen
const way=(n,more,word)=>`<em>${ic(n)}</em><b>${more?`<span class="xl">${more}</span>`:''}${word}</b>`;
// a small round button on a phone: the picture alone, with a word under it until it was pressed once on this phone
let known=[];try{known=JSON.parse(localStorage.getItem('buddyseen'))||[]}catch(e){}if(!Array.isArray(known))known=[];
const tool=(id,icon,full,short)=>{const b=$(id);if(b.dataset.t!==full){b.dataset.t=full;b.innerHTML=`${ic(icon)}<span class="full">${full}</span><span class="cap" aria-hidden="true">${short}</span>`}b.classList.toggle('known',known.includes(id))};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;
const SAME=f=>`כבר יש ${f} בקופסה. בואו נגוון!`,DIM=f=>f?`<small>כבר יש ${f}</small>`:'';
// what to ask for this compartment; what is already inside the sandwich is not asked for again
const step=k=>R.inside(k.box,slot).length||!['prot','veg','fruit'].includes(slot)||!k.dish||!k.dish.in.some(id=>(find(id)||{}).slot===slot)?STEP[slot]:`כבר יש ${SL[slot][0]} בפנים. אפשר להוסיף, לא חובה.`;
const MUCH='כבר יש הרבה חלבון. אולי ירק?';
const FULL='זה כבר מלא.',SWAP=FULL+' אפשר להוציא משהו ולהחליף.',FG={extra:'ממרחים, גרעינים ושמן זית',herb:'תבלינים ועשבים',sweet:'קצת מתוק',prot:'גבינות, ביצים ועוד',veg:'ירקות',fruit:'פרי, טעים עם גבינה לבנה או חמאת בוטנים'};
const seekBox=(id,label)=>`<input id="${id}" class="kq" type="search" enterkeyhint="search" autocomplete="off" aria-label="${label}" placeholder="${label}" value="${esc(kq)}">`;
const notToday=k=>kq?R.seek(R.all(S).filter(p=>R.stocked(S,p.id)&&R.resting(p,S,k)),kq):[];   // searched for, at home, but not for today
const NONE=k=>`<p>${k&&notToday(k).length?'היום בוחרים משהו אחר.':kq?'לא מצאנו משהו שמתחיל כך.':'אין כרגע משהו מתאים כאן. אפשר להמשיך הלאה.'}</p>`;

/* ---------- child ---------- */
const roll=()=>{R.tidy(S,Date.now());const k=kid();if(R.settle(S,k,new Date())){marks={};slot='grain';save()}
  if(k.crisp&&!R.inside(k.box,'prot').includes(CRISP)){delete k.crisp;save()}if(Week.trim(S,k))save();if(!k.done&&R.clean(S,k))save();if(mk&&(k.done||(mk.d.t==='crisp'?!canCrisp(k):!R.dishes(S,mk.d.base).length||k.box.grain!==mk.d.base)))stopMake()};
/* reading aloud with the device's own Hebrew voice */
const synth=window.speechSynthesis,hebrew=()=>{try{return synth.getVoices().find(v=>/^(he|iw)/i.test(v.lang))}catch(e){return null}};
let spoken='',touched=false,now='';
// A little squeak made in the browser, so the pet sounds cute even where the device ignores pitch.
let audio=null,later=0;
// iPhones: the silent switch mutes web sound unless the page says it plays media; a call or a locked screen leaves the sound 'interrupted'
const session=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
const wake=()=>{try{if(!audio){session('playback');audio=new (window.AudioContext||window.webkitAudioContext)()}if(audio.state!=='running')audio.resume().catch(()=>{})}catch(e){audio=null}
  try{if(synth&&!clipsOk&&!wake.done){wake.done=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}}catch(e){}};   // phones allow sound only after a touch
const squeak=()=>{if(!audio)return 0;try{const t0=audio.currentTime+.01,n=2+(Math.random()*2|0);let t=t0;
  for(let i=0;i<n;i++){const o=audio.createOscillator(),g=audio.createGain(),f=950+Math.random()*450,d=.08+Math.random()*.05;o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(i===n-1?1.55:1.25),t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.02);t+=d+.025}
  return (t-t0)*1000}catch(e){return 0}};
// recorded clips first (voice/N.mp3), the device voice only when there are none
let clipsOk=false,turn=0,playing=[];const saved=new Map();
// eight clips share a file; sizes.json says where each one starts
const packs=new Map(),part=n=>{if(!packs.has(n))packs.set(n,fetch(`voice/p${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{packs.delete(n);throw e}));return packs.get(n)};
let sizes=null;const clip=i=>{if(!saved.has(i))saved.set(i,part(i>>3).then(b=>{let a=0;for(let j=i&~7;j<i;j++)a+=sizes[j];return audio.decodeAudioData(b.slice(a,a+sizes[i]))}).catch(()=>{saved.delete(i);return null}));return saved.get(i)};
fetch('voice/sizes.json').then(r=>r.ok?r.json():0).then(a=>{sizes=a;clipsOk=Array.isArray(a)&&a.length>=Voice.phrases.length;if(clipsOk)$('hear').hidden=false}).catch(()=>{});
const quiet=()=>{turn++;clearTimeout(later);playing.forEach(x=>{try{x.stop()}catch(e){}});playing=[];try{synth.cancel()}catch(e){}};
const cue=new Map();   // clip -> the button it reads
const sing=async(ids)=>{const me=turn,B=await Promise.all(ids.map(clip));if(me!==turn||!audio)return;let at=audio.currentTime+.03;for(const b of B){if(!b)continue;const n=audio.createBufferSource();n.buffer=b;n.connect(audio.destination);n.start(at);const el=cue.get(ids[B.indexOf(b)]);if(el)for(const [on,w] of [[true,at],[false,at+b.duration]])setTimeout(()=>{const x=$(el);if(x&&me===turn)x.classList.toggle('now',on)},(w-audio.currentTime)*1000);at+=b.duration+.04;playing.push(n)}};
const speak=t=>{quiet();if(clipsOk&&audio){const ids=Voice.clips(t);if(ids.length)sing(ids);return true}
  const wait=squeak(),v=synth&&hebrew();if(!v)return false;
  later=setTimeout(()=>{try{const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang='he-IL';u.rate=1;u.pitch=1.85;synth.speak(u)}catch(e){}},wait);return true};
const hush=quiet;
for(const e of ['touchend','click'])addEventListener(e,wake,{capture:true,passive:true});
// away from the page the sound is let go, and the next touch opens a fresh one: an old one can come back silent
const rest=()=>{quiet();const a=audio;audio=null;if(a)a.close().catch(()=>{});session('auto')};
if(synth&&synth.addEventListener)synth.addEventListener('voiceschanged',()=>{$('hear').hidden=!clipsOk&&!hebrew()});
const STEP={grain:'מה יהיה הבסיס שלנו?',prot:'מה נוסיף בצד?',veg:'איזה ירק נצרף?',fruit:'איזה פרי נצרף?',extra:'רוצים להוסיף טעם?',water:'ומה שותים?'};
const WHY={grain:'דגן מלא מתפרק לאט, ולכן האנרגיה ממנו מחזיקה יותר זמן.',prot:'חלבון הוא חומר הבנייה של השרירים, העור והשיער.',veg:'בכל צבע של ירק יש תערובת אחרת של ויטמינים. לכן כיף לגוון.',fruit:'בפרי שלם יש גם סיבים, ולכן הוא משביע יותר ממיץ.',extra:'שומן טוב, כמו באבוקדו ובטחינה, עוזר לגוף לקלוט חלק מהוויטמינים.',water:'יותר מחצי מהגוף שלנו הוא מים, והם עוזרים לו להתקרר.'};
const minis=box=>`<span class="minis">${Object.keys(box).flatMap(s=>R.inside(box,s)).map(find).filter(Boolean).map(p=>pic(p)).join('')}</span>`;
const ideas=k=>{const L=R.level(k);if(L<2)return '';const C=R.combos(S,k),own=k.own.filter(o=>R.fits(S,k,o.box,o.dish)),wait=k.own.length-own.length;
  return `${L>2?`<p class="why"><b>למה זה טוב?</b> ${WHY[slot]}</p>`:''}${C.length?`<h2>שילובים לניסיון</h2><div class="combos">${C.map((c,i)=>`<button id="co${i}" data-combo="${i}">${minis(c.box)}${c.n}${k.found.includes(c.n)?'<small>כבר גיליתי</small>':''}</button>`).join('')}</div>`:''}
  ${L>2?`<h2>המתכונים שלי</h2><div class="combos">${own.map(o=>`<button id="ow${k.own.indexOf(o)}" data-own="${k.own.indexOf(o)}">${minis(o.box)}${esc(o.n)}</button>`).join('')}</div>${wait?`<p>${wait===1?'מתכון אחד מחכה':wait+' מתכונים מחכים'} למוצר שאין עכשיו בבית.</p>`:''}
  ${naming?`<div class="row"><input id="rn" maxlength="18" autocomplete="off" aria-label="שם המתכון" placeholder="איך נקרא למתכון?" style="flex:1 1 160px;width:auto"><button id="rsave" class="main">שמירה</button></div>`:R.parts(k).length>1&&k.own.length<12?'<button id="rnew">לשמור את הקופסה כמתכון</button>':k.own.length?'':'<p>ממלאים קופסה, ואפשר לשמור אותה כמתכון עם שם משלכם.</p>'}
  ${k.own.length?`<button id="rwipe" aria-pressed="${wipe}" style="margin-top:8px">${wipe?'סיום':'מחיקת מתכון'}</button>`:''}${wipe&&k.own.length?`<div class="row" style="margin-top:8px">${k.own.map((o,i)=>`<button id="rd${i}" data-rdel="${i}">למחוק את ${esc(o.n)}</button>`).join('')}</div>`:''}`:''}`};
const WHEN=['','במשחקים','בציור','בסיפור'];
const HUN1=k=>!HUN(k)?'':k.hun.at===R.WAY?'בפעם הקודמת הגענו עד הצהריים! איזה כיף!':`בפעם הקודמת נהייתם רעבים ${WHEN[k.hun.at]}. נוסיף עוד משהו טעים?`;
const HUN=k=>!k.hun||Date.now()-new Date(k.hun.day+'T00:00')>8*864e5?'':k.hun.at===R.WAY?'בפעם הקודמת הכוח הספיק עד הצהריים! איזה כיף!':`בפעם הקודמת נהייתם רעבים ${WHEN[k.hun.at]}. ניקח משהו שמחזיק יותר?`;
let hun=0;
const HOW=['עוד לא','טעמתי','טעים לי!'];
const tasting=k=>{const d=new Date(k.last.day+'T00:00');mood='happy';const ago=Math.round((new Date().setHours(0,0,0,0)-d)/864e5);line=say||`מה טעמתם ${ago===0?'היום':ago===1?'אתמול':'ביום '+DAY[d.getDay()]}?`;
  paint($('taste'),`<div class="lunch"><div class="wish">${k.last.ids.map((id,i)=>{const p=find(id),m=marks[id]||0;return `<button id="ta${i}" data-taste="${esc(id)}" class="m${m}" aria-pressed="${m>0}">${pic(p)}<b>${esc(p.n)}</b><small>${HOW[m]}</small></button>`}).join('')}</div></div><p style="margin:12px 0 0">לחיצה אחת: טעמתי. עוד לחיצה: טעים לי. גם ביס קטן נחשב.</p><h2 id="hq" style="margin:18px 0 8px">מתי נהייתם רעבים?</h2><div class="hun" role="group" aria-labelledby="hq">${[1,2,3,4].map(i=>btn('hu'+i,`<i style="--at:${i}"><img src="food/land.webp" alt=""></i>${WHEN[i]||'רק בצהריים'}`,hun===i,`data-hun="${i}"`)).join('')}</div><button id="tdone" class="main ok">זהו!</button><button id="tskip" style="margin-top:8px">לדלג</button>`)};
/* the kitchen: layers of pictures from make/, put together in the browser */
let mk=null,bake=0;
const stopMake=()=>{clearTimeout(bake);mk=null};
const slip=(p,c='',st='')=>`<span class="slip ${c}" style="${st}" aria-hidden="true"><b>${esc(p.n[0])}</b></span>`;   // a product without a picture: a paper note
const im=(n,c='',st='')=>`<img src="make/${n}.webp" alt="" class="${c}" style="${st}" width="300" height="300">`;
const HOT={chs:'melt',moz:'melm'},CONE=[[21,0,-14],[45,-1,12],[33,-5,3],[25,9,-6],[42,9,8]];   // cheese that melts in the oven; places at the mouth of a rolled tortilla
const POCKET=[[3,9,-14],[50,7,12],[27,0,3],[10,20,-6],[45,21,8]];
// what is spread on the bread lies under everything else, and a second one a little smaller, so both are seen
const SMEAR=new Set('hum bean wht cott crm crmo scrm labn ric sauce redsp matb pesto tah tahr aubs nut almo date jam mashb'.split(' '));
const SPREAD=[[52,14],[16,50],[54,52],[14,14],[34,33]];
// open: while filling; otherwise closed, and baked when it is a hot dish
const art=(d,open)=>{const L=d.in.map(find).filter(p=>p&&R.layer(p)),look=p=>R.layer(p).look,[low,lid,hot=low,hotLid=hot]=R.look(d.base),lite=R.PLAIN.has(d.base)?'lite':'',
  // lying flat: the notes come last, so that a leaf of lettuce does not hide them
  lay=h=>L.filter(look).sort((a,b)=>SMEAR.has(look(b))-SMEAR.has(look(a))).map((p,i)=>im(h&&HOT[look(p)]||look(p),'',i&&SMEAR.has(look(p))?`scale:${1-.2*i}`:'')).join('')+L.filter(p=>!look(p)).map((p,i)=>slip(p,'',`left:${SPREAD[i][0]}%;top:${SPREAD[i][1]}%`)).join(''),flat=lay(),
  stand=(c,at)=>L.map((p,i)=>{const st=`left:${at[i][0]}%;top:${at[i][1]}%;rotate:${at[i][2]}deg`;return look(p)?im(look(p),c,st):slip(p,c,st)}).join('');
  const inside=d.t==='pita'?im('pback',lite)+stand('pk',POCKET)+im('pfront',lite)
   :d.t==='pizza'?im(R.DISH.wrap.on.includes(d.base)?'tort':'pitab',lite)+lay(!open)
   :d.t==='wrap'?open?im('tort',lite)+flat:im('wback',lite)+stand('pk wk',CONE)+im('wfront',lite)
   :open?im(low)+flat:`<span class="low">${im(d.t==='toast'?hot:low)}${lay(d.t==='toast')}</span>${im(d.t==='toast'?hotLid:lid,'lidt')}`;
  return `<span class="art ${d.t==='pita'?'pit':''} ${open?'':'shut'} ${!open&&R.DISH[d.t].hot?'hot':''}">${inside}</span>`};
/* the microwave: slices of yellow cheese become a crisp snack, which goes to the protein compartment */
const CRISP=R.CRISP,SPOT=[[[27,27]],[[4,27],[50,27]],[[4,5],[50,5],[27,49]],[[4,5],[50,5],[4,49],[50,49]]];
const canCrisp=k=>R.inside(k.box,'prot').includes(CRISP)||R.offers(S,k,'prot').some(p=>p.id===CRISP);
const crisps=(n,look)=>`<span class="art">${(SPOT[n-1]||[]).map(([x,y])=>im(look,'pk',`left:${x}%;top:${y}%`)).join('')}</span>`;
const crispStart=()=>{mk={d:{t:'crisp',n:0},st:'fill'};say='כמה פרוסות נשים?'};
const micro=()=>{const n=mk.d.n;
  if(mk.st==='oven')return paint($('make'),`<div class="oven mw">${im('mwb')}<div class="tray3">${crisps(n,'chs1')}</div><div class="glow"></div>${im('mwf','door')}</div><p class="hint">בבית, רק מבוגר מפעיל את המיקרו. זה יוצא חם מאוד.</p>`);
  if(mk.st==='ready')return paint($('make'),`<div class="board done">${crisps(n,'crispl')}</div><p class="hint">אחרי שזה מתקרר, זה נהיה קריספי.</p><button id="mk-box" class="main ok">לשים בקופסה</button><button id="mk-more" style="margin-top:8px">לשנות משהו</button>`);
  paint($('make'),`<div class="board" id="board"><button id="bd" data-last ${n?'':'disabled'} aria-label="${n?'להוריד פרוסה, יש '+n:'עוד ריק'}">${crisps(n,'chs1')}</button></div><div class="stp"><p class="hint"><b>${n} מתוך ${S.crisp}.</b> לוחצים, או גוררים פרוסות פנימה. אפשר גם החוצה.</p>${UNDO()}</div>
  <div class="pick" id="fills"><button id="fl-slice" data-slice aria-pressed="false">${im('chs1')}פרוסת גבינה</button></div><div class="row" style="margin-top:10px"><button id="mk-go" class="main" ${n?'':'disabled'}>למיקרו!</button><button id="mk-back">בלי חטיף</button></div>`)};
const SHOW={sand:['חסה','עגבנייה'],toast:['גבינה צהובה','עגבנייה'],pita:['חסה','עגבנייה','מלפפון'],pizza:['רוטב עגבניות','גבינה צהובה','זיתים'],wrap:['חסה','עגבנייה']};
const UNDO=()=>`<button id="mk-undo" class="undo" data-undo ${past.length?'':'disabled'}>${ic('undo')}<span>אחורה</span></button>`;
const fillKind=p=>p.slot==='extra'?R.isSweet(p)?'sweet':p.cat===6?'herb':'extra':p.slot,fillList=k=>R.seek(R.fillings(S,k,mk.d),kq).map((p,i,L)=>`${!kq&&(!i||fillKind(L[i-1])!==fillKind(p))?`<p class="or"><b>${FG[fillKind(p)]}</b></p>`:''}<button id="fl-${esc(p.id)}" data-fill="${esc(p.id)}" class="${mk.d.in.includes(p.id)||!R.outside(k,p.id,mk.d)&&!R.rich(k,mk.d,p.id)?'':'dim'}" aria-pressed="${mk.d.in.includes(p.id)}">${R.layer(p).look?`<img src="make/${R.layer(p).look}.webp" alt="" width="200" height="200">`:pic(p)}${esc(p.n)}${mk.d.in.includes(p.id)?'':DIM(R.outside(k,p.id))||(R.rich(k,mk.d,p.id)?'<small>יש מספיק חלבון</small>':'')}</button>`).join('')||NONE(k);
// "back": every change of the box, or of the sandwich being made, can be taken back one step at a time. child() notices the changes, so no action has to remember to report them.
/* the morning road: the scenery behind the pet is the morning, and what is in the box moves the pet along it. Nothing here is saved. */
// how far the pet came. Up to age 5 it only says where they are, and not that food gives strength (learn.js)
const reach=(k,at,more=0)=>Learn.small(k)?`הגענו עד ה${STOP[at]}${more===1?', ועוד נשאר זמן לקפוץ':more?', ועוד נשאר קצת זמן':''}!`:more===1?MORE:more?SOME:REACH[at];
const STOP=['בבית','משחקים','ציור','סיפור','צהריים'],REACH=['','הכוח מגיע עד המשחקים!','הכוח מגיע עד הציור!','הכוח מגיע עד הסיפור!','הכוח מגיע עד הצהריים!'],MORE='הכוח מגיע עד הצהריים, ועוד נשאר לי כוח לקפוץ!',SOME='הכוח מגיע עד הצהריים, ועוד נשאר לי קצת כוח!';
let at=0,told=0,road='',act='',calm='happy',steps=0;   // told: the last place the pet spoke about; road: whose morning it is; act: what the pet does on the way; calm: what it does afterwards
const lie=(p,ms)=>{const L=$('land').style;L.transitionDuration=ms+'ms';L.setProperty('--at',p)};
const doing=(a,ms,then)=>{act=a;clearTimeout(steps);mood=act||calm;if(ms)steps=setTimeout(()=>{const l=line;then();if(!$('kid').hidden)pet(line===l)},ms)};
const stopRoad=()=>{if(act){clearTimeout(steps);act='';lie(at,400)}};
const noMove=matchMedia('(prefers-reduced-motion:reduce)');
const jingle=n=>sound([523,587,659,784,1047].slice(0,n+1).map((f,i)=>[f,f*1.01,i*.09,.2,'triangle',.06]));
const walkTo=(k,T)=>{const me=k.id+k.day,to=T.at;if(road!==me){road=me;at=to;told=to+T.more/2;clearTimeout(steps);act='';return lie(to,0)}
  if(to===at)return;const back=to<at,ms=noMove.matches?0:700+600*Math.abs(to-at);at=to;lie(to,ms);if(!ms)return act='';
  doing(back?'back':'run',ms,()=>{if(back)return doing('');jingle(to);doing(['','soccer','paint','read',T.more===1?'jump':T.more?'dance':'happy'][to],3000,()=>doing(''))})};
// the box is closed: the whole morning once more, like a short film
const film=(k,T)=>{const end=T.at===R.WAY?Learn.small(k)?'הגענו לצהריים! שיחקנו, ציירנו ואכלנו טעים. איזה כיף!':'הגענו לצהריים! גם לכם האוכל נותן כוח לשחק, לצייר ולהקשיב.':T.at?reach(k,T.at)+' אחר כך אולי נהיה רעבים. אפשר להוסיף משהו.':'';if(!end)return;
  if(noMove.matches){line=end;return pet()}
  const ms=900+1100*T.at;lie(0,0);void $('land').offsetWidth;lie(T.at,ms);line='הנה הבוקר שלנו!';doing('run',ms,()=>{line=end;jingle(T.at);doing(T.more===1?'jump':T.more?'dance':T.at===R.WAY?'happy':'',3000,()=>doing(''))});pet()};
let past=[],seen=null;
const snap=k=>({k:k.id+k.day,slot,s:JSON.stringify([k.box,k.dish,mk?{d:mk.d,st:mk.st==='kind'?'kind':'fill',bread:mk.bread}:null,k.crisp||0])});
const note=k=>{const n=snap(k);if(!seen||seen.k!==n.k)past=[];else if(seen.s!==n.s){past.push(seen);if(past.length>30)past.shift()}seen=n};
const forget=()=>{past=[];wpast=[];seen=null};   // after the parents' screen or news from another phone, an old box may no longer be right
const goBack=k=>{for(let o;o=past.pop();){const [box,dish,m,n]=JSON.parse(o.s);if(!R.fits(S,k,box,dish))continue;stopMake();k.box=box;k.dish=dish;if(n)k.crisp=n;if(m)mk=m;slot=o.slot;mood='';say='חזרנו אחורה!';seen=snap(k);return}};
const kitchen=k=>{if(mk.d.t==='crisp')return micro();const d=mk.d,D=d.t&&R.DISH[d.t];
  if(mk.st==='kind')return paint($('make'),`<div class="stp"><p class="hint"><b>מה מכינים?</b></p>${UNDO()}</div><div class="kinds">${R.dishes(S,d.base).map(t=>`<button id="mk-${t}" data-kind="${t}">${art({base:d.base,t,in:SHOW[t]})}<b>${R.dishName({t,base:d.base})}</b></button>`).join('')}${canCrisp(k)&&!R.inside(k.box,'prot').includes(CRISP)?`<button id="mk-crisp">${crisps(S.crisp,'crispl')}<b>${CRISP} במיקרו</b></button>`:''}</div><button id="mk-skip" style="margin-top:12px">בלי להרכיב</button>`);
  if(mk.st==='oven')return paint($('make'),`<div class="oven">${im('ovenb')}<div class="tray2">${art(d)}</div><div class="glow"></div>${im('ovenf','door')}</div><p class="hint">בבית, רק מבוגר מפעיל את התנור.</p>`);
  const B=mk.st==='bread'||mk.st==='fill'?R.breads(S,k,d):[];
  if(mk.st==='bread')return paint($('make'),`<div class="board">${art(d,true)}</div><p class="hint"><b>על איזה לחם?</b> מה ששמתם נשאר.</p>
  <div class="pick" id="breads">${B.map(({p,t})=>`<button id="br-${esc(p.id)}" data-bread="${esc(p.id)}" aria-pressed="${p.id===d.base}">${pic(p)}${esc(p.n)}${t===d.t?'':`<small>${R.dishName({t,base:p.id})}</small>`}</button>`).join('')}</div><button id="mk-keep" style="margin-top:12px">להשאיר את הלחם</button>`);
  if(mk.st==='ready')return paint($('make'),`<div class="board done">${art(d)}</div><button id="mk-box" class="main ok">לשים בקופסה</button><button id="mk-more" style="margin-top:8px">לשנות משהו</button>`);
  paint($('make'),`<div class="board" id="board"><button id="bd" data-last ${d.in.length?'':'disabled'} aria-label="${d.in.length?'להוציא '+esc(find(d.in[d.in.length-1]).n):'עוד ריק'}">${art(d,true)}</button></div>
  <div class="stp"><p class="hint"><b>${d.in.length} מתוך ${R.MAX_IN}.</b> לוחצים, או מחזיקים וגוררים פנימה. אפשר גם החוצה.</p>${UNDO()}</div>
  ${B.some(b=>b.p.id!==d.base)?`<button id="mk-bread">להחליף לחם</button>`:''}${seekBox('kq-f','חיפוש: מה להוסיף?')}<div class="pick" id="fills">${fillList(k)}</div>
  <div class="row" style="margin-top:10px"><button id="mk-go" class="main" ${d.in.length?'':'disabled'}>${D.hot?'לתנור!':d.t==='wrap'?'לגלגל':d.t==='pita'?'מוכן':'לסגור'}</button><button id="mk-back">מנה אחרת</button></div>`)};
const ding=()=>{if(audio)try{const t=audio.currentTime;for(const [f,s] of [[1568,0],[2093,.16]]){const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12,t+s);g.gain.exponentialRampToValueAtTime(.0001,t+s+.9);o.connect(g).connect(audio.destination);o.start(t+s);o.stop(t+s+1)}}catch(e){}};
const heat=(a,b)=>{mk.st='oven';say=a;bake=setTimeout(()=>{if(!mk)return;mk.st='ready';say=b;if($('kid').hidden)return;child();ding()},5000)};
const crispClick=(b,d,k)=>{const c=mk.d;
  if('slice' in d)say=c.n<S.crisp&&++c.n<S.crisp?'עוד משהו?':'יאמי, נראה טעים!';
  else if('last' in d){c.n--;say='טוב, הורדתי.'}
  else if(b.id==='mk-go')heat('לתוך המיקרו! מחכים שיתחמם.','דינג! מוכן! אחרי שמתקרר זה נהיה קריספי.');
  else if(b.id==='mk-more'){mk.st='fill';say='כמה פרוסות נשים?'}
  else{let v='';if(b.id==='mk-box'&&!R.inside(k.box,'prot').includes(CRISP))v=R.put(S,k,'prot',CRISP);
    if(v==='full')say=SWAP;else{if(b.id==='mk-box'&&R.inside(k.box,'prot').includes(CRISP))k.crisp=c.n;const bread=k.box.grain&&!k.dish&&mk.bread;stopMake();slot='prot';say=b.id==='mk-box'?'איזו יצירה!':'';if(bread){mk={d:{base:k.box.grain,t:null,in:[]},st:'kind'};say='מה מכינים?'}else if(v==='on'||v==='swap'){mood='';done()}}}
  save();child()};
const KEPT='הכול נשאר במקום!',moved=id=>`${find(id).n}! ${KEPT}`;
const makeClick=(b,d,k)=>{
  if(b.id==='mk-crisp'){crispStart();mk.bread=true;return child()}
  if(mk.d.t==='crisp')return crispClick(b,d,k);
  if(d.kind){const n=mk.d.in.length;mk.d.t=d.kind;mk.d.in=R.suits(S,d.kind,mk.d.in);mk.st='fill';say=`${R.dishName(mk.d)}! ${n&&n===mk.d.in.length?KEPT:d.kind==='pizza'?'מה נשים על הפיצה?':'מה נשים בפנים?'}`}
  else if(b.id==='mk-skip'){stopMake();k.dish=null;say='';next();if(R.level(k)===1)say=step(k)}
  else if(b.id==='mk-bread'){mk.st='bread';say='על איזה לחם?'}
  else if(b.id==='mk-keep'||d.bread===mk.d.base){mk.st='fill';say='מה נשים בפנים?'}
  else if(d.bread){if(R.rebread(S,k,mk.d,d.bread))say=moved(d.bread);mk.st='fill'}
  else if(b.id==='mk-back'){mk.st='kind';say='מה מכינים?'}
  else if(d.fill||'last' in d){const id=d.fill||mk.d.in[mk.d.in.length-1],x=$('fills').scrollTop,v=id&&R.fill(S,k,mk.d,id);if(v==='on'&&R.isSweet(find(id)))Learn.meet(k,'sweet');say={on:`${find(id).n}! ${v==='on'&&R.isSweet(find(id))?SWEET(k)+' ':''}${R.moreIn(S,k,mk.d)?'עוד משהו?':FULL}`,swap:`${find(id).n}! החלפנו, כדי לגוון.`,same:SAME(R.outside(k,id,mk.d)),much:MUCH,off:'טוב, הורדתי.',full:SWAP}[v]||'';child();$('fills').scrollTop=x;return}
  else if(b.id==='mk-go'){if(R.DISH[mk.d.t].hot){heat('לתוך התנור! מחכים שיתחמם.','דינג! מוכן! איזה ריח טוב.')}else{mk.st='ready';say='איזו יצירה!'}}
  else if(b.id==='mk-more'){mk.st='fill';say='מה נשים בפנים?'}
  else if(b.id==='mk-box'){k.dish={base:mk.d.base,t:mk.d.t,in:[...mk.d.in]};stopMake();const s=['veg','prot','fruit'].find(s=>!R.holds(S,k,s)&&!(s==='fruit'&&R.hasFresh(S,k))&&R.offers(S,k,s).length);if(s)slot=s;else next();say=s?'איזו יצירה! מה נוסיף בצד?':'איזו יצירה!';mood='';done()}
  save();child();
  const to=mk&&(mk.st==='bread'?'#breads [aria-pressed=true]':d.bread||b.id==='mk-keep'?'#mk-bread':''),el=to&&document.querySelector(to);if(el)el.focus({preventScroll:true})};   // the keyboard keeps its place
// Variety between days (riddles.js). The invited product stays first in the list also after it was taken, so nothing moves under the finger.
let guest='';
const invited=(k,s=slot)=>{const at=k.id+k.day+s+'|',v=Riddles.invite(S,k,s);if(v)guest=at+v.p.id;return {v,id:guest.startsWith(at)?guest.slice(at.length):''}};
const ahead=(L,id)=>{const p=id&&L.find(x=>x.id===id);return p?[p,...L.filter(x=>x!==p)]:L};
// How many times something sweet can still be chosen this week. The child sees it and plans.
const jar=k=>{if(slot!=='extra'||kq||S.sweet>=R.NOLIMIT||!R.all(S).some(p=>R.isSweet(p)&&R.available(p,S)&&!R.blocked(p,k)))return '';const now=R.parts(k).some(id=>R.isSweet(find(id))),n=Math.max(0,R.sweetLeft(S,k)-now);
  return `<p class="jar"><span aria-hidden="true">${Array.from({length:S.sweet},(_,i)=>`<i class="${i<n?'':'off'}"></i>`).join('')}</span><b>${n>1?`מתוק קטן: עוד ${n} פעמים השבוע`:n?'מתוק קטן: עוד פעם אחת השבוע':now?'זה המתוק של השבוע.':'המתוק של השבוע כבר היה. ביום ראשון מתחילים מחדש.'}</b></p>`};
const SWEET=k=>{const n=S.sweet>=R.NOLIMIT?-1:R.sweetLeft(S,k)-1;return 'קצת מתוק, בשביל הטעם! '+(n<0||n>2?'':n?n===1?'השבוע נשארה עוד פעם אחת.':'השבוע נשארו עוד 2 פעמים.':'זה המתוק של השבוע.')};
// The current compartment first; while searching, everything else at home too, and it goes to its own compartment.
const pickList=k=>{if(slot==='water')return `<button id="p-w" data-water aria-pressed="${!!k.box.water}">${pic({},1)}מים</button>`;
  const O=R.options(S,k,slot),L=kq?R.seek([...O,...Object.keys(SL).filter(s=>s!=='water'&&s!==slot).flatMap(s=>R.options(S,k,s).filter(p=>p.slot===s&&!O.includes(p)&&!O.some(x=>x.id===p.id)))],kq):[...O.filter(p=>!R.rival(k,slot,p.id)),...O.filter(p=>R.rival(k,slot,p.id))];let veg=false;const idea=Riddles.remind(S,k),{v,id}=invited(k),X=kq?L:ahead(L,id);
  return jar(k)+X.map(p=>{const or=!kq&&slot==='fruit'&&p.slot==='veg'&&!veg;if(or)veg=true;const at=R.takes(slot,p)?slot:p.slot,on=R.inside(k.box,at).includes(p.id),f=on?'':R.rival(k,at,p.id);return `${or?'<p class="or"><b>או עוד ירקות</b></p>':''}<button id="p-${esc(p.id)}" data-f="${esc(p.id)}" class="${f?'dim':''}" aria-pressed="${on}">${pic(p)}${esc(p.n)}${f?DIM(f):p===idea?'<small>גילינו!</small>':v&&v.p===p?`<small class="sea">${v.tag}</small>`:''}</button>`}).join('')+(L.length&&notToday(k).length?`<p>${notToday(k).map(p=>esc(p.n)).join(', ')}: היום בוחרים משהו אחר.</p>`:'')+asks(k,L.length)};
// searched for something that is not at home: it can go straight into the supermarket cart
const asks=(k,some)=>{const A=kq&&S.cap?R.seek(R.shelf(S,k),kq).slice(0,8):[];return A.length?`<p class="or"><b>${some?'ומה שאין בבית, אפשר':'אין בבית עכשיו. אפשר'} לבקש מהסופר:</b></p>`+A.map(p=>`<button id="aq-${esc(p.id)}" data-ask="${esc(p.id)}" aria-pressed="${!!R.asked(S,k,p.id)}">${pic(p)}${esc(p.n)}</button>`).join(''):some?'':NONE(k)};
const child=()=>{if(mood==='tickle')mood=under;roll();const k=kid();note(k);const open=R.isOpen(S,new Date()),d=R.target(S,new Date()),g=R.goals(S,k),n=g.filter(Boolean).length,full=n===g.length,any=Object.keys(k.box).length;
  mood=full?(mood==='bounce'||PARTY.includes(mood)?mood:PARTY[party++%PARTY.length]):n&&n>=g.length-1?'happy':any?'hungry':'tired';
  if(dt&&(dt.k!==k.id+k.day||!k.done||!open))stopClue();line=k.done?say||'הקופסה מוכנה! תודה שבחרתם איתי, נתראה בפעם הבאה.':!open?`בוחרים יחד בשעה ${S.from}. נתראה!`:'';if(!open&&!k.done)mood='happy';if(!open)shop=wk=false;if(wk==='eve'?!evAsk(k):!Week.grown(k))wk=false;const plan=open&&!any&&!k.done?Week.today(S,k):{yes:[],no:[]};
  const home=S.req.filter(q=>q.k===k.id&&q.st==='home').map(q=>find(q.id).n);if(shop){mood='happy';line=say||(S.cap?'מה נבקש מהסופר?':'')}else if(wk){mood='happy';line=say||(wk==='eve'?evHello():weekHello(k))}else if(home.length&&open&&!any){mood='dance';line=`${home.join(', ').replace(/, ([^,]*)$/,' ו$1')} ${home.length>1?'הגיעו':'כאן'} בבית! רוצים לטעום?`}
  const t=!!k.last&&!feast,small=R.level(k)===1;if(t||feast||shop||wk||!open)stopMake();$('taste').hidden=!t;$('make').hidden=!mk;document.querySelector('.tools').hidden=!!mk;if(mk){kitchen(k);mood=mk.st==='oven'?'dance':mk.st==='ready'?'happy':mood}$('kid').classList.toggle('small',small);
  if(feast){mood=PARTY[party%PARTY.length];line=say}else if(t)tasting(k);else if(mk)line=say||'מה מכינים?';else if(!shop&&!wk&&open&&!k.done){if(say)line=say;else if(small&&n&&!full||small&&!any&&!home.length)line=play?'':step(k);if(!say&&!any&&!home.length&&!play&&!mk&&!shop&&!wk&&(!small||HUN(k)||Riddles.remind(S,k))){const x=Riddles.remind(S,k);line=x?`זוכרים מה גילינו? יש לנו בבית ${x.n}!`:(small?HUN1(k):HUN(k))||'מה ניקח, כדי שהכוח יספיק עד הצהריים?'}}
  if(!t&&!feast&&!mk&&!shop&&!wk&&!play&&!say&&plan.yes.length)line=`לקופסה הזאת תכננתם ${and(plan.yes)}. לשים בפנים?`;
  if(!t&&!feast&&!mk&&!shop&&!wk&&!play&&open&&!k.done&&(any||slot!=='grain')&&(!say||say===step(k))){const {v}=invited(k);if(v)line=v.say}
  const K=mk&&mk.d.t&&mk.d.t!=='crisp'?{...k,dish:mk.d}:k,T=t||feast?{at:0,more:0}:wk&&wk!=='eve'?Week.road(S,k,wday(k)):R.road(S,K),here=T.at+T.more/2;calm=mood;walkTo(wk&&wk!=='eve'?{id:k.id,day:wday(k)}:k,T);
  if(!t&&!feast&&!mk&&!shop&&!wk&&open&&!k.done&&told!==here){told=here;if(T.at){const tip=Learn.tip(S,K);if(tip){k.know=K.know;k.tip=K.tip;save()}line=say=[tip?'':(say.match(/^[^!.]*[!.]( (ביס|מספיק) [^!.]*[!.])?/)||[''])[0],reach(k,T.at,T.more),tip||full?'':(say.match(/[!.] ?([^!.?]+\?)$/)||[])[1]||(small?step(k):''),tip].filter(Boolean).join(' ')}}
  const C=t||feast||mk||dt||shop||wk||play?[]:cooking(k),now1=C.find(x=>x.p.id===tg),next=C.find(x=>!k.did.includes(x.p.id));if(!now1)tg='';$('tog').hidden=!tg;$('tg-open').hidden=!!tg||!next;const ask=!t&&!feast&&!mk&&!dt&&open&&!tg&&evAsk(k);$('ev-open').hidden=!ask;if(ask)paint($('ev-open'),`<em>${ic(ask.includes('.')?'week':'moon')}</em><span><b>מה נאכל ${evWhen(ask)}?</b><small>הפעם אתם בוחרים לכולם</small></span><u></u>`);
  if(tg){document.querySelector('.tools').hidden=true;mood=tgOk?'dance':'happy';line=tgOk?Together.THANKS:Together.said(S,now1.p,now1.j);togView(now1,k)}else if(next){$('tg-open').dataset.tg=next.p.id;paint($('tg-open'),`${pic(next.p)}<span>${Together.OPEN} ${esc(next.p.n)}!</span><u></u>`)}
  if(dt){shop=wk=false;line=dt.say;mood=dt.st==='end'?'happy':dt.easy&&dt.g==='pick'?'hide':dt.kind?'think':'spy';clueView(k)}if(act)mood=act;$('where').textContent=t||feast?'':`יום ${wk?dayOf(wday(k)):DAY[d.getDay()]} בבוקר: ${STOP[T.at]}`;$('where').hidden=wk==='eve'||t||!!feast||shop||!!dt;$('way').hidden=$('where').hidden;$('way').firstElementChild.style.width=Math.min(100,(T.at+(T.at<4?T.more/2:0))*25)+'%';$('clue').hidden=!dt;$('kid').classList.toggle('spying',!!dt);{const w=dt||wk||!k.done||!open||t||feast?null:Riddles.slot(S,k),kind=w?w.kind:'';$('sleuth').hidden=!w;if(w&&$('sleuth').dataset.kind!==kind){$('sleuth').dataset.kind=kind;$('sleuth').innerHTML=ic(SMALL[kind][0])+SMALL[kind][1]}}
  fed=full||k.done||feast?2:t||!open||n&&n>=g.length-1?1:0;if(k.done||t||feast||mk||shop||wk||!open)play=false;const row=!mk&&!tg&&!shop&&!wk&&!t&&!feast&&!dt&&(fed===2||play),off=n=>fed<n?'disabled':'';$('fun').hidden=!row;
  if(row)paint($('fun'),`${fed<2?`<p><b>המשחקים נפתחים כשהקופסה מלאה.</b> עוד חסר: ${R.needs(S,k).filter(x=>!x[1]).map(x=>x[0]).join(', ')}.${fed===1?' בינתיים אפשר לדגדג.':''}</p>`:''}<button id="f-tickle" data-fun="tickle" ${off(1)}>${ic('tickle')}לדגדג</button><button id="f-hop" data-fun="hop" ${off(2)}>${ic('hop')}להקפיץ</button>${Object.keys(PLAY).map(p=>btn('f-'+p,ic(p)+PLAY[p],mood===p,`data-play="${p}" ${off(2)}`)).join('')}`);
  const bc=BOX[k.b]&&k.b!=='sand'?'-'+k.b:'';$('tray').style.setProperty('--tray',`url(food/box${bc}.webp)`);$('tray').style.setProperty('--cover',`url(food/lid${bc}.webp)`);
  $('ttl').textContent=t||feast?'איך היה?':tg?Together.OPEN:dt?SMALL[dt.kind||'clue'][2]:wk==='eve'?evAsk(k).includes('.')?'ארוחת בוקר':'ארוחת ערב':wk?`מה נתכנן ליום ${dayOf(wday(k))}?`:`מה ניקח ביום ${DAY[d.getDay()]}?`;
  paint($('who'),S.kids.length>1?S.kids.map((x,i)=>btn('w'+i,`${face(x)}<span>${esc(x.n||'דמות '+(i+1))}</span>`,i===S.cur,`data-who="${i}"`)).join(''):'');$('kid').classList.toggle('crowd',S.kids.length>2);
  const grown=Week.grown(k);const eve=evAsk(k);$('modes').hidden=t||!!mk||!!dt||!open||!S.cap&&!grown&&!eve&&k.done;paint($('modes'),btn('m-box',way('box','','הקופסה'),!shop&&!play&&!wk&&!tg,'data-mode="box"')+(S.cap?btn('m-shop',way('cart','לבקש ','מהסופר'),shop,'data-mode="shop"'):'')+(grown?btn('m-week',way('week','לתכנן ','שבוע'),wk&&wk!=='eve','data-mode="week"'):'')+(k.done||wk?'':btn('m-play',way('play','','משחקים'),play,`data-mode="play" ${fed===2&&!play?'class="open"':''}`)));$('boxside').hidden=t||shop||wk||!!mk||!!dt||!!tg;$('shop').hidden=t||!shop;if(shop&&!t)store(k);$('week').hidden=t||!wk||wk==='eve';if(wk&&wk!=='eve'&&!t)planner(k);$('eve').hidden=t||wk!=='eve';if(wk==='eve'&&!t)evKid(k);$('wuse').hidden=!plan.yes.length;
  const lock=k.done||!open;
  paint($('tray'),Object.keys(SL).map(s=>{const w=s==='water',L=w?[]:R.inside(k.box,s).map(find).filter(Boolean),full=w?k.box.water:L.length,made=s==='grain'&&k.dish;
    return `<button id="s-${s}" class="slot cell-${s} ${full?'full':''}" data-s="${s}" ${lock?'disabled':''} aria-pressed="${!lock&&slot===s}" aria-label="${SL[s][0]}: ${w?(full?'מים':'ריק'):L.length?(made?R.dishName(k.dish)+', ':'')+esc(L.map(p=>p.n).join(', ')):R.holds(S,k,s)?'יש בפנים':'ריק'}">${w?pic({},1):made?art(k.dish):L.length>1?`<span class="many n${L.length}">${L.map(p=>`<i data-i="${esc(p.id)}">${pic(p)}</i>`).join('')}</span>`:L.length?(L[0].pic?pic(L[0]):`<span>${esc(L[0].n)}</span>`):`<span>${SL[s][0]}${R.holds(S,k,s)?': <small>יש בפנים</small>':''}</span>`}</button>`}).join('')+(k.done?'<div class="lid"></div>':''));
  $('kid').classList.toggle('packing',!t&&!feast&&(shop||wk||!lock)&&!play);$('kid').classList.toggle('playing',play);
  // the box has just become complete: show the pet and the way to the games
  const now2=fed===2?k.id+k.day:'';if(now2&&now2!==seenFull&&touched&&!k.done&&!shop&&!wk&&!mk&&$('stage').getBoundingClientRect().top<-40)$('stage').scrollIntoView({block:'start',behavior:'smooth'});if(now2||seenFull.startsWith(k.id))seenFull=now2;$('kid').classList.toggle('shopping',(shop||!!mk)&&!t);$('kid').classList.toggle('making',!!mk);$('step').textContent=step(k);const canMake=!lock&&slot==='grain'&&k.box.grain&&R.dishes(S,k.box.grain).length>0;const mw=!lock&&slot==='prot'&&canCrisp(k);$('mk-open').hidden=!canMake&&!mw;$('mk-open').classList.toggle('rnd',!mw&&!!k.dish);tool('mk-open','draw',mw?'חטיף גבינה במיקרו':k.dish?`לשנות את ה${R.DISH[k.dish.t].n}`:'להרכיב כריך או משהו חם','עריכה');tool('seek','spy','חיפוש אוכל','חיפוש');tool('undo','undo','אחורה','אחורה');$('seek').setAttribute('aria-expanded',!!(seek||kq));$('kid').classList.toggle('seeking',!!(seek||kq));
  $('choose').hidden=lock;$('first').hidden=S.ready||t||!!mk||shop||wk||play||any>0;$('clear').disabled=!any;$('undo').disabled=!past.length;
  if(!lock){paint($('ideas'),ideas(k));const w=slot==='water';$('kq-p').hidden=$('seek').hidden=w;if(document.activeElement!==$('kq-p')||!kq)$('kq-p').value=kq;$('room').textContent=w||slot==='grain'?'':`${R.inside(k.box,slot).length} מתוך ${R.room(k,slot)}. `;$('how').hidden=any>1;paint($('pick'),pickList(k));
    const N=!w&&any&&after(k);$('nx').hidden=!N;if(N)$('nx').textContent='הלאה: '+SL[N][0]}
  $('done').hidden=!any||(!k.done&&!open)||(k.done&&!open);$('kid').classList.toggle('ready',full&&!k.done&&open&&!$('boxside').hidden&&!play);$('done').textContent=k.done?'רוצה לשנות משהו':'סיימנו, זו הקופסה!';
  const W=!lock&&full?R.whole(S,k):'';$('whole').hidden=!W;$('whole').dataset.whole=W;if(W)$('whole').textContent=`מה יקרה עם ${find(W).n}?`;
  $('nm').value!==k.n&&document.activeElement!==$('nm')&&($('nm').value=k.n);
  paint($('gen'),[['f','בת'],['m','בן']].map(([v,t])=>btn('g-'+v,t,k.g===v,`data-g="${v}"`)).join(''));
  paint($('col'),Object.keys(COL).map(c=>`<button id="c-${c}" class="sw" data-c="${c}" aria-label="${COL[c][0]}" aria-pressed="${k.c===c}" style="background:${COL[c][1]}"></button>`).join(''));
  paint($('bcol'),Object.keys(BOX).map(c=>`<button id="b-${c}" class="sw" data-b="${c}" aria-label="${BOX[c][0]}" aria-pressed="${(BOX[k.b]?k.b:'sand')===c}" style="background:${BOX[c][1]}"></button>`).join(''));
  paint($('acc'),Object.keys(ACC).map(a=>btn('a-'+a,ACC[a],k.a===a,`data-a="${a}"`)).join(''));pet()};
const STAT={new:'מחכה לתשובה',ok:'אושר, ברשימה!',cook:'אושר, מכינים בבית!',no:'לא הפעם',home:'כבר בבית!'},AISLE=[['wheat','דגנים'],['egg','חלבונים'],['broc','ירקות'],['orange','פירות'],['avo','ממרחים'],0,['mint','טעמים'],0,['quiche','מאפים']];
const shelfList=k=>{const L=R.shelf(S,k);return (kq?R.seek(L,kq):L.filter(p=>p.cat===aisle)).map(p=>`<button id="sh-${esc(p.id)}" data-ask="${esc(p.id)}" aria-pressed="${!!R.asked(S,k,p.id)}">${pic(p)}${esc(p.n)}${R.season(p)==='now'?'<small class="sea">בעונה</small>':''}</button>`).join('')||(kq?NONE():'<p>כבר יש לנו הכול בבית!</p>')};
const store=k=>{const mine=S.req.filter(q=>q.k===k.id),L=R.shelf(S,k);if(!L.some(p=>p.cat===aisle))aisle=(L[0]||{cat:3}).cat;
  const cart=mine.filter(q=>q.st==='new'||q.st==='ok'),names=st=>mine.filter(q=>q.st===st).map(q=>esc(find(q.id).n)).join(', ');
  paint($('shop'),`<div class="cart" id="cart">${cart.map((q,i)=>{const p=find(q.id);const own=q.st==='ok'&&S.cook.includes(q.id);return `<button id="ct-${i}" class="in-${i} ${q.st}" data-ask="${esc(p.id)}" aria-label="${esc(p.n)}: ${STAT[own?'cook':q.st]}">${p.pic?pic(p):`<span>${esc(p.n)}</span>`}${q.st==='ok'?`<i>${own?'מכינים':'אושר'}</i>`:''}</button>`}).join('')}<div class="front"></div></div>
  <p class="hint"><b>${cart.length} מתוך ${Math.max(S.cap,cart.length)} בעגלה.</b> לוחצים, או מחזיקים וגוררים פנימה. אפשר גם החוצה.</p>
  <div class="scroll" id="aisles">${AISLE.map((a,i)=>a&&L.some(p=>p.cat===i)?`<button id="ai-${i}" class="ai" data-aisle="${i}" aria-pressed="${aisle===i}">${byPic(a[0])}${a[1]}</button>`:'').join('')}</div>
  ${seekBox('kq-s','חיפוש בסופר')}<div class="pick" id="shelf">${shelfList(k)}</div>
  ${names('home')?`<p class="hint"><b>${STAT.home}</b> ${names('home')}</p>`:''}${names('no')?`<p class="hint"><b>${STAT.no}:</b> ${names('no')}</p>`:''}`)};
/* the planner (week.js), from age 8: the boxes of the next school days, one part at a time */
const and=L=>L.map(p=>p.n).join(', ').replace(/, ([^,]*)$/,' ו$1');
const dayOf=d=>DAY[new Date(d+'T12:00').getDay()]||'';
const wday=k=>{const D=Week.days(S,k);if(!D.includes(wd)){wd=D[0]||'';wp='grain'}return wd};
const WPART={grain:['דגן','מה יהיה הבסיס שלנו?'],prot:['חלבון','מה החלבון שלנו?'],fresh:['ירק או פרי','איזה ירק או פרי נצרף?']};
const nextPart=(k,d,from=wp)=>{const P=Week.PARTS,i=P.indexOf(from);return [...P.slice(i),...P.slice(0,i)].find(x=>!Week.entry(k,d)[x])};
const nextDay=(k,d)=>{const D=Week.days(S,k),i=D.indexOf(d);return [...D.slice(i+1),...D.slice(0,i)].find(x=>!Week.full(k,x))};
const weekHello=k=>{const d=wday(k),x=nextPart(k,d);return !d?'':x?`אתם המתכננים! ${Week.entry(k,d).grain?WPART[x][1]:`מה נתכנן ביום ${dayOf(d)}?`}`:nextDay(k,d)?'היום הזה מוכן!':'תכננתם את כל הימים!'};
const HAS={new:'ביקשנו',ok:'יקנו לנו',no:'לא הפעם',out:'לא בבית'};
const weekList=k=>{const d=wday(k),L=kq?R.seek(Week.options(S,k,d,wp),kq):Week.options(S,k,d,wp),on=Week.entry(k,d)[wp],head=p=>!R.available(p,S)?'לא בבית, אפשר לבקש מהסופר':wp==='fresh'?p.slot==='veg'?'ירקות':'פירות':'';
  return L.map((p,i)=>`${head(p)&&(!i||head(L[i-1])!==head(p))?`<p class="or"><b>${head(p)}</b></p>`:''}<button id="wo-${esc(p.id)}" data-wo="${esc(p.id)}" aria-pressed="${on===p.id}">${pic(p)}${esc(p.n)}</button>`).join('')||NONE()};
const planner=k=>{const d=wday(k),I=Week.idea(S,k),thumb=id=>{const p=id&&find(id);return p?pic(p):'<u></u>'},chip=(id,day,L,on,label)=>`<button id="${id}" data-wd="${day}" aria-pressed="${on}" aria-label="${label}"><b>${DL[new Date(day+'T12:00').getDay()]}׳</b><i>${L.map(thumb).join('')}</i></button>`;
  if(!d)return paint($('week'),'<p>אין ימים לתכנן.</p>');
  const said=day=>Week.PARTS.map(x=>Week.entry(k,day)[x]).filter(Boolean).map(x=>esc(find(x).n)).join(', ')||'עוד ריק',n=nextDay(k,d),done=Week.full(k,d);
  paint($('week'),`${I?`<p class="idea"><b>הרעיון שלנו:</b> ${I.q}. ${I.done?'<b>יש!</b>':I.have&&I.n>1?`יש ${I.have}.`:''}</p>`:''}
  <div class="wdays" role="group" aria-label="הימים הבאים">${Week.days(S,k).map((x,i)=>chip('wd-'+i,x,Week.PARTS.map(y=>Week.entry(k,x)[y]),x===d,`${DL[new Date(x+'T12:00').getDay()]}׳, יום ${dayOf(x)}: ${said(x)}`)).join('')}</div>
  <div class="wbox" role="group" aria-label="יום ${dayOf(d)}">${Week.PARTS.map(x=>{const p=find(Week.entry(k,d)[x]),h=p&&HAS[Week.state(S,k,p.id)];return `<button id="wp-${x}" data-wp="${x}" aria-pressed="${wp===x}">${p?`${pic(p)}<b>${esc(p.n)}</b>${h?`<small>${h}</small>`:''}`:`<b>${WPART[x][0]}</b>`}</button>`}).join('')}</div>
  <div class="stp"><p class="hint"><b>${WPART[wp][1]}</b></p><button id="wundo" class="undo" data-undo ${wpast.length?'':'disabled'}>${ic('undo')}<span>אחורה</span></button></div>
  ${done&&n?`<button id="wnext" data-wd="${n}" class="main ok">הלאה: יום ${dayOf(n)}</button>`:''}${seekBox('kq-w','חיפוש אוכל')}<div class="pick" id="wpick">${weekList(k)}</div>`)};
/* what to eat this evening: the parents gave two or three dishes, and one child chooses for everybody, each time another one. evDone: chosen now, so that it can still be taken back */
let evDone='';
const evGet=x=>x.includes('.')?S.meal[x]:S.eve[x];   // an evening ('2027-01-04') or a weekend breakfast ('2027-01-02.b')
const evAsk=k=>{if(evDone&&evGet(evDone)&&evGet(evDone).by===k.id)return evDone;const now=new Date(),day=Evening.waiting(S,now)||Weekend.waiting(S,now);return day&&Evening.turn(S).id===k.id?day:''};
const evWhen=day=>{if(day.includes('.'))return wkWhen(day);const g=R.gap(day,R.ymd(new Date()));return g===0?'הערב':g===1?'מחר בערב':`ביום ${dayOf(day)} בערב`};
const evHello=()=>{const k=kid(),day=evAsk(k),e=evGet(day);if(e.pick)return `${Evening.find(S,e.pick).n}! בחירה טעימה!`;const N=e.opts.map(id=>Evening.find(S,id)).filter(Boolean).map(d=>d.n);return `מה נאכל ${evWhen(day)}? ${R.speaks(k)?N.join(', או ')+'?':'הפעם אתם בוחרים לכולם!'}`};
// a child who does not read hears the dishes, and the picture lights up while its name is said
const evCue=()=>{cue.clear();const e=evGet(evAsk(kid()));if(e)e.opts.filter(id=>Evening.find(S,id)).forEach((id,i)=>{const c=Voice.clips(Evening.find(S,id).n);if(c.length===1)cue.set(c[0],'ev-'+i)})};
const evPics=(d,n=5)=>`<span class="evp">${Evening.see(S,d).uses.map(u=>find(R.EGGS.includes(u.n)?R.EGGS[0]:u.n)).filter(p=>p&&p.pic).slice(0,n).map(p=>pic(p)).join('')}</span>`;
const evKid=k=>{const day=evAsk(k),e=evGet(day),D=e?e.opts.map(id=>Evening.find(S,id)).filter(Boolean):[];
  paint($('eve'),`<div class="stp"><p class="hint"><b>מה נאכל ${evWhen(day)}?</b></p>${e&&e.pick?`<button id="evundo" class="undo rnd" data-evback>${ic('undo')}<span>אחורה</span></button>`:''}</div><div class="evo">${D.map((d,i)=>`<button id="ev-${i}" data-ev="${esc(d.id)}" aria-pressed="${e.pick===d.id}">${evPics(d)}<b>${esc(d.n)}</b></button>`).join('')}</div>`)};
const weekClick=(b,d,k)=>{const day=wday(k);let up=false;
  if(d.wd){wd=d.wd;wp=nextPart(k,wd,'grain')||'grain'}else if(d.wp)wp=d.wp;
  else if(d.wo){const y=$('wpick').scrollTop,p=find(d.wo),was=(Week.idea(S,k)||{}).done,old=JSON.stringify({plan:k.plan||{},req:S.req.filter(q=>q.k===k.id),d:day,p:wp}),v=Week.set(S,k,day,wp,d.wo,Date.now());
    if(v==='full'){say=`כבר ביקשנו ${S.cap===1?'דבר אחד':S.cap+' דברים'}. נבחר משהו שיש לנו בבית.`;child();$('wpick').scrollTop=y;return true}
    if(v!=='no'){wpast.push(old);if(wpast.length>30)wpast.shift()}
    if(v==='off'){say='טוב, הורדתי.';save();child();$('wpick').scrollTop=y;return true}
    if(v==='on'||v==='ask'){const I=Week.idea(S,k),x=nextPart(k,day),n=nextDay(k,day),T=Week.road(S,k,day),yes=I&&I.done&&!was;if(x)wp=x;
      say=yes?`${I.q}! ${I.why}`:!x&&!n?'תכננתם את כל הימים! עכשיו גם בבית יודעים מה לקנות.':[x||v==='ask'?p.n+'!':'',v==='ask'?'רשמתי לבקש.':'',x?WPART[x][1]:`${v==='ask'?'':reach(k,T.at)+' '}מה נתכנן ביום ${dayOf(n)}?`].filter(Boolean).join(' ');if(!x&&!n||yes)jingle(R.WAY);if(!x&&$('stage').getBoundingClientRect().top<-40)up=true}}
  else return false;
  save();child();if(up)$('stage').scrollIntoView({block:'start',behavior:noMove.matches?'instant':'smooth'});return true};
/* the food detective (clues.js): guess, look through the magnifying glass, find out. Once a day, after the box is closed. */
let dt=null;   // k: whose, c: the mystery, L: ['a','b'] in the order on the screen (right, left), st: ask | look | end, x,y: the glass in %
/* making together (together.js): what a parent decided to make at home, and one small job for this child */
let tg='',tgOk=false;
const cooking=k=>S.cook.map(find).filter(Boolean).map(p=>({p,j:Together.jobs(S,p).find(x=>x.k===k)})).filter(x=>x.j);
const togView=({p,j},k)=>{const raw=Together.raw(S,p),t=R.recipe(S,p.id).t;paint($('tog'),`<div class="ck">${pic(p)}<h2>${tgOk?Together.THANKS:`${Together.OPEN} ${esc(p.n)}`}</h2>${tgOk?'':`<div class="job">${face(k)}<span>התפקיד שלי<b>${j.t}</b></span><button id="tg-say" aria-label="להשמיע את התפקיד">${ic('hear')}</button></div>
  <ul class="rul">${[['drop',Together.RULE[0]],['kids',Together.RULE[1]],...(raw?[['oven',raw===2?Together.MEAT:Together.WAIT]]:[])].map(([i,x])=>`<li>${ic(i)}${x}</li>`).join('')}</ul>${t?`<details class="rcpd"><summary>המתכון שלנו</summary><p class="rcp">${esc(t)}</p></details>`:''}<button id="tg-ok" class="main">עזרתי!</button>`}<button id="tg-x" class="${tgOk?'main':''}">חזרה לקופסה</button></div>`)};
const stopClue=()=>{if(dt)clearTimeout(dt.t);dt=null;cue.clear()};
const spot=w=>[dt.L.indexOf(w)?25:75,50];
const glass=(x,y,ms=0)=>{dt.x=Math.max(8,Math.min(92,x));dt.y=Math.max(12,Math.min(88,y));const g=$('lens'),i=dt.x>50?0:1,w=dt.L[i];if(!g)return;g.style.transitionDuration=ms+'ms';g.style.left=dt.x+'%';g.style.top=dt.y+'%';
  g.querySelectorAll('img').forEach(m=>{m.classList.toggle('on',m.dataset.w===w);m.style.translate=`${(spot(w)[0]-dt.x)*.8}% ${(50-dt.y)*.4}%`})};
/* the pet asks, or wants the child to explain (learn.js), or a riddle about the box (riddles.js). dt.kind: ask | teach | miss | swap | pair | guess, L: the answers, yes: the right ones, pick: the child's */
const SMALL={clue:['spy','בלש האוכל: תעלומה אחת','בלש האוכל'],ask:['talk','יש לי שאלה קטנה','שאלה קטנה'],teach:['talk','תסבירו לי משהו?','תסבירו לי'],miss:['box','חידה: מה חסר לי?','מה חסר לי?'],swap:['box','חידה: מחליפים אחד','מחליפים אחד'],pair:['spy','חידה: שניים דומים','שניים דומים'],guess:['talk','חידה: מה בחרתם בסוד?','מה בחרתם בסוד?']};
// The secret: the child only thinks of it. The pet asks what the food gives, puts aside what does not fit, and guesses.
const guessView=()=>{const {L,g,left,ask,yes,easy,mine}=dt,end=dt.st==='end',mark=easy&&g==='pick',tap=g==='tell'||mark,all=L.length>4;
  paintNew(`<h2>${{pick:easy?'לוחצים על מאכל אחד, בסוד':'חושבים על מאכל אחד, ולא מגלים',ask:ask&&ask[0],sure:`אולי בחרתם ${esc(left[0].n)}?`,tell:'אז מה בחרתם?',end:end&&dt.why}[g]}</h2>${g==='ask'||g==='sure'?`<div class="yn" style="margin:0 0 12px"><button id="g-1" class="main" data-yn="1">כן</button><button id="g-0" class="main" data-yn="0">לא</button></div>`:''}<div class="quiz two ${easy?'three':all?'few':'four'}">${L.map((p,i)=>`<button id="op-${i}" ${tap?`data-tell="${i}"`:'disabled'} class="big ${end&&yes===p?'yes':!end&&mine===p?'now':''}${!tap&&g!=='pick'&&mine!==p&&!left.includes(p)?' gone':''}" ${tap||end?'':'style="opacity:1"'}>${pic(p)}<b>${esc(p.n)}</b></button>`).join('')}</div>${g==='pick'&&!easy?'<button id="g-go" class="main ok">בחרתי בסוד!</button>':end?'<button id="cl-end" class="main ok">יופי!</button>':''}`)};
const guessNext=()=>{dt.ask=Riddles.question(dt.left,dt.easy);dt.g=dt.left.length>1&&dt.ask?'ask':'sure';dt.see=dt.g==='ask'?'כן או לא?':'ניחוש שלי!';dt.say=dt.g==='ask'?dt.ask[0]:`אולי בחרתם ${dt.left[0].n}?`;child()};
const guessEnd=(k,p,hit)=>{dt.g=dt.st='end';dt.yes=p;dt.left=[p];dt.why=Riddles.about(p,k);dt.see=hit?'ניחשתי!':'איזו הפתעה!';dt.say=dt.see+' '+dt.why;Riddles.secret(k,p);Riddles.keep(k,p.id);save();child();jingle(4);if(!noMove.matches){doing('jump',2600,()=>doing(''));pet(true)}};
const guessClick=(b,d,k)=>{if(b.id==='g-go'){Riddles.done(k,'guess');save();return guessNext()}
  if(d.yn&&dt.g==='ask'){const f=dt.ask[1];dt.left=dt.left.filter(p=>!!f(p)===(d.yn==='1'));return guessNext()}
  if(d.yn&&dt.g==='sure'){if(d.yn==='1')return guessEnd(k,dt.left[0],true);if(dt.mine)return guessEnd(k,dt.mine,false);dt.g='tell';dt.see='';dt.say='אז מה בחרתם?';return child()}
  if(d.tell&&dt.easy&&dt.g==='pick'){dt.mine=dt.L[+d.tell];Riddles.done(k,'guess');save();return guessNext()}
  if(d.tell&&dt.g==='tell')guessEnd(k,dt.L[+d.tell],false)};
const paintNew=html=>{if(html===dt.html)return;dt.html=html;paint($('clue'),html)};
const right=i=>[].concat(dt.yes).includes(i);
const quizView=()=>{if(dt.kind==='guess')return guessView();const {L,show,add,kind}=dt,end=dt.st==='end',ear=clipsOk||hebrew(),cl=i=>'big'+(end&&right(i)?' yes':''),off=end?'disabled':'',at=end&&add?right(dt.pick)?dt.pick:dt.yes[0]:-1;
  const strip=!show||end&&add?'':`<div class="has">${show.map(p=>`<span>${pic(p)}${esc(p.n)}</span>`).join('')}${add?'':end?`<span>${pic(L[dt.yes[0]][0])}${esc(L[dt.yes[0]][0].n)}</span>`:'<span><i aria-hidden="true">?</i></span>'}</div>`;
  const html=`<h2>${end?dt.why:dt.q}</h2>${strip}<div class="quiz ${kind==='teach'?'':'two'+(L.length>2?' three':'')}">${L.map((x,i)=>i===at?`<button id="op-${i}" class="big yes" disabled>${pic(add)}<b>${esc(add.n)}</b><small>במקום ${esc(x[0].n)}</small></button>`:kind!=='teach'?`<button id="op-${i}" data-opt="${i}" class="${cl(i)}" ${off}>${x.length>1?`<span class="mix">${x.map(p=>pic(p)).join('')}</span>`:pic(x[0])}<b>${x.length>1?'':esc(x[0].n)}</b>${x.length>1?`<span class="vh">${x.map(p=>esc(p.n)).join(', ')}</span>`:''}</button>`:`<div class="opt"><button id="op-${i}" data-opt="${i}" class="${cl(i)}" ${off}>${x}</button>${ear&&!end?`<button id="oh-${i}" class="ear" data-ear="${i}" aria-label="להשמיע: ${x}">${ic('hear')}</button>`:''}</div>`).join('')}</div>${end?'<button id="cl-end" class="main ok">יופי!</button>':''}`;
  paintNew(html)};
const quizStart=(k,w)=>{const {T,kind}=w,teach=kind==='teach';dt={...w,why:w.why||T&&T.tip,k:k.id+k.day,st:'ask',say:teach?[w.q,...w.L].join('. '):w.q,see:teach?'תעזרו לי?':w.easy?'העיניים שלי עצומות!':kind==='guess'?'אל תגלו לי!':'מה נראה לכם?'};if(kind==='guess'){dt.g='pick';dt.left=dt.L}cue.clear();if(w.kind==='teach')w.L.forEach((x,i)=>{const id=Voice.clips(x)[0];if(id!=null)cue.set(id,'op-'+i)})};
const quizPick=(k,i)=>{const {T,kind}=dt,ok=right(i),teach=kind==='teach',told=kind==='ask'||teach,ends=dt.ends||(told&&T.go?dt.L.map((x,j)=>right(j)?R.WAY:2):null);cue.clear();dt.pick=i;dt.st='end';if(told){Learn.answer(k,T.id,ok);if(!teach&&dt.L[0].length===1)Riddles.keep(k,dt.L[dt.yes][0].id)}else{Riddles.answer(k,dt,i);Riddles.keep(k,dt.idea)}
  dt.see=ok?teach?'עכשיו הבנתי!':'בדיוק!':teach?'גם אני התבלבלתי!':'בואו נגלה יחד!';dt.say=[dt.see,dt.ends?reach(k,ends[i]):'',ok&&teach?'תודה שהסברתם לי!':dt.why].filter(Boolean).join(' ');save();child();calm='happy';if(noMove.matches)return ok&&jingle(4);
  if(!ends){if(ok){jingle(4);doing('jump',2600,()=>doing(''));pet(true)}return}
  const end=ends[i];lie(0,0);void $('land').offsetWidth;lie(end,ok?2200:1500);doing('run',ok?2200:1500,()=>{jingle(end);doing(ok?'jump':'hungry',2600,()=>{doing('');lie(at,900)})});pet(true)};   // the pet shows what the answer does to its morning
const clueView=k=>{if(dt.kind)return quizView();const c=dt.c,ask=dt.st==='ask',lab=dt.st==='end'&&R.level(k)>2&&dt.L.some(w=>c[w].lab);
  const html=`<h2>${ask?c.q:dt.st==='look'?'מה רואים מקרוב?':c.find}</h2><div class="spy" id="spy">${dt.L.map((w,i)=>`<button id="cl-${w}" data-spot="${w}" class="${dt.pick===w?'mine':''}"><img src="${c[w].pic}.webp" alt="" width="240" height="240"><b>${ask&&c.hide?c.hide[i]:c[w].n}</b></button>`).join('')}${ask?'':`<div id="lens" aria-hidden="true"><i>${dt.L.map(w=>`<img src="clue/${c[w].z}.webp" alt="" data-w="${w}" width="320" height="320">`).join('')}</i></div>`}</div>
  ${ask?'<p class="hint">לוחצים על מה שנראה לכם. מנחשים, ואז בודקים.</p>':dt.st==='end'?`${R.level(k)>1?`<p class="why">${c.why}</p>`:''}${lab?`<div class="labs">${dt.L.filter(w=>c[w].lab).map(w=>`<p><small>תווית לדוגמה, ${c[w].n}</small>רכיבים: ${c[w].lab}.</p>`).join('')}</div><p class="hint">בתוויות האלה, הרכיב הראשון הוא מה שיש ממנו הכי הרבה.</p>`:''}<p class="hint">אפשר להזיז את הזכוכית ולחפש עוד.</p><button id="cl-end" class="main ok">גילינו!</button>`:''}`;if(html===dt.html)return;dt.html=html;paint($('clue'),html);if(!ask)glass(dt.x,dt.y)};   // drawn again only when it changed, so a child is not interrupted while looking
const clueClick=(b,d,k)=>{
  if(b.id==='sleuth'){const w=Riddles.slot(S,k),c=w&&w.c;if(!w)return child();stopRoad();if(!c)quizStart(k,w);else dt={k:k.id+k.day,c,L:Clues.flip(k,c)?['b','a']:['a','b'],st:'ask',say:c.q,see:'מה נראה לכם?'};child();return scrollTo({top:0,behavior:noMove.matches?'instant':'smooth'})}
  if(b.id==='cl-end'){const q=dt.kind,x=!q&&find(Riddles.ofClue(dt.c));stopRoad();stopClue();say=q?'':'גילינו משהו חדש! '+(x&&R.available(x,S)&&!R.blocked(x,k)?`רוצים ${x.n} בקופסה הבאה?`:'אפשר לחפש את זה גם באמת, במטבח.');return child()}   // from the riddle back to the choice
  if(dt.kind==='guess')return guessClick(b,d,k);
  if(d.ear)return void speak(dt.L[+d.ear]);if(d.opt)return dt.st==='ask'?quizPick(k,+d.opt):undefined;
  if(!d.spot)return;if(dt.st!=='ask')return glass(...spot(d.spot),500);
  dt.pick=d.spot;dt.st='look';dt.see='';dt.say='בואו נבדוק בזכוכית המגדלת!';[dt.x,dt.y]=spot('b');Clues.solve(k,dt.c);Learn.meet(k,dt.c.t);Riddles.keep(k,Riddles.ofClue(dt.c));save();child();
  const me=dt,show=()=>{if(dt!==me)return;const ok=dt.pick==='a',c=dt.c;dt.st='end';dt.see=ok?'בדיוק!':'איזו הפתעה!';dt.say=`${ok?'בדיוק!':'איזו הפתעה!'} ${c.find}${R.level(k)>1?' '+c.why:''}`;if($('kid').hidden)return;child();jingle(ok?4:3)};
  if(noMove.matches){[dt.x,dt.y]=spot('a');return show()}
  me.t=setTimeout(()=>{if(dt!==me)return;glass(...spot('a'),900);me.t=setTimeout(show,2000)},2000)};
{const el=$('clue');let on=null;const move=e=>{const r=$('spy').getBoundingClientRect();glass((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100)};
el.addEventListener('pointerdown',e=>{if(!dt||dt.kind||dt.st!=='end'||!e.isPrimary||!e.target.closest('#spy'))return;on={x:e.clientX,y:e.clientY,go:false}});
addEventListener('pointermove',e=>{if(!on||!dt||!$('spy'))return;if(!on.go&&Math.hypot(e.clientX-on.x,e.clientY-on.y)<6)return;on.go=true;move(e)});
for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>{const o=on;if(o&&o.go)setTimeout(()=>{if(on===o)on=null},0);else on=null});
el.addEventListener('click',e=>{if(on&&on.go&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true)}
// the children's screens wear the colour of the pet, the parents' stay plain
const dress=()=>{const r=document.documentElement,k=kid(),c=$('kid').hidden?'':COL[k.c]?k.c:'berry';if((r.dataset.fur||'')===c)return;if(c)r.dataset.fur=c;else delete r.dataset.fur;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.body).backgroundColor};
const pet=still=>{const k=kid();dress();window.petState={mood,fur:(COL[k.c]||COL.berry).slice(1),acc:k.a};if(window.petChanged)petChanged();
  const t=(line||(mood==='tired'&&Learn.small(k)?'עוזרים לי למלא קופסה?':LINE[mood])).replace(/\{(.*?)\|(.*?)\}/g,(_,m,f)=>k.g==='f'?f:m);$('say').innerHTML=k.n?`<span class="xl">${esc(k.n)}: </span>`:'';$('say').append(dt&&dt.see||t);if(dt&&dt.see){const v=document.createElement('span');v.className='vh';v.textContent=' '+t.replace(dt.see,'').trim();$('say').append(v)}now=t;$('hear').hidden=!clipsOk&&!hebrew();if(still)spoken=t;if(R.speaks(k)&&t!==spoken&&!$('kid').hidden){spoken=t;if(touched)speak(t)}};
const done=()=>{const f=R.match(kid()).filter(c=>!kid().found.includes(c.n));if(!f.length)return;kid().found.push(...f.map(c=>c.n));say=`גיליתם שילוב: ${f[0].n}!`};
/* touching the pet: rubbing tickles it, a tap throws it up. Only a pet that is not hungry feels like playing. */
let giggle=0,under='';   // under: what the pet was doing before the tickle
const sound=notes=>{if(!audio||!R.speaks(kid()))return;try{const t=audio.currentTime+.01;for(const [f,to,at,len,type,vol] of notes){const o=audio.createOscillator(),g=audio.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(to,t+at+len);g.gain.setValueAtTime(.0001,t+at);g.gain.exponentialRampToValueAtTime(vol||.09,t+at+.012);g.gain.exponentialRampToValueAtTime(.0001,t+at+len);o.connect(g).connect(audio.destination);o.start(t+at);o.stop(t+at+len+.02);playing.push(o)}}catch(e){}};
const beat=()=>{const N=[];for(let i=0;i<8;i++){const a=1.9+i*.667;N.push([130,46,a,.2,'sine',.2],[130,46,a+.42,.15,'sine',.12],[2400,1700,a+.333,.06,'triangle',.05]);if(i%2)N.push([330,392,a+.5,.12,'triangle',.05])}sound(N)};
window.petTouch=(how,first)=>{if($('kid').hidden||mk||shop||wk||act==='run'||act==='back')return false;stopRoad();touched=true;wake();const own=fed===2&&!feast;
  if(!fed){if(how==='tap'){spoken='';pet()}return false}
  if(how==='tap'&&own){clearTimeout(giggle);const was=mood;mood='bounce';line='';say='';if(was!=='bounce'){$('fun').querySelectorAll('[aria-pressed=true]').forEach(x=>x.setAttribute('aria-pressed',false));pet()}if(window.petHop?petHop():true)sound([[240,620,0,.22,'triangle',.12]]);return true}
  if(feast)return false;
  if(mood!=='tickle'){const was=under=mood,had=line;mood='tickle';line='';pet();first=true;giggle=0;window.petTouch.back=()=>{if(mood!=='tickle')return;mood=was;line=had;pet(true)}}
  if(first)sound([0,1,2,3,4].map(i=>[900+i*90,1250+i*70,.0+i*.13,.09,'triangle',.05]));
  clearTimeout(giggle);giggle=setTimeout(window.petTouch.back,1900);return true};
let dance=0;
const party4=t=>{feast=1;say=t;clearInterval(dance);dance=setInterval(()=>{if(++feast>4){clearInterval(dance);feast=0;say=''}else party++;if(!$('kid').hidden)child()},3600)};
const endParty=()=>{clearInterval(dance);feast=0;say=''};
// the next compartment to visit, onwards from this one. A vegetable or a fruit is enough: with one of them in the box the other is a choice, and the way goes on to the water.
const WAYS=['grain','prot','veg','fruit','water'];
const after=k=>{const i=WAYS.indexOf(slot);return [...WAYS.slice(i+1),...WAYS.slice(0,Math.max(0,i))].find(s=>s==='water'?!k.box.water:!R.holds(S,k,s)&&!(['veg','fruit'].includes(s)&&R.hasFresh(S,k))&&R.offers(S,k,s).length)};
const next=()=>{const n=after(kid());if(n)slot=n};
/* dragging: from the shelf into the box, or out of the box to take it away. A plain tap still works, also from a keyboard. */
let drag=null,justDragged=false,later2=0;
const zone=()=>$(mk?'board':shop?'cart':'tray');
const over=(e,pad)=>{const r=zone().getBoundingClientRect();return e.clientX>r.left-pad&&e.clientX<r.right+pad&&e.clientY>r.top-pad&&e.clientY<r.bottom+pad};
const endDrag=()=>{if(drag){clearTimeout(drag.hold);if(drag.ghost)drag.ghost.remove()}document.querySelectorAll('.aim,.lifted,.held').forEach(x=>x.classList.remove('aim','lifted','held'));drag=null};
addEventListener('touchmove',e=>{if(drag&&drag.armed&&drag.can&&e.cancelable)e.preventDefault()},{passive:false});
for(const side of [$('boxside'),$('shop'),$('make')]){
side.addEventListener('pointerdown',e=>{justDragged=false;const b=e.target.closest('button');if(!b||b.disabled||e.button||!e.isPrimary)return;endDrag();const it=e.target.closest('[data-i]');drag={id:b.id,p:e.pointerId,item:it&&it.dataset.i,it,armed:e.pointerType!=='touch'||!b.closest('.pick')||b.parentNode.scrollHeight<=b.parentNode.clientHeight+2,x:e.clientX,y:e.clientY,out:!b.closest('.pick'),can:b.matches('#pick button,#shelf button,#fills button,#tray .full,#cart button,#bd'),b};b.addEventListener('touchend',ev=>{if(justDragged&&ev.cancelable)ev.preventDefault()},{once:true});if(!drag.armed){const me=drag;me.hold=setTimeout(()=>{if(drag===me&&!me.moved){me.armed=true;b.classList.add('held')}},180)}});
side.addEventListener('dragstart',e=>e.preventDefault());
side.addEventListener('click',e=>{if(justDragged&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true);
}
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.p)return;
  if(!drag.ghost){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;if(!drag.can||!drag.armed){drag.moved=true;return}const g=drag.ghost=document.createElement('div');g.className='ghost';g.append((drag.b.id==='bd'?[...drag.b.querySelectorAll('.pk')].pop()||drag.b.querySelector('.art').lastElementChild:drag.it?drag.it.firstElementChild:drag.b.querySelector('.art')||drag.b.querySelector('img,.txt,span')||drag.b).cloneNode(true));document.body.append(g);drag.b.classList.add('lifted');
    const to=$(mk?'board':shop?'cart':'tray'),at=to.getBoundingClientRect();if(at.top<0||at.bottom>innerHeight)to.scrollIntoView({block:at.top<0?'start':'end',behavior:'instant'})}
  drag.ghost.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-60%)`;(mk?$('board'):shop?$('cart'):$('s-'+slot)).classList.toggle('aim',!drag.out&&over(e,24))});
addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.p)return;const {id,out,ghost,moved,item}=drag;endDrag();if(!ghost&&(moved||e.pointerType==='mouse'))return;const b=$(id);   // the browser can swallow a quick tap after a drag, so touch taps are handled here
  clearTimeout(later2);later2=setTimeout(()=>justDragged=false,400);if(!b)return;if(!ghost){justDragged=false;b.click();justDragged=true;return}justDragged=true;
  if(out){if(over(e,10))return;if(shop||mk){justDragged=false;b.click();justDragged=true}else{const k=kid(),s=b.dataset.s;if(item)R.put(S,k,s,item);else{delete k.box[s];if(s==='grain')k.dish=null}slot=s;say='';hush();save();child()}}else if(over(e,24)&&b.getAttribute('aria-pressed')!=='true'){justDragged=false;b.click();justDragged=true}});
addEventListener('pointercancel',e=>{if(drag&&e.pointerId===drag.p)endDrag()});
$('kid').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,k=kid();
  touched=true;wake();if(b.id==='toParent'){hush();stopMake();stopRoad();return enter()}
  if(b.id==='hear')return void speak(now);
  if(b.classList.contains('rnd')&&!known.includes(b.id)){known.push(b.id);try{localStorage.setItem('buddyseen',JSON.stringify(known))}catch(e){}}
  if(b.id==='seek'){seek=!(seek||kq);kq='';say='';child();return seek?$('kq-p').focus():undefined}
  if(b.id==='go-stock'){hush();stopMake();tab='stock';return enter()}
  if(d.fun)return void petTouch(d.fun==='hop'?'tap':'rub',true);
  if(feast)endParty();
  if(b.id==='tg-say'){speak(line);return}
  if(b.id==='tg-ok'){tgOk=true;if(!k.did.includes(tg))k.did.push(tg);save();child();$('tg-x').focus({preventScroll:true});return}
  if(d.tg||b.id==='tg-x'){tg=d.tg||'';tgOk=false;say='';child();$(tg?'tg-ok':'m-box').focus({preventScroll:true});if(tg)$('stage').scrollIntoView({block:'start',behavior:'smooth'});return}
  if(d.mode||d.who)tg='';
  if(d.ask==null)say='';kq='';if(d.s||d.mode||d.who)seek=false;const f=document.activeElement;if(f&&f.classList.contains('kq'))f.blur();
  if(b.id==='sleuth'||b.closest('#clue')&&dt)return clueClick(b,d,k);
  if(d.ev||'evback' in d){const day=evAsk(k);if(!day)return child();if(d.ev){if(!(day.includes('.')?Weekend:Evening).pick(S,day,d.ev,k.id))return;evDone=day;say=`${Evening.find(S,d.ev).n}! בחירה טעימה!`;sound([[330,520,0,.14,'triangle',.1],[520,780,.13,.2,'triangle',.1]])}else{(day.includes('.')?S.meal:S.eve)[day]={opts:evGet(day).opts};evDone='';say='חזרנו אחורה!'}save();return child()}
  if('undo' in d&&wk){const o=wpast.pop();if(o){const p=JSON.parse(o);k.plan=p.plan;S.req=[...S.req.filter(q=>q.k!==k.id),...p.req];wd=p.d;wp=p.p;say='חזרנו אחורה!'}save();return child()}
  if(wk&&b.closest('#week')&&weekClick(b,d,k))return;
  if('undo' in d){goBack(k);save();return child()}
  if(mk&&b.closest('#make'))return makeClick(b,d,k);
  if(b.id==='mk-open'&&slot==='prot'){crispStart();return child()}
  if(b.id==='mk-open'){mk={d:k.dish?{...k.dish,in:[...k.dish.in]}:{base:k.box.grain,t:null,in:[]},st:k.dish?'fill':'kind'};say=k.dish?'מה נשים בפנים?':'מה מכינים?';return child()}
  if(d.mode){shop=d.mode==='shop';wk=d.mode==='week'||d.mode==='eve'&&'eve';evDone='';if(wk==='eve')evCue();else cue.clear();if(wk===true){const D=Week.days(S,k);wd=D.find(x=>!Week.full(k,x))||D[0]||'';wp=nextPart(k,wd)||'grain'}play=d.mode==='play';if(play)scrollTo(0,0);if(!shop&&!Object.keys(k.box).length)slot='grain';if(shop){child();const a=$('aisles').querySelector('[aria-pressed=true]');if(a)a.scrollIntoView({block:'nearest',inline:'center'});return}}
  else if(d.aisle){aisle=+d.aisle;const x=$('aisles').scrollLeft;child();$('aisles').scrollLeft=x;return}
  else if(d.ask){const x=shop&&$('aisles').scrollLeft,y=shop&&$('shelf').scrollTop,p=find(d.ask),v=R.ask(S,k,d.ask,Date.now());say={on:`${p.n}! רשמתי לבקש.`,off:'טוב, הורדתי.',full:`כבר ביקשנו ${S.cap===1?'דבר אחד':S.cap+' דברים'}. אפשר להוריד אחד ולהחליף.`,fixed:'זה כבר ברשימת הקניות!'}[v]||'';save();child();if(shop){$('aisles').scrollLeft=x;$('shelf').scrollTop=y}return}
  else if(d.taste){marks[d.taste]=((marks[d.taste]||0)+1)%3;say=marks[d.taste]?find(d.taste).n+', '+HOW[marks[d.taste]]:''}
  else if(d.hun){hun=hun===+d.hun?0:+d.hun;say=hun?'תודה שסיפרתם לי! הבטן שלנו יודעת לספר.':''}
  else if(b.id==='tskip'){k.last=null;marks={};hun=0}
  else if(b.id==='tdone'){const H=hun;hun=0;if(H)k.hun={day:k.last.day,at:H};const any=Object.values(marks).some(Boolean),old=Object.keys(marks).filter(id=>marks[id]&&Riddles.bite(k,find(id))),now=old.find(id=>marks[id]===2),first=R.taste(k,marks);marks={};save();if(any){const fresh=first.map(find).find(p=>p.slot==='veg'||p.slot==='fruit');party4(fresh?`טעם חדש: ${fresh.n}! בואו נחגוג!`:now?`${find(now).n}: עכשיו זה טעים לכם! בואו נחגוג!`:old.length?'כל ביס עוזר להכיר את הטעם! בואו נחגוג!':'איזה כיף שטעמתם! בואו נחגוג!')}else if(!H)say='בסדר גמור. ננסה שוב בפעם אחרת.'}
  else if(d.combo||d.own){const c=d.combo?R.combos(S,k)[+d.combo]:k.own[+d.own];if(c&&R.fits(S,k,c.box,c.dish)){k.dish=c.dish?{...c.dish,in:[...c.dish.in]}:null;k.box={...JSON.parse(JSON.stringify(c.box)),...(k.box.water?{water:true}:{})};mood='';slot=k.box.water?'grain':'water';done()}}
  else if(b.id==='rnew')naming=true;else if(b.id==='rwipe')wipe=!wipe;
  else if(b.id==='rsave'){const n=$('rn').value.trim();if(!n)return $('rn').focus();const {water,...box}=k.box;k.own=k.own.filter(o=>o.n!==n);k.own.push({n,box:JSON.parse(JSON.stringify(box)),...(k.dish?{dish:{...k.dish,in:[...k.dish.in]}}:{})});naming=false;say=`${n}! שמרתי את המתכון.`}
  else if(d.rdel){k.own.splice(+d.rdel,1)}
  else if(d.who){evDone='';stopRoad();stopMake();S.cur=+d.who;marks={};hun=0;naming=wipe=false;shop=play=wk=false;slot='grain';mood='tired'}
  else if(d.s){slot=d.s;if(slot!=='water'&&slot!=='grain'&&R.inside(k.box,slot).length>=R.room(k,slot))say=SWAP;if(d.s==='water')k.box.water?delete k.box.water:k.box.water=true}
  else if('water' in d)k.box.water?delete k.box.water:k.box.water=true;
  else if(b.id==='wuse'){const {yes,no}=Week.pack(S,k);if(yes.length){slot=no.length?no[0].slot:'grain';if(no.length){const T=R.road(S,k);told=T.at+T.more/2}say=`מה שתכננתם כבר בקופסה!${no.length?` ${and(no)}: בפעם אחרת. נבחר משהו אחר.`:' אפשר עוד להוסיף ולהחליף.'}`;done()}}
  else if(b.id==='nx'){next();if(R.level(k)===1)say=step(k)}
  else if(d.f){const p=find(d.f),y=$('pick').scrollTop;if(!R.takes(slot,p))slot=p.slot;const twin=R.inside(k.box,slot).includes(d.f)?'':R.rival(k,slot,d.f);if(twin){say=SAME(twin);child();$('pick').scrollTop=y;return}
    if(d.f===CRISP&&!R.inside(k.box,'prot').includes(CRISP)){crispStart();return child()}
    if(slot==='grain'&&k.dish&&d.f!==k.box.grain&&R.rebread(S,k,k.dish,d.f)){say=moved(d.f);done();save();child();$('pick').scrollTop=y;return}   // the sandwich moves to the new bread
    const v=R.put(S,k,slot,d.f);if(slot==='grain'){k.dish=null;if(v==='on'&&R.dishes(S,d.f).length){mk={d:{base:d.f,t:null,in:[]},st:'kind'};say=`${p.n}! מה מכינים?`;save();return child()}if(v==='on'){next();if(R.level(k)===1)say=`${p.n}! ${step(k)}`}done()}
    else{say={on:`${p.n}! ${R.isSweet(p)?SWEET(k):(Riddles.bite(k,p)?'מספיק ביס קטן. ':Learn.sense(k,p)?Learn.sense(k,p)+'! ':'')+(R.more(S,k,slot)?'עוד משהו?':FULL)}`,swap:`${p.n}! החלפנו, כדי לגוון.`,same:SAME(R.rival(k,slot,d.f)),off:'טוב, הורדתי.',full:SWAP}[v]||'';if(v==='on'||v==='swap'){done();if(R.isSweet(p))Learn.meet(k,'sweet')}save();child();$('pick').scrollTop=y;return}}
  else if(d.g){k.g=d.g;k.c=d.g==='m'?'sky':'berry';k.a=d.g==='m'?'cap':'flower'}
  else if(d.c)k.c=d.c;else if(d.b)k.b=d.b;else if(d.play)mood=d.play;else if(d.a)k.a=d.a;
  else if(b.id==='clear'){k.dish=null;k.box={};slot='grain'}
  else if(b.id==='surprise'){k.dish=null;k.box={};for(const s of ['grain','prot','veg','fruit']){const all=R.offers(S,k,s).filter(p=>p.slot===s&&p.id!==CRISP&&p.id!==R.SOME),whole=all.filter(p=>!R.plain(p)),o=whole.length?whole:all;if(o.length)R.put(S,k,s,o[Math.random()*o.length|0].id)}k.box.water=true;mood='';done()}
  else if(b.id==='done'){k.done=!k.done;if(k.done){save();child();film(k,R.road(S,k));return void scrollTo({top:0,behavior:noMove.matches?'instant':'smooth'})}stopRoad()}
  else if(d.whole){k.box.grain=d.whole;if(k.dish)k.dish.base=d.whole;say=find(d.whole).n+'!'}
  save();child();
  if(d.play){stopRoad();mood=d.play;line='';pet()}if(d.play==='hiphop')beat()});
$('kid').addEventListener('input',e=>{const t=e.target;if(!t.classList.contains('kq'))return;kq=t.value;const k=kid(),el=$({'kq-p':'pick','kq-f':'fills','kq-s':'shelf','kq-w':'wpick'}[t.id]);el.innerHTML={'kq-p':pickList,'kq-f':fillList,'kq-s':shelfList,'kq-w':weekList}[t.id](k);el.scrollTop=0});
// typing: the results stay above the keyboard
$('kid').addEventListener('focusin',e=>{if(e.target.classList.contains('kq')&&matchMedia('(pointer:coarse)').matches)setTimeout(()=>e.target.scrollIntoView({block:'start'}),250)});
$('kid').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('kq'))e.target.blur()});
for(const [id,n] of [['hear','hear'],['surprise','lucky'],['clear','clear']])$(id).innerHTML=ic(n)+`<span>${$(id).textContent||'להשמיע שוב'}</span>`;
$('nm').oninput=()=>{kid().n=$('nm').value.trim();save();pet()};

/* ---------- parent gate: keeps small hands out, it is not data security ---------- */
let unlocked=false,tries=0,waitTo=0,sum=null,hiddenAt=0,tab='prep';
// how tall the names and the title are, so that what the pet says starts below them
{const t=document.querySelector('#kid .top');new ResizeObserver(()=>$('kid').style.setProperty('--head',t.offsetHeight+'px')).observe(t)}
const show=p=>{$('kid').hidden=p;$('parent').hidden=!p;dress();scrollTo(0,0)};
const enter=()=>{forget();show(true);unlocked?draw():gate()};
const leave=()=>{evDone='';eform='';esel=null;oops=null;if(unlocked&&tab==='stock'&&!S.ready){S.ready=true;save()}tab='prep';opened=[];kidAt=0;stopMake();unlocked=false;synMsg='';endParty();naming=wipe=false;shop=play=wk=false;say='';sum=null;tg=rec=redit=rq='';stopClue();show(false);child()};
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
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();rest()}else if(unlocked&&Date.now()-hiddenAt>120000)leave();else if($('parent').hidden)child()});

/* ---------- parent panels ---------- */
const TABS={prep:'בוקר',eve:'ארוחות',shop:'קניות',stock:'מלאי',set:'הגדרות'},TITLE={eve:()=>eday==='wk'?'שישי ושבת':'ארוחות ערב',prep:()=>`מה להכין ליום ${DAY[R.target(S,new Date()).getDay()]}`,shop:()=>'קניות',stock:()=>'מה יש בבית',kids:()=>'הילדים',set:()=>'הגדרות'};
let q='',filt='all',cat=0,info='';   // info: the product whose details are open
let sure=-1;
// a line with a picture, a name and what is chosen now; a tap opens the choices and the explanation under it
let opened=[],kidAt=0;
const rowIn=(i,t,v='')=>`<em>${ic(i)}</em><span>${t}</span>${v?`<i>${v}</i>`:''}`;
const fold=(id,i,t,v,html)=>{const on=opened.includes(id);return `<div class="rwb"><h3><button id="rw-${id}" class="rw" data-row="${id}" aria-expanded="${on}">${rowIn(i,t,v)}<u></u></button></h3>${on?`<div class="open">${html}</div>`:''}</div>`};
const group=(t,...L)=>`<section><h2 class="gt">${t}</h2><div class="grp">${L.join('')}</div></section>`;
const names=id=>S.req.filter(q=>q.id===id&&(q.st==='new'||q.st==='ok')).map(q=>S.kids.find(k=>k.id===q.k)).filter(Boolean).map(k=>k.n||'דמות');
const panel=()=>{oopsBar();R.tidy(S,Date.now());$('gate').hidden=true;$('panel').hidden=false;$('ptl').textContent=TITLE[tab]();$('toKid').innerHTML=face(kid())+'לילדים';paint($('tabs'),Object.keys(TABS).map(t=>btn('t-'+t,ic(t==='shop'?'cart':t==='eve'?'moon':t)+TABS[t]+((n=>t==='shop'&&n?` <i><span class="sr">בקשות חדשות: </span>${n}</i>`:'')(new Set(S.req.filter(q=>q.st==='new').map(q=>q.id)).size)),t===(tab==='kids'?'set':tab),`data-tab="${t}"`)).join(''));paint($('view'),(canSave?'':'<p class="warn">הדפדפן לא מאפשר לשמור. השינויים יימחקו בסגירת הדף.</p>')+VIEW[tab]())};
const prepText=()=>S.kids.map((k,i)=>{const L=lines(k);return `${k.n||'ילד '+(i+1)}: ${L.length?L.map(l=>l.n+(l.note?` (${l.note})`:'')).join(', '):'עוד לא נבחר'}`}).join('\n');
const lines=k=>k.day!==R.ymd(R.target(S,new Date()))?[]:Object.keys(SL).filter(s=>k.box[s]).flatMap(s=>(s==='water'?[1]:R.inside(k.box,s)).flatMap(id=>{const D=k.dish&&k.box.grain===k.dish.base&&k.dish;if(s==='grain'&&D){const X=R.DISH[D.t],one=(i,pre)=>{const p=find(i);return p?{n:pre+p.n,note:[Prep.lean(S,k,p.id),p.note].filter(Boolean).join('. '),bad:R.blocked(p,k)||(R.available(p,S)?'':'כבר לא במלאי')}:{n:pre+i,note:'',bad:'הוסר מהרשימה'}};const g=one(D.base,R.dishName(D)+' על ');return [{...g,note:[X.hot?'להכין בבוקר בטוסטר או בתנור, ולארוז אחרי שהתקרר קצת':'',g.note].filter(Boolean).join('. ')},...D.in.map(id=>one(id,'בפנים: '))]}
  const pre=D&&s!=='water'?'בצד: ':'';if(s==='water')return {n:'בקבוק מים',note:''};const p=find(id);if(!p)return {n:id,note:'',bad:'הוסר מהרשימה'};
  return {n:pre+p.n,note:[Prep.taste(k,p),id===CRISP?Prep.slices(S,k):Prep.lean(S,k,id),p.note].filter(Boolean).join('. '),bad:R.blocked(p,k)||(R.available(p,S)?'':'כבר לא במלאי')}}));
// Every product that is not at home, for the shopping list
let sq='',sopen=false;
const buyList=()=>R.seek(R.all(S).filter(p=>!p.from&&p.id!=='מים'&&p.id!=='מים עם נענע או לימון'&&state(p)==='out'),sq,true).map(p=>`<button data-more="${esc(p.id)}" aria-pressed="${R.coming(S,p.id)}">${pic(p)}<span>${esc(p.n)}</span></button>`).join('')||'<p>לא מצאנו מוצר שמתחיל כך, או שהוא כבר בבית.</p>';
// what the game knows about a child's understanding, without grades and without comparing children
const STEPS=['מתחילים להכיר','כבר פגשו, ועכשיו הדמות שואלת','עונים נכון, ועכשיו מסבירים לדמות','מסבירים לבד'];
const picks=k=>{const day=d=>R.gap(k.day,d),part=(a,b)=>Object.entries(k.hist).filter(([d])=>day(d)>=a&&day(d)<b).map(x=>x[1]),row=(t,L)=>L.length?`<li>${t}: ${L.length===1?'קופסה אחת':L.length+' קופסאות'}. דגן מלא ב־${L.filter(x=>x.includes('w')).length}, חלבון ב־${L.filter(x=>x.includes('p')).length}, ירק או פרי ב־${L.filter(x=>x.includes('f')).length}.</li>`:'';
  const now=part(0,29),was=part(29,R.HIST);return now.length||was.length?`<p class="lbl" style="margin-top:14px">מה נבחר לקופסה</p><ul>${row('ב־4 השבועות האחרונים',now)}${row('ב־4 השבועות שלפני כן',was)}</ul>`:''};
const know=k=>{const r=Learn.report(k),any=r.by.some(L=>L.length);return `<details class="rwd"><summary class="rw">${rowIn('ask','מה כבר מובן')}<u></u></summary><div class="open">${any?`${[3,2,1,0].filter(s=>r.by[s].length).map(s=>`<p class="lbl" style="margin-top:10px">${STEPS[s]}</p><ul>${r.by[s].map(t=>`<li>${t.name}</li>`).join('')}</ul>`).join('')}${r.none.length?`<p>עוד לא פגשו: ${r.none.map(t=>t.name).join(', ')}.</p>`:''}<p><b>רעיון לבית:</b> ${r.home}</p>`:'<p>עוד מוקדם לדעת. זה יתמלא לאט, אחרי כמה ימים של בחירה.</p>'}${picks(k)}<p>לפי התשובות במשחק בלבד. זה לא מבחן, ולא מראה מה אוכלים בפועל.</p></div></details>`};
// what a child planned for the days ahead, for the kitchen and for the shopping
const PLANNED={new:'ביקשו לקנות',ok:'ברשימת הקניות',no:'לא הפעם',out:'לא בבית'};
const plans=k=>{const L=Week.grown(k)?Week.days(S,k).map(d=>[d,Week.PARTS.map(x=>Week.entry(k,d)[x]).filter(Boolean)]).filter(x=>x[1].length):[];return L.length?`<p class="lbl" style="margin-top:14px">התכנון לימים הבאים</p><ul>${L.map(([d,P])=>`<li><b>יום ${dayOf(d)}:</b> ${P.map(id=>{const h=PLANNED[Week.state(S,k,id)];return esc(find(id).n)+(h?` (${h})`:'')}).join(', ')}</li>`).join('')}</ul><p>זה רעיון ולא קופסה סגורה. ביום עצמו אפשר להחליף.</p>`:''};
const forDays=id=>S.kids.filter(Week.grown).flatMap(k=>[k.day,...Week.days(S,k)].filter(d=>Week.PARTS.some(x=>Week.entry(k,d)[x]===id)).map(d=>`יום ${dayOf(d)}`+(S.kids.length>1?` (${esc(k.n||'דמות')})`:''))).join(', ');
/* what to make, in pictures (prep.js). A tap marks something as ready, and a block that is all ready folds. The marks stay on this phone, for one day. */
let did=read('buddyprep')||{};
const PIN=()=>{const day=R.ymd(R.target(S,new Date()));if(did.day!==day||!Array.isArray(did.done)||!Array.isArray(did.open))did={day,done:[],open:[]};return did};
const keepPrep=()=>{try{localStorage.setItem('buddyprep',JSON.stringify(did))}catch(e){}};
const nameOf=k=>k.n||'ילד '+(S.kids.indexOf(k)+1);
const WHERE=d=>d.t==='pizza'?'על הפיצה':'בתוך '+(d.t==='toast'?'הטוסט':d.t==='pita'?'הפיתה':d.t==='wrap'?d.base==='לאפה'?'הלאפה':'הטורטייה':/^לחמנייה/.test(d.base)?'הלחמנייה':'הכריך');
const OKV='<span class="v" aria-hidden="true">✓</span>',hit=(x,c,h)=>{const on=PIN().done.includes(x.key);return `<button id="pp-${esc(x.key)}" data-prep="${esc(x.key)}" class="${c} ${on?'rdy':''}" aria-pressed="${on}">${on?OKV:''}${h}</button>`};
const prepItem=x=>hit(x,'it',x.water?pic(null,true)+'<span>מים</span>':x.made?`${art(x.made)}<span>${R.dishName(x.made)}</span>`:`${pic(x.p)}<span>${esc(x.p.n)}</span>${x.bad?`<small class="warn">${esc(x.bad)}. צריך לבחור משהו אחר.</small>`:x.sub?`<small>${x.sub}</small>`:''}`);
const inBlock=(d,base,L)=>`<div class="in"><h3>${WHERE(d)}</h3><div class="bs">${art(d,true)}${esc(base.p.n)}${base.bad?`<small class="warn">${esc(base.bad)}. צריך לבחור משהו אחר.</small>`:''}</div><div class="g g2">${L.map(prepItem).join('')}</div>${R.DISH[d.t].hot?'<p>לחמם בטוסטר או בתנור, ולארוז אחרי שהתקרר קצת.</p>':''}</div>`;
const block=(id,head,all,html,cls='')=>{const full=all.length>0&&all.every(k=>PIN().done.includes(k)),open=!full||did.open.includes(id);
  return `<section class="bl ${cls} ${open?'':'shutb'}" id="bk-${id}">${full?`<h2><button id="fd-${id}" class="fold" data-fold="${id}" aria-expanded="${open}"><span>${head}</span><i>מוכן</i>${OKV}</button></h2>`:`<h2>${head}</h2>`}${open?html:''}</section>`};
const prepView=()=>{PIN();const P=Prep.plan(S),A=Prep.keys.all(P),every=[...A,...P.kids.flatMap(Prep.keys.kid)],kids=L=>`<span class="kd">${L.map(({k,sub})=>`<span class="chip">${face(k)}${esc(nameOf(k))}${sub?`<b>${sub}</b>`:''}</span>`).join('')}</span>`;
  return `<div class="mt"><button id="cp" data-copy="prep">העתקה לשליחה</button>${wakeBtn('wk1')}</div><textarea id="out" rows="5" hidden aria-label="טקסט להעתקה" style="margin-bottom:10px"></textarea>${wakeSays()}${synRow()}
  ${every.length&&every.every(k=>did.done.includes(k))?'<p class="allok" role="status">הכול מוכן. יום טוב!</p>':''}
  ${A.length?block('all','להכין פעם אחת',A,`${P.dishes.map(d=>`<div class="sd"><div class="sdh"><span class="x" dir="ltr">×${d.kids.length}</span><b>אותו ${d.dish.t==='pizza'||d.dish.t==='pita'||d.dish.t==='wrap'?'דבר':'כריך'}</b>${kids(d.kids.map(k=>({k})))}</div>${inBlock(d.dish,d.base,d.inside)}</div>`).join('')}${P.items.length?`<div class="tw">${P.items.map(x=>hit(x,'ti',`<span class="x" dir="ltr">×${x.kids.length}</span>${pic(x.p)}<b>${esc(x.p.n)}</b>${x.todo?`<small>${x.todo}</small>`:''}${kids(x.kids)}`)).join('')}</div>`:''}`,'soft'):''}
  <div class="cols">${P.kids.map(b=>{const k=b.k,pl=plans(k),more=`${HUN(k)?`<p>${k.hun.at===R.WAY?'בפעם הקודמת הכוח הספיק עד הצהריים':'בפעם הקודמת הרעב הגיע '+WHEN[k.hun.at]}, לפי מה שסיפרו.</p>`:''}${b.more.length?`<ul>${b.more.map(([n,t])=>`<li><b>${esc(n)}:</b> ${esc(t)}</li>`).join('')}</ul>`:''}${pl}`,
    foot=`<div class="foot">${more?`<details id="md${b.i}"><summary>עוד פרטים</summary>${more}</details>`:''}${k.done&&!b.none?`<button id="re${b.i}" class="re" data-reopen="${b.i}">לפתוח לבחירה מחדש</button>`:''}</div>`;
    if(b.none)return `<section class="bl"><h2>${face(k)}${esc(nameOf(k))}</h2><p style="margin:8px 0 0">עוד לא נבחר כלום.</p>${foot}</section>`;
    return block('k'+b.i,face(k)+esc(nameOf(k)),Prep.keys.kid(b),`${k.done?'':'<p style="margin:8px 0 0">עדיין באמצע הבחירה.</p>'}${b.dish?inBlock(b.dish,b.base,b.inside):''}${b.side.length?`<div class="out"><h3>${b.dish||b.side.some(x=>x.made)?'בצד, בקופסה':'בקופסה'}</h3><div class="g g4">${b.side.map(prepItem).join('')}</div></div>`:''}${b.care.length?`<ul class="care">${b.care.map(([n,t])=>`<li><b>${esc(n)}:</b> ${esc(t)}</li>`).join('')}</ul>`:''}${foot}`)}).join('')}</div>${S.cook.length?`<div class="grp" style="margin-top:12px"><button id="hm" class="rw" data-tab="shop">${rowIn('oven','להכין בבית: '+S.cook.map(x=>esc(find(x).n)).join(', '))}<u></u></button></div>`:''}`};
/* The screen stays on while the game is open. Chosen on each phone by itself. The browser lets go whenever the page is hidden, so it is asked again on coming back; a phone that refuses is asked again at the next touch. */
const canWake='wakeLock' in navigator;let wakeOn=read('buddywake')===true,held=null,refused=false,asking=false;
const holdOn=async()=>{if(!canWake||!wakeOn||held||asking||document.hidden)return;asking=true;const was=refused;
  try{const x=await navigator.wakeLock.request('screen');refused=false;if(wakeOn){held=x;x.addEventListener('release',()=>{if(held===x)held=null})}else x.release()}catch(e){refused=!document.hidden}
  asking=false;if(was!==refused){const m=$('wkmsg');if(m)m.textContent=refused?NOWAKE:''}};
const NOWAKE='הטלפון לא מאפשר כרגע, אולי בגלל סוללה חלשה. ננסה שוב בלחיצה הבאה.';
const wakeSays=()=>`<p id="wkmsg" class="wkmsg" role="status">${wakeOn&&refused?NOWAKE:''}</p>`;
const wakeBtn=id=>canWake?`<button id="${id}" class="awake" data-wake role="switch" aria-checked="${wakeOn}"><i></i>המסך נשאר דלוק</button>`:'';
document.addEventListener('visibilitychange',holdOn);addEventListener('pointerup',holdOn,{passive:true});holdOn();
// ingredients, the family's own recipe and who helps. rec: c: open under "to make", r: open in the list of recipes. redit: being edited; what was typed is kept in draft
let rec='',redit='',rq='',rmsg='',draft=null;
// swapping by a tap. draft.sw: what was swapped now, draft.all: in every recipe
const swaps=()=>{const L=draft.x.split('\n').map((n,i)=>({i,c:R.choices(redit,n)})).filter(x=>x.c),D=draft.sw,milk=Object.values(D).some(x=>R.tells([x]).includes('חלב')),I=draft.all?R.impact(S,D):null,p0=find(redit),wg=!!D.flour&&(I?I.whole:(R.PLAIN.has(redit)||p0.mine&&p0.cat===0)&&R.wholeFlour(draft.x.split('\n').filter(x=>x.trim())));return !L.length?'':`<h3>להחליף בלחיצה</h3>${L.map(({i,c})=>`<div class="ig swr" role="group" aria-label="${c.n}">${c.o.map((x,j)=>`<button id="sx${i}-${j}" data-sx="${i}" data-g="${c.g}" data-to="${x}" aria-pressed="${c.now===x}">${x}${x==='חמאה'?'<small>חלבי</small>':''}</button>`).join('')}</div>`).join('')}
  ${Object.keys(D).length?`<div class="seg" role="group" aria-label="איפה להחליף">${btn('sone','רק כאן',!draft.all)}${btn('sall','בכל המתכונים',draft.all)}</div><p class="tn">${milk?I?`עוד ${I.milk} מוצרים יסומנו כחלביים, גם כשקונים אותם מוכנים.${S.kosher?' הם לא יוצעו יחד עם עוף או הודו.':''}${I.kids.length?` חלקם יוסתרו אצל ${I.kids.map(k=>esc(nameOf(k))).join(', ')} בגלל אלרגיה.`:''} `:`המוצר יסומן כחלבי.${S.kosher?' הוא לא יוצע יחד עם עוף או הודו.':''} `:''}${wg?I?`${I.whole>1?`עוד ${I.whole} מוצרים ייספרו`:'עוד מוצר אחד ייספר'} כדגן מלא, גם כשקונים אותם מוכנים. `:'המוצר ייספר כדגן מלא, גם כשקונים אותו מוכן. ':''}הכמויות לא משתנות לבד.</p>`:''}`};
const recipeCard=(p,make)=>{const r=R.recipe(S,p.id);if(redit===p.id)return `<div class="tg"><div id="swp">${swaps()}</div><label class="lbl" for="rx">מצרכים, כל אחד בשורה</label><textarea id="rx" rows="${Math.min(12,Math.max(5,draft.x.split('\n').length+1))}" maxlength="900" autocomplete="off">${esc(draft.x)}</textarea><label class="lbl" for="rt">המתכון שלנו</label><textarea id="rt" rows="7" maxlength="${R.LONG}" autocomplete="off" placeholder="אפשר לכתוב או להדביק כאן">${esc(draft.t)}</textarea>
  <div class="row"><button id="rsave" class="main">שמירה</button><button id="rcancel" class="ed">ביטול</button>${r.mine&&r.base.length?'<button id="rbase" class="ed">המצרכים המקוריים</button>':''}</div><p class="tn" role="status">${rmsg}</p><p class="tn">המשחק מזהה אלרגנים לפי שמות המצרכים, ומסתיר את המוצר מילד שאלרגי. הזיהוי לא מושלם, ולכן תמיד בודקים גם את האריזה.</p></div>`;
  const J=make?Together.jobs(S,p):[],raw=Together.raw(S,p),nuts=R.tells(r.x).includes('אגוזים')&&S.kids.some(k=>k.age<5),no=S.kids.map(k=>[k.n,R.blocked(p,k)]).filter(x=>x[1]);
  return `<div class="tg">${r.x.length?make?`<h3>מה חסר?<small>לחיצה מוסיפה לקניות</small></h3><div class="ig">${r.x.map((n,i)=>{const st=R.needed(S,n);return st==='home'?`<span class="hv">${esc(n)}: יש בבית</span>`:`<button id="nd${i}" class="chp" data-need="${esc(n)}" aria-pressed="${!!st}">${st?'✓ ':''}${esc(n)}</button>`}).join('')}</div>`:`<h3>מצרכים</h3><p>${esc(r.x.join(', '))}</p>`:'<p class="tn">עוד לא כתבתם מצרכים למוצר הזה.</p>'}
  ${J.length?`<h3>מי עוזר?</h3>${J.map(({k,t})=>`<div class="jb">${face(k)}<span><b>${esc(nameOf(k))}:</b> ${t}</span></div>`).join('')}`:''}
  ${p.wg?'<p class="tn">נספר כדגן מלא, לפי הקמח במתכון.</p>':''}${r.t?`<h3>המתכון שלנו</h3><p class="rcp">${esc(r.t)}</p>`:''}
  ${make?`<p class="tn">קודם שוטפים ידיים. ${raw===2?'בבשר ובדג נאים נוגע רק מבוגר. ':raw?'לא טועמים לפני שהאוכל מוכן. ':''}תנור, כיריים וסכין חדה: רק מבוגרים.${nuts?' אגוזים שלמים לא מתאימים מתחת לגיל 5.':''}</p>`:no.map(x=>`<p class="tn warn">מוסתר אצל ${esc(x[0]||'הילד')}: ${x[1]}</p>`).join('')}
  <div class="lks"><button id="redit" class="lk" data-redit="${esc(p.id)}">${make?'המתכון והמצרכים':'עריכת המתכון והמצרכים'}</button>${make?`<button id="sc" class="lk" data-buy="${esc(p.id)}">לקנות במקום</button><button id="nc" class="lk" data-nobuy="${esc(p.id)}">הסרה</button>`:''}</div></div>`};
const recipes=()=>{const p=rec.startsWith('r:')&&find(rec.slice(2));if(p)return `<div class="tgt">${pic(p)}<b>${esc(p.n)}</b><button id="rback" class="ed">לכל המתכונים</button></div>${recipeCard(p)}`;
  return `<input id="rq" type="search" enterkeyhint="search" autocomplete="off" aria-label="חיפוש מתכון" placeholder="חיפוש" value="${esc(rq)}">${Object.keys(S.swap).map(g=>`<p class="swn"><span>בכל המתכונים: <b>${S.swap[g]}</b></span><button id="us-${g}" class="ed" data-unsw="${g}">ביטול</button></p>`).join('')}<div id="rres" class="sres">${recList()}</div>`};
const recList=()=>R.seek(R.all(S).filter(p=>!p.from&&R.homemade(p)),rq,true).map(p=>`<button data-more="" data-rec="r:${esc(p.id)}">${pic(p)}<span>${esc(p.n)}${R.recipe(S,p.id).t?'<small>יש מתכון</small>':''}</span></button>`).join('')||'<p>לא מצאנו מוצר שמתחיל כך.</p>';
// The shopping list, thin like a note: one line for a product, a circle to tick, the rest opens with a tap. rec: b: open in the list, n: open among the requests
// k: the kind of this line. kindChips: which of them to buy, when the family has several
let picked={};const pickFor=id=>(picked[id]||[]).filter(k=>R.kindsOf(S,id).includes(k)).length?picked[id]:R.kindsOf(S,id).slice(0,1);
const kindChips=(p,L,act)=>{const K=R.kindsOf(S,p.id);return K.length>1?`<div class="akd" role="group" aria-label="איזה סוג: ${esc(p.n)}"><span>איזה סוג?</span>${K.map((k,i)=>`<button id="${act}-${esc(p.id)}-${i}" class="chp" data-${act}="${esc(k)}" data-id="${esc(p.id)}" aria-pressed="${L.includes(k)}">${L.includes(k)?'✓ ':''}${esc(k)}</button>`).join('')}</div>`:''};
const kindTag=k=>k?` <span class="pct">${esc(k)}</span>`:'';
let evb=[];const evFor=n=>{const x=evb.find(x=>x.n===n),w=wkb.buy.find(x=>x.n===n);return [...(x?x.days.map(d=>'ערב '+dayOf(d)):[]),...(w?[w.days.map(dayOf).join(', ')+(w.amt?`: ${w.amt}`:'')]:[])].join(', ')};let wkb={buy:[],check:[]};   // evb: what the coming evenings need, filled when the list is drawn
const item=(p,key,mark='',k='')=>{const on=rec===key,w=names(p.id),hid=S.kids.map(k=>[k.n,R.blocked(p,k)]).filter(x=>x[1]),who=w.length?`<span class="sr">ביקשו: </span>${esc(w.join(', '))}`:esc(evFor(p.id)),day=forDays(p.id),under=!mark||day||hid.length||w.join(', ').length>20;return `<div class="ln">${mark}<button id="ln-${key[0]}-${esc(p.id)}${k?'-'+esc(k):''}" class="lb" data-rec="${esc(key)}" aria-expanded="${on}">${pic(p)}<span class="nm"><b>${esc(p.n)}${kindTag(k)}</b>${hid.map(h=>`<small class="warn">לא מתאים ל${esc(h[0]||'ילד אחר')}: ${h[1]}</small>`).join('')}${who&&under?`<small>${who}</small>`:''}${day?`<small>מתוכנן ל${day}</small>`:''}</span>${who&&!under?`<span class="wh">${who}</span>`:''}<u></u></button>`};
const ticker=(id,data,t,n,k='')=>`<button id="${id}" class="tk" ${data}="${esc(n)}" ${k?`data-k="${esc(k)}"`:''} aria-label="${t}: ${esc(n.replace(/^m:/,'')+(k?' '+k:''))}"><i></i></button>`;
const facts=p=>[R.SEASON.has(p.id)?seas(p).replace(/<[^>]*>/g,''):'',p.has.length?'אלרגנים: '+p.has.join(', '):'',esc(p.note||'')].filter(Boolean).map(x=>`<p>${x}</p>`).join('');
// What was ticked or taken off can be undone right away. Only while nothing else changed, here or on the other phone.
let oops=null,ticked=[];const listed=()=>JSON.stringify([S.stock,S.off,S.cart,S.cook,S.need,S.req,S.kids.map(k=>[k.id,k.did]),S.away,S.want,S.kinds,S.eve,S.hide,S.have,S.dish,S.meal,S.tick]);
const undoable=(t,f,ms=1e4)=>{const was=listed();f();R.tidy(S,Date.now());clearTimeout((oops||{}).t);oops={was,now:listed(),say:t,t:setTimeout(()=>{oops=null;oopsBar()},ms)}};
const oopsBar=()=>{if(oops&&oops.now!==listed()){clearTimeout(oops.t);oops=null}$('oops').hidden=!oops;const h=oops?`<span>${esc(oops.say)}</span><button id="undoit">ביטול</button>`:'';if($('oops').innerHTML!==h)$('oops').innerHTML=h};
const undoIt=()=>{if(!oops)return;ticked=[];const [stock,off,cart,cook,need,req,did,away,want,kinds,eve,hide,have,dish,meal,tick]=JSON.parse(oops.was);clearTimeout(oops.t);if(oops.now===listed()){Object.assign(S,{stock,off,cart,cook,need,req,away,want,kinds,eve,hide,have,dish,meal,tick});for(const [id,d] of did){const k=S.kids.find(k=>k.id===id);if(k)k.did=d}save()}oops=null};
/* ---------- evenings (evening.js) ----------
   eday: the evening on the screen. emin: how much time there is. esel: what is ticked for the children, null: our two ideas. emore: how many ideas are shown. echange: choosing again. eopen: open in the list of dishes. eform: the dish being written */
let eday='',emin=15,esel=null,emore=3,echange=false,eopen='',eform='',edr=null,emsg='';
const evOf=day=>{const e=S.eve[day];if(!e)return null;const opts=e.opts.filter(id=>Evening.find(S,id));return e.pick?Evening.find(S,e.pick)?e:null:opts.length?{...e,opts}:null};
const evMin=d=>`<i>${d.mine?Evening.bucket(d.m):d.m} דקות</i>`,evTimes=(id,v,L=Evening.TIMES)=>`<div class="evt" role="group" aria-label="כמה זמן">${L.map(m=>`<button id="${id}${m}" class="chp" data-${id}="${m}" aria-pressed="${v===m}">${v===m?'✓ ':''}${m===30?'חצי שעה':m===60?'שעה':m+' דקות'}</button>`).join('')}</div>`;
const evNames=L=>L.map(n=>esc(Evening.label(n))).join(', ');
const evWhy=x=>`<b>${x.miss.length?'חסר: '+evNames(x.miss):'הכול בבית'}.</b>${x.fresh?x.d.f==='fish'?' דג לא היה השבוע.':' קטניות לא היו השבוע.':x.liked?' היה טעים.':''}`;
const evGood=d=>{const U=Evening.see(S,d).uses,P=U.map(u=>find(u.n)).filter(Boolean),L=[d.f&&({fish:'דג',leg:'חלבון מקטניות'}[d.f]||'חלבון'),P.some(p=>p.cat===2)||U.some(u=>Evening.PANTRY[u.n]==='v')?'ירק':'',P.some(p=>p.cat===3)?'פרי':'',P.some(p=>R.isWhole(p))?'דגן מלא':P.some(p=>p.cat===0)?'דגן':''].filter(Boolean);return L.join(', ').replace(/, ([^,]*)$/,' ו$1')};
const evCard=(d,day,e,links)=>{const V=Evening.see(S,d),H=Evening.helpers(S,d),by=e.by&&S.kids.find(k=>k.id===e.by),care=S.kids.some(k=>k.age<6)?[...new Set(V.uses.map(u=>find(u.n)).filter(p=>p&&/לקטנים|עצמות/.test(p.note||'')).map(p=>`${esc(p.n)}: ${esc(p.note.replace(/^.*קירור[,.] /,''))}`))]:[];
  return `<div class="ls"><div class="evc"><div class="evh"><b>${esc(d.n)}</b>${evMin(d)}</div>${evPics(d,6)}<p>${by?`הבחירה של ${esc(nameOf(by))}. `:''}<b>${evGood(d)}.</b></p></div></div>
  <div class="gth"><h2 class="gt">מה צריך</h2><span class="lead">✓ = יש בבית</span></div><div class="ig">${V.uses.map((u,i)=>`<button id="eh${i}" class="chp" data-eh="${esc(u.n)}" aria-pressed="${u.home}">${u.home?'✓ ':''}${esc(Evening.label(u.n))}</button>`).join('')}</div>${V.miss.length?'<p class="lead" style="margin-top:8px">מה שחסר כבר ברשימת הקניות.</p>':''}
  ${d.t.length?`<h2 class="gt">מה עושים</h2><ol class="ls evs">${d.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:''}${care.length?`<p class="lead" style="margin-top:8px"><b>לקטנים:</b> ${care.map(x=>x.replace(/לקטנים:? ?/g,'').trim()).join('. ')}.</p>`:''}
  ${H.length?`<h2 class="gt">מי עוזר</h2><div class="ls evj">${H.map(({k,t})=>`<div class="jb">${face(k)}<span><b>${esc(nameOf(k))}:</b> ${t}</span></div>`).join('')}</div><p class="lead" style="margin-top:8px">תנור, כיריים וסכין חדה: רק מבוגרים.</p>`:''}
  ${Evening.TWICE[d.id]&&!d.edited?`<h2 class="gt">יש עוד 2 דקות?</h2><p class="lead">${Evening.TWICE[d.id]}</p>`:''}
  <div class="lks evl">${links||`<button id="echg" class="lk" data-echg>להחליף מנה</button><button id="eed" class="lk" data-eed="${esc(d.id)}">עריכת המנה</button><button id="eno" class="lk" data-enot="${day}">בלי תכנון לערב הזה</button>`}</div>`};
const evAll=day=>`<button id="enew" class="lk" data-eed="new">+ מנה משלנו</button><div class="evq">${Evening.all(S).sort((a,b)=>a.m-b.m).map(d=>{const on=eopen===d.id,no=S.hide.includes(d.id),v=on&&Evening.see(S,d);return `<div class="ln"><button id="ea-${esc(d.id)}" class="lb" data-ea="${esc(d.id)}" aria-expanded="${on}"><span class="nm"><b>${esc(d.n)}</b>${no?'<small>לא אצלנו</small>':''}</span><span class="wh">${d.mine?Evening.bucket(d.m):d.m} דקות</span><u></u></button></div>${on?`<div class="fx">${v.ok?`${evPics(d)}<p>${v.miss.length?'חסר: '+evNames(v.miss):'הכול בבית'}.</p>`:'<p class="warn">לא מתאים לכולם: מצרך אחד לפחות מסומן "לא אצלנו", או לא מתאים לאלרגיה או לגיל.</p>'}<div class="lks">${v.ok&&!no?`<button id="eg" class="lk" data-eg="${esc(d.id)}">לבחור ${evWhen(day)==='הערב'?'להערב':'ל'+evWhen(day).replace(/^ביום/,'יום')}</button>`:''}<button id="ee" class="lk" data-eed="${esc(d.id)}">עריכה</button><button id="ehd" class="lk" data-ehide="${esc(d.id)}">${no?'להחזיר':'לא אצלנו, להסתיר'}</button>${d.mine?`<button id="edl" class="lk" data-edel="${esc(d.id)}">מחיקה</button>`:''}</div></div>`:''}`}).join('')}</div>`;
const isMain=id=>/^(w-|c:)/.test(id),dishOf=id=>(isMain(id)?Weekend:Evening).find(S,id);   // a cooked weekend dish, or a light one
const evForm=()=>{const base=!/^[oc]:/.test(eform),big=isMain(eform);return `<div class="panel evf">${base?`<h2 class="gt">${esc(dishOf(eform).n)}</h2>`:`<label class="lbl" for="en">שם המנה</label><input id="en" maxlength="40" autocomplete="off" value="${esc(edr.n)}">`}<p class="lbl">${big?'כמה זמן עבודה':'כמה זמן זה לוקח'}</p>${evTimes('ef',edr.m,big?Weekend.WORK:undefined)}${big&&!base?`<p class="lbl">טעים גם למחרת?</p><div class="evt">${[[1,'כן'],[0,'לא']].map(([v,t])=>`<button id="ek${v}" class="chp" data-ekeep="${v}" aria-pressed="${!!edr.k===!!v}">${!!edr.k===!!v?'✓ ':''}${t}</button>`).join('')}</div>`:''}
  <label class="lbl" for="ex">מצרכים, כל אחד בשורה${big?', עם כמות לארבעה':''}</label><textarea id="ex" rows="${Math.min(12,Math.max(5,edr.x.split('\n').length+1))}" maxlength="900" autocomplete="off" placeholder="${big?'חזה עוף 600 גרם&#10;גזר 3&#10;אורז מלא 2 כוסות':'ביצים&#10;לחם או פיתה&#10;מלפפון'}">${esc(edr.x)}</textarea><label class="lbl" for="et">מה עושים, כל שלב בשורה</label><textarea id="et" rows="6" maxlength="1600" autocomplete="off">${esc(edr.t)}</textarea>
  <div class="row"><button id="esave" class="main">שמירה</button><button id="ecancel" class="ed">ביטול</button>${base&&S.dish[eform]?'<button id="ebase" class="ed">המנה המקורית</button>':''}</div><p class="tn" role="status">${emsg}</p><p class="lead">אפשר לכתוב "לחם או פיתה", והמשחק ייקח את מה שיש בבית. אלרגנים מזוהים לפי שמות המצרכים. הזיהוי לא מושלם, ולכן בודקים גם את האריזה.</p></div>`};
const evView=()=>{if(eform)return evForm();const now=new Date(),D=Evening.next(now);if(!eday&&Weekend.friday(now)<D[0]&&R.gap(D[0],R.ymd(now))>1)eday='wk';if(eday==='wk')return wkView(now,D);const day=eday=D.includes(eday)?eday:D[0],e=evOf(day),last=Evening.unrated(S,now);
  let html='';if(e&&e.pick&&!echange)html=evCard(Evening.find(S,e.pick),day,e);
  else if(e&&!e.pick&&!echange){const k=Evening.turn(S);html=`<h2 class="gt">${Evening.waiting(S,now)===day?`מחכה לבחירה של ${esc(nameOf(k))}`:'מחכה לבחירה של הילדים'}</h2><p class="lead">הבחירה נמצאת במסך הילדים, מעל הקופסה. אפשר גם להחליט כאן.</p><div class="ls">${e.opts.map((id,i)=>{const d=Evening.find(S,id),x=Evening.see(S,d);return `<div class="evc"><div class="evh"><b>${esc(d.n)}</b>${evMin(d)}</div>${evPics(d)}<div class="evh"><p>${evWhy({d,...x})}</p><button id="ew${i}" class="lk" data-ew="${esc(id)}">לבחור<span class="sr">: ${esc(d.n)}</span></button></div></div>`}).join('')}</div><div class="lks evl"><button id="echg" class="lk" data-echg>לשנות את ההצעות</button><button id="eno" class="lk" data-enot="${day}">בלי תכנון לערב הזה</button></div>`}
  else{const L=Evening.ideas(S,day,emin),sel=esel||Evening.pair(L),X=[...L.slice(0,emore),...L.slice(emore).filter(x=>sel.includes(x.d.id))],n=sel.filter(id=>X.some(x=>x.d.id===id)).length;
    html=`<h2 class="gt">כמה זמן יש?</h2>${evTimes('em',emin)}${D.some(d=>!evOf(d))&&!echange?`<div class="grp"><button id="earr" class="rw" data-earr>${rowIn('week','לסדר לי את הערבים הקרובים')}<u></u></button></div>`:''}
    ${L.length?`<div class="gth"><h2 class="gt">רעיונות ${evWhen(day)==='הערב'?'להערב':'ל'+evWhen(day).replace(/^ביום/,'יום')}</h2>${L.length>emore?'<button id="emr" class="lk" data-emr>עוד רעיונות</button>':''}</div><div class="ls">${X.map((x,i)=>`<button id="es${i}" class="evc" data-es="${esc(x.d.id)}" aria-pressed="${sel.includes(x.d.id)}"><span class="evh"><i class="ci"></i><b>${esc(x.d.n)}</b>${evMin(x.d)}</span>${evPics(x.d)}<span class="evy">${evWhy(x)}</span></button>`).join('')}</div>
    <button id="ego" class="main ok" data-ego ${n?'':'disabled'}>${n>1?`${S.kids.length>1?'לתת לילדים לבחור':'לתת ל'+esc(nameOf(S.kids[0]))+' לבחור'} מתוך ${n}`:n?'זה מה שנאכל':'מסמנים מנה אחת או יותר'}</button><p class="lead" style="margin-top:8px">מנה אחת מסומנת: החלטתם. 2 או 3: אחד הילדים בוחר לכולם, בכל פעם ילד אחר.</p>`:'<p class="lead">אין רעיון שמתאים לכולם בזמן הזה. אפשר לבחור יותר זמן, או להוסיף מנה משלכם.</p>'}${echange?'<button id="eback" class="lk" data-eback>חזרה בלי לשנות</button>':''}`}
  return `${last?`<div class="ls evr"><span>היה טעים? <b>${esc(Evening.find(S,S.eve[last].pick).n)}</b></span><button id="ey" class="chp go" data-erate="1" data-d="${last}">כן</button><button id="en0" class="chp no" data-erate="0" data-d="${last}">פחות</button></div>`:''}
  ${evDays(now,D,day)}${html}
  <div class="grp" style="margin-top:16px">${fold('eall','book','כל המנות',Evening.all(S).length-S.hide.filter(id=>Evening.find(S,id)).length,evAll(day))}</div>`};
/* the weekend (weekend.js): where the family eats, one cooked meal a day, what to prepare and when. wsel: the open meal. wch: what is being changed in it, 'main' or 'light'. wmore: how many ideas. wpk: what is ticked for the children */
let wsel='',wch='',wmore=3,wpk=null;
const wkDay=k=>dayOf(k.slice(0,10)),wkWhen=k=>`ב${k.endsWith('.b')?`${wkDay(k)} בבוקר`:k.endsWith('.l')?`${wkDay(k)} בצהריים`:`${wkDay(k)} בערב`}`;
const evShort=(d,now)=>{const g=R.gap(d,R.ymd(now));return g===0?'הערב':g===1?'מחר':'יום '+DL[new Date(d+'T12:00').getDay()]+'׳'};
const wkPlanned=now=>Weekend.ahead(now).some(k=>S.meal[k]),wkOpen=now=>Weekend.ahead(now).filter(k=>Weekend.home(S,k)&&!Weekend.kind(S,k));
const wkSum=now=>{const A=Weekend.ahead(now),n=A.filter(k=>Weekend.home(S,k)).length,m=Weekend.list(S,now).buy.length;return !wkPlanned(now)?'עוד לא תוכנן':!n?'לא אוכלים בבית':wkOpen(now).length?`${n===1?'ארוחה אחת':n+' ארוחות'} בבית, חלק פתוחות`:`${n===1?'ארוחה אחת':n+' ארוחות'} בבית${tab==='shop'?m?`, ${m===1?'חסר 1':'חסרים '+m}`:', הכול בבית':''}`};
const evDays=(now,D,day)=>{const w=`<button id="edw" class="evx" data-eday="wk" aria-pressed="${day==='wk'}"><b>שישי ושבת</b><small>${wkSum(now)}</small></button>`,soon=Weekend.friday(now)<D[0];return `<div class="evd" role="group" aria-label="איזו ארוחה">${soon?w:''}${D.map((d,i)=>{const x=evOf(d);return `<button id="ed${i}" data-eday="${d}" aria-pressed="${d===day}"><b>${evShort(d,now)}</b><small>${x?x.pick?esc(Evening.find(S,x.pick).n):'מחכה לבחירה':'פתוח'}</small></button>`}).join('')}${soon?'':w}</div>`};
const wkImg=n=>`<img src="food/${n}.webp" alt="" loading="lazy">`,wkPics=(d,e={})=>`<span class="evp">${[d.mine?'':d.id,e.s&&Weekend.side(e.s).pic,...(e.v||[]).map(v=>(Weekend.veg(v)||{}).pic)].filter(Boolean).map(wkImg).join('')}</span>`;
const wkMain=k=>{const e=S.meal[k];return Weekend.find(S,e.from?S.meal[e.from].m:e.m)};
const wkSay=k=>{const e=S.meal[k],K=Weekend.kind(S,k);return K==='guest'?['מתארחים']:K==='out'?['בחוץ']:K==='cook'?[esc(wkMain(k).n),'מבושל',wkPics(wkMain(k),{s:e.s})]:K==='left'?[`${esc(wkMain(k).n)}`,'נשאר מ'+wkDay(e.from),wkPics(wkMain(k))]:K==='light'?[esc(Evening.find(S,e.pick).n),'',evPics(Evening.find(S,e.pick),3)]:K==='ask'?['מחכה לבחירה','של הילדים']:['פתוח']};
const wkGrid=now=>{const F=Weekend.keys(Weekend.friday(now));return `<div class="wg"><span></span><h3>${wkDay(F[0])}</h3><h3>${wkDay(F[3])}</h3>${Weekend.PARTS.map((p,i)=>`<h4>${Weekend.NAME[p]}</h4>${[F[i],F[i+3]].map(k=>{const [t,s,im]=wkSay(k),K=Weekend.kind(S,k);return `<button id="wc-${k.slice(-1)}${k===F[i]?0:1}" class="${K==='cook'||K==='left'?'ck':!Weekend.home(S,k)||!K?'no':''}" data-we="sel" data-v="${k}" aria-expanded="${wsel===k}" ${Weekend.over(k,now)?'disabled':''}><span class="sr">${wkWhen(k)}: </span>${im||''}<span>${t}</span>${s?`<small>${s}</small>`:''}</button>`}).join('')}`).join('')}</div>`};
const chips=(id,act,L,on)=>`<div class="evt">${L.map(x=>`<button id="${id}-${x.id}" class="chp" data-we="${act}" data-v="${x.id}" aria-pressed="${on(x.id)}">${on(x.id)?'✓ ':''}${x.n}</button>`).join('')}</div>`;
const wkNeed=k=>`<div class="gth"><h2 class="gt">מה צריך</h2><span class="lead">✓ = יש בבית</span></div><div class="ig">${Weekend.needs(S,k).map((u,i)=>`<button id="wh${i}" class="chp" data-we="have" data-v="${esc(u.n)}" aria-pressed="${u.home}">${u.home?'✓ ':''}${esc(Evening.label(u.n))}${u.q?` <span class="pct">${Weekend.amount(u.q,u.u)}</span>`:''}</button>`).join('')}</div>`;
const lk=(act,t,v='1')=>`<button id="wl-${act}" class="lk" data-we="${act}" data-v="${esc(v)}">${t}</button>`;
const wkPanel=now=>{const k=wsel,e=S.meal[k]||{},K=Weekend.kind(S,k),at=e.at||'',b=k.endsWith('.b');let h='';const no=lk('clear','בלי תכנון'),swap=b?'':K==='cook'||K==='left'?lk('light','ארוחה קלה במקום'):lk('main','לבשל במקום');
  if(at)h='<p class="lead">הארוחה הזאת לא נכנסת לתכנון ולקניות.</p>';
  else if(wch==='main'){const L=Weekend.mains(S,k,k.slice(0,10)===Weekend.friday(now)&&Weekend.ahead(now).some(x=>x.slice(0,10)>k.slice(0,10)&&!x.endsWith('.b')&&Weekend.home(S,x)));h=`<div class="gth"><h2 class="gt">מה מבשלים?</h2>${L.length>wmore?lk('more','עוד רעיונות'):''}</div>${L.length?`<div class="ls">${L.slice(0,wmore).map((x,i)=>`<button id="wm${i}" class="evc" data-we="cook" data-v="${esc(x.d.id)}" aria-pressed="${e.m===x.d.id}"><span class="evh"><i class="ci"></i><b>${esc(x.d.n)}</b>${wkPics(x.d)}</span><span class="evy"><b>${x.d.m} דקות עבודה${x.d.keep?', טעים גם למחרת':''}.</b>${x.liked?' היה טעים.':''}</span></button>`).join('')}</div>`:'<p class="lead">אין מנה שמתאימה לכולם. אפשר להוסיף מנה משלכם למטה.</p>'}<div class="lks evl">${lk('back','חזרה בלי לשנות')}</div>`}
  else if(wch==='light'){const L=Weekend.lightIds(S,k),sel=wpk||(e.opts||[]);h=`<div class="gth"><h2 class="gt">${b?'רעיונות לבוקר':'רעיונות קלים'}</h2>${L.length>wmore?lk('more','עוד רעיונות'):''}</div><div class="ls">${L.filter((x,i)=>i<wmore||sel.includes(x.d.id)).map((x,i)=>`<button id="wi${i}" class="evc" data-we="${b?'mark':'take'}" data-v="${esc(x.d.id)}" aria-pressed="${sel.includes(x.d.id)}"><span class="evh"><i class="ci"></i><b>${esc(x.d.n)}</b>${evMin(x.d)}</span>${evPics(x.d)}<span class="evy">${evWhy(x)}</span></button>`).join('')}</div>${b?`<button id="wgo" class="main ok" data-we="give" data-v="1" ${sel.length?'':'disabled'}>${sel.length>1?`${S.kids.length>1?'לתת לילדים לבחור':'לתת ל'+esc(nameOf(S.kids[0]))+' לבחור'} מתוך ${sel.length}`:sel.length?'זה מה שנאכל':'מסמנים מנה אחת או יותר'}</button>`:''}<div class="lks evl">${lk('back','חזרה בלי לשנות')}</div>`}
  else if(K==='cook'){const d=wkMain(k),SL=Weekend.sidesFor(S,d),n=Weekend.eaters(S,k).length;h=`<div class="ls"><div class="evc"><div class="evh"><b>${esc(d.n)}</b><i>${d.m} דקות עבודה</i></div>${wkPics(d,e)}<p><b>כמות ל${n?'שתי ארוחות':'ארוחה אחת'}, ארבעה סועדים.</b>${d.all?` ${d.all} דקות בסך הכול.`:''}</p></div></div>
    ${SL.length?`<h2 class="gt">תוספת</h2>${chips('ws','side',SL,x=>x===e.s)}`:''}<h2 class="gt">ירקות</h2>${chips('wv','veg',Weekend.vegsFor(S),x=>(e.v||[]).includes(x))}${wkNeed(k)}${d.t.length?`<h2 class="gt">מה עושים</h2><ol class="ls evs">${d.t.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:''}<div class="lks evl">${lk('main','להחליף עיקרית')}${swap}<button id="eed" class="lk" data-eed="${esc(d.id)}">עריכת המנה</button>${no}</div>`}
  else if(K==='left'){const d=wkMain(k);h=`<div class="ls"><div class="evc"><div class="evh"><b>${esc(d.n)}</b></div>${wkPics(d,{s:S.meal[e.from].s,v:e.v})}<p>מה שנשאר מ${wkDay(e.from)}. מחממים היטב, עד שהכול חם מאוד גם באמצע.</p></div></div><h2 class="gt">ירקות טריים</h2>${chips('wv','veg',Weekend.vegsFor(S).filter(v=>v.cold),x=>(e.v||[]).includes(x))}${wkNeed(k)}<div class="lks evl">${lk('main','לבשל משהו אחר')}${swap}${no}</div>`}
  else if(K==='light')h=evCard(Evening.find(S,e.pick),k,e,lk('light','להחליף')+swap+no);
  else if(K==='ask')h=`<p class="lead">הבחירה נמצאת במסך הילדים, מעל הקופסה. אפשר גם להחליט כאן.</p><div class="ls">${e.opts.map(id=>Evening.find(S,id)).filter(Boolean).map((d,i)=>`<button id="wi${i}" class="evc" data-we="pick" data-v="${esc(d.id)}" aria-pressed="false"><span class="evh"><i class="ci"></i><b>${esc(d.n)}</b>${evMin(d)}</span>${evPics(d)}</button>`).join('')}</div><div class="lks evl">${lk('light','לשנות את ההצעות')}${no}</div>`;
  else h=`<div class="lks evl">${b?lk('light','לבחור ארוחת בוקר'):lk('main','ארוחה מבושלת')+(Weekend.pot(S,k)?lk('rest','מה שנשאר מ'+wkDay(Weekend.pot(S,k))):'')+lk('light','ארוחה קלה')}</div>`;
  return `<section class="wkp" aria-label="${wkWhen(k)}"><div class="gth"><h2 class="gt">${wkWhen(k).slice(1)}</h2>${lk('sel','סגירה',k)}</div><div class="evt" role="group" aria-label="איפה אוכלים">${[['','בבית'],['guest','מתארחים'],['out','בחוץ']].map(([v,t])=>`<button id="wa-${v}" class="chp" data-we="at" data-v="${v}" aria-pressed="${at===v}">${at===v?'✓ ':''}${t}</button>`).join('')}</div>${h}</section>`};
const wkTasks=now=>{const T=Weekend.tasks(S,now);if(!T.length)return '';const slots=['thu','fri',...Weekend.keys(Weekend.friday(now))],late=Weekend.late(S,now),row=t=>`<div class="ln tsk"><button id="wt-${esc(t.id.slice(11))}" class="tk" data-we="tick" data-v="${esc(t.id)}" aria-pressed="${t.on}" aria-label="מוכן: ${esc(t.t)}"><i></i></button><span class="lb"><span class="nm"><b>${esc(t.t)}</b>${t.sub?`<small>${esc(t.sub)}</small>`:''}</span>${t.who?`<span class="wh wf">${face(t.who)}${esc(nameOf(t.who))}</span>`:t.move?`<button id="wv-${esc(t.id.slice(11))}" class="lk" data-we="move" data-v="${esc(t.id)}"><span class="sr">${esc(t.t)}: </span>ל${t.move==='thu'?'חמישי':'שישי'}</button>`:''}</span></div>`;
  return `<h2 class="gt wkh">הכנות</h2>${slots.map(s=>{const L=T.filter(t=>t.slot===s);if(!L.length)return '';const m=Math.max(5,Math.ceil(L.filter(t=>!t.who).reduce((a,t)=>a+t.m,0)/5)*5);return `<h3 class="wks">${s==='thu'?'חמישי בערב':s==='fri'?'שישי, לפני הצהריים':wkWhen(s).slice(1)}<small>${L.every(t=>t.on)?'הכול מוכן':`בערך ${m} דקות עבודה`}</small></h3><div class="ls">${L.map(row).join('')}</div>`}).join('')}<p class="lead" style="margin-top:8px">מכניסים למקרר עד שעתיים אחרי הבישול. בשר, עוף ודג נאים, תנור וכיריים: רק מבוגרים.${late.length?` ${late.map(d=>esc(d.n)).join(', ')} בשבת: בשר, עוף או דג טריים קונים בחמישי, או מקפיאים.`:''}</p>`};
const wkAll=()=>`<button id="enew" class="lk" data-eed="wnew">+ מנה משלנו</button><div class="evq">${Weekend.all(S).map(d=>{const on=eopen===d.id,no=S.hide.includes(d.id),ok=on&&Weekend.fits(S,d);return `<div class="ln"><button id="ea-${esc(d.id)}" class="lb" data-ea="${esc(d.id)}" aria-expanded="${on}"><span class="nm"><b>${esc(d.n)}</b>${no?'<small>לא אצלנו</small>':''}</span><span class="wh">${d.m} דקות</span><u></u></button></div>${on?`<div class="fx">${wkPics(d)}${ok?`<p>${esc(d.x.filter(g=>!g.nice).map(g=>Evening.label(g.L[0])+(g.q?' '+Weekend.amount(g.q,g.u):'')).join(', '))}.${d.keep?' טעים גם למחרת.':''}</p>`:'<p class="warn">לא מתאים לכולם: מצרך אחד לפחות מסומן "לא אצלנו", או לא מתאים לאלרגיה, לגיל או להפרדה בין בשר לחלב.</p>'}<div class="lks"><button id="ee" class="lk" data-eed="${esc(d.id)}">עריכה</button><button id="ehd" class="lk" data-ehide="${esc(d.id)}">${no?'להחזיר':'לא אצלנו, להסתיר'}</button>${d.mine?`<button id="edl" class="lk" data-edel="${esc(d.id)}">מחיקה</button>`:''}</div></div>`:''}`}).join('')}</div>`;
const wkView=(now,D)=>{const A=Weekend.ahead(now),open=wkOpen(now),last=Weekend.unrated(S,now),n=Weekend.list(S,now).buy.length;if(wsel&&!A.includes(wsel))wsel=wch='';
  return `${evDays(now,D,'wk')}${last?`<div class="ls evr"><span>היה טעים? <b>${esc(Weekend.find(S,S.meal[last].m).n)}</b></span><button id="ey" class="chp go" data-we="rate" data-v="1" data-d="${last}">כן</button><button id="en0" class="chp no" data-we="rate" data-v="0" data-d="${last}">פחות</button></div>`:''}
  <h2 class="gt">איפה ומה אוכלים?</h2>${wkPlanned(now)?'':'<p class="lead">קודם לוחצים על ארוחות שלא בבית ומסמנים. את השאר אפשר לסדר בלחיצה אחת.</p>'}${wkGrid(now)}${open.length&&!wsel?`<button id="war" class="main ok" data-we="arr" data-v="1">לסדר לי את הארוחות שבבית</button>`:''}${wsel?wkPanel(now):''}
  ${n&&!wsel?`<div class="grp" style="margin-top:14px"><button id="wbuy" class="rw" data-tab="shop">${rowIn('cart','קניות לסוף השבוע',n===1?'חסר 1':'חסרים '+n)}<u></u></button></div>`:''}${wsel?'':wkTasks(now)}
  <div class="grp" style="margin-top:16px">${fold('wall','book','כל המנות המבושלות',Weekend.all(S).filter(d=>!S.hide.includes(d.id)).length,wkAll())}</div>`};
const wkClick=(b,d)=>{const now=new Date(),v=d.v,k=wsel,go=()=>{save();draw();return true},to=(t,f)=>{undoable(t,f,2e4);wch='';wmore=3;wpk=null;return go()};
  switch(d.we){
    case 'sel':wsel=wsel===v?'':v;wch='';wmore=3;wpk=null;draw();if(wsel){const x=document.querySelector('.wkp');if(x)x.scrollIntoView({block:'nearest'})}return true;
    case 'at':return to(`${wkWhen(k).slice(1)}: ${v==='guest'?'מתארחים':v==='out'?'בחוץ':'בבית'}`,()=>Weekend.where(S,k,v,now));
    case 'arr':return to('סידרנו את סוף השבוע',()=>Weekend.arrange(S,now));
    case 'main':case 'light':wch=d.we;wmore=3;wpk=null;draw();return true;
    case 'back':wch='';wpk=null;draw();return true;
    case 'more':{const n=wmore;wmore+=4;draw();const x=$((wch==='main'?'wm':'wi')+n);if(x)x.focus({preventScroll:true});return true}
    case 'cook':return to('נבחר: '+dishOf(v).n,()=>Weekend.cook(S,k,v));
    case 'rest':return to('אוכלים מה שנשאר',()=>Weekend.rest(S,k,Weekend.pot(S,k)));
    case 'take':return to('נבחר: '+dishOf(v).n,()=>Weekend.light(S,k,[v]));
    case 'mark':{const L=wpk||((S.meal[k]||{}).opts||[]);wpk=L.includes(v)?L.filter(x=>x!==v):[...L,v].slice(-3);draw();return true}
    case 'give':{const L=wpk||((S.meal[k]||{}).opts||[]);return L.length?to('ארוחת הבוקר עודכנה',()=>Weekend.light(S,k,L)):true}
    case 'pick':return to('נבחר: '+dishOf(v).n,()=>Weekend.pick(S,k,v));
    case 'clear':return to('הארוחה פתוחה שוב',()=>{Weekend.put(S,k,null);Weekend.mend(S,k)});
    case 'side':{const e=S.meal[k];S.meal[k]={...e,s:e.s===v?'':v};return go()}
    case 'veg':{const e=S.meal[k],L=e.v||[];S.meal[k]={...e,v:L.includes(v)?L.filter(x=>x!==v):[...L,v].slice(-3)};return go()}
    case 'have':{const on=b.getAttribute('aria-pressed')!=='true';undoable((on?'יש בבית: ':'נגמר: ')+Evening.label(v),()=>Weekend.got(S,v,on,now));return go()}
    case 'got':rec='';return to('סומן: '+Evening.label(v),()=>Weekend.got(S,v,true,now));
    case 'drop':rec='';return to('הוסר: '+Evening.label(v),()=>Weekend.skip(S,now,v));
    case 'tick':Weekend.tick(S,now,v,b.getAttribute('aria-pressed')!=='true');return go();
    case 'move':return to('המשימה עברה ליום אחר',()=>Weekend.move(S,now,v));
    case 'rate':if(S.meal[d.d])S.meal[d.d]={...S.meal[d.d],ok:+v};return go();
  }return false};
// The weekend part of the shopping list: only what is not already in the list for another reason, so nothing is written twice.
const wkOnly=()=>{const L=R.toBuy(S).map(x=>x.id);return wkb.buy.filter(x=>!L.includes(x.n)&&!S.need.includes(x.n)&&!evb.some(y=>y.n===x.n)).sort((a,b)=>(a.p?a.p.cat:-1)-(b.p?b.p.cat:-1))};
const wkShop=(now,L)=>{if(!L.length&&!wkb.check.length)return '';const g=now.getDay();return `<h2 class="gt">לסוף השבוע${g<3?', עד רביעי':g===3?', קונים היום':g===4?', היום האחרון לקנייה':''}</h2>${L.length?`<div class="ls">${L.map((x,i)=>{const on=rec==='w:'+x.n;return `<div class="ln">${ticker('gw'+i,'data-we="got" data-v','קנינו',x.n)}<button id="lw${i}" class="lb" data-rec="w:${esc(x.n)}" aria-expanded="${on}">${x.p?pic(x.p):''}<span class="nm"><b>${esc(Evening.label(x.n))}${x.amt?` <span class="pct">${x.amt}</span>`:''}</b></span><span class="wh">${x.days.map(dayOf).join(', ')}</span><u></u></button></div>${on?`<div class="fx"><div class="lks"><button id="ng" class="lk" data-we="drop" data-v="${esc(x.n)}">הסרה</button></div></div>`:''}`}).join('')}</div>`:''}${wkb.check.length?`<p class="lead" style="margin-top:8px"><b>מסומן בבית, כדאי לוודא שמספיק:</b> ${wkb.check.map(x=>`${esc(Evening.label(x.n))} ${x.amt}`).join(', ')}.</p>`:''}`};
// Clicks on the evening screen. true: handled
const evClick=(b,d)=>{if(d.we)return wkClick(b,d);const now=new Date(),D=Evening.next(now),fresh=()=>{esel=null;emore=3;echange=false},go=()=>{save();draw();return true};if(!D.includes(eday)&&eday!=='wk'&&!d.eday)eday=D[0];
  if(d.eday){eday=d.eday;wsel=wch='';fresh();if(tab!=='eve'){tab='eve';oops=null;rec=redit=rq='';opened=[];scrollTo(0,0)}draw();return true}
  if(d.em){emin=+d.em;esel=null;emore=3;draw();return true}
  if('emr' in d){const n=emore;emore+=4;draw();const x=$('es'+n);if(x)x.focus({preventScroll:true});return true}
  if(d.es){const L=esel||Evening.pair(Evening.ideas(S,eday,emin));esel=L.includes(d.es)?L.filter(x=>x!==d.es):[...L,d.es].slice(-3);draw();return true}
  if('ego' in d){const L=Evening.ideas(S,eday,emin),sel=(esel||Evening.pair(L)).filter(id=>L.some(x=>x.d.id===id));if(sel.length){Evening.offer(S,eday,sel);fresh();scrollTo(0,0)}return go()}
  if('earr' in d){undoable('סידרנו את הערבים הקרובים',()=>Evening.arrange(S,now,emin),2e4);fresh();return go()}
  if(d.ew){Evening.pick(S,eday,d.ew);return go()}
  if('echg' in d){echange=true;esel=null;draw();$('eback').scrollIntoView({block:'nearest'});scrollTo(0,0);return true}
  if('eback' in d){fresh();draw();return true}
  if(d.enot){undoable('הערב הזה פתוח שוב',()=>Evening.set(S,d.enot,null));fresh();return go()}
  if(d.erate){const e=S.eve[d.d];if(e)S.eve[d.d]={...e,ok:+d.erate};return go()}
  if(d.eh){const on=b.getAttribute('aria-pressed')!=='true';undoable((on?'יש בבית: ':'נגמר: ')+Evening.label(d.eh),()=>Evening.got(S,d.eh,on,now.getTime()));return go()}
  if(d.egot){undoable('סומן: '+Evening.label(d.egot),()=>Evening.got(S,d.egot,true,now.getTime()));rec='';return go()}
  if(d.edrop){undoable('הוסר: '+Evening.label(d.edrop),()=>Evening.skip(S,now,d.edrop));rec='';return go()}
  if(d.ea){eopen=eopen===d.ea?'':d.ea;draw();return true}
  if(d.eg){Evening.offer(S,eday,[d.eg]);fresh();eopen='';opened=[];scrollTo(0,0);return go()}
  if(d.ehide){const id=d.ehide,on=S.hide.includes(id);undoable((on?'חזר: ':'הוסתר: ')+dishOf(id).n,()=>{S.hide=on?S.hide.filter(x=>x!==id):[...S.hide,id]});esel=null;return go()}
  if(d.edel){undoable('נמחק: '+dishOf(d.edel).n,()=>{delete S.dish[d.edel];S.hide=S.hide.filter(x=>x!==d.edel)});eopen='';esel=null;return go()}
  const keep=()=>{edr.x=$('ex').value;edr.t=$('et').value;if($('en'))edr.n=$('en').value};
  if('ekeep' in d){keep();edr.k=+d.ekeep;draw();return true}
  if(d.eed){const big=d.eed==='wnew'||isMain(d.eed),M=big?Weekend:Evening,x=!/new$/.test(d.eed)&&dishOf(d.eed);eform=x?x.id:M.newId();edr=x?M.text(x):{n:'',m:big?30:15,k:1,x:'',t:''};emsg='';draw();scrollTo(0,0);$(x&&!x.mine?'ex':'en').focus({preventScroll:true});return true}
  if(d.ef){keep();edr.m=+d.ef;draw();return true}
  if(b.id==='ecancel'){eform='';draw();return true}
  if(b.id==='ebase'){delete S.dish[eform];eform='';return go()}
  if(b.id==='esave'){keep();const r=(isMain(eform)?Weekend:Evening).write(S,eform,edr);if(r){emsg={name:'צריך שם למנה.',food:'צריך לפחות מצרך אחד.',many:'יש כבר הרבה מנות. אפשר למחוק אחת ישנה.'}[r];draw();return true}eopen=eform;eform='';esel=null;return go()}
  return false};
const FILT=[['all','הכול'],['in','יש'],['out','אין'],['off','לא אצלנו'],['now','בעונה עכשיו']];
const VIEW={
prep:()=>prepView(),
eve:()=>evView(),
shop:()=>{const now=new Date();evb=Evening.buy(S,now);wkb=Weekend.list(S,now);const EV=Evening.next(new Date()).map(d=>[d,evOf(d)]),N=[...new Set(S.req.filter(q=>q.st==='new').map(q=>q.id))].map(find),C=S.cook.map(find),L0=R.toBuy(S),XN=evb.filter(x=>!x.p),X=[...L0.map(x=>({p:find(x.id),k:x.k})),...evb.filter(x=>x.p&&!L0.some(y=>y.id===x.n)).map(x=>({p:x.p,k:'',e:true}))].sort((a,b)=>a.p.cat-b.p.cat);
  const WB=wkOnly(),wkHtml=wkShop(now,WB),first=now.getDay()>2;return `${N.length?`<h2 class="gt">בקשות חדשות</h2><div class="ls">${N.map((p,i)=>`${item(p,'n:'+p.id).replace('class="ln"','class="ln rq"')}<span class="rqa"><button id="by${i}" class="chp go" data-buy="${esc(p.id)}">לקנות</button>${R.homemade(p)?`<button id="mh${i}" class="chp go" data-cook="${esc(p.id)}">להכין</button>`:''}<button id="nb${i}" class="chp no" data-nobuy="${esc(p.id)}">לא הפעם</button></span></div>${rec==='n:'+p.id?`<div class="fx">${facts(p)||'<p>אין פרטים נוספים.</p>'}</div>`:''}${kindChips(p,pickFor(p.id),'pk')}`).join('')}</div>`:''}
  ${EV.some(x=>x[1])||now.getDay()>1||wkPlanned(now)?`<h2 class="gt">הארוחות הקרובות</h2><div class="ls">${(EV.some(x=>x[1])?EV:[]).map(([d,e],i)=>`<div class="ln"><button id="sv${i}" class="lb evw" data-eday="${d}"><span class="evn">${dayOf(d)}</span><span class="nm"><b>${e?e.pick?esc(Evening.find(S,e.pick).n):'מחכה לבחירה':'פתוח'}</b></span><span class="wh">${e&&e.pick?(n=>n?n===1?'חסר 1':'חסרים '+n:'הכול בבית')(Evening.see(S,Evening.find(S,e.pick)).miss.length):''}</span></button></div>`).join('')}<div class="ln"><button id="svw" class="lb evw" data-eday="wk"><span class="nm"><b>שישי ושבת</b></span><span class="wh">${wkSum(now)}</span></button></div></div>`:''}${first?wkHtml:''}
  <div class="gth"><h2 class="gt">רשימת הקניות</h2>${X.length+C.length+XN.length+WB.length?'<button id="cp" data-copy="shop" class="lk">העתקה</button>':''}</div><textarea id="out" rows="5" hidden aria-label="טקסט להעתקה" style="margin-bottom:10px"></textarea>
  ${X.length+S.need.length+XN.length?`<div class="ls">${X.map(({p,k,e},i)=>{if(e){const key='e:'+p.id;return `${item(p,key,ticker('ge'+i,'data-egot','קנינו',p.id))}</div>${rec===key?`<div class="fx">${facts(p)}<div class="lks"><button id="ng" class="lk" data-edrop="${esc(p.id)}">הסרה</button></div></div>`:''}`}const key='b:'+p.id+(k?'|'+k:'');return `${item(p,key,ticker('gt'+i,'data-got','קנינו',p.id,k),k)}</div>${!k||rec===key?kindChips(p,R.wanted(S,p.id),'kw'):''}${rec===key?`<div class="fx">${facts(p)}<div class="lks">${R.homemade(p)?`<button id="sw" class="lk" data-cook="${esc(p.id)}">להכין במקום</button>`:''}<button id="ng" class="lk" data-nobuy="${esc(p.id)}" ${k?`data-k="${esc(k)}"`:''}>הסרה</button></div></div>`:''}`}).join('')}${S.need.map((n,i)=>`<div class="ln">${ticker('gn'+i,'data-need','קנינו',n)}<span class="lb"><span class="nm"><b>${esc(n)}</b></span><span class="wh">ל${C.filter(p=>R.recipe(S,p.id).x.includes(n)).map(p=>esc(p.n)).join(', ')}</span></span></div>`).join('')}${XN.map((x,i)=>`<div class="ln">${ticker('gx'+i,'data-egot','קנינו',x.n)}<span class="lb"><span class="nm"><b>${esc(x.n)}</b></span><span class="wh">${esc(evFor(x.n))}</span></span></div>`).join('')}</div>`:WB.length?'<p class="lead">אין דברים נוספים לקנות.</p>':'<p class="lead">הרשימה ריקה. אפשר להוסיף אליה גם ממסך המלאי, ליד מוצר שמסומן "אין".</p>'}${first?'':wkHtml}
  ${C.length?`<h2 class="gt">להכין בבית</h2><div class="ls">${C.map((p,i)=>`${item(p,'c:'+p.id,ticker('gc'+i,'data-got','הכנו',p.id))}</div>${rec==='c:'+p.id?`<div class="fx">${redit===p.id?'':facts(p)}${recipeCard(p,true)}</div>`:''}`).join('')}</div>`:''}
  <div class="grp" style="margin-top:16px"><details id="more" class="rwd" ${sopen?'open':''}><summary class="rw">${rowIn('plus','הוספת מוצרים לרשימת הקניות')}<u></u></summary><div class="open"><input id="sq" type="search" enterkeyhint="search" autocomplete="off" aria-label="חיפוש מוצר לקנייה" placeholder="חיפוש מוצר לקנייה" value="${esc(sq)}"><div id="sres" class="sres">${buyList()}</div></div></details>
  ${fold('rec','book','מתכונים ומצרכים','',recipes())}
  ${fold('cap','kids','כמה כל ילד יכול לבקש',S.cap?'עד '+S.cap:'בלי בקשות',`<div class="days">${[0,1,2,3,4,5].map(n=>btn('cap'+n,n||'בלי',S.cap===n,`data-cap="${n}"`)).join('')}</div><p>ילד יכול להחליף בקשה עד שאישרתם. הילדים רואים רק מוצרים שמתאימים להם ושאין בבית. מתוקים ושתייה לא מופיעים אצלם. מוצר שקיבל "לא הפעם" חוזר למדף אחרי שבוע.</p>`)}</div>`},
stock:()=>`<div class="find"><input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="חיפוש מוצר" placeholder="חיפוש מוצר" value="${esc(q)}"><select id="filt" aria-label="אילו מוצרים להציג">${FILT.map(([f,t])=>`<option value="${f}" ${filt===f?'selected':''}>${t}</option>`).join('')}</select></div>
<div class="cts" id="cts" role="group" aria-label="קטגוריה">${btn('k--1','הכול',cat===-1,'data-cat="-1"')}${R.CATS.map((c,i)=>i===7?'':btn('k-'+i,c.name,cat===i,`data-cat="${i}"`)).join('')}</div><p class="nt">${S.ready?'':'התחלנו עם מוצרים נפוצים, כדאי לעדכן. '}מסומן = יש בבית. הילדים בוחרים רק ממה שמסומן.</p><div id="inv"></div>
<form class="panel" id="add" style="margin-top:18px"><h2 class="gt">הוספת מוצר</h2><div class="row"><input id="new" maxlength="40" autocomplete="off" aria-label="שם המוצר" placeholder="שם המוצר" style="flex:1 1 200px;width:auto"><select id="newc" aria-label="קטגוריה">${R.CATS.map((c,i)=>i===7?'':`<option value="${i}">${c.name}</option>`).join('')}</select><button class="main">הוספה</button></div><p class="warn" id="addmsg" role="alert" style="margin:8px 0 0"></p><p style="margin:8px 0 0">מוצר שהוספתם לא נבדק מול האלרגיות, הגיל או בשר וחלב. הוסיפו רק מה שמתאים לכולם. חלבון, ירק, פרי או ממרח שהוספתם יכולים להיכנס גם לכריך, עם פתק במקום תמונה. דגן נחשב מלא רק אם כתוב "מלא" בשם שלו.</p></form>
<button id="cp" data-copy="stock" class="lk">העתקת סיכום הרשימה</button><textarea id="out" rows="5" hidden aria-label="טקסט להעתקה" style="margin-top:10px"></textarea>`,
kids:()=>`<button id="k-back" class="lk" data-tab="set">חזרה להגדרות</button><div class="cols">${S.kids.map((k,i)=>{const on=kidAt===i||S.kids.length===1,n=R.all(S).filter(p=>R.blocked(p,k)).length,T=Object.keys(k.log).map(id=>[find(id),k.log[id]]).filter(x=>x[0]).sort((a,b)=>b[1].t-a[1].t);return `<section class="kc"><div class="hd">${face(k)}<span><h2>${esc(nameOf(k))}</h2><small>גיל ${k.age}, ${k.alg.length?(k.alg.length>1?'אלרגיות: ':'אלרגיה: ')+k.alg.join(', '):'בלי אלרגיות'}${R.speaks(k)?', עם הקראה':''}</small></span>${S.kids.length>1?`<button id="ke${i}" class="ed" data-kid="${i}" aria-expanded="${on}">${on?'סגירה':'עריכה'}</button>`:''}</div>${on?`
<div class="f2"><div><label for="n${i}">שם הדמות</label><input id="n${i}" data-name="${i}" maxlength="14" autocomplete="off" value="${esc(k.n)}"></div><div><label for="age${i}">גיל</label><select id="age${i}" data-age="${i}">${[3,4,5,6,7,8,9,10].map(a=>`<option ${a===k.age?'selected':''}>${a}</option>`).join('')}</select></div></div>
<p class="lead">אין צורך בשם אמיתי. בכל גיל רואים את כל מה שיש בבית. מגיל 6 נפתחים שילובים, ומגיל 8 גם הסברים, מתכונים ותכנון של הימים הבאים.</p>
<p class="lbl">אלרגיות, של הילד או של הגן והכיתה</p><div class="row">${R.ALLERGENS.map((a,j)=>btn(`al${i}-${j}`,a,k.alg.includes(a),`data-alg="${i}" data-v="${a}"`)).join('')}</div><p class="lead" style="margin-top:8px">${n?`${n} מוצרים מוסתרים בגלל גיל או אלרגיה.`:'שום מוצר לא מוסתר.'}</p>
<div class="grp"><div class="rw">${rowIn('hear','הקראה בקול')}<button id="vt${i}" class="ed" data-try>דוגמה</button><button id="vy${i}" class="tgl" data-voice="${i}" data-v="${R.speaks(k)?0:1}" role="switch" aria-checked="${R.speaks(k)}" aria-label="הקראה בקול"></button></div><p class="warn vm" id="vm${i}" role="alert"></p>
${T.length?`<details class="rwd"><summary class="rw">${rowIn('heart',`מה כבר טעמו (${T.length})`)}<u></u></summary><div class="open"><ul>${T.map(([p,e])=>`<li>${esc(p.n)}: ${e.t===1?'פעם אחת':e.t===2?'פעמיים':e.t+' פעמים'}${e.l?', אהבו':Riddles.bite(k,p)?', עוד מתרגלים':''}</li>`).join('')}</ul><p>לפעמים צריך 8 עד 10 טעימות ויותר עד שטעם חדש נעים, ויש טעמים שלא יאהבו וזה בסדר. לכן הדמות מזמינה מדי פעם לביס קטן מירק או פרי שטעמו ועוד לא אהבו, אחד בכל פעם ובלי ללחוץ. אחרי 10 טעימות היא מפסיקה להציע אותו.</p></div></details>`:''}${know(k)}${S.kids.length>1?(sure===i?`<div class="rw"><span>למחוק את ${esc(nameOf(k))}?</span><button id="dy${i}" class="main" data-del="${i}">כן, למחוק</button><button id="dn${i}" class="ed" data-keep>ביטול</button></div>`:`<button id="dl${i}" class="rw del" data-ask="${i}">${rowIn('clear','מחיקת הדמות')}</button>`):''}</div>`:''}</section>`}).join('')}</div>
${S.kids.length<6?'<button id="addkid" class="main ok">הוספת ילד או ילדה</button>':''}<p class="lead" style="margin-top:12px"><b>באלרגיה תמיד בודקים את האריזה.</b> הסינון לפי הרכב כללי ולא לפי תווית של יצרן מסוים.</p>`,
set:()=>{const run=S.days.slice().sort(),span=run.length>2&&run[run.length-1]-run[0]===run.length-1,st=link?link.status():'off',pick=(id,t,on,at)=>btn(id,t,on,at),yn=v=>v?'פעיל':'כבוי';
 return `<div class="cols flow">${group('הילדים',`<button id="t-kids" class="rw" data-tab="kids">${rowIn('kids','שמות, גילים ואלרגיות',S.kids.length>1?S.kids.length+' ילדים':'')}<u></u></button>`)}
 ${group('בטלפון הזה',
  `<div class="rwb"><div class="rw">${rowIn('sun','המסך נשאר דלוק')}${canWake?`<button id="wk2" class="tgl" data-wake role="switch" aria-checked="${wakeOn}" aria-label="המסך נשאר דלוק"></button>`:''}</div><div class="open">${canWake?`${wakeSays()}<p>כל עוד המשחק פתוח, הטלפון לא נכבה לבד. זה משתמש ביותר סוללה.</p>`:'<p>הדפדפן בטלפון הזה לא תומך בזה. באייפון צריך גרסה 18.4 ומעלה.</p>'}</div></div>`,
  link?fold('fam','phone','חיבור עוד טלפון',FAM[st]||'',family()):'',
  fold('pin','lock','קוד הורים','',`<button id="newpin">החלפת קוד</button><p>הקוד עוצר ילדים, הוא לא הגנה על מידע. ${link?'לכל טלפון יש קוד משלו.':'הכול נשמר רק בדפדפן הזה, ולכן טלפון אחר לא יראה את אותם נתונים.'}</p>`),
  window.Pwa?fold('pwa','down','התקנה במכשיר',Pwa.state(),Pwa.panel()):'')}
 ${group('ימים ושעות',
  fold('when','clock','מתי בוחרים',S.when==='hours'?`${S.from} עד ${S.to}`:'תמיד פתוח',`<div class="row">${pick('wh-a','תמיד פתוח',S.when==='always','data-when="always"')}${pick('wh-h','בשעות קבועות',S.when==='hours','data-when="hours"')}</div>${S.when==='hours'?`<div class="row" style="margin-top:12px"><label for="from">מ־</label><input id="from" type="time" value="${S.from}" style="width:auto"><label for="to">עד</label><input id="to" type="time" value="${S.to}" style="width:auto"></div>`:''}<p>אחר הצהריים מספרים מה טעמו היום ובוחרים ליום הלימודים הבא. עד 12:00 מסך "מה להכין" מציג את הקופסה של היום.</p>`),
  fold('days','week','ימי גן ובית ספר',span?`${DL[run[0]]} עד ${DL[run[run.length-1]]}`:run.map(i=>DL[i]).join(', '),`<div class="days">${DL.map((d,i)=>`<button id="d${i}" data-day="${i}" aria-label="יום ${DAY[i]}" aria-pressed="${S.days.includes(i)}">${d}</button>`).join('')}</div>`))}
 ${group('מה מותר בקופסה',
  fold('kosher','split','בשר וחלב',S.kosher?'עם הפרדה':'בלי הפרדה',`<div class="row">${pick('ko-1','עם הפרדה',S.kosher,'data-kosher="1"')}${pick('ko-0','בלי הפרדה',!S.kosher,'data-kosher="0"')}</div><p>כשההפרדה פעילה, מי שבחר מוצר בשרי לא יראה מוצרים חלביים באותה קופסה, ולהפך.</p>`),
  fold('white','bread','לחם רגיל, לא מלא',S.white===R.NOLIMIT?'המשחק מנהל':S.white===1?'יום בשבוע':S.white+' ימים בשבוע',`<div class="row">${[R.NOLIMIT,1,2,3,4].map(n=>btn('wh'+n,n===R.NOLIMIT?'המשחק מנהל':n===1?'יום אחד':n+' ימים',S.white===n,`data-white="${n}"`)).join('')}</div><p>כמה ימים בשבוע כל ילד יכול לבחור לחם רגיל. הספירה מתחילה מחדש ביום ראשון. כשהמשחק מנהל, הוא זמין בכל יום אחרי הלחמים המלאים, וההבדל נראה במסע של הדמות. כשאין בבית דגן אחר, הלחם הרגיל נשאר זמין. לחם חצי חצי מופיע כשיש בבית גם רגיל וגם מלא, ולא נספר.</p>`),
  fold('sweet','heart','מתוק מזין',S.sweet===R.NOLIMIT?'בלי הגבלה':S.sweet===1?'פעם בשבוע':S.sweet===2?'פעמיים בשבוע':S.sweet+' פעמים בשבוע',`<div class="row">${[2,1,3,R.NOLIMIT].map(n=>btn('sw'+n,n===2?'המשחק מנהל: פעמיים':n===1?'פעם בשבוע':n===3?'3 פעמים':'בלי הגבלה',S.sweet===n,`data-sweet="${n}"`)).join('')}</div><p>סילאן, דבש, ממרח תמרים, ממרח פרי, כדורי תמרים ועוגיות שיבולת שועל ובננה. מופיעים רק אם סימנתם במלאי שיש בבית, אחד בכל קופסה, ולא בבקשות מהסופר. הילדים רואים כמה פעמים נשארו השבוע. פעמיים בשבוע זו ברירת מחדל שלנו, ולא המלצה רפואית.</p>`),
  fold('some','fork','נקניק',R.stocked(S,R.SOME)?S.some==='auto'?'המשחק מנהל':S.some==='week'?'פעם בשבוע':'יום '+DAY[+S.some[1]]:'לא בבית',`<div class="row">${btn('so-auto','המשחק מנהל',S.some==='auto','data-some="auto"')}${btn('so-week','פעם בשבוע',S.some==='week','data-some="week"')}</div><p style="margin-bottom:6px">או ביום קבוע:</p><div class="days">${DL.map((x,i)=>S.days.includes(i)||S.some==='d'+i?`<button id="so-${i}" data-some="d${i}" aria-label="נקניק ביום ${DAY[i]}" aria-pressed="${S.some==='d'+i}">${x}</button>`:'').join('')}</div>${S.some[0]==='d'&&!S.days.includes(+S.some[1])?'<p class="warn">היום הזה לא מסומן כיום לימודים, ולכן הנקניק לא יופיע.</p>':''}<p>${R.stocked(S,R.SOME)?'מסומן עכשיו שיש בבית.':'לא מופיע אצל הילדים, כי לא מסומן במלאי שיש נקניק בבית.'} כשהמשחק מנהל, הוא מופיע לכל היותר פעם ב־28 ימים, לפי המלצת משרד הבריאות מ־2015 על בשר מעובד. המשחק לא מציע אותו מעצמו, ולא נותן אותו כפרס.</p>`),
  fold('hot','oven','מנות חמות',S.hot?S.crisp?'חטיף גבינה עד '+S.crisp:'בלי חטיף גבינה':'כבוי',`<div class="row">${btn('ho-1','עם מנות חמות',S.hot,'data-hot="1"')}${btn('ho-0','בלי',!S.hot,'data-hot="0"')}</div><p>טוסט, פיצה וחטיף גבינה, בטוסטר, בתנור או במיקרו. אם אין זמן לזה בבוקר, אפשר לכבות, ויישארו כריך, פיתה וטורטייה.</p>${S.hot?`<p class="lbl">כמה פרוסות גבינה בחטיף, לכל היותר</p><div class="row">${[0,1,2,3,4].map(n=>btn('cr'+n,n||'בלי',S.crisp===n,`data-crisp="${n}"`)).join('')}</div><p>החטיף מופיע כשיש בבית גבינה צהובה. "בלי" מסתיר את החטיף, והגבינה עצמה נשארת.</p>`:''}`))}
 <p class="lead">מה שקבעתם תמיד גובר, והכלל זהה לכל הילדים. הם לא רואים איסור, המוצר פשוט לא מופיע באותו יום.</p>
 ${group('לימוד ומשחק',
  fold('quiz','ask','שאלות וחידות',yn(S.ask),`<div class="row">${btn('qz-1','עם שאלות וחידות',S.ask,'data-quiz="1"')}${btn('qz-0','בלי',!S.ask,'data-quiz="0"')}</div><p>בהתחלה הדמות מסבירה. אחרי כמה ימים היא שואלת ומשחקת חידות על הקופסה, ובסוף הילדים מסבירים לה. עד גיל 5 היא מדברת על טעם, צבע ופריכות, ומגיל 6 גם על למה האוכל טוב לגוף. דבר אחד קצר ביום, אחרי שסוגרים את הקופסה. בלי שאלות וחידות נשאר רק בלש האוכל. מה שכבר מובן מופיע כאן למעלה, אצל הילדים.</p>`),
  fold('road','map','מסע הבוקר','',`<p>הנוף מאחורי הדמות הוא הבוקר: בית, משחקים, ציור, סיפור וצהריים. כל דבר שנכנס לקופסה מקדם אותה, וקופסה מאוזנת מגיעה עד הצהריים. דגן מלא מקדם יותר מלחם רגיל. זו הדגמה פשוטה, ולא תחזית לגוף של הילד. אין ציונים, ואף פעם לא חסר משהו שאין בבית או שאסור לילד. כשצבע מסוים של ירק או פרי לא היה בקופסה כל השבוע, או כשחוזר תמיד אותו חלבון, הדמות מזמינה לגוון ממה שיש בבית. ביום שאחרי שואלים מתי נהיו רעבים, כדי שילמדו להקשיב לבטן. אפשר לדלג.</p>`),
  fold('spy','spy','בלש האוכל','',`<p>אחרי שסוגרים את הקופסה מחכה תעלומה קצרה, אחת ליום. הילדים מנחשים, בודקים בזכוכית מגדלת ומגלים. אין ניקוד. מגיל 6 יש גם הסבר, ומגיל 8 גם תווית לדוגמה. התמונות והתוויות הן להמחשה, ולא של מוצר מסוים.</p>`))}
 ${group('עוד',
  fold('back','copy','גיבוי ומעבר למכשיר אחר','',`<p>מעתיקים את הגיבוי, שולחים לעצמכם, ומדביקים כאן במכשיר השני. יש בו מלאי, דמויות ואלרגיות, בלי קוד ההורים.</p><div class="row"><button id="bkcopy">העתקת הגיבוי</button></div><label class="lbl" for="bk" style="display:block;margin-top:14px">שחזור מגיבוי</label><textarea id="bk" rows="3" dir="ltr" autocomplete="off" spellcheck="false" placeholder=""></textarea><button id="bkload" style="margin-top:8px">שחזור</button><p id="bkmsg" role="status"></p>`),
  fold('cred','info','קרדיטים','',`<p>הקול נוצר עם BlueTTS ומודל BlueV3, לפי קול מתוך מאגר LibriTTS-R (CC BY 4.0), ועובד לקול מצויר. תלת ממד: three.js. גופנים: Assistant ו-Fredoka (OFL).</p>`))}</div>`}};
const clock=t=>new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
const famState=()=>({ok:`מסונכרן. עודכן ${new Date(link.when()).toDateString()===new Date().toDateString()?'היום':'בתאריך '+new Date(link.when()).toLocaleDateString('he-IL',{day:'numeric',month:'numeric'})} ב-${clock(link.when())}.`,wait:'מחובר, מחכים לאינטרנט. השינויים שמורים כאן ויישלחו אחר כך.',old:'בטלפון הזה המשחק בגרסה ישנה, ולכן הסנכרון עצר. השינויים שמורים כאן ויעברו מיד אחרי העדכון.',gone:'השיתוף הסתיים. הנתונים נשארו בטלפון הזה, ואפשר לחבר מחדש.'})[link.status()]||'';
// how the phones stand, and one button: to sync now, or to update when this phone is behind. In the settings and above what to make.
// says what really stopped it, so that a screenshot is enough to know where to look
const trouble=w=>navigator.onLine===false?'אין אינטרנט בטלפון הזה.':/^server/.test(w)?`השרת ענה, אבל לא קיבל את הבקשה (קוד ${w.slice(7)}). כדאי לנסות שוב בעוד דקה.`:/^here/.test(w)?`משהו השתבש בטלפון הזה (${w.slice(5)}). סוגרים את המשחק לגמרי ופותחים שוב.`:'הטלפון הזה לא מצליח להגיע לשרת. כדאי לעבור מ-Wi-Fi לרשת הסלולרית או להפך, ואם יש VPN, חוסם פרסומות או סינון אתרים, לכבות אותו ולנסות שוב.';
let synMsg='',synBusy=false;
const synHtml=()=>{const st=link?link.status():'off';return st==='off'?'':`<span>${famState()}</span>${st==='gone'?'':`<button id="syn" class="${st==='old'?'main':''}" ${synBusy?'disabled':''}>${st==='old'?synBusy?'מעדכנים':'לעדכן עכשיו':synBusy?'מסנכרנים':'לסנכרן עכשיו'}</button>`}<span role="status">${synMsg}</span>`};
const FAM={ok:'מסונכרן',wait:'מחכה לאינטרנט',old:'צריך לעדכן',gone:'הסתיים',off:'לא מחובר'};
const synRow=()=>link&&link.status()!=='off'?`<div class="syn" id="synrow">${synHtml()}</div>`:'';
const synShow=()=>{const x=$('synrow'),r=document.querySelector('#rw-fam i');if(x)paint(x,synHtml());if(r)r.textContent=FAM[link.status()]};
const synNow=async()=>{if(synBusy)return;synBusy=true;synMsg='';synShow();const old=link.status()==='old';
  if(old){const ok=window.Pwa&&await Pwa.update(true);synMsg=ok?'':'הגרסה החדשה עוד לא ירדה. סוגרים את המשחק לגמרי, פותחים שוב, ומחכים חצי דקה.'}
  else{await link.run();for(let i=0;i<20&&link.dirty()&&link.status()==='ok';i++)await new Promise(r=>setTimeout(r,250));const st=link.status();synMsg=st==='ok'?link.dirty()?'עוד רגע. שינוי אחד עדיין בדרך.':'הכול עבר. אם בטלפון השני לא רואים, לוחצים שם על אותו כפתור.':st==='wait'?trouble(link.why()):''}
  synBusy=false;synShow()};
const family=()=>{const st=link.status(),on=st==='ok'||st==='wait'||st==='old';return `<div id="fam">${synRow()}
${on?`<p>כדי לחבר עוד טלפון או טאבלט, שולחים את הקוד. הוא כמו מפתח: מי שמחזיק בו רואה את הנתונים, ולכן שולחים רק למי שסומכים עליו.</p><div class="row"><button id="fmshare" class="main">לשלוח את הקוד</button></div><textarea id="fmcode" rows="4" readonly hidden aria-label="ההודעה עם הקוד"></textarea><div class="row" style="margin-top:12px"><button id="fmleave">לנתק את הטלפון הזה</button><button id="fmend">לבטל את הקוד לכולם</button></div>`
:`<p>שני הורים, או טלפון וטאבלט, יכולים לראות אותם נתונים: מלאי, ילדים, אלרגיות, קופסאות ובקשות מהסופר. הנתונים ננעלים בטלפון לפני שהם נשלחים, ורק מי שיש לו את הקוד יכול לפתוח אותם.</p><div class="row"><button id="fmnew" class="main">ליצור קוד בטלפון הזה</button></div><label class="lbl" for="fmin" style="display:block;margin-top:14px">קיבלתם קוד מטלפון אחר? מדביקים כאן את כל ההודעה</label><textarea id="fmin" rows="3" autocomplete="off" spellcheck="false"></textarea><button id="fmjoin" style="margin-top:8px">להתחבר</button>`}<p id="fmmsg" role="status" style="margin:10px 0 0"></p></div>`};
const invite=()=>`חבר לארוחת בוקר: פותחים את המשחק בטלפון השני, נכנסים ל"להורים", "הגדרות", "חיבור עוד טלפון", ומדביקים את כל ההודעה הזאת.\n${link.code()}`;
let found=null;
const famClick=async b=>{const say=t=>{const m=$('fmmsg');if(m)m.textContent=t},sure=t=>{if(b.dataset.sure==='1')return true;b.dataset.sure='1';b.textContent='כן, בטוח';say(t);return false};
  try{
    if(b.id==='fmnew'){b.disabled=true;say('רגע, יוצרים קוד.');await link.start();draw();say('הקוד מוכן. עכשיו שולחים אותו לטלפון השני.')}
    else if(b.id==='fmshare'){const t=invite(),x=$('fmcode'),show=()=>{x.hidden=false;x.value=t;x.focus();x.select()};if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}
      try{await navigator.clipboard.writeText(t);say('ההודעה עם הקוד הועתקה. מדביקים אותה בוואטסאפ או במייל לטלפון השני.')}catch(e){show();say('אפשר להעתיק את ההודעה מהתיבה.')}}
    else if(b.id==='fmjoin'){if(b.dataset.sure==='1'&&found){found.go();found=null;unlocked=true;draw();say('מחובר! מעכשיו הנתונים משותפים.');return}
      const c=Sync.readCode($('fmin').value);if(!c)return say('לא מצאנו קוד בטקסט. כדאי להעתיק שוב את כל ההודעה.');say('רגע, מחפשים.');found=await link.look(c);if(!found)return say('הקוד הזה כבר לא פעיל. מבקשים קוד חדש מהטלפון הראשון.');if(found.old){found=null;return say('יש גרסה חדשה של המשחק. סוגרים אותו לגמרי ופותחים שוב, והחיבור ימשיך.')}
      b.dataset.sure='1';b.textContent='כן, להתחבר';say(`מצאנו: ${found.S.kids.map(k=>k.n||'דמות').join(', ')}. החיבור מחליף את מה ששמור בטלפון הזה.`)}
    else if(b.id==='fmleave'){if(sure('הנתונים יישארו גם כאן וגם אצל האחרים, אבל שינויים כבר לא יעברו.')){link.leave();draw()}}
    else if(b.id==='fmend'){if(sure('כל הטלפונים יתנתקו והעותק המשותף יימחק. בכל טלפון יישארו הנתונים שלו.')){await link.end();draw()}}
  }catch(e){b.disabled=false;say(trouble(e.why||'here '+e.name))}};
const state=p=>S.off.includes(p.id)?'off':S.stock.includes(p.id)?'in':'out';
const inv=()=>{const L=q?R.seek(R.all(S).filter(p=>p.cat!==7&&!p.from),q,true):R.all(S).filter(p=>p.cat!==7&&!p.from&&(cat<0||p.cat===cat)&&(filt==='off'?state(p)==='off':state(p)!=='off'&&(filt==='all'||(filt==='now'?R.season(p)==='now':state(p)===filt))));
  if(q){$('inv').innerHTML=(L.length?`<div class="ls">${L.map(row).join('')}</div>`:'<p>לא מצאנו מוצר שמתחיל כך.</p>')+(R.all(S).some(p=>p.n===q)?'':`<button id="addq" style="margin-top:10px">להוסיף את "${esc(q)}" כמוצר חדש</button>`);return count()}
  const all=cat>=0&&filt==='all',n=[...R.CATS.keys()].filter(i=>i!==7),to=all?n[n.indexOf(cat)+1]:0,hid=all?R.all(S).filter(p=>p.cat===cat&&!p.from&&state(p)==='off').length:0;
  $('inv').innerHTML=R.CATS.map((c,i)=>{const X=L.filter(p=>p.cat===i);return X.length?`<div class="gth"><h2 class="gt">${c.name}</h2>${all?`<span class="all" role="group" aria-label="לסמן את כל הקטגוריה"><span>לכולם:</span>${[['in','יש'],['out','אין'],['off','לא אצלנו']].map(([v,t])=>`<button id="all-${v}" class="lk" data-all="${v}">${t}</button>`).join('')}</span>`:''}</div><div class="ls">${X.map(row).join('')}</div>`:''}).join('')+(hid?`<p style="margin:12px 4px 0">${L.length?'':'כל המוצרים כאן מסומנים "לא אצלנו". '}<button id="k-off" class="lk" data-filt="off">${hid===1?'מוצר אחד מוסתר':hid+' מוצרים מוסתרים'}. להציג</button></p>`:'')+(to?`<button id="k-next" class="main ok" data-cat="${to}">הלאה: ${R.CATS[to].name}</button>`:'');if(!L.length&&!hid)$('inv').innerHTML=filt==='off'?'<p>אין מוצרים מוסתרים.</p>':'<p>אין מוצרים שמתאימים לחיפוש.</p>';count()};
const MON=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const seas=p=>{const v=R.season(p),r=R.SEASON.get(p.id);return v==='all'?'<small>כל השנה</small>':r?`<small class="${v==='now'?'sea':''}">${v==='now'?'בעונה עכשיו':'לא בעונה עכשיו'}: ${MON[r[0]-1]} עד ${MON[r[1]-1]}</small>`:''};
// One thin line, like the shopping list: ticked is at home. The rest opens with a tap.
let editing='';   // the product whose kinds are being chosen
const kindRows=p=>{const K=R.kindsOf(S,p.id),H=R.homeKinds(S,p.id),W=R.wanted(S,p.id),id=esc(p.id);return K.length?`<div class="kns">${K.map((k,i)=>{const h=H.includes(k),w=W.includes(k),n=esc(p.n+' '+k);return `<div class="kln ${h?'':'no'}"><button id="kh-${id}-${i}" class="tk" data-kh="${esc(k)}" data-id="${id}" aria-pressed="${h}" aria-label="יש בבית: ${n}"><i></i></button><b>${esc(k)}</b>${h?'':`<button id="kc-${id}-${i}" class="lk" data-kc="${esc(k)}" data-id="${id}" aria-pressed="${w}">${w?'✓ בקניות':'+ לקניות'}<span class="sr">: ${n}</span></button>`}</div>`}).join('')}</div>`:''};
const kindEdit=p=>{const K=R.kindsOf(S,p.id),id=esc(p.id);return `<div class="fx"><p>${K.length?'אילו סוגים אתם קונים?':'אילו סוגים אתם קונים? אחר כך מסמנים מה יש עכשיו בבית.'}</p><div class="ig">${R.offeredKinds(S,p.id).map((k,i)=>`<button id="ks-${id}-${i}" class="chp" data-ks="${esc(k)}" data-id="${id}" aria-pressed="${K.includes(k)}">${K.includes(k)?'✓ ':''}${esc(k)}</button>`).join('')}</div><form id="kform" class="oth" data-id="${id}"><input id="kn" maxlength="14" autocomplete="off" aria-label="סוג אחר, למשל 22%" placeholder="למשל 22%"><button class="lk">הוספה</button></form><div class="lks"><button id="kdone" class="lk" data-id="${id}">סיום</button></div></div>`};
const row=p=>{const s=state(p),on=info===p.id,id=esc(p.id),have=R.homeKinds(S,p.id),hid=S.kids.map(k=>[k.n,R.blocked(p,k)]).filter(x=>x[1]),side=s==='out'?`<button data-cart="${id}" aria-pressed="${R.coming(S,p.id)}" class="lk sdl">${S.cook.includes(p.id)?'✓ מכינים':S.cart.includes(p.id)?'✓ בקניות':'+ לקניות'}<span class="sr">: ${esc(p.n)}</span></button>`:s==='off'?`<button data-st="out" data-id="${id}" class="lk sdl">להחזיר<span class="sr">: ${esc(p.n)}</span></button>`:'';
  return `<div class="itm st-${s}"><div class="ln"><button id="st-${id}" class="tk" data-st="${s==='in'?'out':'in'}" data-id="${id}" aria-pressed="${s==='in'}" aria-label="יש בבית: ${esc(p.n)}"><i></i></button><button class="lb" data-info="${id}" aria-expanded="${on}">${pic(p)}<span class="nm"><b>${esc(p.n)}</b>${s==='off'?'<small>לא אצלנו</small>':''}${hid.map(w=>`<small class="warn">מוסתר אצל ${esc(w[0]||'הילד')}: ${w[1]}</small>`).join('')}</span>${have.length?`<span class="pcs">${have.map(esc).join(', ')}</span>`:''}<u></u></button>${side}</div>${on&&editing===p.id?kindEdit(p):on?`${s==='off'?'':kindRows(p)}<div class="fx">${facts(p)}<div class="lks">${s!=='off'&&R.KINDS[p.id]?`<button id="kedit" class="lk" data-id="${id}">${R.kindsOf(S,p.id).length?'הסוגים שלנו':'אחוזי שומן'}</button>`:''}${s==='off'?'':`<button class="lk" data-st="off" data-id="${id}">לא אצלנו, להסתיר</button>`}${p.mine?`<button class="lk" data-rm="${id}">מחיקה</button>`:''}</div></div>`:''}</div>`};
const count=()=>{const A=R.all(S).filter(p=>p.cat!==7&&!p.from);FILT.slice(1,4).forEach(([f,t],i)=>{$('filt').options[i+1].textContent=`${t} (${A.filter(p=>state(p)===f).length})`})};
const copy=async(b,t)=>{try{await navigator.clipboard.writeText(t);const o=b.textContent;b.textContent='הועתק';setTimeout(()=>b.textContent=o,1600)}catch(e){$('out').hidden=false;$('out').value=t;$('out').select()}};
const sift=f=>{if(f!=='all')cat=-1;else if(filt!=='all')cat=0;filt=f};   // a filter looks through all the categories
const draw=()=>{panel();if(tab==='stock'){inv();const c=$('cts'),k=$('k-'+cat).getBoundingClientRect(),o=c.getBoundingClientRect();c.scrollLeft+=k.left+k.width/2-o.left-o.width/2}};
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(b.id==='toKid')return leave();
  const fresh=(sel,id=d.id||d.cart)=>{const at=x=>x.dataset.id||x.dataset.cart||x.dataset.info,box=b.closest('.itm');box.outerHTML=row(find(id));const n=[...document.querySelectorAll(sel)].find(x=>at(x)===id);if(n)n.focus({preventScroll:true});count();oopsBar()};
  if(evClick(b,d))return;
  if(b.id==='syn'){synNow();return}
  if('wake' in d){wakeOn=!wakeOn;refused=false;try{localStorage.setItem('buddywake',JSON.stringify(wakeOn))}catch(e){}if(!wakeOn&&held){held.release();held=null}holdOn();return draw()}
  if(d.row){if(d.row==='rec')rec=redit=rq='';opened=opened.includes(d.row)?opened.filter(x=>x!==d.row):[...opened,d.row];return draw()}
  if(d.kid){kidAt=kidAt===+d.kid?-1:+d.kid;sure=-1;draw();const c=b.id&&$(b.id);if(c&&kidAt>=0)c.closest('.kc').scrollIntoView({block:'nearest'});return}
  if(d.fold){did.open=did.open.includes(d.fold)?did.open.filter(x=>x!==d.fold):[...did.open,d.fold];keepPrep();return draw()}
  if(d.prep){const at=b.closest('.bl').id,L=PIN().done;did.done=L.includes(d.prep)?L.filter(x=>x!==d.prep):[...L,d.prep];const shut=()=>$(at).classList.contains('shutb');did.open=did.open.filter(x=>'bk-'+x!==at||did.done.length>L.length);keepPrep();draw();if(shut()){$('fd-'+at.slice(3)).focus({preventScroll:true});$(at).scrollIntoView({block:'nearest'})}return}
  if(d.pk){const L=pickFor(d.id),N=L.includes(d.pk)?L.filter(k=>k!==d.pk):[...L,d.pk];if(N.length)picked[d.id]=N;return draw()}
  if(d.kw){const on=!R.wanted(S,d.id).includes(d.kw),n=find(d.id).n+' '+d.kw;if(on)R.wantKind(S,d.id,d.kw,true,Date.now());else undoable('הוסר: '+n,()=>R.wantKind(S,d.id,d.kw,false,Date.now()));rec=R.wanted(S,d.id).length?'b:'+d.id+'|'+R.wanted(S,d.id)[0]:'';save();return draw()}
  if(d.kh||d.kc||d.ks||b.id==='kedit'||b.id==='kdone'){const p=find(d.id),on=b.getAttribute('aria-pressed')!=='true';
    if(d.kh)R.hasKind(S,p.id,d.kh,on,Date.now());else if(d.kc)R.wantKind(S,p.id,d.kc,on,Date.now());else if(d.ks)R.setKind(S,p.id,d.ks,on);else editing=b.id==='kedit'?p.id:'';if(d.kh||d.kc||d.ks)save();
    fresh('[data-info]',p.id);const n=$(b.id)||$('kdone')||$('kedit');if(n)n.focus({preventScroll:true});return}
  if(d.cart){R.coming(S,d.cart)?R.decline(S,d.cart,Date.now()):R.buy(S,d.cart,Date.now());save();return fresh('[data-cart]')}
  if(d.all){const L=R.all(S).filter(p=>p.cat===cat&&!p.from&&state(p)!=='off').map(p=>p.id);undoable(`${R.CATS[cat].name}: ${{in:'הכול יש',out:'הכול אין',off:'הכול הוסתר'}[d.all]}`,()=>R.setStock(S,L,d.all,Date.now()),3e4);save();inv();oopsBar();return ($('all-'+d.all)||$('undoit')).focus({preventScroll:true})}
  if(b.id==='undoit'){undoIt();return draw()}
  if(b.classList.contains('tk')){if(b.id===ticked[0]&&Date.now()-ticked[1]<400)return;ticked=[b.id,Date.now()]}
  if(d.info){editing='';const was=info;info=was===d.info?'':d.info;if(was&&was!==d.info){const o=[...document.querySelectorAll('[data-info]')].find(x=>x.dataset.info===was);if(o)o.closest('.itm').outerHTML=row(find(was))}return fresh('[data-info]',d.info)}
  if(d.st){const p=find(d.id),was=state(p),go=()=>R.setStock(S,[d.id],d.st,Date.now());
    if(d.st==='off'){undoable('הוסתר: '+p.n,go);save();info='';if(q)return fresh('.lb');inv();oopsBar();return $('undoit').focus({preventScroll:true})}
    go();save();return fresh(was==='off'||b.classList.contains('tk')?'.tk':'.lb')}   // a double tap must not tick the next line, which has just moved up
  if(d.need){if(b.classList.contains('tk'))undoable('סומן: '+d.need,()=>R.need(S,d.need,Date.now()));else R.need(S,d.need,Date.now());save();return draw()}
  if(d.rec){rec=rec===d.rec&&d.rec[0]!=='r'?'':d.rec;redit='';draw();if(rec[0]==='r')$('rback').focus();return}
  if(b.id==='rback'){rec=redit='';draw();return $('rq').focus({preventScroll:true})}
  if(d.redit){const o=R.recipe(S,d.redit);redit=d.redit;rmsg='';draft={x:o.x.join('\n'),t:o.t,sw:{},all:false};draw();return $('rx').focus()}
  if(b.id==='rcancel'){redit='';draw();return $('redit').focus()}
  if(d.sx){const L=draft.x.split('\n');L[d.sx]=R.swapLine(redit,L[d.sx],d.g,d.to);draft.x=L.join('\n');draft.sw[d.g]=d.to;rmsg='';return draw()}
  if(b.id==='sone'||b.id==='sall'){draft.all=b.id==='sall';return draw()}
  if(d.unsw){R.swapAll(S,d.unsw,'');save();draw();return $('rq').focus({preventScroll:true})}
  if(b.id==='rbase'){draft.sw={};draft.all=false;draft.x=R.recipe(S,redit).base.join('\n');rmsg='המצרכים המקוריים חזרו. לוחצים על שמירה.';draw();return $('rsave').focus()}
  if(b.id==='rsave'){if(R.setRecipe(S,redit,draft.x,draft.t)==='long'){rmsg='אין מספיק מקום. כדאי לקצר את המתכון, או למחוק מתכון אחר.';return draw()}if(draft.all)for(const g in draft.sw)R.swapAll(S,g,draft.sw[g]);redit='';save();draw();return $('redit').focus()}
  if(d.more){R.coming(S,d.more)?R.decline(S,d.more,Date.now()):R.buy(S,d.more,Date.now());save();sopen=true;const y=$('sres').scrollTop;draw();$('sres').scrollTop=y;const n=[...document.querySelectorAll('[data-more]')].find(x=>x.dataset.more===d.more);if(n)n.focus({preventScroll:true});return}
  if(b.id==='addq'){const n=q;$('new').value=n;$('add').scrollIntoView({block:'center'});$('newc').focus({preventScroll:true});return}
  if(d.copy)return copy(b,d.copy==='prep'?prepText():d.copy==='shop'?[['רשימת קניות',[...R.toBuy(S),...evb.filter(x=>x.p&&!R.toBuy(S).some(y=>y.id===x.n)).map(x=>({id:x.n,k:''}))],[...S.need,...evb.filter(x=>!x.p&&!S.need.includes(x.n)).map(x=>x.n)]],['להכין בבית',S.cook.map(id=>({id})),[]]].filter(x=>x[1].length+x[2].length).map(([t,L,N])=>t+':\n'+[...R.CATS.map((c,i)=>L.map(x=>[find(x.id),x.k]).filter(([p])=>p.cat===i).map(([p,k])=>'- '+p.n+(k?' '+k:''))).flat(),...N.map(n=>'- '+n)].join('\n')).concat(wkOnly().length?['לסוף השבוע:\n'+wkOnly().map(x=>`- ${Evening.label(x.n)}${x.amt?' '+x.amt:''}`).join('\n')]:[]).join('\n\n'):`יש בבית: ${S.stock.map(x=>x.replace(/^m:/,'')+(R.homeKinds(S,x).length?` (${R.homeKinds(S,x).join(', ')})`:'')).join(', ')}\nלא אצלנו: ${S.off.map(x=>x.replace(/^m:/,'')).join(', ')||'כלום'}\nהוספתי: ${S.mine.map(m=>m.n).join(', ')||'כלום'}`);
  if(!b.id&&!d.rm)return;                       // submit buttons
  if(d.ask==null)sure=-1;
  if(d.tab){eform=wsel=wch='';if(eday==='wk')eday='';esel=null;emore=3;echange=false;eopen='';oops=null;info=editing='';tab=d.tab;rec=redit=rq='';opened=[];kidAt=0;q=sq='';sopen=false;scrollTo(0,0)}
  else if(d.buy){const K=R.kindsOf(S,d.buy).length>1?pickFor(d.buy):[];R.buy(S,d.buy,Date.now());for(const k of K)R.wantKind(S,d.buy,k,true,Date.now());delete picked[d.buy]}else if(d.cook){R.cook(S,d.cook,Date.now());rec='c:'+d.cook;redit=''}else if(d.nobuy)undoable('הוסר: '+find(d.nobuy).n+(d.k?' '+d.k:''),()=>d.k?R.wantKind(S,d.nobuy,d.k,false,Date.now()):R.decline(S,d.nobuy,Date.now()));else if(d.got)undoable('נוסף למלאי: '+find(d.got).n+(d.k?' '+d.k:''),()=>d.k?R.hasKind(S,d.got,d.k,true,Date.now()):R.arrived(S,d.got,Date.now()));else if(d.cap!=null)S.cap=+d.cap;
  else if(d.filt)sift(d.filt);
  else if(d.cat){cat=+d.cat;if(b.id==='k-next'){draw();scrollTo(0,0);return $('k-'+cat).focus({preventScroll:true})}}
  else if(d.rm){S.mine=S.mine.filter(m=>'m:'+m.n!==d.rm);S.stock=S.stock.filter(x=>x!==d.rm);S.off=S.off.filter(x=>x!==d.rm)}
  else if(d.reopen)S.kids[+d.reopen].done=false;
  else if(d.alg){const k=S.kids[+d.alg];k.alg=k.alg.includes(d.v)?k.alg.filter(x=>x!==d.v):[...k.alg,d.v]}
  else if(d.ask)sure=+d.ask;else if(d.del){S.kids.splice(+d.del,1);S.cur=0;kidAt=0}
  else if(b.id==='addkid'){const k=R.newKid(S.kids.length%2?'m':'f');k.n=['פומפון','צמרון','פלומה','קוקו','בולי','נוצי'].find(n=>!S.kids.some(x=>x.n===n))||'';S.kids.push(k);kidAt=S.kids.length-1}
  else if(d.voice)S.kids[+d.voice].voice=d.v==='1';
  else if('try' in d){wake();const m=$(b.id.replace('vt','vm'));m.textContent=speak('היי! מה ניקח מחר לאכול?')?(clipsOk?'לא שומעים? מגבירים את העוצמה בזמן שהקול מתנגן, ובודקים שהטלפון לא על שקט ולא מחובר לאוזניות.':'אם לא שומעים עברית, אפשר לכבות את ההקראה.'):'לא נמצא קול עברי במכשיר הזה. אפשר להוסיף אותו בהגדרות המכשיר.';return}
  else if(b.id.startsWith('fm')){famClick(b);return}
  else if(b.id==='bkcopy'){const t=R.backup(S),m=$('bkmsg'),hand=()=>{const x=$('bk');x.value=t;x.focus();x.select();m.textContent='לא הצלחנו להעתיק לבד. הטקסט מסומן בתיבה, אפשר להעתיק אותו.'};try{navigator.clipboard.writeText(t).then(()=>{m.textContent='הגיבוי הועתק.'},hand)}catch(e){hand()}return}
  else if(b.id==='bkload'){const N=R.restore($('bk').value.trim(),S),m=$('bkmsg');if(!N){m.textContent='זה לא נראה כמו גיבוי שלנו. כדאי להעתיק שוב את כל הטקסט.';return}
    if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='להחליף את כל הנתונים כאן';m.textContent=`בגיבוי: ${N.kids.map(k=>k.n||'דמות').join(', ')}. השחזור מחליף את מה ששמור במכשיר הזה.`;return}S=N;save();draw();$('bkmsg').textContent='השחזור הושלם.';return}
  else if(b.id==='inst'){Pwa.install();return}
  else if(b.id==='upd'){location.reload();return}
  else if(d.when)S.when=d.when;else if(d.kosher)S.kosher=d.kosher==='1';else if(d.hot)S.hot=d.hot==='1';else if(d.white)S.white=+d.white;else if(d.sweet)S.sweet=+d.sweet;else if(d.crisp)S.crisp=+d.crisp;else if(d.some)S.some=d.some;else if(d.quiz)S.ask=d.quiz==='1';
  else if(d.day){const v=+d.day;if(S.days.includes(v)){if(S.days.length>1)S.days=S.days.filter(x=>x!==v)}else S.days.push(v)}
  else if(b.id==='newpin'){S.pin='';save();unlocked=false;return gate()}
  save();draw()});
$('panel').addEventListener('input',e=>{const t=e.target;if(t.id==='q'){q=t.value.trim();inv()}else if(t.id==='rx'||t.id==='rt'){draft[t.id[1]]=t.value;if(t.id==='rx')$('swp').innerHTML=swaps()}else if(t.id==='rq'){rq=t.value;$('rres').innerHTML=recList()}else if(t.id==='sq'){sq=t.value;$('sres').innerHTML=buyList()}else if(t.dataset.name!=null){const k=S.kids[+t.dataset.name];k.n=t.value.trim();t.closest('.kc').querySelector('h2').textContent=nameOf(k);save()}});
$('panel').addEventListener('change',e=>{const t=e.target;if(t.id==='filt'){sift(t.value);draw();$('filt').focus({preventScroll:true});return}if(t.dataset.age!=null){S.kids[+t.dataset.age].age=+t.value;save();draw()}else if((t.id==='from'||t.id==='to')&&t.value){S[t.id]=t.value;save()}});
$('panel').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='kform'){const id=e.target.dataset.id;if(R.setKind(S,id,$('kn').value,true))save();e.target.closest('.itm').outerHTML=row(find(id));count();oopsBar();return $('kn').focus({preventScroll:true})}const n=$('new').value.trim(),c=+$('newc').value;if(!n)return;if(R.all(S).some(p=>p.n===n)){$('addmsg').textContent='המוצר כבר ברשימה.';return}S.mine.push({n,c});S.stock.push('m:'+n);save();q='';filt='all';cat=c;draw();$('add').scrollIntoView({block:'center'});$('addmsg').textContent=`"${n}" נוסף ומסומן "יש".`});
// another tab changed something, or the clock moved into a new window or day
addEventListener('pwa',()=>{if(tab==='set'&&unlocked&&!$('parent').hidden&&!($('bk')||{}).value&&!($('fmin')||{}).value)draw()});
addEventListener('storage',e=>{if(e.key==='buddyfam'&&link)link.reload();if(e.key!=='buddy2')return;S=R.load(read('buddy2'));unlocked&&!$('parent').hidden?draw():$('parent').hidden&&child()});
let tick='';setInterval(()=>{const n=new Date(),k=R.isOpen(S,n)+R.ymd(R.target(S,n));if(k!==tick){tick=k;if($('parent').hidden)child()}},20000);
// the other phones of the family: on opening, on coming back, a moment after a change, on a touch when 20 seconds passed, and once a minute while someone is using the game
const server=(document.querySelector('meta[name=sync]')||{}).content;
if(server&&window.Sync&&window.isSecureContext){
  // a field counts only while someone really types in it; text that is not saved yet gets more time
  let looked=false,typed=0;for(const e of ['input','focusin'])addEventListener(e,x=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(x.target.tagName))typed=Date.now()});
  const typing=()=>{const a=document.activeElement;return !!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!!a.value&&!a.readOnly&&Date.now()-typed<(['new','bk','fmin','code','rx','rt','kn','en','ex','et'].includes(a.id)?12e4:2e3)};
  link=Sync.phone([server,'sync'],{   // 'sync': the same server through the site's own address, for networks that block the first (next.config.ts of the site)
    rel:R.REL,get:()=>S,busy:()=>!!($('parent').hidden&&(mk||drag||naming||feast||act||Object.keys(marks).length)||typing()),
    set:N=>{const id=(kid()||{}).id;S=R.load({...N,pin:S.pin,ready:true,cur:Math.max(0,N.kids.findIndex(k=>k.id===id))});forget();try{localStorage.setItem('buddy2',JSON.stringify(S))}catch(e){}},
    show:()=>{if($('parent').hidden)child();else if(unlocked)draw()},
    tell:()=>{synShow();if(link&&link.status()==='old'&&window.Pwa&&!looked){looked=true;Pwa.update(false)}}},
    {read:()=>read('buddyfam'),write:f=>{try{f?localStorage.setItem('buddyfam',JSON.stringify(f)):localStorage.removeItem('buddyfam')}catch(e){}}});
  let used=Date.now(),asked=used;for(const e of ['pointerdown','keydown'])addEventListener(e,()=>{used=Date.now();if(used-asked>2e4){asked=used;link.later(300)}},{passive:true});
  setInterval(()=>{if(!document.hidden&&(Date.now()-used<6e5||held&&unlocked))link.run()},6e4);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){used=Date.now();link.run()}else if(link.dirty())link.run(true)});
  addEventListener('focusout',()=>{if(link.dirty())link.later(600)});   // what waited while a parent was typing
  addEventListener('online',()=>link.run());link.changed();link.run()}
child();
}
