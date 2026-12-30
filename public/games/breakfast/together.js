/* Making together: what is needed, and a small job for every child by age. Always with an adult. No stove, no oven, no sharp knife. */
{
const R=typeof module!=='undefined'?require('./rules.js'):window.Rules;
const ROLE={pour:'לשפוך את המצרכים לקערה',dust:'לפזר קמח על השולחן',flour:'לשפוך את הקמח לקערה',stir:'לערבב בכף',meas:'למדוד את המצרכים',knead:'ללוש את הבצק',shape:'לעצב את הבצק',read:'לקרוא את המתכון בקול',
 crack:'לשבור ביצים לכוס',beat:'לטרוף את הביצים',fetch:'להוציא את הביצים מהמקרר בעדינות',shell:'לקלף ביצים שהתקררו',wash:'לשטוף את הירקות',tray:'לסדר את הירקות בתבנית',oil:'לערבב את הירקות עם שמן ותבלינים',peel:'לקלף את הירקות בקולפן',cut:'לחתוך ירק רך בסכין מעוגלת',
 toss:'לערבב את הסלט',dress:'להכין את הרוטב',lemon:'לסחוט לימון',mash:'למעוך במזלג',taste:'להחליט על התיבול',leaf:'לקטוף את העלים',roll:'לגלגל כדורים קטנים',rinse:'לשטוף את הגרגרים במסננת',timer:'לכוון את השעון',spice:'לערבב שמן ותבלינים בקערה',bring:'להביא את התבלינים',
 fruit:'לשטוף את הפירות',cinn:'לפזר קינמון',peelf:'לקלף את הפירות בקולפן',set:'לסדר על מגש'};
// each group: jobs for ages 3 to 5, 6 to 7, 8 and up. raw: the dough or the mix is not tasted before it is cooked
const GROUP={
 dough:{raw:1,j:[['flour','dust'],['meas','knead'],['read','shape']]},batter:{raw:1,j:[['pour','stir'],['crack','meas'],['read','beat']]},pie:{raw:1,j:[['wash','stir'],['crack','tray'],['beat','read']]},fritter:{raw:1,j:[['wash','stir'],['crack','meas'],['peel','beat']]},
 fry:{raw:1,j:[['fetch'],['crack'],['beat']]},boil:{j:[['fetch'],['shell'],['timer','shell']]},eggs:{j:[['stir'],['shell','mash'],['shell','taste']]},grain:{j:[['pour'],['meas'],['read','timer']]},rinse:{j:[['pour','rinse'],['rinse','meas'],['read','timer']]},
 spread:{j:[['stir'],['lemon','mash'],['taste','read']]},herb:{j:[['leaf','stir'],['leaf','meas'],['read','taste']]},bake:{j:[['wash'],['oil','tray'],['oil','read']]},steam:{j:[['wash'],['wash','tray'],['timer','read']]},salad:{j:[['wash','toss'],['lemon','cut'],['peel','dress']]},
 sauce:{j:[['wash'],['cut','meas'],['taste','read']]},meat:{raw:2,j:[['bring'],['spice'],['meas','timer']]},patty:{raw:1,j:[['stir'],['meas','roll'],['read','roll']]},balls:{j:[['roll','pour'],['roll','meas'],['read','roll']]},cookie:{j:[['mash','stir'],['meas','roll'],['read','roll']]},
 mashf:{j:[['cinn','stir'],['mash'],['mash','peelf']]},apple:{j:[['fruit','cinn'],['fruit','meas'],['peelf','timer']]},mix:{j:[['stir','pour'],['meas','stir'],['read','set']]}};
// One job for each child who may eat it, no two the same while there are enough: the child's own age first, then the easier ones.
const jobs=(S,p)=>{const g=GROUP[R.recipe(S,p.id).g],used=new Set();return S.kids.filter(k=>!R.blocked(p,k)).map(k=>{const pool=[];for(let i=R.level(k)-1;i>=0;i--)pool.push(...g.j[i]);const r=pool.find(x=>!used.has(x))||pool[0];used.add(r);return {k,r,t:ROLE[r]}})};
// raw: 1 not tasted before it is cooked, 2 raw meat or fish that only an adult touches. A product a parent added: not known, so careful.
const raw=(S,p)=>p.mine?1:GROUP[R.recipe(S,p.id).g].raw||0;
const RULE=['קודם שוטפים ידיים','רק יחד עם מבוגר'],WAIT='טועמים רק כשזה מוכן',MEAT='בשר ודג נא: רק מבוגר נוגע',THANKS='כל הכבוד, עזרתם להכין!',OPEN='מכינים יחד',JOB='התפקיד שלכם';
const said=(S,p,j)=>`${OPEN} ${p.n}! ${JOB}: ${j.t}! ${RULE[0]}!`;
const api={ROLE,GROUP,jobs,raw,RULE,WAIT,MEAT,THANKS,OPEN,JOB,said};if(typeof module!=='undefined')module.exports=api;else window.Together=api;
}
