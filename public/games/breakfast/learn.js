// What each child already understands, and help that fades: the pet explains, then asks, then the child explains to the pet.
// Rules and content only, no DOM. Every idea moves on its own, only on different school days, and at most one question a day. A mix-up goes one step back, quietly.
{
const N=typeof module!=='undefined',R=N?require('./rules.js'):window.Rules,C=N?require('./clues.js'):window.Clues;
// How many different days before the next step. A judgement, not a number from research: change it here.
const MEET=2,RIGHT=2,AGAIN=30;   // explained | right answers at each step | days until something known is asked again
const BREADS=['לחם חיטה מלאה','לחם כוסמין מלא','לחם שיפון מלא'],PROT=['ביצה קשה','גבינה לבנה','ממרח חומוס','טונה במים','חביתה',"קוטג'",'גבינה צהובה','עדשים מבושלות'];
// a, b: what is shown for the right answer and the other one. Each place takes a product that suits this child, what is at home first, another one every time. q, tq: the same question in other words.
const TOPICS=[
{id:'whole',name:'דגן מלא מחזיק יותר זמן',go:true,tip:'בדגן מלא יש יותר סיבים, ולכן הכוח ממנו מחזיק יותר זמן!',q:['עם איזה לחם הכוח שלי יחזיק יותר זמן?','איזה לחם נבחר, כדי שלא ייגמר לי הכוח מהר?'],a:[BREADS],b:[['לחם רגיל']],
 tq:['שכחתי למה כדאי לבחור לחם מלא. למה?','למה להחליף לחם רגיל בלחם מלא?'],yes:'כי הכוח ממנו מחזיק יותר זמן',no:['כי הוא הכי לבן','כי הוא מתוק כמו עוגה'],home:'להניח זו ליד זו פרוסה מלאה ופרוסה רגילה, ולחפש יחד את הנקודות החומות.'},
{id:'prot',name:'חלבון בונה את השרירים',tip:'חלבון בונה את השרירים, ועוזר להישאר שבעים!',q:['באיזה מהם יש יותר חלבון, שבונה את השרירים?','מה יעזור לשרירים שלי להתחזק?'],a:[PROT],b:[['מלפפון','גזר','חסה','תפוח','עגבנייה']],
 tq:['בשביל מה יש לנו חלבון בקופסה?','למה כדאי שיהיה חלבון בכל קופסה?'],yes:'כדי לבנות את השרירים',no:['כדי לצבוע את הקופסה','כדי שיהיה לנו קר'],home:'לשאול בארוחת הערב: מה בצלחת בונה לנו שרירים?'},
{id:'fresh',name:'ירקות ופירות בצבעים שונים',tip:'בכל צבע של ירק ופרי יש תערובת אחרת של ויטמינים!',q:['יש לי כבר מלפפון. מה יוסיף צבע חדש?','איזה צבע עוד אין לנו ליד המלפפון?'],a:[['גמבה אדומה','עגבנייה','גזר','פלפל צהוב','פלפל כתום']],b:[['חסה','קישוא','מלפפון']],
 tq:['למה כדאי לבחור ירקות ופירות בהרבה צבעים?','למה לא לקחת בכל יום אותו ירק?'],yes:'כי בכל צבע יש ויטמינים אחרים',no:['כי לכולם יש אותו טעם','כי הם עשויים מלחם'],home:'לספור יחד כמה צבעים יש בסלט, ולבחור עוד אחד.'},
{id:'water',name:'למה צריך לשתות מים',tip:'יותר מחצי מהגוף שלנו הוא מים, ולכן חשוב לשתות!',q:['אחרי משחק בשמש, מה הגוף שלי צריך קודם?','רצנו הרבה והתחממנו. מה ניקח קודם?'],a:[['מים']],b:[['קרקרים מחיטה מלאה','פריכיות אורז מלא']],
 tq:['למה יש בקופסה גם בקבוק מים?','למה לשתות עוד לפני שצמאים מאוד?'],yes:'כי הגוף מאבד מים כשמשחקים',no:['כי הבקבוק נראה יפה','כי מים הם במקום אוכל'],home:'למלא יחד את הבקבוק, ולשאול מתי ביום הכי צמאים.'},
{id:'some',name:'נקניק אוכלים רק לפעמים',tip:'בנקניק יש הרבה מלח ועוד חומרים, ולכן אוכלים אותו רק לפעמים!',q:['מה מתאים לכל שבוע, ולא רק לפעמים?'],a:[PROT],b:[['נקניק']],
 tq:['למה אוכלים נקניק רק לפעמים?','למה לא שמים נקניק בכל יום?'],yes:'כי מוסיפים לו מלח ועוד חומרים',no:['כי יש לו צורה של עיגול','כי הוא כבד מדי לקופסה'],home:'לקרוא יחד את הרכיבים על אריזה של נקניק ועל אריזה של ביצים או גבינה.'},
{id:'mix',name:'כמה סוגי אוכל בקופסה אחת',go:true,tip:'קופסה עם כמה סוגים של אוכל נותנת לגוף יותר!',q:['איזו קופסה תביא אותי עד הצהריים?','עם איזו קופסה יישאר לי כוח לשחק?'],a:[[...BREADS,'לחם ללא גלוטן'],PROT,['גזר','עגבנייה','מלפפון','גמבה אדומה','תפוח']],b:[['לחם רגיל','לחם ללא גלוטן'],['פיתה רגילה','פריכיות אורז מלא'],['לחמנייה רגילה','פריכיות תירס']],
 tq:['למה לא לשים בקופסה רק לחם?','למה כדאי לשים בקופסה כמה סוגים של אוכל?'],yes:'כי כל סוג אוכל נותן לגוף משהו אחר',no:['כי אין מקום ללחם','כי לחם לא טעים'],home:'לתת לילדים להרכיב צלחת אחת עם דגן, חלבון וירק.'}];
TOPICS.splice(5,0,{id:'sweet',name:'גם מתוק טבעי, רק קצת',tip:'גם מתוק טבעי הוא מתוק, ולכן מספיק קצת!',q:['מה מהם מתאים לכל יום?','איזה מתוק אפשר לקחת בכל יום?'],a:[['תפוח','בננה','תות שדה','קלמנטינה']],b:[['כדורי תמרים ושיבולת שועל','דבש','סילאן ללא תוספת סוכר']],
 tq:['למה מספיק קצת מתוק?','למה לא לוקחים כדור תמרים בכל יום?'],yes:'כי הרבה סוכר לא טוב לשיניים',no:['כי הוא כבד מדי לקופסה','כי הוא לא טעים'],home:'להכין יחד כדורי תמרים, ולתת לילדים להחליט באילו ימים בשבוע לוקחים אחד.'});
// Up to age 5 the same ideas are told by taste, colour and touch. In studies, children of 3 to 5 ate less of a food after they heard what it is good for, so they do not hear about strength and muscles.
// What was learned this way is kept apart (key), so at 6 the pet explains from the beginning why.
const LITTLE={
 whole:{go:false,name:'לחם מלא הוא חום ויש לו טעם עשיר',tip:'לדגן מלא יש צבע חום וטעם עשיר!',q:['איזה לחם יותר חום?','לאיזה לחם יש צבע חום?'],tq:['מה מיוחד בלחם מלא?','איך נראה לחם מלא?'],yes:'הוא חום ויש לו טעם עשיר',no:['הוא כחול כמו הים']},
 prot:{name:'לחם טעים יותר עם עוד משהו',tip:'לחם הכי טעים לי יחד עם עוד משהו!',q:['מה נשים בתוך הכריך שלי?','עם מה נמלא את הכריך?'],a:[['ביצה קשה','גבינה לבנה','ממרח חומוס','טונה במים','חביתה','גבינה צהובה']],b:[['תפוח','קלמנטינה','אבטיח']],tq:['למה שמים משהו בתוך הכריך?','למה לא לאכול רק לחם?'],yes:'כי ככה הוא יותר טעים',no:['כדי שהוא יעוף'],home:'לשאול בארוחת הערב: מה בצלחת פריך, מה רך ומה עסיסי?'},
 fresh:{name:'לכל ירק ופרי יש טעם אחר',tip:'כל ירק ופרי מרגיש אחרת בפה: פריך, עסיסי או מתוק!',yes:'כי לכל אחד יש טעם אחר',no:['כי הם עשויים מלחם']},
 water:{name:'מים נעימים אחרי משחק',tip:'מים קרים הכי נעימים אחרי משחק!',q:['רצנו הרבה והתחממנו. מה ניקח קודם?'],tq:['למה יש בקופסה גם בקבוק מים?'],yes:'כי אחרי משחק רוצים לשתות',no:['כי הבקבוק נראה יפה']},
 some:{tip:'נקניק אוכלים רק לפעמים!',tq:['מתי אוכלים נקניק?'],yes:'רק לפעמים',no:['בכל בוקר']},
 sweet:{tq:['כמה כדורי תמרים שמים בקופסה?'],yes:'אחד קטן',no:['קופסה מלאה']},
 mix:{go:false,name:'קופסה עם כמה צבעים וטעמים',tip:'קופסה עם כמה צבעים וטעמים היא הכי כיפית!',q:['איזו קופסה יותר צבעונית?'],tq:['למה כדאי לשים בקופסה כמה סוגים של אוכל?'],yes:'כי אז יש הרבה טעמים',no:['כי אין מקום ללחם']}};
// How a bite feels, said to small children when they choose. Only where it is always true.
const BITE=new Map(Object.entries({'ביס פריך':'מלפפון|חסה|קולרבי|צנונית|סלרי|שומר|כרוב לבן|כרוב סגול|סלט ירקות קצוץ|סלט כרוב|קרקרים מחיטה מלאה|פריכיות אורז מלא|פריכיות תירס|לחם קל|מצה|חטיף גבינה','ביס פריך ומתוק':'גמבה אדומה|פלפל צהוב|פלפל כתום|גזר|תפוח','ביס עסיסי':'עגבנייה|עגבניות שרי',
 'ביס עסיסי ומתוק':'אגס|קלמנטינה|תפוז|תות שדה|ענבים|אבטיח|מלון|אפרסק|נקטרינה|שזיף|מנגו|אננס|דובדבנים','ביס חמצמץ':'קיווי|פסיפלורה|אשכולית','ביס רך ומתוק':'בננה|תאנה|תמר|פפאיה|בטטה אפויה|דלעת אפויה|בננה מעוכה עם קינמון',
 'ביס רך':'ביצה קשה|ביצה מקושקשת|חביתה|ביצת עין|מוצרלה|טופו|חלה|לחמנייה מלאה|לחמנייה רגילה|פיתה מלאה|פיתה רגילה|לאפה|ברוקולי מאודה','ביס חלק ונעים':'גבינה לבנה|ריקוטה|לאבנה|יוגורט טבעי|יוגורט יווני|ממרח חומוס|ממרח שעועית לבנה|אבוקדו|טחינה מוכנה|גבינת שמנת'}).flatMap(([t,L])=>L.split('|').map(id=>[id,t])));
const small=kid=>R.level(kid)===1,key=(kid,id)=>small(kid)?id+':s':id;
const sense=(kid,p)=>small(kid)&&BITE.get(p.id)||'';
const TALK=['בואו נגלה יחד','עכשיו הבנתי','תודה שהסברתם לי','גם אני התבלבלתי'];
const topic=(id,kid)=>{const T=TOPICS.find(t=>t.id===id);return T&&kid&&small(kid)?{...T,...LITTLE[id]}:T};
const at=(kid,id)=>(kid.know||{})[key(kid,id)]||{m:0,a:0,t:0,day:''};
const step=(kid,id)=>{const x=at(kid,id);return x.m<MEET?0:x.a<RIGHT?1:x.t<RIGHT?2:3};   // 0 the pet explains, 1 it asks, 2 the child explains, 3 known
const write=(kid,id,x)=>{kid.know={...kid.know,[key(kid,id)]:{...at(kid,id),...x,day:kid.day}}};
const meet=(kid,id)=>{const x=at(kid,id);if(id&&!step(kid,id)&&x.day!==kid.day)write(kid,id,{m:x.m+1})};
// Which ideas are in this box
const about=(S,kid)=>{const P=R.parts(kid).map(id=>R.all(S).find(p=>p.id===id)).filter(Boolean),has={some:P.some(p=>p.id===R.SOME),sweet:P.some(R.isSweet),whole:P.some(R.isWhole),prot:P.some(p=>p.slot==='prot'),fresh:P.some(R.isFresh),water:!!kid.box.water,mix:R.road(S,kid).at===R.WAY};
  return ['some','sweet','whole','prot','fresh','water','mix'].filter(id=>has[id])};
// One short explanation a day, about something that is in the box now. A parent who turned the questions off keeps the explanations.
const tip=(S,kid)=>{if(kid.tip===kid.day)return '';const L=about(S,kid).filter(id=>at(kid,id).day!==kid.day&&(!step(kid,id)||!S.ask)).sort((a,b)=>at(kid,a).day<at(kid,b).day?-1:at(kid,a).day>at(kid,b).day?1:0);
  if(!L.length)return '';kid.tip=kid.day;meet(kid,L[0]);if(at(kid,L[0]).day!==kid.day)write(kid,L[0],{});return topic(L[0],kid).tip};
const pick=(S,kid,alts,d)=>{const L=alts.map(id=>R.all(S).find(p=>p.id===id)).filter(p=>p&&!p.wg&&!R.blocked(p,kid)&&!S.off.includes(p.id)),H=L.filter(p=>R.available(p,S));return d.one(H.length?H:L)};
const side=(S,kid,L,d)=>{const P=L.map(alts=>pick(S,kid,alts,d));return P.every(Boolean)?P:null};
// The question that waits for this child, or null
const due=(S,kid)=>{if(!S.ask)return null;const days=d=>R.gap(kid.day,d);
  const L=TOPICS.map(t=>topic(t.id,kid)).filter(t=>{const s=step(kid,t.id),d=at(kid,t.id).day;return s&&d!==kid.day&&(s<3||days(d)>=AGAIN)}).sort((x,y)=>at(kid,x.id).day<at(kid,y.id).day?-1:1);
  for(const T of L){if(step(kid,T.id)>1){const no=T.no.slice(0,R.level(kid)>1?2:1),n=C.hash(kid.day+T.id)%(no.length+1);return {kind:'teach',T,q:T.tq[at(kid,T.id).t%T.tq.length],L:[...no.slice(0,n),T.yes,...no.slice(n)],yes:n}}
    const d=C.dice(kid,T.id),a=side(S,kid,T.a,d),b=side(S,kid,T.b,d);if(a&&b){const n=d.n(2);return {kind:'ask',T,q:T.q[at(kid,T.id).a%T.q.length],L:n?[b,a]:[a,b],yes:n}}}
  return null};
const answer=(kid,id,ok)=>{const s=step(kid,id),x=at(kid,id);kid.quiz=kid.day;write(kid,id,s===1?ok?{a:x.a+1}:{m:MEET-1}:s===2?ok?{t:x.t+1}:{a:RIGHT-1}:ok?{}:{t:RIGHT-1})};
// A riddle counts like a question, only while the pet is still asking about this idea, and once a day.
const practice=(kid,id,ok)=>{const s=step(kid,id),x=at(kid,id);if(x.day===kid.day)return;if(!s)meet(kid,id);else if(s===1)write(kid,id,ok?{a:x.a+1}:{m:MEET-1})};
// For the parents: what is at each step, what was not met yet, and one idea for home. Sausage and sweets are listed only after they were met: many homes never have them
const report=kid=>{const by=[[],[],[],[]],none=[];for(const t of TOPICS.map(t=>topic(t.id,kid)))if(at(kid,t.id).day)by[step(kid,t.id)].push(t);else if(t.id!=='some'&&t.id!=='sweet')none.push(t);const now=[...by[0],...by[1],...by[2],...by[3]][0];return {by,none,home:now?now.home:''}};
const api={LITTLE,BITE,small,sense,MEET,RIGHT,AGAIN,TOPICS,TALK,topic,step,meet,about,tip,due,answer,practice,report};
if(N)module.exports=api;else window.Learn=api;
}
