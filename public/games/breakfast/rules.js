// Product catalogue and every rule that decides what a child may pick. No DOM here, so it can be tested alone.
{
const P=s=>s.trim().split('\n').map(x=>{const [n,a,t]=x.split('|');return [n,a||'',t||'']});
const N5='לא מתחת לגיל 5',CUT='לחתוך לאורך לרבעים לקטנים',THIN='לקטנים: פרוס דק מאוד או מאודה';
const C=[['לחמים ודגנים','אנרגיה',P(`לחם חיטה מלאה|גלוטן
לחם כוסמין מלא|גלוטן
לחם שיפון מלא|גלוטן
לחמנייה מלאה|גלוטן
פיתה מלאה|גלוטן
טורטייה מלאה|גלוטן
לחם חצי חצי|גלוטן|פרוסה אחת רגילה ופרוסה אחת מלאה
לחם רגיל|גלוטן
פיתה רגילה|גלוטן
לחמנייה רגילה|גלוטן|לבדוק ביצים ושומשום
חלה|גלוטן, ביצים|לבדוק שומשום
בגט|גלוטן
טורטייה רגילה|גלוטן
לאפה|גלוטן
בייגל ירושלמי|גלוטן, שומשום|לבדוק חלב
לחם קל|גלוטן|יש גם גרסאות מחיטה מלאה
מצה|גלוטן
קרקרים מחיטה מלאה|גלוטן
לחם ללא גלוטן||לבחור עם סיבים
פריכיות אורז מלא
פריכיות תירס
שיבולת שועל|גלוטן|יש גם גרסה המסומנת ללא גלוטן
דגני בוקר מלאים ללא תוספת סוכר|גלוטן
גרנולה ביתית|גלוטן, אגוזים|${N5} אם יש בה אגוזים שלמים
פסטה מלאה|גלוטן
קוסקוס מלא|גלוטן
בורגול|גלוטן
קינואה
כוסמת
אורז מלא
פנקייק שיבולת שועל ובננה|גלוטן, ביצים
מאפינס ירקות מקמח מלא|גלוטן, ביצים`)],
['חלבון','בנייה',P(`ביצה קשה|ביצים|לשמור בקירור
ביצה מקושקשת|ביצים|לשמור בקירור
חביתה|ביצים|לשמור בקירור
ביצת עין|ביצים|לטגן עד שגם החלמון קשה, לשמור בקירור
סלט ביצים|ביצים|לשמור בקירור. אם קנוי, לקרוא את הרכיבים
קוטג'|חלב|חלבי, קירור
גבינה לבנה|חלב|חלבי, קירור
גבינה צהובה|חלב|חלבי, קירור
חטיף גבינה|חלב|חלבי. פרוסות גבינה צהובה על נייר אפייה, במיקרו, כמה שניות בכל פעם עד שמזהיב. לקרר עד שמתקשה
מוצרלה|חלב|חלבי, קירור
אצבעות מוצרלה|חלב|חלבי, קירור. לקטנים: לקרוע לרצועות דקות
גבינה בולגרית|חלב|חלבי, קירור
גבינה צפתית|חלב|חלבי, קירור
לאבנה|חלב|חלבי, קירור
ריקוטה|חלב|חלבי, קירור
גבינת עיזים|חלב|חלבי, קירור
חלומי|חלב|חלבי, קירור. מלוחה, לפעמים
משולשי גבינה|חלב|חלבי, קירור. מעובדת ומלוחה, לפעמים
יוגורט טבעי|חלב|חלבי, קירור
יוגורט יווני|חלב|חלבי, קירור. עדיף בלי תוספת סוכר
יוגורט סויה ללא תוספת סוכר|סויה|קירור
טונה במים|דגים|קירור אחרי הפתיחה
סלט טונה|דגים, ביצים|לשמור בקירור. ביצים בגלל המיונז
סרדינים|דגים|לבדוק עצמות
סלמון אפוי|דגים|קירור, לבדוק עצמות
ממרח חומוס|שומשום|קירור
גרגרי חומוס מבושלים||למעוך לקטנים
עדשים מבושלות
קציצות עדשים||לבדוק ביצים וגלוטן במתכון
פלאפל אפוי||לבדוק גלוטן ושומשום
אדממה|סויה|בלי התרמיל
ממרח שעועית לבנה
טופו|סויה|קירור
חזה עוף ביתי||בשרי, קירור
חזה הודו ביתי||בשרי, קירור
נקניק||בשרי, קירור, לבדוק גלוטן, סויה וביצים`)],
['ירקות','צבע ופריכות',P(`מלפפון
עגבנייה
עגבניות שרי||${CUT}
גמבה אדומה
פלפל צהוב
פלפל כתום
גזר||${THIN}
קולרבי||${THIN}
צנונית||${THIN}
סלרי|סלרי|${THIN}
שומר||${THIN}
חסה
כרוב לבן
כרוב סגול
תרד
סלק מבושל
ברוקולי מאודה
כרובית אפויה
שעועית ירוקה מאודה
אפונה ירוקה||למעוך לקטנים
תירס
בטטה אפויה
דלעת אפויה
קישוא
חציל אפוי
פטריות
מלפפון חמוץ||מלוח, לפעמים
סלט ירקות קצוץ||לקטנים: לחתוך דק
סלט כרוב||לשמור בקירור. לבדוק ביצים במיונז`)],
['פירות','מתיקות טבעית',P(`תפוח||${THIN}
אגס
בננה
קלמנטינה
תפוז
פומלית
פומלה
אשכולית||לבדוק עם רופא אם נוטלים תרופות
תות שדה
ענבים||${CUT}
אבטיח||בלי גרעינים
מלון
אפרסק
נקטרינה
משמש||בלי גלעין
שזיף||בלי גלעין
מנגו
אפרסמון
קיווי
אננס
רימון||להשגיח על קטנים
גויאבה
תאנה
סברס
פפאיה
פסיפלורה
פיטאיה
אנונה||בלי הגרעינים, לא אוכלים אותם
פיג'ויה
שסק||בלי גלעין, חתוך
דובדבנים||בלי גלעין, חתוכים
ליצ'י||בלי גלעין, חתוך
אוכמניות||למעוך או לחצות לקטנים
פטל
תמר||בלי גלעין, חתוך
צימוקים וחמוציות||${N5}, נדבק לשיניים
משמש מיובש||${N5} אם לא קצוץ
רסק תפוחים ללא תוספת סוכר`)],
['ממרחים ושומנים טובים','אנרגיה לאורך זמן',P(`אבוקדו
גבינת שמנת|חלב|חלבי, קירור. הרבה שומן ומעט חלבון
גבינת שמנת זיתים|חלב|חלבי, קירור. הרבה שומן ומעט חלבון
שמנת חמוצה|חלב|חלבי, קירור. הרבה שומן ומעט חלבון
טחינה גולמית|שומשום
טחינה מוכנה|שומשום
שמן זית
זיתים||מגולענים וחתוכים לקטנים
חמאת בוטנים 100%|בוטנים|שכבה דקה. לא למסגרת עם ילד אלרגי
ממרח שקדים 100%|אגוזים|שכבה דקה. לא למסגרת עם ילד אלרגי
אגוזי מלך|אגוזים|${N5}. טחון מתאים גם קודם
שקדים|אגוזים|${N5}. טחון מתאים גם קודם
גרעיני חמנייה||${N5}
גרעיני דלעת||${N5}
זרעי צ'יה||מושרים, למשל ביוגורט
פשתן טחון
ממרח חצילים||לבדוק ביצים
ממרח פלפלים
מטבוחה||לבחור עדינה
פסטו|חלב, אגוזים
רוטב עגבניות||עדיף בלי תוספת סוכר`)],
['מתוק בקטנה','כמות קטנה, עדיף עם יוגורט או דייסה',P(`סילאן ללא תוספת סוכר||כפית
דבש||כפית, מגיל שנה ומעלה
ממרח תמרים||שכבה דקה
ממרח פרי ללא תוספת סוכר||שכבה דקה
בננה מעוכה עם קינמון
כדורי תמרים ושיבולת שועל|גלוטן|לבדוק אגוזים ושומשום
עוגיות שיבולת שועל ובננה|גלוטן|מבננה ושיבולת שועל, בלי תוספת סוכר ובלי קמח לבן. לבדוק ביצים ואגוזים`)],
['טעמים ותיבול','הופכים אותו כריך לחדש',P(`זעתר|שומשום|לבדוק גלוטן בתערובת
פפריקה מתוקה
קינמון
קקאו ללא סוכר
וניל
לימון
נענע
בזיליקום
פטרוזיליה
שמיר
בצל ירוק`)],
['שתייה','מים זו הבחירה היומית',P(`מים
מים עם נענע או לימון
חלב|חלב|קירור, בבית
משקה סויה ללא תוספת סוכר|סויה|מועשר בסידן
משקה שיבולת שועל ללא תוספת סוכר|גלוטן|מועשר בסידן`)],
['פשטידות ומאפים','אפשר להכין מראש',P(`פשטידת ברוקולי|ביצים, חלב, גלוטן|חלבי, קירור
פשטידת תירס|ביצים, חלב, גלוטן|חלבי, קירור
פשטידת קישואים|ביצים, חלב, גלוטן|חלבי, קירור
קיש ירקות|גלוטן, ביצים, חלב|חלבי, קירור
לביבות תפוחי אדמה|ביצים, גלוטן|קירור, עדיף אפויות
לביבות קישואים|ביצים, גלוטן|קירור, עדיף אפויות
לביבות בטטה|ביצים, גלוטן|קירור, עדיף אפויות
לביבות גבינה|חלב, ביצים, גלוטן|חלבי, קירור
לחמניות גבינה|גלוטן, חלב, ביצים|חלבי
מאפה זעתר|גלוטן, שומשום|לבדוק שבתערובת אין דברים נוספים`)]];

const ALLERGENS=['גלוטן','חלב','ביצים','שומשום','בוטנים','אגוזים','סויה','דגים','סלרי'];
const SLOT_OF=['grain','prot','veg','fruit','extra','extra','extra','drink','grain'];
const EGGY=['פשטידת ברוקולי','פשטידת תירס','פשטידת קישואים','קיש ירקות'];   // bakes that count as the protein
// Made at home from another product, so it has no stock of its own: product -> what it needs.
const HALF='לחם חצי חצי',CRISP='חטיף גבינה',MADE={'חטיף גבינה':'גבינה צהובה',[HALF]:'לחם רגיל'};
const PIC={"נקניק":"saus","לחם חצי חצי":"half","לחם רגיל":"whiteb","לחם קל":"lightb","פיתה רגילה":"pitaw","לחמנייה רגילה":"rollw","חלה":"challah","בגט":"baguette","טורטייה רגילה":"tortw","לאפה":"laffa","בייגל ירושלמי":"kaak","מצה":"matza","אצבעות מוצרלה":"mozs","סלט ביצים":"eggsal","סלט טונה":"tunasal","יוגורט יווני":"ygreek","שמנת חמוצה":"scream","סלט ירקות קצוץ":"chopsal","סלט כרוב":"slaw","רוטב עגבניות":"sauced","לחם חיטה מלאה":"wheat","לחם כוסמין מלא":"spelt","לחם שיפון מלא":"rye","לחם ללא גלוטן":"gfree","לחמנייה מלאה":"roll","פיתה מלאה":"pita","טורטייה מלאה":"tortf","שיבולת שועל":"oats","ביצה קשה":"egg","ממרח חומוס":"hum","גבינה צהובה":"cheese","טונה במים":"tuna","מלפפון":"cuc","עגבנייה":"tom","עגבניות שרי":"cher","פלפל כתום":"pep","גמבה אדומה":"pepr","פלפל צהוב":"pepy","גבינה לבנה":"white","קוטג'":"cott","טחינה מוכנה":"tahini","אבוקדו":"avo","זעתר":"zaatar","אגס":"pear","אפרסק":"peach","נקטרינה":"necta","משמש":"apricot","שזיף":"plum","מנגו":"mango","קיווי":"kiwi","לימון":"lemon","אפרסמון":"persim","רימון":"pomeg","ענבים":"grapes","דובדבנים":"cherry","אבטיח":"wmelon","מלון":"melonc","אננס":"pine","תאנה":"fig","תמר":"date","ברוקולי מאודה":"broc","כרובית אפויה":"cauli","תירס":"corn","בטטה אפויה":"sweetc","סלק מבושל":"beet","צנונית":"radish","קולרבי":"kohl","כרוב לבן":"cabb","כרוב סגול":"rcabb","חסה":"lett","תרד":"spin","נענע":"mint","בזיליקום":"basil","פטריות":"shroom","חציל אפוי":"eggpl","קישוא":"zucc","שעועית ירוקה מאודה":"gbean","חמאת בוטנים 100%":"nutb","ממרח שקדים 100%":"almb","סילאן ללא תוספת סוכר":"silan","דבש":"honey","סירופ מייפל טבעי":"maple","ממרח פרי ללא תוספת סוכר":"jam","גבינה בולגרית":"feta","גבינה צפתית":"safed","טופו":"tofu","מוצרלה":"moz","פלאפל אפוי":"falaf","קציצות עדשים":"patty","חזה עוף ביתי":"chick","חזה הודו ביתי":"turk","סלמון אפוי":"salmon","חביתה":"omel","פסטה מלאה":"pasta","פנקייק שיבולת שועל ובננה":"panc","מאפינס ירקות מקמח מלא":"muff","קרקרים מחיטה מלאה":"crack","פריכיות אורז מלא":"ricec","פריכיות תירס":"cornc","אורז מלא":"rice","קינואה":"quinoa","בורגול":"bulgur","קוסקוס מלא":"cousc","כוסמת":"kasha","עדשים מבושלות":"lentil","גרגרי חומוס מבושלים":"chickp","אפונה ירוקה":"peas","אדממה":"edam","אוכמניות":"blueb","פטל":"rasp","צימוקים וחמוציות":"raisin","זיתים":"olive","משמש מיובש":"dapric","שקדים":"almond","אגוזי מלך":"walnut","גרעיני חמנייה":"sunfl","גרעיני דלעת":"pumps","זרעי צ'יה":"chia","פשתן טחון":"flax","יוגורט טבעי":"yog","יוגורט סויה ללא תוספת סוכר":"soyy","לאבנה":"labane","ריקוטה":"ricot","ממרח שעועית לבנה":"beand","ממרח חצילים":"eggd","ממרח פלפלים":"pepd","מטבוחה":"matb","פסטו":"pesto","ממרח תמרים":"jamd","פפריקה מתוקה":"papr","קקאו ללא סוכר":"cocoa","קינמון":"cinn","רסק תפוחים ללא תוספת סוכר":"appl","טחינה גולמית":"tahr","גרנולה ביתית":"granola","דגני בוקר מלאים ללא תוספת סוכר":"cereal","גזר":"car","תפוח":"app","בננה":"ban","תות שדה":"str","קלמנטינה":"clemm","תפוז":"orange","גבינת עיזים":"goat","סרדינים":"sard","סלרי":"cel","שומר":"fenn","דלעת אפויה":"squash","מלפפון חמוץ":"pickl","פומלית":"pomel","אשכולית":"grapef","גויאבה":"guava","סברס":"sabres","פפאיה":"papaya","פסיפלורה":"passion","שסק":"loquat","ליצ'י":"lychee","שמן זית":"oil","בננה מעוכה עם קינמון":"mashb","כדורי תמרים ושיבולת שועל":"dball","עוגיות שיבולת שועל ובננה":"ocook","וניל":"vanil","פטרוזיליה":"parsl","שמיר":"dill","בצל ירוק":"onion","מים":"water","מים עם נענע או לימון":"waterm","חלב":"milk","משקה סויה ללא תוספת סוכר":"soym","משקה שיבולת שועל ללא תוספת סוכר":"oatm","גבינת שמנת":"crmc","גבינת שמנת זיתים":"crmol","חלומי":"hallo","משולשי גבינה":"tria","פומלה":"pomelo","אנונה":"anona","פיטאיה":"pitaya","פיג'ויה":"feij","ביצה מקושקשת":"scram","ביצת עין":"sunny","חטיף גבינה":"crispf","פשטידת ברוקולי":"pashb","פשטידת תירס":"pasht","פשטידת קישואים":"pashz","קיש ירקות":"quiche","לביבות תפוחי אדמה":"latp","לביבות קישואים":"latz","לביבות בטטה":"lats","לביבות גבינה":"levg","לחמניות גבינה":"chrol","מאפה זעתר":"manak"};
// Months when Israeli-grown produce is in season. Sources and gaps: README, "עונות". Not listed: all year, or no reliable source (NOSRC).
const SEASON=new Map(`אגס 8-12
קלמנטינה 11-2
תפוז 11-3
פומלה 11-2
אשכולית 11-2
תות שדה 11-5
ענבים 7-10
אבטיח 6-9
מלון 6-9
אפרסק 6-8
נקטרינה 6-8
משמש 5-6
שזיף 6-8
מנגו 7-9
אפרסמון 10-12
רימון 9-11
גויאבה 9-12
תאנה 7-9
סברס 6-8
פיטאיה 6-1
פיג'ויה 10-11
שסק 3-5
דובדבנים 5-7
ליצ'י 6-8
אוכמניות 6-8
אבוקדו 10-5
קולרבי 10-5
שומר 9-4
סלרי 11-4
ברוקולי מאודה 10-4
כרובית אפויה 11-3
סלק מבושל 11-4
אפונה ירוקה 12-4
בטטה אפויה 9-11`.split('\n').map(x=>{const i=x.lastIndexOf(' ');return [x.slice(0,i),x.slice(i+1).split('-').map(Number)]}));
const NOSRC=['פומלית','פסיפלורה','אנונה','פטל','צנונית','תירס'];
const month=()=>new Date().getMonth()+1;
// 'now' | 'out' | 'all' (all year) | '' (not fresh produce, or unknown)
const season=(p,m=month())=>{const r=SEASON.get(p.id);if(r)return (r[0]<=r[1]?m>=r[0]&&m<=r[1]:m>=r[0]||m<=r[1])?'now':'out';return (p.cat===2||p.cat===3)&&!p.mine&&!NOSRC.includes(p.id)&&!DRIED.includes(p.id)?'all':''};
const DRIED=['צימוקים וחמוציות','משמש מיובש','רסק תפוחים ללא תוספת סוכר','מלפפון חמוץ','סלט ירקות קצוץ','סלט כרוב'];
const rank=(p,m)=>({now:0,out:2})[season(p,m)]??1;
const CATS=C.map(c=>({name:c[0],why:c[1]}));
const catalog=C.flatMap((c,i)=>c[2].map(([n,a,t])=>({id:n,n,cat:i,slot:EGGY.includes(n)?'prot':SLOT_OF[i],note:t,from:MADE[n]||'',pic:PIC[n]||'',
  has:a?a.split(', ').map(x=>x.trim()):[], maybe:t.includes('לבדוק')?ALLERGENS.filter(x=>t.includes(x)):[],
  over5:t.startsWith(N5), meat:t.includes('בשרי'), milk:a.includes('חלב')})));
const EGGS=['ביצה קשה','ביצה מקושקשת','חביתה','ביצת עין'];
const START=['לחם חיטה מלאה','פיתה מלאה','טורטייה מלאה','שיבולת שועל',...EGGS,'ממרח חומוס','גבינה צהובה','גבינה לבנה','קוטג\'','טונה במים','מלפפון','עגבנייה','גמבה אדומה','גזר','תפוח','בננה','קלמנטינה','תות שדה','טחינה מוכנה','אבוקדו','זעתר','רוטב עגבניות'];
// Allergens, meat and milk by the names of the ingredients a parent wrote. When in doubt it says yes: a wrong "yes" hides a food, a wrong "no" is a danger.
const w=x=>new RegExp('(^|[^א-ת])[ובהל]?('+x+')'),FREE=/ללא גלוטן|בלי גלוטן/;
const TELL=[['גלוטן',w('קמח|חיטה|כוסמין|שיפון|שעורה|שיבולת|סולת|בורגול|קוסקוס|פסטה|פתיתים|אטריות|פירורי|לחם|פיתה|פיתות|טורטי|מצה|מצות|קמח מצה|בצק|עמילן חיטה|מאלט|לתת|קרקר|עוגיות|ביסקוויט|לזני|רוטב סויה')],['ביצים',w('ביצ|ביצה|חלמון|מיונז')],['חלב',w('חלב(?!ון|ה(?![א-ת])| (?:שקדים|סויה|שיבולת|קוקוס|אורז|צמחי))|גבינ|יוגורט|שמנת|חמאה|חמאת (?!בוטנים|שקדים|אגוזים|קשיו|קקאו)|קוטג|מוצרלה|פרמז|בולגרית|צפתית|לאבנה|ריקוטה|מסקרפונה|פטה(?![א-ת])|חלומי|צ.?דר|גאודה|אבקת חלב|שוקולד')],
 ['שומשום',w('שומשום|סומסום|טחינה|זעתר|חלבה|חלווה|חומוס(?! יבש)')],['בוטנים',w('בוטן|בוטנים|חמאת בוטנים')],['אגוזים',w('אגוז(?! מוסקט)|שקד|קשיו|פקאן|פיסטוק|לוז|מקדמיה|צנובר|חלב שקדים|מרציפן|פרלין|נוטלה|פסטו')],['סויה',w('סויה|טופו|אדממה|מיסו|טמפה')],['דגים',w('דג(?![א-ת])|דגים|דגי |טונה|סלמון|אנשובי|סרדינ|מקרל|הרינג|בקלה|אמנון')],['סלרי',w('סלרי|מרק(?![א-ת])')]];
const tells=L=>TELL.filter(([a,x])=>L.some(n=>x.test(n.replace(/גרגרי ה?חומוס/,''))&&!(a==='גלוטן'&&FREE.test(n)))).map(x=>x[0]),MEATY=w('עוף|הודו|בשר|נקניק|פרגית|בקר|סלמי|פסטרמה|קבנוס|שוקיים|חזה|פרגיו|כרעיים|אסאדו|צלי');
// A changed recipe can add an allergen to a product, never take one away: the same product may also be bought.
/* One tap instead of typing: another oil, flour or sugar, here or in every recipe (S.swap). m finds the ingredient in a line, so an amount beside it stays.
   No flour that contradicts the name of the product: "whole wheat bread" stays whole. Butter only where it makes sense, not in salads, spreads or with meat. */
const SWAP={oil:{n:'שמן',o:['שמן זית','שמן קנולה','חמאה'],m:/(^|[^א-ת])(שמן (?:זית|קנולה|רגיל)|שמן(?=\s*$)|חמאה)(?![א-ת])/},flour:{n:'קמח',o:['קמח לבן','קמח חיטה מלא','קמח כוסמין מלא'],m:/(^|[^א-ת])(קמח (?:לבן|רגיל|חיטה מלא|כוסמין מלא|כוסמין|מלא)|קמח(?=\s*$))(?![א-ת])/},sugar:{n:'סוכר',o:['סוכר','דבש','סילאן'],m:/(^|[^א-ת])(סוכר(?=\s*$)|דבש|סילאן)(?![א-ת])/}};
const BUTTER=new Set(['dough','batter','pie','fritter','fry','grain','rinse','bake']),suitsName=(id,g,to)=>g==='flour'?!/רגיל|חיטה|כוסמין|שיפון|גלוטן/.test(id)&&(!/מלא/.test(id)||/מלא$/.test(to)):g!=='oil'||to!=='חמאה'||!MAKE.has(id)||BUTTER.has(MAKE.get(id).g)||id==='גרנולה ביתית';
const choices=(id,line)=>{if(/ללא|בלי/.test(line))return null;for(const g in SWAP){const m=line.match(SWAP[g].m);if(m){const o=SWAP[g].o.filter(x=>suitsName(id,g,x));return o.length>1?{g,n:SWAP[g].n,now:m[2],o}:null}}return null};
const swapLine=(id,line,g,to)=>{const c=choices(id,line);return c&&c.g===g&&c.o.includes(to)?line.replace(SWAP[g].m,(_,a)=>a+to):line};
const swapped=new Map(),table=W=>{const key=Object.keys(SWAP).map(g=>W[g]||'').join('|');if(!swapped.has(key))swapped.set(key,new Map([...MAKE].map(([id,m])=>{const L=[...new Set(m.x.map(x=>Object.keys(W).reduce((y,g)=>swapLine(id,y,g,W[g]),x)))];return [id,L.join()===m.x.join()?m.x:L]})));return swapped.get(key)};
const usual=(S,id)=>{const m=MAKE.get(id);if(!m)return [];for(const g in S.swap||{})return table(S.swap).get(id);return m.x};
// Whole flour in the recipe: every flour in it is whole. When it is not clear, no.
const wholeFlour=L=>{const F=L.filter(n=>w('קמח').test(n));return F.length>0&&F.every(n=>(/מלא(?![א-ת])/.test(n)||/קמח (שיבולת|כוסמת)/.test(n))&&!/לבן|תפוחי|תירס|חצי/.test(n)&&!/(^|\D)(?!100)\d+ ?%/.test(n))};
const changed=new Map(),withRecipe=(S,p)=>{const own=S.recipe&&Object.hasOwn(S.recipe,p.id)&&S.recipe[p.id].x,m=MAKE.get(p.id),o={x:own||usual(S,p.id)};if(!own&&(!m||o.x===m.x))return p;const key=p.id+'|'+p.cat+'|'+o.x.join();if(!changed.has(key)){const T=tells(o.x),has=[...new Set([...p.has,...T])],milk=p.milk||T.includes('חלב'),meat=p.meat||o.x.some(n=>MEATY.test(n)),wg=(PLAIN.has(p.id)||!!p.mine&&p.cat===0)&&wholeFlour(o.x);changed.set(key,has.length===p.has.length&&milk===p.milk&&meat===p.meat&&!wg&&!p.mine?p:{...p,has,milk,meat,...(wg?{wg}:{})})}return changed.get(key)};
const all=S=>{const L=[...catalog,...S.mine.map(m=>({id:'m:'+m.n,n:m.n,cat:m.c,slot:SLOT_OF[m.c],note:'',pic:'',has:[],maybe:[],over5:false,meat:false,milk:false,mine:true}))];return S.recipe&&Object.keys(S.recipe).length||S.swap&&Object.keys(S.swap).length?L.map(p=>withRecipe(S,p)):L};
// Why this child may not get this product; '' means it is fine. Unclear labels count as a "no".
const blocked=(p,kid)=>{
  const hit=p.has.find(a=>kid.alg.includes(a)); if(hit)return 'אלרגיה: '+hit;
  const may=p.maybe.find(a=>kid.alg.includes(a)); if(may)return 'עלול להכיל '+may;
  if(p.over5&&kid.age<5)return 'לא מתחת לגיל 5';
  return ''};
const available=(p,S)=>p.id===HALF?stocked(S,p.from)&&BREAD.slice(0,3).some(b=>stocked(S,b)):p.from?!!S.hot&&stocked(S,p.from)&&(p.id!==CRISP||S.crisp>0):stocked(S,p.id);
// Breads that are not whole grain: any day, or on up to S.white days of a school week per child when a parent asks for a limit, after the whole ones. kid.wh remembers the days.
// With no other grain at home the limit rests, because bread is better than none. The child is told nothing about it.
const PLAIN=new Set(['לחם רגיל','פיתה רגילה','לחמנייה רגילה','חלה','בגט','טורטייה רגילה','לאפה','בייגל ירושלמי','לחם קל','מצה']),NOLIMIT=7;
// whole days between two dates like 2026-12-31. Counted without hours, so a day with a clock change is still one day.
const gap=(a,b)=>Math.round((new Date(a)-new Date(b))/864e5);
const weekOf=day=>{const d=new Date(day+'T12:00');d.setDate(d.getDate()-d.getDay());return ymd(d)};
const daysOf=(kid,f)=>kid.day?(kid[f]||[]).filter(d=>d!==kid.day&&weekOf(d)===weekOf(kid.day)).length:0,plainDays=kid=>daysOf(kid,'wh');
// Sausage: only when a parent marked it as being at home, the same rule for every child. S.some: 'auto' once in 28 days | 'week' once a week | 'd0'..'d6' on that day. kid.sg: the last day it was in a box.
const SOME='נקניק',MONTH=28;
const someRests=(S,kid)=>{const m=S.some,d=kid.day,l=kid.sg===d?'':kid.sg;if(!d)return false;if(m[0]==='d')return new Date(d+'T12:00').getDay()!==+m[1];return !!l&&(m==='week'?weekOf(l)===weekOf(d):gap(d,l)<MONTH)};
// May this be in the box today: at home, fits this child, and within what the parents allowed.
const may=(p,S,kid)=>!!p&&available(p,S)&&!blocked(p,kid)&&!resting(p,S,kid);
// Something sweet from nature: one in a box, and on S.sweet days of a school week, which the child sees and plans. kid.sw remembers the days. Mashed banana is a fruit.
const isSweet=p=>!!p&&p.cat===5&&p.id!=='בננה מעוכה עם קינמון';
const sweetLeft=(S,kid)=>S.sweet>=NOLIMIT?NOLIMIT:Math.max(0,S.sweet-daysOf(kid,'sw'));
// White bread by its name, unless the family bakes it from whole flour (wg).
const plain=p=>!!p&&PLAIN.has(p.id)&&!p.wg;
const resting=(p,S,kid)=>p.id===SOME?someRests(S,kid):isSweet(p)?!sweetLeft(S,kid):plain(p)&&S.white<NOLIMIT&&plainDays(kid)>=S.white&&all(S).some(o=>o.cat===0&&!plain(o)&&available(o,S)&&!blocked(o,kid));
// Everything in the box as product ids: the compartments, and what is inside the sandwich (kid.dish).
const inside=(box,s)=>s==='water'?[]:[].concat(box[s]||[]);
const parts=(kid,skip)=>[...Object.keys(kid.box).filter(s=>s!==skip).flatMap(s=>inside(kid.box,s)),...(kid.dish&&Array.isArray(kid.dish.in)?kid.dish.in:[])];
const clash=(p,ids,S)=>S.kosher&&(p.meat||p.milk)&&ids.some(id=>{const o=all(S).find(x=>x.id===id);return !!o&&(o.meat&&p.milk||o.milk&&p.meat)});
// Variety: one cheese, one egg, one yogurt and one tuna in the whole box, wherever they are: in the sandwich, on the side or in a cheese pastry.
// Two cheeses may meet when they complete each other: one firm (more calcium, salt and often fat) and one soft and mild. Together they are the protein of the box, so only when no other protein is there.
const KIN={'גבינה':/גבינ|חלומי|מוצרלה|לאבנה|ריקוטה|קוטג|פשטיד|קיש /,'ביצה':/ביצ|חבית|פשטיד|קיש /,'יוגורט':/יוגורט/,'טונה':/טונה/,'מתוק':/^(סילאן|דבש|ממרח תמרים|ממרח פרי|כדורי תמרים|עוגיות)/};
const FIRM=['גבינה צהובה',CRISP,'מוצרלה','אצבעות מוצרלה','גבינה בולגרית','גבינה צפתית','גבינת עיזים','חלומי','משולשי גבינה'],SOFT=['גבינה לבנה',"קוטג'",'ריקוטה'];
const mates=(a,b)=>FIRM.includes(a)&&SOFT.includes(b)||SOFT.includes(a)&&FIRM.includes(b),paired=P=>P.some(a=>FIRM.includes(a))&&P.some(b=>SOFT.includes(b));
// lone: the box has no protein that is not a cheese, so a cheese may get a mate
const twin=(id,ids,lone=false)=>Object.keys(KIN).find(f=>KIN[f].test(id)&&ids.some(x=>KIN[f].test(x)&&!(lone&&mates(id,x))))||'';
// For a box saved before this rule: what is in the sandwich stays, the second one goes.
const vary=o=>{const seen=[],alone=lone(parts(o));let ch=false;const keep=L=>L.filter(id=>{if(twin(id,seen,alone)){ch=true;return false}seen.push(id);return true});
  if(o.dish&&Array.isArray(o.dish.in)){o.dish.in=keep(o.dish.in);if(!o.dish.in.length)o.dish=null}
  for(const s of ['grain','prot','extra','veg','fruit']){const L=inside(o.box,s),K=keep(L);if(K.length===L.length)continue;if(K.length)o.box[s]=K;else delete o.box[s]}return ch};
// How many things fit in each compartment. Vegetables may also go where the fruit goes.
const ROOM={grain:1,prot:2,veg:4,fruit:4,extra:2};
// Balance: protein in the sandwich is enough. One more on the side is a choice, and the sandwich itself takes up to three kinds.
const PROT=new Set(catalog.filter(p=>p.slot==='prot').map(p=>p.id)),prots=L=>L.filter(id=>PROT.has(id)).length,lone=P=>!P.some(id=>PROT.has(id)&&!KIN['גבינה'].test(id));
const room=(kid,slot)=>slot!=='prot'?ROOM[slot]:kid.dish&&paired(kid.dish.in||[])?0:kid.dish&&prots(kid.dish.in||[])?1:ROOM.prot;
const rich=(kid,dish,id)=>{if(!PROT.has(id))return false;const P=parts({box:kid.box,dish}),L=dish.in.filter(x=>x!==id&&!twin(id,[x],lone(P)));
  return paired([...parts({box:kid.box}),...L])&&!KIN['גבינה'].test(id)||prots(L)>=(inside(kid.box,'prot').length>1?2:3)};
const takes=(slot,p)=>p.slot===slot||slot==='fruit'&&p.slot==='veg';
// Everything at home that this child may put here. What arrived on request and what the child liked come first.
const options=(S,kid,slot)=>{const other=slot==='veg'?inside(kid.box,'fruit'):slot==='fruit'?inside(kid.box,'veg'):[],side=parts(kid,slot);
  const first=p=>plain(p)||p.id===SOME?2:p.id===HALF?1.5:(p.slot===slot?0:4)+((asked(S,kid,p.id)||{}).st==='home'?0:(kid.log[p.id]||{}).l?1:2);
  return all(S).filter(p=>takes(slot,p)&&available(p,S)&&!blocked(p,kid)&&!resting(p,S,kid)&&!other.includes(p.id)&&!clash(p,side,S)).sort((a,b)=>first(a)-first(b))};
// The same list, without what would repeat a cheese or an egg from another place in the box. A new bread replaces the sandwich.
const rival=(kid,slot,id)=>slot==='grain'?twin(id,parts({box:kid.box},slot),lone(parts({box:kid.box}))):twin(id,parts(kid,slot),lone(parts(kid)));
const offers=(S,kid,slot)=>options(S,kid,slot).filter(p=>!rival(kid,slot,p.id));
// Tap or drop: on | swap (took the place of the other cheese or egg here) | off | full | same (there is one elsewhere in the box) | no. A meat product takes the place of a dairy one in the same compartment, and the other way round.
const put=(S,kid,slot,id)=>{const L=inside(kid.box,slot),set=x=>{if(!x.length)delete kid.box[slot];else kid.box[slot]=slot==='grain'?x[0]:x};
  if(L.includes(id)){set(L.filter(x=>x!==id));return 'off'}const p=options(S,kid,slot).find(x=>x.id===id);if(!p)return 'no';if(rival(kid,slot,id))return 'same';
  const keep=slot==='grain'?[]:L.filter(x=>!clash(p,[x],S)&&!twin(id,[x],lone(parts(kid))));if(keep.length>=room(kid,slot))return 'full';const v=slot!=='grain'&&twin(id,L,lone(parts(kid)))?'swap':'on';set([...keep,id]);return v};
// A group the house cannot offer today never holds the child back.
// A filling counts like the same food on the side.
const holds=(S,kid,s)=>{if(kid.box[s])return true;const P=parts(kid);return P.length>0&&all(S).some(p=>p.slot===s&&P.includes(p.id))};
// A vegetable or a fruit that counts for the balance. Pickles are salty and dried fruit is sticky and sweet: they are extras.
const DRY=['מלפפון חמוץ','צימוקים וחמוציות','משמש מיובש'],isFresh=p=>!!p&&(p.slot==='veg'||p.slot==='fruit')&&!DRY.includes(p.id);
const hasFresh=(S,kid)=>{const P=parts(kid);return P.length>0&&all(S).some(p=>P.includes(p.id)&&isFresh(p))};
// What a complete box needs: [name, is it there]
const needs=(S,kid)=>{const has=s=>holds(S,kid,s)||offers(S,kid,s).length>0,g=[];
  if(has('grain'))g.push(['דגן',!!kid.box.grain]); if(has('prot'))g.push(['חלבון',holds(S,kid,'prot')]);
  const f=hasFresh(S,kid);if(f||['veg','fruit'].some(s=>offers(S,kid,s).some(isFresh)))g.push(['ירק או פרי טרי',f]); g.push(['מים',!!kid.box.water]); return g};
const goals=(S,kid)=>needs(S,kid).map(x=>x[1]);
// Is there room in this compartment, and something at home left to put there?
const more=(S,kid,slot)=>{const L=inside(kid.box,slot);return L.length<room(kid,slot)&&offers(S,kid,slot).some(p=>!L.includes(p.id)&&!twin(p.id,L,lone(parts(kid))))};
const moreIn=(S,kid,dish)=>dish.in.length<MAX_IN&&fillings(S,kid,dish).some(p=>!dish.in.includes(p.id)&&!twin(p.id,parts({box:kid.box,dish}),lone(parts({box:kid.box,dish})))&&!rich(kid,dish,p.id));
const mins=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const isOpen=(S,d)=>{if(S.when==='always')return true;const t=d.getHours()*60+d.getMinutes(),a=mins(S.from),b=mins(S.to);return a<b?t>=a&&t<b:t>=a||t<b};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// Before noon the box is for today, afterwards for the next school day.
const target=(S,now)=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+(now.getHours()<12?0:1));for(let i=0;i<7&&S.days.length&&!S.days.includes(d.getDay());i++)d.setDate(d.getDate()+1);return d};
const uid=()=>Math.random().toString(36).slice(2,10);
const newKid=(g='f')=>({id:uid(),g,n:'פומפון',c:g==='m'?'sky':'berry',a:g==='m'?'cap':'flower',b:'sand',age:5,alg:[],box:{},day:'',done:false,voice:null,log:{},found:[],own:[],wh:[],sw:[],ate:{},last:null,hun:null,det:null,know:{},tip:'',quiz:'',turn:{},idea:null,did:[],hist:{},sg:'',dish:null,plan:{},had:{}});
const fresh=()=>({v:2,kids:[newKid()],cur:0,stock:[...START],off:[],mine:[],kosher:true,when:'always',from:'15:00',to:'19:00',days:[0,1,2,3,4,5],pin:'',ready:false,req:[],cart:[],cook:[],need:[],recipe:{},swap:{},kinds:{},away:[],want:[],eve:{},hide:[],have:[],dish:{},meal:{},tick:{},lun:{days:[],who:'kids',when:'eve',twice:1,sep:0},star:[],bag:{},house:{},near:false,cap:5,five:true,eggs:true,hot:true,white:NOLIMIT,sweet:2,crisp:2,way:true,some:'auto',ask:true});
// A recipe that a parent changed: x the ingredients, t the text. The limits keep the shared record small enough for the server.
const LONG=1200,TOTAL=12000,tidyList=L=>[...new Set(L.flatMap(x=>x.split(/[\n,]/)).map(x=>x.replace(/^[\s•*\-+]+/,'').replace(/\s+/g,' ').trim().slice(0,40)).filter(Boolean))].slice(0,25);
// Damaged or foreign data (a backup is pasted by hand): only values of the right kind stay.
const texts=L=>L.filter(x=>typeof x==='string'),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),isDay=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
const boxed=b=>{const o={};if(obj(b))for(const s of Object.keys(b)){if(!['grain','prot','veg','fruit','extra'].includes(s))continue;const L=texts([].concat(b[s]||[]));if(L.length)o[s]=s==='grain'?L[0]:L}if(obj(b)&&b.water)o.water=true;return o};
const dished=d=>obj(d)&&typeof d.t==='string'&&typeof d.base==='string'&&Array.isArray(d.in)?{...d,in:texts(d.in)}:null;
const sound=k=>{const n=newKid();for(const f of ['id','n','c','a','b'])if(typeof k[f]!=='string')k[f]=n[f];if(k.g!=='m')k.g='f';k.age=Math.min(10,Math.max(3,Math.round(k.age)||n.age));if(typeof k.voice!=='boolean')k.voice=null;k.done=!!k.done;if(!isDay(k.day))k.day='';
  k.box=boxed(k.box);k.dish=dished(k.dish);if(!(Number.isInteger(k.crisp)&&k.crisp>0&&k.crisp<=4))delete k.crisp;   // slices chosen for the cheese snack in the box
  k.log=obj(k.log)?Object.fromEntries(Object.entries(k.log).filter(([,e])=>e&&e.t>0).map(([id,e])=>[id,{t:Math.round(+e.t)||1,l:!!e.l}])):{};
  k.last=obj(k.last)&&isDay(k.last.day)&&Array.isArray(k.last.ids)?{day:k.last.day,ids:texts(k.last.ids)}:null;for(const f of ['found','alg','wh','sw','did'])k[f]=texts(k[f]);k.ate=obj(k.ate)?Object.fromEntries(Object.entries(k.ate).filter(([,d])=>isDay(d))):{};k.own=k.own.filter(o=>obj(o)&&typeof o.n==='string'&&obj(o.box)).map(o=>{const d=dished(o.dish);return {n:o.n,box:boxed(o.box),...(d?{dish:d}:{})}});
  k.had=obj(k.had)?Object.fromEntries(Object.entries(k.had).filter(([d,L])=>isDay(d)&&Array.isArray(L)).map(([d,L])=>[d,texts(L).slice(0,20)]).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,HAD)):{};
  k.plan=obj(k.plan)?Object.fromEntries(Object.entries(k.plan).filter(([d,e])=>isDay(d)&&obj(e)).map(([d,e])=>[d,{...Object.fromEntries(['grain','prot','fresh'].filter(x=>typeof e[x]==='string').map(x=>[x,e[x]])),...(Array.isArray(e.q)?{q:texts(e.q)}:{})}])):{};return k};
// evening.js: what was decided for each evening, dishes that are hidden, ingredients at home that are not products, and dishes the parents wrote
const MEALKEY=/^\d{4}-\d\d-\d\d\.[bld]$/,TICKKEY=/^\d{4}-\d\d-\d\d\|[tbw]\|./;
const weekend=S=>{const str=x=>typeof x==='string'&&!!x;S.meal=Object.fromEntries(Object.entries(S.meal).filter(([k,e])=>MEALKEY.test(k)&&isDay(k.slice(0,10))&&obj(e)).map(([k,e])=>{const x={...(Array.isArray(e.no)?{no:texts(e.no)}:{}),...(e.ok===0||e.ok===1?{ok:e.ok}:{})},v=Array.isArray(e.v)?texts(e.v).slice(0,4):[];
    const o=Array.isArray(e.opts)&&texts(e.opts).length?{opts:texts(e.opts).slice(0,3),...(str(e.pick)?{pick:e.pick}:{}),...(str(e.by)?{by:e.by}:{})}:null;
    return [k,['guest','out','home'].includes(e.at)?{at:e.at}:str(e.m)?{m:e.m,...(str(e.s)?{s:e.s}:{}),v,...(o&&o.pick===e.m?o:{}),...x}:str(e.from)&&MEALKEY.test(e.from)?{from:e.from,v,...x}:o?{...o,...x}:null]}).filter(([,e])=>e));
  S.tick=Object.fromEntries(Object.entries(S.tick).filter(([k,v])=>TICKKEY.test(k)&&k.length<90&&(v===1||/\|w\|/.test(k)&&['thu','fri','eve','day'].includes(v))).slice(-300));
  const l=obj(S.lun)?S.lun:{};S.lun={days:[0,1,2,3,4].filter(d=>Array.isArray(l.days)&&l.days.includes(d)),who:['kids','one','all'].includes(l.who)?l.who:'kids',when:['eve','day','both'].includes(l.when)?l.when:'eve',twice:l.twice===0?0:1,sep:l.sep?1:0}};   // lunch.js: which school days, who eats, when it is cooked, one pot for two meals, no milk in the evening after meat
const evenings=S=>{S.eve=Object.fromEntries(Object.entries(S.eve).filter(([d,e])=>isDay(d)&&obj(e)&&Array.isArray(e.opts)).map(([d,e])=>[d,{opts:texts(e.opts).slice(0,3),...(typeof e.pick==='string'?{pick:e.pick}:{}),...(typeof e.by==='string'?{by:e.by}:{}),...(e.ok===0||e.ok===1?{ok:e.ok}:{}),...(Array.isArray(e.no)?{no:texts(e.no)}:{})}]).filter(([,e])=>e.opts.length));S.have=S.have.slice(0,60);
  S.dish=Object.fromEntries(Object.entries(S.dish).filter(([id,o])=>id!=='__proto__'&&obj(o)&&(!/^[oc]:/.test(id)||typeof o.n==='string'&&o.n&&Array.isArray(o.x))).map(([id,o])=>[id,{...(typeof o.n==='string'?{n:o.n.slice(0,40)}:{}),...(/^[oc]:/.test(id)||o.m?{m:[5,15,30,60].includes(o.m)?o.m:15}:{}),...(o.k?{k:1}:{}),...(Array.isArray(o.x)&&texts(o.x).length?{x:texts(o.x).slice(0,14)}:{}),...(Array.isArray(o.t)?{t:texts(o.t).slice(0,8)}:{})}]))};
const valid=S=>{const F=fresh(),n=(v,a,b,d)=>Number.isInteger(v)&&v>=a&&v<=b?v:d;for(const f of ['stock','off','cart','cook','need','away','want','hide','have','star'])S[f]=texts(S[f]);S.need=[];for(const f of ['bag','house'])S[f]=obj(S[f])?Object.fromEntries(Object.entries(S[f]).filter(([k,v])=>k&&k.length<=90&&k!=='__proto__'&&Number.isFinite(v)&&v).slice(-200)):{};S.star=S.star.filter(x=>/^.+\|\d{4}-\d\d-\d\d$/.test(x)).slice(-20);evenings(S);weekend(S);S.kinds=Object.fromEntries(Object.entries(S.kinds).filter(([id,L])=>Object.hasOwn(KINDS,id)&&Array.isArray(L)).map(([id,L])=>[id,sortKinds([...new Set(texts(L).map(kindName).filter(Boolean))]).slice(0,MAX_KINDS)]).filter(([,L])=>L.length));fitKinds(S);S.swap=Object.fromEntries(Object.entries(S.swap).filter(([g,to])=>Object.hasOwn(SWAP,g)&&SWAP[g].o.includes(to)));S.recipe=Object.fromEntries(Object.entries(S.recipe).filter(([id,o])=>id!=='__proto__'&&obj(o)).map(([id,o])=>[id,{...(Array.isArray(o.x)?{x:tidyList(texts(o.x))}:{}),...(typeof o.t==='string'&&o.t?{t:o.t.slice(0,LONG)}:{})}]).filter(([,o])=>o.x||o.t));S.mine=S.mine.filter(m=>obj(m)&&typeof m.n==='string'&&m.n&&n(m.c,0,8,-1)>=0);S.req=S.req.filter(q=>obj(q)&&typeof q.id==='string'&&typeof q.k==='string');
  S.days=[...new Set(S.days.filter(d=>n(d,0,6,-1)>=0))];if(!S.days.length)S.days=F.days;for(const f of ['from','to'])if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(S[f]))S[f]=F[f];if(S.when!=='hours')S.when='always';S.cap=n(S.cap,0,5,F.cap);S.white=n(S.white,1,NOLIMIT,F.white);S.sweet=n(S.sweet,1,NOLIMIT,F.sweet);S.crisp=n(S.crisp,0,MAX_CRISP,F.crisp);S.cur=n(S.cur,0,99,0);S.kids=S.kids.filter(obj)};
// Saved data from any earlier version, or damaged data, becomes a valid state.
const load=(raw,old)=>{const S=fresh();
  if(raw&&raw.v===2){for(const k in S)if(typeof raw[k]===typeof S[k]&&Array.isArray(raw[k])===Array.isArray(S[k]))S[k]=raw[k];valid(S);S.kids=S.kids.map(k=>{k={...newKid(),...k};for(const f of ['found','own','alg','wh','sw','did'])if(!Array.isArray(k[f]))k[f]=[];sound(k);if(!k.hun||!(k.hun.at>0&&k.hun.at<=4)||typeof k.hun.day!=='string')k.hun=null;if(!k.det||typeof k.det!=='object'||!Array.isArray(k.det.seen))k.det=null;for(const f of ['tip','quiz','sg'])if(typeof k[f]!=='string')k[f]='';k.know=k.know&&typeof k.know==='object'?Object.fromEntries(Object.entries(k.know).filter(([,x])=>x&&typeof x.day==='string'&&[x.m,x.a,x.t].every(n=>n>=0))):{};for(const f of ['turn','hist'])k[f]=k[f]&&typeof k[f]==='object'?Object.fromEntries(Object.entries(k[f]).filter(([,x])=>typeof x==='string')):{};if(!(k.idea&&typeof k.idea.id==='string'&&typeof k.idea.day==='string'))k.idea=null;if(!k.done)vary(k);for(const o of k.own)if(o&&o.box)vary(o);return k});if(S.when==='always'&&S.from==='18:00'&&S.to==='20:30'){S.from='15:00';S.to='19:00'}if(!raw.five&&S.cap===3)S.cap=5;S.five=true;if(!raw.eggs&&S.stock.includes(EGGS[0]))for(const e of EGGS)if(!S.stock.includes(e)&&!S.off.includes(e))S.stock.push(e);S.eggs=true;if(!raw.way&&S.white===2)S.white=NOLIMIT;S.way=true;if(!/^(auto|week|d[0-6])$/.test(S.some))S.some='auto';if(!S.kids.length)S.kids=[newKid()];if(!S.kids[S.cur])S.cur=0}
  else if(old){const k=S.kids[0];for(const f of ['g','n','c','a'])if(typeof old[f]==='string')k[f]=old[f];if(Array.isArray(old.off))S.off=old.off;if(Array.isArray(old.mine))S.mine=old.mine.map(n=>({n:String(n),c:4}));S.stock=S.stock.filter(x=>!S.off.includes(x)).concat(S.mine.map(m=>'m:'+m.n))}
  return S};
/* Kinds of one product, mostly by percent of fat. Only parents see them: for a child it is always the same cheese, at home when any kind is.
   kinds: {product: what this family buys}. away: 'product|kind' that ran out while another kind is at home. want: 'product|kind' to buy. */
const KINDS={'גבינה צהובה':[5,9,15,28],'גבינה לבנה':[5,9],'גבינה בולגרית':[5,16,24],"קוטג'":[5,9],'גבינה צפתית':[],'יוגורט טבעי':[],'יוגורט יווני':[],'גבינת שמנת':[],'שמנת חמוצה':[]},MAX_KINDS=6;
const kindName=t=>{const s=String(t).replace(/[|<>\n]/g,' ').replace(/\s+/g,' ').trim().slice(0,14).trim(),m=s.match(/^(\d{1,3}(?:[.,]\d)?) ?%?$/);return m?+m[1].replace(',','.')<=100?m[1].replace(',','.')+'%':'':s};
const fat=k=>/^[\d.]+%$/.test(k)?parseFloat(k):NaN,sortKinds=L=>L.sort((a,b)=>(isNaN(fat(a))?999:fat(a))-(isNaN(fat(b))?999:fat(b)));
const kindsOf=(S,id)=>Object.hasOwn(S.kinds,id)?S.kinds[id]:[],is=(id,k)=>id+'|'+k,offeredKinds=(S,id)=>sortKinds([...new Set([...(Object.hasOwn(KINDS,id)?KINDS[id]:[]).map(n=>n+'%'),...kindsOf(S,id)])]);
const homeKinds=(S,id)=>S.stock.includes(id)?kindsOf(S,id).filter(k=>!S.away.includes(is(id,k))):[],wanted=(S,id)=>kindsOf(S,id).filter(k=>S.want.includes(is(id,k)));
// Keeps the three together after any change, also one that came from the other phone. A product at home with every kind missing cannot be: then nothing is known about its kinds.
const fitKinds=S=>{const real=new Set(Object.keys(S.kinds).flatMap(id=>S.kinds[id].map(k=>is(id,k))));S.away=[...new Set(S.away)].filter(x=>real.has(x));
  for(const id of Object.keys(S.kinds))if(S.stock.includes(id)&&!homeKinds(S,id).length)S.away=S.away.filter(x=>!x.startsWith(id+'|'));
  S.want=[...new Set(S.want)].filter(x=>{const id=x.slice(0,x.lastIndexOf('|')),k=x.slice(id.length+1);return real.has(x)&&!S.off.includes(id)&&(S.stock.includes(id)?!homeKinds(S,id).includes(k):S.cart.includes(id))})};
// the family starts or stops buying a kind. The first one is what is at home now; another has to be ticked
const setKind=(S,id,k,on)=>{const L=kindsOf(S,id);k=kindName(k);if(!Object.hasOwn(KINDS,id)||!k||L.includes(k)===on||on&&L.length>=MAX_KINDS)return false;
  if(on){if(L.length)S.away.push(is(id,k));S.kinds[id]=sortKinds([...L,k])}else{S.kinds[id]=L.filter(x=>x!==k);if(!S.kinds[id].length)delete S.kinds[id]}fitKinds(S);return true};
const hasKind=(S,id,k,on,now)=>{const x=is(id,k);if(on){if(!S.stock.includes(id)){const W=[...S.want];arrived(S,id,now);S.want=W;S.away=[...S.away.filter(a=>!a.startsWith(id+'|')),...kindsOf(S,id).map(o=>is(id,o))]}S.away=S.away.filter(a=>a!==x);S.want=S.want.filter(a=>a!==x)}
  else if(homeKinds(S,id).every(o=>o===k))setStock(S,[id],'out',now);else S.away.push(x);fitKinds(S)};
const wantKind=(S,id,k,on,now)=>{const x=is(id,k);if(on){if(!S.stock.includes(id)&&!S.cart.includes(id))buy(S,id,now);if(!S.want.includes(x))S.want.push(x)}else{S.want=S.want.filter(a=>a!==x);if(!wanted(S,id).length&&S.cart.includes(id))decline(S,id,now)}fitKinds(S)};
// The list for the shop: {id, k: the kind, '' when it was not said}
const toBuy=S=>[...new Set([...S.cart,...Object.keys(S.kinds).filter(id=>wanted(S,id).length)])].flatMap(id=>{const W=wanted(S,id);return W.length?W.map(k=>({id,k})):[{id,k:''}]});
// Which kind suits this box better, for whoever makes it: the leaner one next to another cheese or to something fatty. Our own judgement, only when there is a choice at home. '' for no difference.
const FATTY=['אבוקדו','גבינת שמנת','גבינת שמנת זיתים','שמנת חמוצה','טחינה גולמית','טחינה מוכנה','חמאת בוטנים 100%','ממרח שקדים 100%','פסטו',SOME];
const leaner=(S,kid,id)=>{const L=homeKinds(S,id).filter(k=>!isNaN(fat(k))),P=parts(kid).filter(x=>x!==id);return L.length>1&&(paired([...P,id])||P.some(x=>FATTY.includes(x)))?L[0]:''};
/* Shopping. req: {id, k: child, st: new | ok | no | home, at}. cart: what the parent decided to buy. cook: what the parent decided to make at home. A product is on one of the two at most. */
// What families make at home: the kind of work (together.js) and the basic ingredients, without amounts. The parent can change the ingredients and write a recipe.
// A product that a parent added can be anything, so it can be made too.
const DOUGH='קמח לבן|שמרים|',DOUGHW='קמח חיטה מלא|שמרים|';
const MAKE=new Map(`לחם חיטה מלאה:dough:${DOUGHW}שמן|מלח
לחם כוסמין מלא:dough:קמח כוסמין מלא|שמרים|שמן|מלח
לחם שיפון מלא:dough:קמח שיפון מלא|קמח חיטה מלא|שמרים|מלח
לחמנייה מלאה:dough:${DOUGHW}שמן|מלח
פיתה מלאה:dough:${DOUGHW}שמן|מלח
טורטייה מלאה:dough:קמח חיטה מלא|שמן|מלח
לחם רגיל:dough:${DOUGH}שמן|מלח
פיתה רגילה:dough:${DOUGH}שמן|מלח
לחמנייה רגילה:dough:${DOUGH}שמן|מלח
חלה:dough:${DOUGH}ביצים|שמן|סוכר|מלח
בגט:dough:${DOUGH}מלח
טורטייה רגילה:dough:קמח לבן|שמן|מלח
לאפה:dough:${DOUGH}שמן|מלח
בייגל ירושלמי:dough:${DOUGH}שומשום|מלח
קרקרים מחיטה מלאה:dough:קמח חיטה מלא|שמן זית|מלח
לחם ללא גלוטן:dough:קמח ללא גלוטן|שמרים|שמן|מלח
גרנולה ביתית:mix:שיבולת שועל|אגוזים|דבש|שמן
פסטה מלאה:grain:פסטה מלאה יבשה|שמן זית
קוסקוס מלא:grain:קוסקוס מלא יבש|שמן זית
בורגול:grain:בורגול יבש|שמן זית
קינואה:rinse:קינואה יבשה|שמן זית
כוסמת:rinse:כוסמת יבשה|שמן זית
אורז מלא:rinse:אורז מלא יבש|שמן זית
פנקייק שיבולת שועל ובננה:batter:שיבולת שועל|בננה|ביצים
מאפינס ירקות מקמח מלא:batter:קמח חיטה מלא|ביצים|קישוא|גזר|שמן|אבקת אפייה
ביצה קשה:boil:ביצים
ביצה מקושקשת:fry:ביצים|שמן
חביתה:fry:ביצים|שמן
ביצת עין:fry:ביצים|שמן
סלט ביצים:eggs:ביצים|מיונז|בצל ירוק
לאבנה:mix:יוגורט טבעי|מלח|שמן זית
סלט טונה:spread:טונה במים|מיונז|לימון
סלמון אפוי:meat:סלמון טרי|לימון|שמן זית
ממרח חומוס:spread:גרגרי חומוס יבשים|טחינה גולמית|לימון|שום
גרגרי חומוס מבושלים:rinse:גרגרי חומוס יבשים
עדשים מבושלות:rinse:עדשים יבשות
קציצות עדשים:patty:עדשים יבשות|בצל|ביצים|פירורי לחם
פלאפל אפוי:patty:גרגרי חומוס יבשים|בצל|פטרוזיליה|שום|כמון
אדממה:grain:אדממה קפואה|מלח
ממרח שעועית לבנה:spread:שעועית לבנה יבשה|לימון|שמן זית|שום
חזה עוף ביתי:meat:חזה עוף טרי|שמן זית|פפריקה מתוקה
חזה הודו ביתי:meat:חזה הודו טרי|שמן זית|פפריקה מתוקה
סלק מבושל:steam:סלק טרי
ברוקולי מאודה:steam:ברוקולי
כרובית אפויה:bake:כרובית|שמן זית
שעועית ירוקה מאודה:steam:שעועית ירוקה
בטטה אפויה:bake:בטטה|שמן זית
דלעת אפויה:bake:דלעת|שמן זית
חציל אפוי:bake:חציל|שמן זית
סלט ירקות קצוץ:salad:מלפפון|עגבנייה|גמבה אדומה|לימון|שמן זית
סלט כרוב:salad:כרוב לבן|גזר|לימון|שמן זית
רסק תפוחים ללא תוספת סוכר:apple:תפוח|קינמון
טחינה מוכנה:spread:טחינה גולמית|לימון|שום
ממרח חצילים:spread:חציל|לימון|שום|שמן זית
ממרח פלפלים:sauce:גמבה אדומה|שום|שמן זית
מטבוחה:sauce:עגבנייה|גמבה אדומה|שום|שמן זית
פסטו:herb:בזיליקום|אגוזים|גבינת פרמזן|שמן זית|שום
רוטב עגבניות:sauce:עגבנייה|שום|בזיליקום|שמן זית
ממרח תמרים:mix:תמר
בננה מעוכה עם קינמון:mashf:בננה|קינמון
כדורי תמרים ושיבולת שועל:balls:תמר|שיבולת שועל|קקאו ללא סוכר
עוגיות שיבולת שועל ובננה:cookie:שיבולת שועל|בננה|קינמון
פשטידת ברוקולי:pie:ברוקולי|ביצים|גבינה לבנה|קמח חיטה מלא
פשטידת תירס:batter:תירס|ביצים|גבינה לבנה|קמח חיטה מלא
פשטידת קישואים:pie:קישוא|ביצים|גבינה לבנה|קמח חיטה מלא
קיש ירקות:pie:קמח חיטה מלא|חמאה|ביצים|שמנת לבישול|ירקות לבחירה
לביבות תפוחי אדמה:fritter:תפוחי אדמה|ביצים|קמח חיטה מלא|בצל
לביבות קישואים:fritter:קישוא|ביצים|קמח חיטה מלא|בצל
לביבות בטטה:fritter:בטטה|ביצים|קמח חיטה מלא|בצל
לביבות גבינה:batter:גבינה לבנה|ביצים|קמח חיטה מלא
לחמניות גבינה:dough:${DOUGH}גבינה צהובה|ביצים
מאפה זעתר:dough:${DOUGH}זעתר|שמן זית`.split('\n').map(l=>{const [n,g,x]=l.split(':');return [n,{g,x:x.split('|')}]}));
const homemade=p=>MAKE.has(p.id)||!!p.mine,coming=(S,id)=>S.cart.includes(id)||S.cook.includes(id);
const WEEK=7*864e5;
const stocked=(S,id)=>S.stock.includes(id)&&!S.off.includes(id);
// Drops requests of removed children or products, ones that are no longer allowed, and answers older than a week.
const tidy=(S,now)=>{const by=new Map(all(S).map(p=>[p.id,p])),kid=new Map(S.kids.map(k=>[k.id,k]));
  S.req=S.req.filter(q=>{const p=by.get(q.id),k=kid.get(q.k);return p&&k&&!S.off.includes(q.id)&&!blocked(p,k)&&(q.st==='new'||q.st==='ok'||now-q.at<WEEK)});
  const wait=id=>by.has(id)&&!S.off.includes(id)&&!S.stock.includes(id);S.cart=S.cart.filter(wait);S.cook=S.cook.filter(id=>wait(id)&&!S.cart.includes(id));fitKinds(S);
  for(const id of Object.keys(S.recipe))if(!by.has(id))delete S.recipe[id];if(S.star.length){const t=ymd(new Date(now));S.star=S.star.filter(x=>x.slice(-10)>=t&&by.has(x.slice(0,-11)))}for(const k of S.kids)if(k.did.length)k.did=k.did.filter(id=>S.cook.includes(id))};
/* Recipes and ingredients.  */
const recipe=(S,id)=>{const o=Object.hasOwn(S.recipe,id)?S.recipe[id]:{},m=MAKE.get(id),base=m?m.x:[];return {x:o.x||usual(S,id),t:o.t||'',g:m?m.g:'mix',base,mine:!!o.x}};
const setRecipe=(S,id,x,t)=>{const L=tidyList([x]),b=usual(S,id),o={},text=String(t).trim();if(text.length>LONG||Object.entries(S.recipe).reduce((n,[i,e])=>n+(i===id?0:(e.t||'').length+(e.x||[]).join().length),text.length+L.join().length)>TOTAL)return 'long';
  if(L.length&&L.join()!==b.join())o.x=L;if(text)o.t=text;if(o.x||o.t)S.recipe[id]=o;else delete S.recipe[id];return 'ok'};
const swapAll=(S,g,to)=>{if(to)S.swap[g]=to;else delete S.swap[g];if(to)for(const id of Object.keys(S.recipe)){const o=S.recipe[id];if(!o.x)continue;o.x=tidyList(o.x.map(n=>swapLine(id,n,g,to)));if(o.x.join()===usual(S,id).join())delete o.x;if(!o.x&&!o.t)delete S.recipe[id]}};
// What a swap would change, to tell the parent before it is saved: how many more products become dairy, and for whom something is hidden.
const impact=(S,D)=>{const c=JSON.parse(JSON.stringify(S)),A=all(S);for(const g in D)swapAll(c,g,D[g]);const B=all(c);return {milk:B.filter((p,i)=>p.milk&&!A[i].milk).length,whole:B.filter((p,i)=>p.wg&&!A[i].wg).length,kids:S.kids.filter(k=>B.some((p,i)=>blocked(p,k)&&!blocked(A[i],k)))}};
// An ingredient that is also a product of the game, like a banana: its stock is known. The others, like flour, are remembered in S.have once a parent says they are at home.
const same=(S,n)=>all(S).find(p=>p.n===(/^ביצ(ה|ים)$/.test(n)?EGGS[0]:n)&&!p.from&&!S.off.includes(p.id));
const needed=(S,n)=>{const p=same(S,n);return TAP.test(n)||(p?(EGGS.includes(p.id)?EGGS:[p.id]).some(x=>S.stock.includes(x)):S.have.includes(n))};
// What is missing for everything that is made at home: [{n, p: the product, for: [what it is for]}]. Worked out each time, so what is taken off the plan leaves the list too.
const TAP=/^(מים|מלח|פלפל)$/,lack=S=>{const M=new Map();for(const id of S.cook)for(const n of recipe(S,id).x){if(needed(S,n))continue;const p=same(S,n);if(p&&S.cook.includes(p.id))continue;const k=p?p.id:n,o=M.get(k)||{n:k,p:p||null,t:n,for:[]};if(!o.for.includes(id))o.for.push(id);M.set(k,o)}return [...M.values()]};
const asked=(S,kid,id)=>S.req.find(q=>q.k===kid.id&&q.id===id);
const openAsks=(S,kid)=>S.req.filter(q=>q.k===kid.id&&(q.st==='new'||q.st==='ok')).length;
// Sweets, drinks and sausage are never on the child's shelf; a "not this time" rests for a week.
// What is in season comes first on the supermarket shelf.
const shelf=(S,kid,m=month())=>all(S).filter(p=>p.cat!==7&&p.cat!==5&&!p.from&&p.id!==SOME&&!S.off.includes(p.id)&&!S.stock.includes(p.id)&&!blocked(p,kid)&&(asked(S,kid,p.id)||{}).st!=='no').sort((a,b)=>!a.pic-!b.pic||rank(a,m)-rank(b,m));
const ask=(S,kid,id,now)=>{const q=asked(S,kid,id);
  if(q){if(q.st!=='new')return 'fixed';S.req=S.req.filter(x=>x!==q);return 'off'}
  if(!shelf(S,kid).some(p=>p.id===id))return 'no';if(openAsks(S,kid)>=S.cap)return 'full';
  S.req.push({id,k:kid.id,st:coming(S,id)?'ok':'new',at:now});return 'on'};
const mark=(S,id,st,now)=>S.req.forEach(q=>{if(q.id===id&&(q.st==='new'||q.st==='ok'))Object.assign(q,{st,at:now})});
const drop=(S,id)=>{for(const f of ['cart','cook'])S[f]=S[f].filter(x=>x!==id)};
const buy=(S,id,now)=>{drop(S,id);S.cart.push(id);const K=kindsOf(S,id);if(K.length===1&&!S.want.includes(is(id,K[0])))S.want.push(is(id,K[0]));mark(S,id,'ok',now)};
const cook=(S,id,now)=>{drop(S,id);S.cook.push(id);mark(S,id,'ok',now)};
const decline=(S,id,now)=>{drop(S,id);mark(S,id,'no',now);fitKinds(S)};
const arrived=(S,id,now)=>{if(S.cook.includes(id))for(const k of S.kids)if(k.did.includes(id)&&!asked(S,k,id))S.req.push({id,k:k.id,st:'ok',at:now});   // whoever helped hears that it is ready
  drop(S,id);S.off=S.off.filter(x=>x!==id);if(!S.stock.includes(id))S.stock.push(id);mark(S,id,'home',now);fitKinds(S)};
/* Age. 3-5: few choices, one step at a time. 6-7: everything plus combinations. 8-10: also reasons and own recipes. */
const level=kid=>kid.age<6?1:kid.age<8?2:3;
const speaks=kid=>kid.voice===null?kid.age<7:!!kid.voice;
/* Search, the same everywhere: from the first letter, by the start of any word in the name, names that start with it first.
   Spelling variants do not matter: quotes, final letters, double yod and vav. */
const FINAL={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const norm=t=>t.replace(/["'׳״]/g,'').replace(/[ךםןףץ]/g,c=>FINAL[c]).replace(/יי/g,'י').replace(/וו/g,'ו').replace(/[^\u05d0-\u05eaa-z0-9%]+/gi,' ').toLowerCase().trim();
const ALSO={'לחם רגיל':'לבן אחיד פרוס','לחם חיטה מלאה':'מלא','פיתה רגילה':'לבנה','לחמנייה רגילה':'לבנה','בייגל ירושלמי':'כעך','לאפה':'עיראקית','אצבעות מוצרלה':'גבינה נקניקיות גבינה','יוגורט יווני':'יווני','סלט ירקות קצוץ':'ישראלי','סלט כרוב':'קולסלאו','סלט ביצים':'ביצים','לאבנה':'לבנה','גמבה אדומה':'פלפל אדום','ביצה קשה':'ביצים','ביצה מקושקשת':'ביצים','חביתה':'ביצים אומלט','ביצת עין':'ביצים','סברס':'צבר','אפונה ירוקה':'אפונים','פיטאיה':'פיטהאיה','סילאן ללא תוספת סוכר':'דבש תמרים','תירס':'קלח','חטיף גבינה':'קריספי מיקרו צ\'יפס','קיש ירקות':'פשטידה'};
const words=new Map(),keyOf=p=>{if(!words.has(p.n))words.set(p.n,[norm(p.n),norm(p.n+' '+(ALSO[p.id]||'')).split(' ')]);return words.get(p.n)};
const seek=(L,text,allergens)=>{const q=norm(text||'');if(!q)return L;const W=q.split(' '),hit=L.filter(p=>W.every(w=>keyOf(p)[1].some(x=>x.startsWith(w))));
  const rest=q.length>2?L.filter(p=>!hit.includes(p)&&(keyOf(p)[0].includes(q)||allergens&&p.has.some(a=>norm(a)===q))):[];
  return [...hit.filter(p=>keyOf(p)[0].startsWith(q)),...hit.filter(p=>!keyOf(p)[0].startsWith(q)),...rest]};

/* Combinations: name, then grain, protein, vegetable, fruit, extra ('' = open) */
const COMBOS=`הקשת בענן|פיתה מלאה|ממרח חומוס|גמבה אדומה||
הסנדוויץ' של הים|לחם חיטה מלאה|טונה במים|עגבנייה||
כריך הזעתר|טורטייה מלאה|גבינה לבנה|מלפפון||זעתר
ירוק ירוק|לחם חיטה מלאה|ביצה קשה|מלפפון||אבוקדו
גלגלי גבינה|טורטייה מלאה|גבינה צהובה|גמבה אדומה|תפוח|
הארנב הרעב|פיתה מלאה|ממרח חומוס|גזר|קלמנטינה|
הבננה המופתעת|לחם חיטה מלאה|גבינה לבנה||בננה|טחינה מוכנה
בוקר בקערה|שיבולת שועל|יוגורט טבעי||תות שדה|קינמון
האי הטרופי|שיבולת שועל|יוגורט טבעי||מנגו|
שקשוקה קרה|לחמנייה מלאה|חביתה|עגבנייה||ממרח פלפלים
הסגול המסתורי|פיתה מלאה|ממרח שעועית לבנה|סלק מבושל||
חגיגת תירס|טורטייה מלאה|גרגרי חומוס מבושלים|תירס||אבוקדו`.split('\n').map(x=>{const [n,...v]=x.split('|'),box={};['grain','prot','veg','fruit','extra'].forEach((s,i)=>{if(v[i])box[s]=v[i]});return {n,box}});
const fits=(S,kid,box,dish)=>{const P=parts({box,dish}).map(id=>all(S).find(p=>p.id===id));return P.every(p=>may(p,S,kid))&&!(S.kosher&&P.some(p=>p.meat)&&P.some(p=>p.milk))&&!parts({box,dish}).some((id,i,L)=>twin(id,L.slice(0,i),lone(L)))};
/* The kitchen: dishes made on a bread. dish: {base, t: kind, in: [product ids]} */
const BREAD=['לחם חיטה מלאה','לחם כוסמין מלא','לחם שיפון מלא','לחם ללא גלוטן'],BUN='לחמנייה מלאה',PITAS=['פיתה מלאה','פיתה רגילה'],TORTS=['טורטייה מלאה','טורטייה רגילה'],SLICED=[...BREAD,HALF,'לחם רגיל','לחם קל'];
// pictures of a bread in the kitchen: bottom, lid, toasted
const LOOK={[HALF]:['breadw','bread','toastw','toast'],[BUN]:['bunb','bunt'],'לחם רגיל':['breadw','breadw','toastw'],'לחם קל':['breadw','breadw','toastw'],'לחמנייה רגילה':['bunbw','buntw'],'חלה':['chalb','chalb'],'בגט':['bagb','bagt'],'בייגל ירושלמי':['kakb','kakt'],'מצה':['matz','matz']},look=base=>LOOK[base]||['bread','bread','toast'];
const DISH={sand:{n:'כריך',on:[...SLICED,...Object.keys(LOOK).filter(b=>!SLICED.includes(b))],k:'c'},toast:{n:'טוסט',on:SLICED,k:'t',hot:true},pita:{n:'פיתה ממולאת',on:PITAS,k:'c'},pizza:{n:'פיצה',on:[...PITAS,...TORTS],k:'z',hot:true},wrap:{n:'טורטייה מגולגלת',on:[...TORTS,'לאפה'],k:'c'}};
const dishName=d=>d.t==='wrap'&&d.base==='לאפה'?'לאפה מגולגלת':DISH[d.t].n;
// product | picture layer | where it fits: c cold, t toast, z pizza
const FILL=new Map(`ממרח חומוס|hum|ct
ממרח שעועית לבנה|bean|ct
גבינה לבנה|wht|ct
קוטג'|cott|ct
גבינת שמנת|crm|ct
גבינת שמנת זיתים|crmo|ct
שמנת חמוצה|scrm|ct
לאבנה|labn|ct
ריקוטה|ric|ctz
רוטב עגבניות|sauce|ctz
ממרח פלפלים|redsp|ctz
מטבוחה|matb|ctz
פסטו|pesto|ctz
טחינה מוכנה|tah|ct
ממרח חצילים|aubs|ct
חמאת בוטנים 100%|nut|ct
ממרח שקדים 100%|almo|ct
אבוקדו|avo|ct
גבינה צהובה|chs|ctz
מוצרלה|moz|ctz
גבינה בולגרית|feta|ctz
גבינה צפתית|safs|ctz
חלומי|hall|ct
גבינת עיזים|goatr|ctz
טופו|tofu|ctz
חביתה|omel|ct
ביצה מקושקשת|scrl|ct
ביצת עין|sunl|ct
ביצה קשה|eggs|cz
סלט ביצים|egsl|c
טונה במים|tunaf|ctz
סלט טונה|tnsl|ct
סלמון אפוי|salm|cz
חזה עוף ביתי|meat|ct
חזה הודו ביתי|turks|ct
נקניק|saus|ct
פלאפל אפוי|fal|c
קציצות עדשים|patf|c
מלפפון|cuc|c
מלפפון חמוץ|pick|ct
עגבנייה|tom|ctz
עגבניות שרי|cher|ctz
גמבה אדומה|pepr|ctz
פלפל צהוב|pepy|ctz
פלפל כתום|pepo|ctz
גזר|carr|c
צנונית|rad|c
חסה|lett|c
כרוב לבן|wcab|c
כרוב סגול|rcab|c
סלט ירקות קצוץ|chop|c
סלט כרוב|slawl|c
תרד|spin|ctz
סלק מבושל|beet|c
ברוקולי מאודה|broc|z
תירס|corn|ctz
בטטה אפויה|swp|cz
חציל אפוי|eggp|ctz
פטריות|mush|tz
זיתים|oliv|ctz
בצל ירוק|onio|ctz
בזיליקום|basil|ctz
זעתר|zaat|ctz
פפריקה מתוקה|papr|ctz
בננה|ban|c
תפוח|appl|ct
טחינה גולמית|tahr|ct
שמן זית|oil|ctz
אגוזי מלך|waln|ct
שקדים|almd|ct
גרעיני חמנייה|sunf|ctz
גרעיני דלעת|pump|ctz
זרעי צ'יה|chia|ct
פשתן טחון|flax|ct
סילאן ללא תוספת סוכר|silan|ct
דבש|honey|ct
ממרח תמרים|date|ct
ממרח פרי ללא תוספת סוכר|jam|ct
בננה מעוכה עם קינמון|mashb|ct
קינמון|cinn|ct
לימון|lemn|c
נענע|mint|c
פטרוזיליה|pars|ctz
שמיר|dill|ctz`.split('\n').map(x=>{const [id,look,k]=x.split('|');return [id,{look,k}]}));
// A product that a parent added has no picture, so it goes in as a small note with its first letter. Not a yogurt, and not breads, sweets, drinks and pastries.
const NOTE={look:'',k:'ctz'},layer=p=>p&&(FILL.get(p.id)||(p.mine&&[1,2,3,4,6].includes(p.cat)&&!KIN['יוגורט'].test(p.n)?NOTE:null));
// the most slices in one cheese snack that a parent can set; S.crisp is what this family allows, 0 for no snack
const MAX_IN=5,MAX_CRISP=4,GROUP=['extra','prot','veg','fruit'];
const dishes=(S,base)=>Object.keys(DISH).filter(t=>DISH[t].on.includes(base)&&(S.hot||!DISH[t].hot));
// What can go in: at home, allowed for this child, right for this dish, and no meat with dairy in the whole box, the bread included: a family's recipe may have milk.
const fillings=(S,kid,dish)=>{const side=[...parts({box:kid.box,dish},'grain'),dish.base],ok=all(S).filter(p=>layer(p)&&layer(p).k.includes(DISH[dish.t].k)&&available(p,S)&&!blocked(p,kid)&&(dish.in.includes(p.id)||!clash(p,side,S)&&!resting(p,S,kid)));
  return GROUP.flatMap(s=>ok.filter(p=>p.slot===s))};
// a cheese or an egg that already waits on the side
const outside=(kid,id,dish)=>twin(id,parts({box:kid.box}),lone(parts({box:kid.box,dish})));
const fill=(S,kid,dish,id)=>{if(dish.in.includes(id)){dish.in=dish.in.filter(x=>x!==id);return 'off'}if(!fillings(S,kid,dish).some(p=>p.id===id))return 'no';if(outside(kid,id,dish))return 'same';if(rich(kid,dish,id))return 'much';
  const L=dish.in.filter(x=>!twin(id,[x],lone(parts({box:kid.box,dish}))));if(L.length>=MAX_IN)return 'full';const v=L.length<dish.in.length?'swap':'on';dish.in=[...L,id];return v};
// Instead of "there is one already": what on the side can make room for this filling. The id of that product, or ''. instead() does it.
const stead=(S,kid,dish,id)=>{const f=outside(kid,id,dish);if(!f&&!rich(kid,dish,id)||dish.in.includes(id))return '';const side=Object.keys(kid.box).filter(s=>s!=='grain'&&s!=='water').flatMap(s=>inside(kid.box,s)).reverse();
  return side.filter(x=>f?KIN[f].test(x):PROT.has(x)).find(x=>['on','swap'].includes(fill(S,{...kid,box:without(kid.box,x)},{...dish,in:[...dish.in]},id)))||''};
const without=(box,id)=>{const o={};for(const s in box){if(s==='grain'||s==='water'){o[s]=box[s];continue}const L=inside(box,s).filter(x=>x!==id);if(L.length)o[s]=L}return o};
const instead=(S,kid,dish,id)=>{const x=stead(S,kid,dish,id);if(!x)return '';kid.box=without(kid.box,x);fill(S,kid,dish,id);return x};
// What of the filling also suits another kind of dish, and the breads a ready filling can move to with nothing left out: [{p, t: the dish it becomes}]. The same kind if it can be, or the nearest one.
const suits=(S,t,L)=>L.filter(id=>{const l=layer(all(S).find(p=>p.id===id));return !!l&&l.k.includes(DISH[t].k)});
const breads=(S,kid,d)=>offers(S,{...kid,dish:d},'grain').flatMap(p=>{const can=dishes(S,p.id),t=[d.t,...(DISH[d.t].hot?['toast']:[]),'sand','pita','wrap','pizza'].find(t=>can.includes(t)&&suits(S,t,d.in).length===d.in.length);return t?[{p,t}]:[]});
// Another bread, the same filling. d is the dish on the table; the dish in the box, if there is one, becomes the same.
const rebread=(S,kid,d,id)=>{const b=breads(S,kid,d).find(x=>x.p.id===id);if(!b)return false;kid.box.grain=d.base=id;d.t=b.t;if(kid.dish)kid.dish=d.in.length?{base:id,t:b.t,in:[...d.in]}:null;return true};
// Keeps only a dish that still matches the bread in the box and what may be eaten.
const checkDish=(S,kid)=>{const d=kid.dish;if(!d)return false;if(!DISH[d.t]||d.base!==kid.box.grain||!Array.isArray(d.in)||!dishes(S,d.base).includes(d.t)){kid.dish=null;return true}
  const L=d.in.filter(id=>{const p=all(S).find(x=>x.id===id);return layer(p)&&may(p,S,kid)});if(L.length===d.in.length)return false;d.in=L;if(!L.length)kid.dish=null;return true};
// An open box keeps only what may be in it: something ran out, or a parent changed an allergy or a limit.
// A recipe or the kosher setting changed while the box was open: what was chosen first stays, what no longer goes with it leaves.
const apart=(S,kid)=>{if(!S.kosher)return false;const by=new Map(all(S).map(p=>[p.id,p])),kept=[],out=new Set();for(const id of parts(kid)){const p=by.get(id);if(p&&clash(p,kept.filter(x=>x!==id),S))out.add(id);else kept.push(id)}if(!out.size)return false;
  for(const s in kid.box){if(s==='water')continue;const L=inside(kid.box,s).filter(id=>!out.has(id));if(!L.length)delete kid.box[s];else kid.box[s]=s==='grain'?L[0]:L}if(kid.dish)kid.dish.in=kid.dish.in.filter(id=>!out.has(id));if(kid.dish&&!kid.dish.in.length)kid.dish=null;checkDish(S,kid);return true};
const clean=(S,kid)=>{if(kid.done)return false;let ch=false;for(const s in kid.box){if(s==='water')continue;const L=inside(kid.box,s),ok=L.filter(id=>may(all(S).find(p=>p.id===id),S,kid));if(ok.length===L.length)continue;ch=true;if(ok.length)kid.box[s]=s==='grain'?ok[0]:ok;else delete kid.box[s]}return apart(S,kid)||checkDish(S,kid)||ch};
/* The morning road: while the box fills up, the pet moves along the morning. A simple picture of balance, not a forecast for a real child.
   A whole grain gives 2 steps, half and half 1.5, another grain 1, protein 2, vegetables or fruit 1. Only a complete box reaches lunch, and more than WAY leaves strength to spare. */
const WAY=4,GIVES={whole:2,half:1.5,grain:1,prot:2,fresh:1};   // 0 home, 1 playground, 2 drawing, 3 story, 4 lunch
// A grain that a parent added counts as whole only when its name says so.
const WHOLE=/(^|\s)(מלא|מלאה|מלאים|מלאות|שיבולת|כוסמת|קינואה|בורגול)(?=\s|$)/;
const quick=p=>!!p&&(plain(p)||p.cat===8||p.id==='פריכיות תירס'||!!p.mine&&p.cat===0&&!WHOLE.test(p.n)&&!p.wg);
// A whole grain: what keeps strength longer. Gluten free bread is not counted either way.
const isWhole=p=>!!p&&p.cat===0&&!quick(p)&&p.id!==HALF&&p.id!=='לחם ללא גלוטן';
// For the parents: which groups were in a box, w whole grain, p protein, f vegetable or fruit. Kept for HIST days.
const HIST=56,groups=(S,kid)=>(parts(kid).some(id=>isWhole(all(S).find(p=>p.id===id)))?'w':'')+(holds(S,kid,'prot')?'p':'')+(hasFresh(S,kid)?'f':'');
const strength=(S,kid,grain=inside(kid.box,'grain')[0])=>(grain?grain===HALF?GIVES.half:quick(all(S).find(p=>p.id===grain))?GIVES.grain:GIVES.whole:0)+(holds(S,kid,'prot')?GIVES.prot:0)+(hasFresh(S,kid)?GIVES.fresh:0);
// {at: where the pet stands, more: strength to spare, 0 | .5 a little | 1}. A box is never short of something the house cannot offer.
// With sausage the road is the same, but there is no jump of joy: it is never a prize.
const road=(S,kid)=>{const n=strength(S,kid),all=goals(S,kid).every(Boolean);return {at:!n?0:all?WAY:Math.min(WAY-1,Math.ceil(n)),more:all&&!parts(kid).includes(SOME)?Math.max(0,n-WAY):0}};
// The next step up from a plain bread, to compare with: half and half for sliced bread, then a whole one. Only what is at home, fits what was made and would change the end of the road.
const PAIR={'לחם רגיל':HALF,'פיתה רגילה':'פיתה מלאה','לחמנייה רגילה':'לחמנייה מלאה','טורטייה רגילה':'טורטייה מלאה','לאפה':'טורטייה מלאה'};
const whole=(S,kid)=>{const g=inside(kid.box,'grain')[0],n=strength(S,kid);if(!plain(all(S).find(p=>p.id===g))&&g!==HALF||n<WAY||road(S,kid).at<WAY||parts(kid).includes(SOME))return '';
  return [PAIR[g],...BREAD.slice(0,3),BUN,PITAS[0],TORTS[0]].find(id=>{const p=id&&all(S).find(x=>x.id===id);return p&&available(p,S)&&!blocked(p,kid)&&(!kid.dish||DISH[kid.dish.t].on.includes(id))&&strength(S,kid,id)>n})||''};
const combos=(S,kid)=>COMBOS.filter(c=>fits(S,kid,c.box));
const match=kid=>{const P=parts(kid);return COMBOS.filter(c=>Object.values(c.box).every(id=>P.includes(id)))};

/* Day change: yesterday's box waits up to three days for "what did we taste", then today's box starts empty. */
const HAD=14;   // kid.had: what was in the box on each of the last days, for the balance of the week (nutri.js)
const ATE=15;   // kid.ate: the last day each food was in a box, for so many days, enough to see what was not here this week. '#': since when this is written down
const settle=(S,kid,now)=>{const today=ymd(now),day=ymd(target(S,now)),old=d=>gap(today,d)>3;let ch=false;
  // the parents changed the school days before the box was eaten: it moves to the new day
  if(kid.day!==day&&kid.day>today&&Object.keys(kid.box).length){kid.day=day;ch=true;if(parts(kid).some(id=>{const p=all(S).find(x=>x.id===id);return p&&resting(p,S,kid)})){kid.done=false;clean(S,kid)}}
  else if(kid.day!==day){const ids=[...new Set(parts(kid))];if(kid.day&&kid.day<=today&&ids.length){kid.last={day:kid.day,ids};kid.hist=Object.fromEntries(Object.entries({...kid.hist,[kid.day]:groups(S,kid)}).filter(([d])=>gap(today,d)<HIST));if(ids.includes(SOME))kid.sg=kid.day;const add=f=>{kid[f]=[...new Set([...(kid[f]||[]),kid.day])].slice(-7)};if(all(S).some(p=>plain(p)&&ids.includes(p.id)))add('wh');if(all(S).some(p=>isSweet(p)&&ids.includes(p.id)))add('sw');
   kid.had=Object.fromEntries(Object.entries({...kid.had,[kid.day]:ids}).filter(([d])=>gap(today,d)<HAD));
   kid.ate={...Object.fromEntries(Object.entries(kid.ate||{}).filter(([id,d])=>id==='#'||gap(today,d)<ATE)),'#':(kid.ate||{})['#']||kid.day,...Object.fromEntries(ids.map(id=>[id,kid.day]))}}kid.day=day;kid.box={};kid.dish=null;kid.done=false;ch=true}
  if(kid.last){kid.last.ids=kid.last.ids.filter(id=>all(S).some(p=>p.id===id));if(old(kid.last.day)||!kid.last.ids.length){kid.last=null;ch=true}}
  return ch};
// marks: {product: 1 tasted | 2 liked}. Not tasting is never recorded. Returns products tasted for the first time.
const taste=(kid,marks)=>{const first=[];for(const id in marks){if(!marks[id])continue;const e=kid.log[id]||(first.push(id),kid.log[id]={t:0,l:false});e.t++;e.l=marks[id]===2}kid.last=null;return first};
// Backup text for moving to another device. The parent code never leaves the device.
// what the parent says about one product or a whole category: 'in' at home, 'out' not now, 'off' never shown
const setStock=(S,ids,v,now)=>{for(const id of ids){if(v==='in'){arrived(S,id,now);continue}S.stock=S.stock.filter(x=>x!==id);S.off=S.off.filter(x=>x!==id);if(v==='off')S.off.push(id)}S.ready=true;tidy(S,now)};
const backup=S=>JSON.stringify({app:'buddy',...S,pin:'',ready:false});
const restore=(text,S)=>{let o;try{o=JSON.parse(text)}catch(e){return null}if(!o||o.app!=='buddy'||o.v!==2||!Array.isArray(o.kids)||!o.kids.every(k=>k&&typeof k==='object'))return null;delete o.app;const N=load(o);N.pin=S.pin;N.ready=true;return N};
// Raise when foods are added, removed or renamed: phones of one family that hold different lists wait for each other to update (sync.js).
const REL=12;   // 12: the balance (had, star, near), the cart and the house (bag, house). 11: weekday lunches (lun). 9: evening meals (eve, dish, have, hide). 10: the weekend (meal, tick). An older phone drops fields it does not know, and on updating would delete them for everybody
const api={meaty:L=>L.some(n=>MEATY.test(n)),KINDS,kindName,kindsOf,offeredKinds,homeKinds,wanted,setKind,hasKind,wantKind,toBuy,leaner,paired,MAKE,LONG,homemade,coming,cook,recipe,setRecipe,choices,swapLine,swapAll,impact,SWAP,tells,needed,lack,ingredient:same,weekOf,suits,breads,rebread,hasFresh,CRISP,isSweet,sweetLeft,isFresh,layer,gap,clean,WAY,HALF,SOME,quick,isWhole,plain,wholeFlour,groups,HIST,road,whole,REL,ALSO,SEASON,season,rank,month,parts,holds,DISH,dishName,look,PLAIN,NOLIMIT,resting,FILL,MAX_IN,dishes,fillings,fill,stead,instead,checkDish,backup,restore,level,speaks,seek,put,takes,inside,ROOM,MAX_CRISP,EGGS,COMBOS,combos,fits,match,settle,taste,tidy,asked,openAsks,shelf,ask,buy,decline,arrived,setStock,stocked,ALLERGENS,CATS,catalog,all,blocked,available,options,needs,goals,more,moreIn,twin,vary,rich,room,rival,offers,outside,isOpen,target,ymd,newKid,fresh,load};
if(typeof module!=='undefined')module.exports=api;else window.Rules=api;
}
