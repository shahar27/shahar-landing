// The pet's own voice: short clips made once by tools/voice.py. No DOM here except audio, so the matching can be tested alone.
{
const R=typeof module!=='undefined'?require('./rules.js'):window.Rules;
const LINES=`מה יהיה הבסיס שלנו|מה נשים בפנים|איזה ירק נצרף|איזה פרי נצרף|רוצים להוסיף טעם|ומה שותים
אוף נגמר לי הכוח מכל המשחקים|עוזרים לי למלא קופסה|גררר זו הבטן שלי|מה עוד נוסיף|יאמי נראה טעים|אני כמעט מוכן|אני כמעט מוכנה
תראו אותי|אלוף הקפצות|אלופת הקפצות|הרגליים שלי רוקדות לבד|בוינג בוינג בוינג|גלגוווול|אופס איפה הלמעלה
הקופסה מוכנה|תודה שבחרתם איתי נתראה בפעם הבאה|בוחרים יחד אחר כך|נתראה|מה נבקש מהסופר|רשמתי לבקש|טוב הורדתי
כבר ביקשנו דבר אחד|כבר ביקשנו 2 דברים|כבר ביקשנו 3 דברים|כבר ביקשנו 5 דברים|אפשר להוריד אחד ולהחליף|זה כבר ברשימת הקניות
מה טעמתם היום|מה טעמתם אתמול|מה טעמתם ביום ראשון|מה טעמתם ביום שני|מה טעמתם ביום שלישי|מה טעמתם ביום רביעי|מה טעמתם ביום חמישי|מה טעמתם ביום שישי|מה טעמתם ביום שבת
טעמתי|טעים לי|טעם חדש|בואו נחגוג|איזה כיף שטעמתם|בסדר גמור|ננסה שוב בפעם אחרת|גיליתם שילוב|שמרתי את המתכון|כאן בבית|הגיעו בבית|רוצים לטעום|היי|מה ניקח מחר לאכול`.split(/[|\n]/);
const clean=t=>t.replace(/["'׳״]/g,'').replace(/100%/g,'').replace(/[^\u05d0-\u05ea0-9]+/g,' ').trim();
// Clips are numbered by order, so products added later go to the end.
const LATE=['רוטב עגבניות','גבינת שמנת','גבינת שמנת זיתים','חלומי','משולשי גבינה','פומלה','אנונה','פיטאיה',"פיג'ויה",'ביצה מקושקשת','ביצת עין','חטיף גבינה','פשטידת ברוקולי','פשטידת תירס','פשטידת קישואים','קיש ירקות','לביבות תפוחי אדמה','לביבות קישואים','לביבות בטטה','לביבות גבינה','בורקס גבינה','שבלול תרד וגבינה','לחמניות גבינה','מאפה זעתר'];
const phrases=[...new Set([...LINES,...R.COMBOS.map(c=>c.n),...R.catalog.filter(p=>p.cat!==7&&!LATE.includes(p.n)).map(p=>p.n),'כבר ביקשנו 4 דברים',...`רוטב עגבניות|כריך|טוסט|פיתה ממולאת|פיצה|טורטייה מגולגלת|מה מכינים|מה נשים על הפיצה|עוד משהו|זה כבר מלא|אפשר להוציא משהו ולהחליף|לתוך התנור|מחכים שיתחמם|דינג|מוכן|איזה ריח טוב|איזו יצירה|מה נוסיף בצד`.split('|'),...LATE.slice(1),'כמה פרוסות נשים','לתוך המיקרו','אחרי שמתקרר זה נהיה קריספי','הופה','עוד פעם','הי הי זה מדגדג','הופ הופ','קופצים בחבל','יו יו','רוקדים היפ הופ','החישוק מסתובב סביבי','הבלון באוויר','לא נותנים לו ליפול','סקייטבורד','איזה כיף'].map(clean))];
const index=new Map(phrases.map((p,i)=>[p,i])),longest=Math.max(...phrases.map(p=>p.split(' ').length));
// Longest known phrase first; a leading "and" (ו) is dropped; words nobody recorded, like a name typed at home, are skipped.
const clips=text=>{const w=clean(text).split(' '),out=[];for(let i=0;i<w.length;){let hit=0;
  for(let n=Math.min(longest,w.length-i);n&&!hit;n--){const t=w.slice(i,i+n).join(' ');for(const v of t[0]==='ו'?[t,t.slice(1)]:[t])if(index.has(v)){out.push(index.get(v));hit=n;break}}
  i+=hit||1}return out};
const api={phrases,clips,clean};
if(typeof module!=='undefined')module.exports=api;else window.Voice=api;
}
