// The food detective (hide: names shown before the guess, when the real name would give it away): one small mystery a day, after the box is closed. The child guesses, then looks through a magnifying glass. No score and no wrong answer, only a surprise.
// Content and order only, no DOM. t: the idea in learn.js that the mystery explains. a: the answer, b: the other one. keep: which one is offered for the next box, a when it is not written, '' for none. pic: in food/ or clue/ (item), z: in clue/, what the glass shows. lab: an example label, from age 8. s: other words up to age 5, about what is seen and not about what it is good for.
{
const R=typeof module!=='undefined'?require('./rules.js'):window.Rules;
const it=(n,pic,z,lab='')=>({n,pic,z,lab});
const CLUES=[
{id:'bread',t:'whole',q:'באיזה לחם מסתתרת הקליפה של הגרעין?',a:it('לחם חיטה מלאה','food/wheat','zwheat','קמח חיטה מלא, מים, שמרים, מלח'),b:it('לחם רגיל','food/whiteb','zwhite','קמח חיטה, מים, שמרים, מלח'),find:'הנקודות החומות הן הקליפה של הגרעין!',why:'יש בה סיבים, והם עוזרים להישאר שבעים.'},
{id:'juice',q:'מי מהם ישביע אותי יותר זמן?',a:it('תפוז','food/orange','zpulp'),b:it('מיץ תפוזים','clue/juice','zjuice'),s:{q:'איפה מסתתרות שקיות קטנות של מיץ?',find:'בתפוז שלם יש המון שקיות קטנות של מיץ!'},find:'בתפוז שלם יש הרבה סיבים, ובמיץ כמעט לא!',why:'סיבים עוזרים להישאר שבעים, ולכן כדאי לבחור פרי שלם.'},
{id:'meat',t:'some',q:'איפה רואים סיבים של בשר?',a:it('חזה עוף ביתי','food/chick','zturk','חזה עוף'),b:it('נקניק','food/saus','zsaus','בשר הודו, מים, עמילן, מלח, חומרי טעם, חומר משמר'),find:'בחזה עוף מהבית רואים את הסיבים! בנקניק הכול טחון.',why:'לנקניק מוסיפים מלח ועוד חומרים, ולכן אוכלים אותו לעיתים רחוקות.'},
{id:'loops',keep:'b',q:'לאיזה דגני בוקר הוסיפו סוכר?',a:it('דגנים צבעוניים','clue/loops','zloops','קמח תירס, סוכר, מלח, צבעי מאכל, חומרי טעם'),b:it('שיבולת שועל','food/oats','zoats','שיבולת שועל'),find:'לדגנים צבעוניים מוסיפים בדרך כלל סוכר!',why:'לשיבולת שועל אפשר להוסיף פרי אמיתי לבד.'},
{id:'milk',t:'prot',q:'שניהם לבנים. מי מהם עשוי מחלב?',a:it('גבינה צפתית','food/safed','zmilk'),b:it('טופו','food/tofu','zsoy'),find:'גבינה עושים מחלב, וטופו עושים מפולי סויה!',why:'בשניהם יש חלבון, והוא משביע.'},
{id:'water',q:'באיזה ירק מסתתרים יותר מים?',a:it('מלפפון','food/cuc','zcuc'),b:it('גזר','food/car','zcar'),find:'מלפפון הוא כמעט כולו מים!',why:'לכן הוא כל כך מרענן.'},
{id:'dark',t:'whole',lv:3,hide:['לחם ראשון','לחם שני'],q:'שני הלחמים כהים. מי מהם באמת מלא?',a:it('לחם שיפון מלא','food/rye','zdark','קמח שיפון מלא, מים, שמרים, מלח'),b:it('לחם כהה','clue/ryef','zdark','קמח חיטה, מים, צבע קרמל, שמרים, מלח'),find:'הצבע לא מגלה! רק התווית מגלה.',why:'צבע קרמל יכול להפוך גם לחם רגיל לכהה.'},
{id:'hummus',t:'prot',q:'באיזה ממרח מסתתרים גרגרי חומוס?',a:it('ממרח חומוס','food/hum','zchick'),b:it('טחינה מוכנה','food/tahini','zses'),find:'חומוס עושים מגרגרים, וטחינה עושים משומשום!',why:'בגרגרי חומוס יש חלבון וסיבים, והם משביעים.'},
{id:'brine',keep:'b',q:'באיזה מלפפון מסתתר יותר מלח?',a:it('מלפפון חמוץ','food/pickl','zbrine','מלפפונים, מים, מלח, שום, שמיר'),b:it('מלפפון','food/cuc','zcuc','מלפפון'),find:'מלפפון חמוץ שוכב במי מלח, ולכן הוא מלוח!',why:'מלפפון טרי מתאים לכל יום, ומלפפון חמוץ רק לפעמים.'},
{id:'yogurt',keep:'b',q:'לאיזה יוגורט הוסיפו סוכר?',a:it('יוגורט ורוד','clue/yogp','zsug','חלב, סוכר, תותים, חומרי טעם וצבע, חיידקי יוגורט'),b:it('יוגורט טבעי','food/yog','zyog','חלב, חיידקי יוגורט'),find:'ליוגורט ורוד מהחנות מוסיפים בדרך כלל סוכר!',why:'ליוגורט טבעי אפשר להוסיף פרי אמיתי לבד.'},
{id:'balls',t:'sweet',keep:'',hide:['כדור ראשון','כדור שני'],q:'איזה כדור מתוק עשוי מפרי?',a:it('כדורי תמרים ושיבולת שועל','food/dball','zdate','תמרים, שיבולת שועל, טחינה'),b:it('כדורי שוקולד','clue/choc','zchoc','ביסקוויטים, סוכר, שמן, קקאו'),find:'כדורי תמרים עשויים מפרי!',why:'יש בהם סיבים, וגם הם מתוקים. ולכן מספיק אחד קטן.'}];
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
// The same child gets the same riddle all day, and another one tomorrow.
const dice=(kid,salt)=>{let s=hash(salt+kid.day+kid.id)||1;const n=k=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)%k};for(let i=0;i<4;i++)n(2);
  return {n,one:L=>L[n(L.length||1)],mix:L=>{const o=[...L];for(let i=o.length-1;i>0;i--){const j=n(i+1);[o[i],o[j]]=[o[j],o[i]]}return o}}};
// Not about something this child may not eat, or the family does not keep.
const fit=(S,kid)=>{const by=new Map(R.catalog.map(p=>[p.id,p]));return CLUES.filter(c=>(c.lv||1)<=R.level(kid)&&[c.a,c.b].every(x=>{const p=by.get(x.n);return !p||!S.off.includes(p.id)&&!R.blocked(p,kid)}))};
const solved=kid=>!!kid.det&&kid.det.day===kid.day;
// What was never seen comes first, from a different place for every child; then the one seen longest ago.
const next=(S,kid)=>{const L=fit(S,kid),seen=(kid.det||{}).seen||[];if(!L.length)return null;const s=hash(kid.id)%L.length,turn=[...L.slice(s),...L.slice(0,s)];
  const c=turn.find(c=>!seen.includes(c.id))||seen.map(id=>L.find(c=>c.id===id)).find(Boolean);return c&&c.s&&R.level(kid)===1?{...c,...c.s}:c};
const flip=(kid,c)=>hash(kid.day+c.id)%2===1;
const solve=(kid,c)=>{kid.det={day:kid.day,seen:[...((kid.det||{}).seen||[]).filter(x=>x!==c.id&&CLUES.some(y=>y.id===x)),c.id]}};
// What this mystery leads to: a product for the next box, or ''
const leads=c=>c.keep===''?'':c[c.keep||'a'].n;
const PATH=['בואו נבדוק בזכוכית המגדלת','בדיוק','איזו הפתעה','גילינו משהו חדש','אפשר לחפש את זה גם באמת במטבח'];
const api={leads,CLUES,PATH,hash,dice,fit,next,solved,solve,flip};
if(typeof module!=='undefined')module.exports=api;else window.Clues=api;
}
