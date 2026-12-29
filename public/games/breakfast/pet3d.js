// 3D furry pet. Reads window.petState = {mood, fur:[base,dark,light], acc} every frame.
// Fur is real strands: every part is a skin ellipsoid plus one instanced draw call of thin hair ribbons.
{
const stage = document.getElementById('stage'), canvas = document.getElementById('art');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let gl;
try { gl = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); } catch (e) { stage.classList.add('no3d'); }
if (gl) {
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 50);
scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc6bd, .75));
const key = new THREE.DirectionalLight(0xfffaf2, .55); key.position.set(-3, 5, 6); scene.add(key);

const tint = {base: {value: new THREE.Color()}, dark: {value: new THREE.Color()}, light: {value: new THREE.Color()}};
// shared colouring: kind 0 body (cream belly, soft cheeks), 1 limb, 2 ear (pale inside), 3 eyelid
const COLOR = `uniform vec3 base,dark,light; uniform int kind;
vec3 furCol(vec3 d, vec2 r){ vec3 col=mix(base,light,.15+.55*r.x); col=mix(col,dark,.22*step(.86,r.y));
 if(kind==0){ float b=distance(d*vec3(1.,.95,1.),vec3(0.,-.6,.78)); col=mix(mix(vec3(.93,.90,.86),vec3(1.,.985,.96),r.x),col,smoothstep(.4,.56,b+(r.y-.5)*.12));
  float k=min(distance(d,vec3(.6,-.1,.79)),distance(d,vec3(-.6,-.1,.79))); col=mix(vec3(.93,.62,.60),col,.55+.45*smoothstep(.03,.24,k)); }
 if(kind==2&&d.z>0.) col=mix(vec3(.96,.83,.80),col,smoothstep(.5,.8,length(d.xy*vec2(1.25,1.))+(r.y-.5)*.15));
 return col; }`;
// skin under the hair: dark, so gaps between strands read as depth
const skinV = `uniform vec3 rad; varying vec3 vD,vN; void main(){ vD=normalize(position); vN=normalize(normalMatrix*(vD/rad)); gl_Position=projectionMatrix*modelViewMatrix*vec4(vD*rad,1.); }`;
const skinF = COLOR + `varying vec3 vD,vN; void main(){ float l=dot(normalize(vN),normalize(vec3(-.45,.75,.6)))*.5+.5; gl_FragColor=vec4(furCol(normalize(vD),vec2(.2,.2))*mix(dark,vec3(1.),.45)*mix(.5,.85,l),1.); }`;
// each hair is a tapered 3-segment ribbon that faces the camera, combed, clumped and bent by gravity
const hairV = COLOR + `attribute vec3 dir; attribute vec4 rnd; uniform vec3 rad; uniform float len,wid,sway,hat; varying vec3 vC;
void main(){ float s=position.y; vec3 d=dir, n=normalize(d/rad); float L=len*(.65+.6*rnd.x);
 vec3 comb=vec3(0.,-1.,0.); float lean=.75, face=0.;
 vec3 q=d*rad; vec3 swirl=vec3(sin(q.y*6.+q.z*4.),sin(q.z*7.+q.x*5.),sin(q.x*6.-q.y*5.));
 if(kind==0){ face=smoothstep(.8,.34,distance(d,vec3(0.,.08,1.))); comb=mix(vec3(d.x*.6,-1.,0.),vec3(d.x,d.y-.08,0.)*2.,face); L*=mix(1.,.42,face);
  float top=smoothstep(.9,1.,d.y); L*=1.+.9*top; lean=mix(lean,.35,top); L*=1.+.25*swirl.x*swirl.y; if(hat>0.) L*=mix(1.,.1,smoothstep(hat-.08,hat+.05,d.y)); }
 if(kind==2){ comb=vec3(d.x*.8,1.,-.2); lean=.8; } if(kind==3){ comb=vec3(d.x*.3,-.2,1.); lean=1.; }
 comb+=swirl*.38*(1.-.6*face)+(rnd.yzw-.5)*.75; vec3 t=comb-n*dot(comb,n); t/=max(length(t),.3);
 vec3 up=normalize(n+t*lean), p=q+up*L*s+t*L*.35*s*s; p.y-=L*.22*s*s; p.x+=sway*L*s*s;
 vec3 tan=normalize(normalMatrix*(up*L+t*L*.7*s-vec3(0.,L*.44*s,0.)));
 vec4 m=modelViewMatrix*vec4(p,1.); vec3 v=normalize(-m.xyz), side=normalize(cross(tan,v)); m.xyz+=side*position.x*wid*(1.-.85*s*s)*(.7+.6*rnd.y);
 vec3 N=normalize(normalMatrix*n), l=normalize(vec3(-.45,.75,.6)); float dif=dot(N,l)*.5+.5;
 float th=dot(tan,normalize(l+v)), spec=pow(sqrt(max(0.,1.-th*th)),28.)*smoothstep(.2,.9,dif), rim=pow(1.-max(dot(N,v),0.),2.5);
 vec3 c=furCol(d,rnd.xz); c*=mix(mix(dark,vec3(1.),.5)*.8,vec3(1.),smoothstep(0.,.7,s)); c*=mix(.62,1.08,dif)*(.9+.2*rnd.w); c+=spec*.13*s+light*rim*.14*s;
 vC=c; gl_Position=projectionMatrix*m; }`;
const seeded = (a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(7);
const hairs = [], sway = {value: 0}, hat = {value: 0};   // hat: height above which hair is pressed flat
const fur = (rad, len, kind, count, wid = .011) => {
  const g = grp0(), u = {rad: {value: rad}, len: {value: len}, wid: {value: wid}, kind: {value: kind}, sway, hat, ...tint};
  if (kind !== 3) g.add(new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.ShaderMaterial({vertexShader: skinV, fragmentShader: skinF, uniforms: u})));
  const h = new THREE.InstancedBufferGeometry(), P = [], I = [], D = new Float32Array(count * 3), Q = new Float32Array(count * 4), order = Array.from({length: count}, (_, i) => i);
  for (let k = 0; k < 3; k++) { P.push(-1, k / 3, 0, 1, k / 3, 0); I.push(k * 2, k * 2 + 1, k * 2 + 2); if (k < 2) I.push(k * 2 + 1, k * 2 + 3, k * 2 + 2); } P.push(0, 1, 0);
  for (let i = count - 1; i > 0; i--) { const j = seeded() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }   // shuffled, so drawing fewer hairs still covers evenly
  for (let i = 0; i < count; i++) { const o = order[i], y = kind === 3 ? 1 - (o + .5) / count : 1 - 2 * (o + .5) / count, a = o * 2.399963 + seeded() * .5, r = Math.sqrt(1 - y * y); D.set([r * Math.cos(a), y, r * Math.sin(a)], i * 3); Q.set([seeded(), seeded(), seeded(), seeded()], i * 4); }
  h.setIndex(I); h.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); h.setAttribute('dir', new THREE.InstancedBufferAttribute(D, 3)); h.setAttribute('rnd', new THREE.InstancedBufferAttribute(Q, 4)); h.instanceCount = count;
  const m = new THREE.Mesh(h, new THREE.ShaderMaterial({vertexShader: hairV, fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }', uniforms: u, side: THREE.DoubleSide}));
  m.frustumCulled = false; hairs.push([h, count, u.wid, wid]); g.add(m); return g;
};
const thin = k => hairs.forEach(([h, n, w, w0]) => { h.instanceCount = n * k | 0; w.value = w0 / Math.sqrt(k); });   // weak device: fewer, wider hairs
const grp0 = () => new THREE.Group();
const mat = (c, s = 20) => new THREE.MeshPhongMaterial({color: c, shininess: s, specular: s > 50 ? 0x888888 : 0x222222});
const ball = (r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), m); b.position.set(x, y, z); b.scale.set(sx, sy, sz); return b; };
const grp = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

const root = grp(scene, 0, -1.25, 0), pet = grp(root, 0, 1.25, 0);   // root squashes from the floor, pet rolls round its middle
pet.add(fur(V(1.05, 1, .95), .3, 0, 42000));
const ink = mat(0x3a2f33, 90), white = mat(0xffffff, 60), glow = new THREE.MeshBasicMaterial({color: 0xffffff}), lidM = mat(0xffffff, 5);
const arm = s => { const g = grp(pet, s * .98, .02, .22), f = fur(V(.17, .32, .17), .17, 1, 5000); f.position.y = -.26; g.add(f); return g; };
const foot = s => { const g = grp(pet, s * .43, -1.07, .3); g.add(fur(V(.31, .17, .38), .1, 1, 5000, .009)); return g; };
const ear = s => { const g = grp(pet, s * .6, .82, 0), f = fur(V(.25, .42, .12), .13, 2, 5500, .009); f.position.y = .36; g.add(f); return g; };
// large puppy eyes: iris fills almost the whole eye, both share one gaze so they can never cross
const gaze = {value: V(0, 0, 1)};
const eyeM = new THREE.ShaderMaterial({uniforms: {gaze}, vertexShader: 'varying vec3 d,n,p; void main(){ d=normalize(position); n=normalize(normalMatrix*normal); vec4 m=modelViewMatrix*vec4(position,1.); p=m.xyz; gl_Position=projectionMatrix*m; }',
  fragmentShader: `uniform vec3 gaze; varying vec3 d,n,p; void main(){ vec3 e=normalize(d), g=normalize(gaze); float a=acos(clamp(dot(e,g),-1.,1.)); vec3 o=e-g*dot(e,g); float ang=atan(o.y,o.x);
   vec3 iris=mix(vec3(.17,.09,.065),vec3(.74,.47,.30),smoothstep(.45,-.75,e.y-g.y)*smoothstep(.3,.8,a)); iris*=.94+.06*sin(ang*37.)*sin(ang*23.+1.);
   vec3 c=mix(vec3(.055,.035,.035),iris,smoothstep(.46,.6,a)); c=mix(c,vec3(.12,.07,.06),smoothstep(.93,1.06,a)); c=mix(c,vec3(.97,.955,.94),smoothstep(1.1,1.16,a));
   float l=.55+.45*clamp(dot(normalize(n),normalize(vec3(-.3,.6,.8))),0.,1.); c*=l; c*=mix(.75,1.,smoothstep(.85,.3,e.y));
   c+=vec3(1.)*smoothstep(.235,.2,distance(e.xy,g.xy*.5+vec2(-.27,.36))); c+=.85*smoothstep(.1,.075,distance(e.xy,g.xy*.5+vec2(.27,-.2)));
   c+=vec3(.5,.36,.27)*.35*smoothstep(.5,.0,distance(e.xy*vec2(.8,1.5),g.xy*.5+vec2(0.,-.72)));
   float f=pow(1.-max(dot(normalize(n),normalize(-p)),0.),3.); c+=f*.12; gl_FragColor=vec4(min(c,1.),1.); }`});
const eye = s => { const g = grp(pet, s * .37, .17, .83); g.add(new THREE.Mesh(new THREE.SphereGeometry(.305, 48, 36), eyeM));
  const lid = grp(g), dome = new THREE.Mesh(new THREE.SphereGeometry(.325, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), lidM); lidM.side = THREE.DoubleSide; lid.add(dome, fur(V(.325, .325, .325), .06, 3, 3400, .008)); const joy = new THREE.Mesh(new THREE.TorusGeometry(.17, .026, 8, 24, Math.PI), ink); joy.position.set(0, -.07, .39); joy.visible = false; g.add(joy); return {lid, joy}; };
const aL = arm(-1), aR = arm(1), fL = foot(-1), fR = foot(1), eL = ear(-1), eR = ear(1), yL = eye(-1), yR = eye(1);
pet.add(ball(.09, ink, 0, -.03, 1.06, 1, .7, .7));
const flat = (sh, m, z) => { const e = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {depth: .02, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 3, curveSegments: 24}), m); e.position.z = z; return e; };
const mouthM = mat(0x5a3238, 10), pink = mat(0xe08f93, 30);
const smile = grp(pet, 0, -.17, 1.03); smile.rotation.x = .2;
{ const s = new THREE.Shape(); s.moveTo(-.23, 0); s.quadraticCurveTo(0, -.07, .23, 0); s.bezierCurveTo(.21, -.32, -.21, -.32, -.23, 0); smile.add(flat(s, mouthM, 0)); }
smile.add(ball(.1, pink, 0, -.185, .035, 1, .5, .3));
for (const x of [-.05, .05]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.075, .07, .03), white); t.position.set(x, -.065, .04); smile.add(t); }
const tongue = ball(.1, pink, 0, -.27, .07, .85, 1.3, .35); smile.add(tongue);
const oh = grp(pet, 0, -.24, 1.03); oh.add(ball(.08, mouthM, 0, 0, 0, 1, 1.15, .35), ball(.045, pink, 0, -.035, .02, 1, .6, .4));

// accessories, in soft tones
const A = {}, acc = k => (A[k] = grp(pet));
{ const g = acc('flower'), f = grp(g, .5, 1.0, .52); f.rotation.set(-.35, .4, -.3); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; f.add(ball(.11, mat(0xfbf7f2), Math.cos(a) * .14, Math.sin(a) * .14, 0, 1, 1, .4)); } f.add(ball(.085, mat(0xe6c27a), 0, 0, .04, 1, 1, .6)); }
{ const g = acc('cap'), c = grp(g, 0, .74, .02), m = new THREE.MeshLambertMaterial({color: 0xc99a8c}); m.side = THREE.DoubleSide; c.rotation.x = -.06;
  const d = new THREE.Mesh(new THREE.SphereGeometry(.86, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), m); d.scale.set(1, .72, 1); c.add(d, ball(.07, mat(0xb0806f), 0, .63, 0));
  for (let i = 0; i < 3; i++) { const q = new THREE.Mesh(new THREE.TorusGeometry(.862, .008, 6, 60, Math.PI), mat(0xb0806f)); q.scale.y = .72; q.rotation.y = i * Math.PI / 3; c.add(q); }
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .05, 36), new THREE.MeshLambertMaterial({color: 0xb0806f})); b.position.set(0, .0, .86); b.scale.set(1.1, 1, .85); b.rotation.x = .3; c.add(b); }
{ const g = acc('glasses'), m = mat(0x55504d, 60); for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.35, .03, 12, 40), m); t.position.set(s * .39, .18, 1.08); t.rotation.y = s * .12; g.add(t); } const b = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .1, 10), m); b.rotation.z = Math.PI / 2; b.position.set(0, .23, 1.12); g.add(b); }
{ const g = acc('crown'), c = grp(g, 0, 1.2, .1), m = mat(0xdcc083, 80); m.side = THREE.DoubleSide; c.rotation.x = .08;
  c.add(new THREE.Mesh(new THREE.CylinderGeometry(.42, .38, .2, 40, 1, true), m)); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + Math.PI / 2, p = new THREE.Mesh(new THREE.ConeGeometry(.13, .26, 4), m); p.position.set(Math.cos(a) * .41, .2, Math.sin(a) * .41); p.rotation.y = -a; p.scale.x = .35; c.add(p, ball(.045, white, Math.cos(a) * .41, .34, Math.sin(a) * .41)); } }
{ const g = acc('bow'), b = grp(g, 0, -.62, 1.05), m = mat(0x8a7f9c); b.rotation.x = .5; for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.17, .32, 24), m); c.rotation.z = s * Math.PI / 2; c.position.x = s * .17; c.scale.z = .5; b.add(c); } b.add(ball(.075, mat(0x73698a), 0, 0, .03)); }

const soccer = grp(scene); soccer.add(ball(.3, white)); soccer.visible = false;
{ const p = new THREE.IcosahedronGeometry(1).attributes.position, seen = new Set(), up = V(0, 0, 1);
  for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), k = v.toArray().map(n => n.toFixed(1)).join(); if (seen.has(k)) continue; seen.add(k);
    const c = new THREE.Mesh(new THREE.CircleGeometry(.1, 5), ink); c.position.copy(v).multiplyScalar(.293); c.quaternion.setFromUnitVectors(up, v); c.position.multiplyScalar(1.03); soccer.add(c); } }
// props for the games; each one is shown only in its own mood
const prop = {}, toy = k => { const g = prop[k] = grp(scene); g.visible = false; return g; };
const box3 = (g, w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };
const cyl = (g, r, h, m, x, y, z, rx = 0, rz = 0) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), m); c.position.set(x, y, z); c.rotation.set(rx, 0, rz); g.add(c); return c; };
const rope = grp(toy('rope'));   // half an ellipse from hand to hand; it is stretched to clear the ears above and the floor below
{ const pts = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI; pts.push(V(-1.5 * Math.cos(a) * (1 + .12 * Math.sin(a)), -Math.sin(a), 0)); } rope.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .028, 8), mat(0xd98f7a, 40))); }
const grips = [-1, 1].map(s => cyl(prop.rope, .05, .3, mat(0x7f9fb5, 60), s * 1.5, 0, 0, 0, s * .9));
const hoop = grp(toy('hula')); hoop.add(new THREE.Mesh(new THREE.TorusGeometry(1.52, .055, 12, 80), mat(0xe0a35e, 70)));
for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, c = new THREE.Mesh(new THREE.TorusGeometry(1.52, .058, 12, 6, .22), mat(0xfaf3e6, 70)); c.rotation.z = a; hoop.add(c); }
const balloon = grp(toy('balloon')); { const m = mat(0xd98a94, 110); balloon.add(ball(.38, m, 0, 0, 0, 1, 1.16, 1)); const k = new THREE.Mesh(new THREE.ConeGeometry(.07, .1, 12), m); k.position.y = -.47; balloon.add(k, ball(.07, new THREE.MeshBasicMaterial({color: 0xf8dfe1}), -.15, .2, .3, .8, 1.4, .4)); cyl(balloon, .008, .5, mat(0xb8ada4), 0, -.75, 0); }
const deck = grp(toy('skate')); { const m = mat(0xc89a6c, 40), w = mat(0xf1e6d2, 40), k = mat(0x7d9cb3, 60); box3(deck, 1.7, .07, .62, m, 0, 0, 0); for (const s of [-1, 1]) { cyl(deck, .31, .07, m, s * .85, .0, 0); for (const z of [-.24, .24]) cyl(deck, .11, .12, w, s * .55, -.15, z, Math.PI / 2); box3(deck, .12, .08, .4, k, s * .55, -.09, 0); } }
const radio = grp(toy('hiphop')); radio.position.set(1.5, -.86, -.35); radio.rotation.y = -.25; const cones = [];
{ const m = mat(0x8a9fb0, 40), d = mat(0x4b4a50, 30), l = mat(0xe9dfd0, 60); box3(radio, 1.15, .66, .36, m, 0, 0, 0); for (const s of [-1, 1]) { cyl(radio, .22, .05, l, s * .33, -.06, .18, Math.PI / 2); cones.push(cyl(radio, .16, .06, d, s * .33, -.06, .2, Math.PI / 2)); box3(radio, .05, .2, .07, l, s * .48, .42, 0); } box3(radio, 1.01, .05, .07, l, 0, .52, 0); box3(radio, .34, .1, .03, l, 0, .22, .18); }
const brush = grp(toy('paint')); { cyl(brush, .035, .8, mat(0xc89a6c, 40), 0, .1, 0); cyl(brush, .05, .12, mat(0xb9b4ae, 90), 0, .53, 0); brush.add(ball(.09, mat(0xd98f7a, 40), 0, .66, 0, .8, 1.5, .8)); }
const pots = grp(prop.paint); { const b = cyl(pots, .36, .05, mat(0xe2c9a2, 40), 0, 0, 0, Math.PI / 2); b.scale.z = .8; [0xd98f7a, 0xe6c27a, 0x8fb0c4, 0xa5b98a].forEach((c, i) => pots.add(ball(.085, mat(c, 60), -.17 + .115 * i, .08 * Math.sin(i * 1.05) + .03, .04, 1, 1, .5))); }
const book = grp(toy('read')); { const c = mat(0x7d9cb3, 40), w = mat(0xfaf6ec, 20), l = mat(0xc9c1b4, 10); for (const s of [-1, 1]) { const g = grp(book, s * .33, 0, .06); g.rotation.y = -s * .32; box3(g, .68, .84, .05, c, 0, 0, 0); box3(g, .62, .78, .05, w, 0, 0, .03); } }
const spy = grp(toy('spy')); { const m = mat(0xc9b08e, 90); spy.add(new THREE.Mesh(new THREE.TorusGeometry(.4, .05, 14, 60), m)); cyl(spy, .06, .62, mat(0x9a6b43, 40), 0, -.75, 0); cyl(spy, .07, .1, m, 0, -.47, 0);
  spy.add(new THREE.Mesh(new THREE.CircleGeometry(.39, 40), new THREE.MeshBasicMaterial({color: 0xeaf5fb, transparent: true, opacity: .32, depthWrite: false}))); const s = new THREE.Mesh(new THREE.CircleGeometry(.09, 20), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .7, depthWrite: false})); s.position.set(-.16, .18, .01); s.scale.y = 1.6; s.rotation.z = -.7; spy.add(s); }
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.ShaderMaterial({transparent: true, depthWrite: false, uniforms: {o: {value: .3}},
  vertexShader: 'varying vec2 u; void main(){u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'varying vec2 u; uniform float o; void main(){gl_FragColor=vec4(.16,.13,.12,o*smoothstep(.5,.08,length(u)));}'}));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.27; scene.add(shadow);

// pose targets per mood; angles in radians
const S = Math.sin, PI = Math.PI;
const TURN = 7.6, ease = x => x * x * (3 - 2 * x);   // speed of the skipping rope
const rest = {x: 0, y: 0, sq: 1, rz: 0, ry: 0, l: -.25, r: .25, ear: .28, lid: -1.15, foot: 0, fl: 0, tilt: 0};
const POSE = {
  tired: t => ({sq: .955 + .02 * S(t * 1.5), l: -.08, r: .08, ear: 1.25, lid: -.3 + .13 * S(t * .8), rz: .05 * S(t * .75), tilt: .1}),
  hungry: t => { const k = t % 1.9 < .6 ? S(t * 42) : 0; return {x: k * .03, sq: 1 + k * .015, l: .55, r: -.55, ear: .6}; },
  happy: t => ({sq: 1 + .025 * S(t * 4), r: 2.3 + .4 * S(t * 9), rz: .04 * S(t * 2), ear: .2}),
  soccer: t => { const p = t % 1.1 / 1.1, k = Math.max(0, S((p + .15) * PI * 2)) * (p < .35 || p > .85 ? 1 : 0); return {rz: .1 * k, sq: 1 + .03 * S(p * PI * 2), foot: k, l: -.9, r: .8, ry: -.15}; },
  dance: t => ({x: .34 * S(t * 5), y: .16 * Math.abs(S(t * 5)), rz: -.2 * S(t * 5), ry: .45 * S(t * 2.5), l: -1.7 + .7 * S(t * 10), r: 1.7 + .7 * S(t * 10), ear: .3 + .2 * S(t * 10)}),
  run: t => { const a = S(t * 10); return {y: .13 * Math.abs(Math.cos(t * 10)), sq: 1 - .04 * Math.abs(a), ry: -.62, rz: .05 * a, l: -.9 + .75 * a, r: .9 + .75 * a, foot: Math.max(0, a), fl: Math.max(0, -a), ear: .55 + .25 * Math.abs(a), tilt: .1}; },
  back: t => { const a = S(t * 8); return {y: .08 * Math.abs(Math.cos(t * 8)), ry: .62, rz: .05 * a, l: -.7 + .5 * a, r: .7 + .5 * a, foot: Math.max(0, a), fl: Math.max(0, -a), ear: .5, tilt: .1}; },
  paint: t => ({ry: .12 * S(t * 1.6), rz: .04 * S(t * 3.2), sq: 1 + .02 * S(t * 3.2), l: -.75, r: 1.75 + .55 * S(t * 3.2), ear: .25}),
  spy: t => ({ry: .22 * S(t * 1.1), rz: .05 * S(t * 1.1), sq: 1 + .012 * S(t * 2.2), tilt: .1, l: -.6, r: 1.9, ear: .5 + .12 * S(t * 2.2)}),
  hide: t => ({rz: .04 * S(t * 1.6), sq: 1 + .012 * S(t * 2), l: 1.5, r: 1.5, ear: .5 + .1 * S(t * 2), lid: 1.35}),   // eyes closed while a small child picks a secret
  think: t => ({rz: .13 + .05 * S(t * 1.3), ry: .16 * S(t * .9), sq: 1 + .012 * S(t * 2), l: .35, r: 1.35 + .1 * S(t * 2.6), ear: .3 + .18 * S(t * 1.7)}),
  read: t => ({rz: .05 * S(t * 1.6), sq: 1 + .015 * S(t * 2), tilt: .16, l: .5, r: -.5, ear: .35 + .1 * S(t * 1.6)}),
  jump: t => { const p = t % .95 / .95, a = p < .2 ? 0 : S((p - .2) / .8 * PI); return {y: .62 * a, sq: p < .2 ? 1 - .2 * S(p / .2 * PI) : 1 + .06 * a, l: -.4 - 2 * a, r: .4 + 2 * a, ear: .1 + .6 * a}; },
  silly: t => { const p = t % 3 / 3, e = p < .45 ? (1 - Math.cos(p / .45 * PI)) / 2 : p < .55 ? 1 : (1 + Math.cos((p - .55) / .45 * PI)) / 2; return {x: -.4 + .8 * e, spin: -2 * PI * e, y: .16 * S(e * PI), l: -2.2 + .3 * S(t * 16), r: 2.2 + .3 * S(t * 16), ear: .5 + .4 * S(t * 13)}; },
  bounce: t => ({sq: 1 + .025 * S(t * 4), l: -1.5 + .15 * S(t * 5), r: 1.5 - .15 * S(t * 5), ear: .2}),
  tickle: t => ({x: .05 * S(t * 31), y: .05 * Math.abs(S(t * 13)), rz: .15 * S(t * 11), sq: .97 + .035 * S(t * 23), l: .5 + .3 * S(t * 27), r: -.5 + .3 * S(t * 24), ear: .5 + .35 * S(t * 19), foot: Math.max(0, S(t * 14)), fl: Math.max(0, -S(t * 14)), lid: S(t * 3.4) > -.35 ? 1.25 : -1, tilt: -.12}),
  rope: t => { const up = Math.max(0, Math.cos(t * TURN)); return {y: .42 * up, sq: 1 - .09 * Math.max(0, Math.cos(t * TURN - 2.1)) + .05 * up, l: -.95 + .12 * S(t * TURN), r: .95 - .12 * S(t * TURN), ear: .25 + .5 * up}; },
  // four beats of steps with crossing arms, then a spin on the head
  hiphop: t => { const q = t % 8.4, b = q * 1.5 * PI, w = S(b / 2), step = Math.tanh(3 * w) / Math.tanh(3);
    if (q > 5.6) { const a = q - 5.6, k = Math.min(1, a / .45, (2.8 - a) / .45), e = k * k * (3 - 2 * k); return {y: .5 * S(e * PI) + .26 * e, spin: PI * e, whirl: Math.max(0, a - .45) < 1.9 ? 2 * PI * 3 * ease(Math.max(0, a - .45) / 1.9) : 0, l: -1.5, r: 1.5, ear: 1.5, foot: .5 + .5 * S(t * 12), fl: .5 - .5 * S(t * 12)}; }
    return {x: .3 * step, y: .1 * Math.abs(S(b)), sq: 1 - .07 * Math.abs(Math.cos(b)), rz: -.13 * step, ry: .4 * step, l: step > 0 ? -2.3 : .55, r: step > 0 ? -.55 : 2.3, ear: .3 + .25 * Math.abs(S(b)), foot: Math.max(0, -step) * .5, fl: Math.max(0, step) * .5, tilt: .08 * S(b)}; },
  hula: t => ({x: .13 * S(t * 7), rz: .08 * Math.cos(t * 7), ry: .16 * Math.cos(t * 7), l: -2.35 + .15 * S(t * 7), r: 2.35 + .15 * S(t * 7), sq: 1 + .015 * S(t * 14), ear: .3 + .12 * S(t * 7)}),
  balloon: t => { const q = t % 2.4 / 2.4, a = Math.max(0, 1 - Math.min(q, 1 - q) * 9), b = Math.max(0, 1 - Math.abs(q - .5) * 9); return {x: -.12 + .24 * (1 - Math.cos(q * 2 * PI)) / 2, y: .16 * Math.max(a, b), l: -.5 - 1.9 * a, r: .5 + 1.9 * b, rz: .08 * a - .08 * b, ear: .25 + .2 * Math.max(a, b)}; },
  skate: t => { const p = t % 3.2 / 3.2, h = p > .62 && p < .84 ? S((p - .62) / .22 * PI) : 0; return {x: .42 * S(t * 1.96), y: .3 + .36 * h, rz: -.1 * Math.cos(t * 1.96), ry: .45, l: -1.4 + .2 * S(t * 6) - .7 * h, r: 1.4 + .2 * S(t * 6) + .7 * h, sq: 1 - .05 * S(t * 4) * (h ? 0 : 1), ear: .5 + .1 * S(t * 9) + .4 * h}; }
};
const cur = {...rest}; let lastX = 0, dens = 1, turn = 0, turnTo = 0, last = 0, furKey = '', lookX = 0, lookY = 0, raf = 0, seen = true, slow = 0, dpr = Math.min(devicePixelRatio || 1, 2);
let hop = 0, vy = 0, land = 0, taps = 0, flip = 0;   // a tap throws the pet up; every third quick tap adds a somersault
window.petHop = () => { if (still.matches || hop > .55) return false; vy = 4.4; land = 0; if (++taps % 3 === 0 && !flip) flip = .001; return true; };
const frame = (ms, snap) => {
  const st = window.petState, t = still.matches ? .3 : ms / 1000, dt = Math.max(0, Math.min(.05, t - last || .016)); last = t;
  const P = {...rest, ...POSE[st.mood](t)}, f = snap || still.matches ? 1 : 1 - Math.exp(-dt * 16);
  if (vy || hop > 0) { vy -= 14 * dt; hop += vy * dt; if (hop <= 0) { hop = 0; land = Math.min(.26, -vy * .055); vy = vy < -2.4 ? -vy * .4 : 0; } } else if (!flip) land < .01 && (land = 0);
  land *= Math.exp(-dt * 8); if (flip) { flip += dt * 2 * PI / .62; if (flip >= 2 * PI) flip = 0; }
  for (const k in rest) cur[k] += (P[k] - cur[k]) * f;
  if (furKey !== st.fur.join()) { furKey = st.fur.join(); tint.base.value.set(st.fur[0]); tint.dark.value.set(st.fur[1]); tint.light.value.set(st.fur[2]); lidM.color.set(st.fur[0]); }
  hat.value = st.acc === 'cap' ? .7 : st.acc === 'crown' ? .9 : 0;
  for (const k in A) A[k].visible = k === st.acc;
  turn += (turnTo - turn) * f; sway.value = still.matches ? 0 : .12 * S(t * 1.7) - 1.4 * (cur.x - lastX); lastX = cur.x;
  root.position.x = cur.x; const sq = cur.sq * (1 - land) * (1 + Math.max(-.08, Math.min(.08, vy * .02))), high = cur.y + hop; root.position.y = -1.25 + high; root.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
  root.rotation.y = turn + cur.ry + (P.whirl || 0); pet.rotation.z = cur.rz + (P.spin || 0) - flip; pet.rotation.x = cur.tilt;
  aL.rotation.z = cur.l; aR.rotation.z = cur.r; eL.rotation.z = cur.ear; eR.rotation.z = -cur.ear;
  fR.position.y = -1.07 + .3 * cur.foot; fR.position.z = .3 + .35 * cur.foot; fR.rotation.x = -.5 * cur.foot;
  fL.position.y = -1.07 + .3 * cur.fl; fL.position.z = .3 + .35 * cur.fl; fL.rotation.x = -.5 * cur.fl;
  const b = !still.matches && t % 4.3 < .14 ? 1.35 : cur.lid; yL.lid.rotation.x = yR.lid.rotation.x = b; yL.lid.rotation.z = st.mood === 'tired' ? .42 : 0; yR.lid.rotation.z = -yL.lid.rotation.z;
  yL.joy.visible = yR.joy.visible = st.mood === 'tickle' && cur.lid > .6;
  const party = !['tired', 'hungry'].includes(st.mood);
  gaze.value.set(lookX, st.mood === 'read' ? -.3 : -lookY, 1);
  smile.visible = party; oh.visible = !smile.visible; tongue.visible = st.mood === 'silly' || st.mood === 'tickle'; oh.scale.setScalar(st.mood === 'tired' ? 1.25 : 1);
  soccer.visible = st.mood === 'soccer';
  if (soccer.visible) { const p = still.matches ? .5 : t % 1.1 / 1.1; soccer.position.set(.62, -.72 + 1.75 * 4 * p * (1 - p), 1.25); soccer.rotation.set(t * 5, t * 2, 0); }
  for (const k in prop) prop[k].visible = k === st.mood;
  if (st.mood === 'rope') { const a = t * TURN, y = -.27 + cur.y, z = .3, c = Math.cos(a); prop.rope.position.set(cur.x, y, z); rope.rotation.x = -a; rope.scale.y = c > 0 ? 1.45 + .0 * c : 1.45 - .75 * c; }
  if (st.mood === 'paint') { const a = cur.r; brush.position.set(cur.x + .98 + .62 * S(a), cur.y + .02 - .62 * Math.cos(a), .75); brush.rotation.z = -.5 + .5 * S(t * 3.2); pots.position.set(cur.x - 1.22, cur.y - .42, .8); }
  if (st.mood === 'spy') { spy.position.set(cur.x + .62 + .3 * S(t * 1.1), cur.y + .14 + .06 * S(t * 2.2), 1.62); spy.rotation.set(0, 0, .5 + .08 * S(t * 1.1)); }
  if (st.mood === 'read') { book.position.set(cur.x, cur.y - .72, 1.42); book.rotation.set(-.5, 0, cur.rz); }
  if (st.mood === 'hula') { hoop.position.set(-.16 * S(t * 7), -.6 + .04 * S(t * 3), .16 * Math.cos(t * 7)); hoop.rotation.set(PI / 2 + .09 * Math.cos(t * 7), .09 * S(t * 7), -t * 7); }
  if (st.mood === 'balloon') { const q = t % 2.4 / 2.4, e = q < .5 ? q * 2 : 2 - q * 2, u = q * 2 % 1; balloon.position.set(-1.18 + 2.36 * e, 1 + 2.2 * u * (1 - u), .55); balloon.rotation.z = .25 * S(t * 2.6); }
  if (st.mood === 'skate') { deck.position.set(cur.x, -1.27 + .26 + Math.max(0, cur.y - .3) * .92, .12); deck.rotation.set(0, cur.ry * .5, cur.y > .32 ? .16 : 0); }
  if (st.mood === 'hiphop') { const k = 1 + .16 * Math.abs(S(t * 1.5 * PI)); cones.forEach(c => c.scale.set(k, 1, k)); radio.scale.setScalar(.97 + .03 * k); }
  shadow.position.x = cur.x; shadow.scale.setScalar(Math.max(.4, 1 - high * .35)); shadow.material.uniforms.o.value = Math.max(.08, .32 - high * .2);
  gl.render(scene, cam);
};
const size = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; gl.setPixelRatio(dpr); gl.setSize(w, h, false); cam.aspect = w / h;
  const a = Math.min(1, cam.aspect / 1.12); cam.position.set(0, .5, 7.9 / Math.max(.66, a)); cam.lookAt(0, .34, 0); cam.updateProjectionMatrix(); frame(performance.now(), true); };
let prev = 0;
const loop = ms => { raf = requestAnimationFrame(loop); const gap = ms - prev; prev = ms; frame(ms);
  if (gap > 34 && gap < 400) { if (++slow > 40 && (dens > .4 || dpr > 1)) { if (dens > .4) thin(dens *= .7); else dpr = Math.max(1, dpr * .75); slow = 0; size(); } } else slow = Math.max(0, slow - 1); };   // weak device: fewer hairs, then lower resolution, keep motion
const run = () => { cancelAnimationFrame(raf); raf = 0; if (seen && !document.hidden) still.matches ? frame(0, true) : raf = requestAnimationFrame(loop); };
const ro = new ResizeObserver(size); ro.observe(stage);
const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; run(); }); io.observe(stage);
document.addEventListener('visibilitychange', run); still.addEventListener('change', run);
window.petChanged = () => { if (still.matches) frame(0, true); };
// drag sideways to turn the pet; it turns back when released
// A tap, or rubbing back and forth on the body, is reported to the app, which decides what the pet feels like doing.
let from = null, down = null;
const onPet = e => { const r = canvas.getBoundingClientRect(); return Math.abs(e.clientX - r.left - r.width / 2) < r.height * .42; };
canvas.addEventListener('pointerdown', e => { from = e.clientX - turnTo * 110; down = {x: e.clientX, y: e.clientY, on: onPet(e), last: e.clientX, dir: 0, turns: 0, rub: false, far: false}; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); lookX = ((e.clientX - r.left) / r.width - .5) * .5; lookY = ((e.clientY - r.top) / r.height - .5) * .35; if (from === null) return;
  if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 9) down.far = true;
  const dx = e.clientX - down.last; if (Math.abs(dx) > 7) { const d = Math.sign(dx); if (down.dir && d !== down.dir) down.turns++; down.dir = d; down.last = e.clientX; if (down.on && down.turns >= 2) { const first = !down.rub; if (window.petTouch && petTouch('rub', first)) down.rub = true; } }
  if (down.rub) turnTo = 0; else turnTo = (e.clientX - from) / 110; petChanged(); });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { if (n === 'pointerup' && down && down.on && !down.far && window.petTouch) petTouch('tap'); from = down = null; turn -= Math.round(turnTo / (2 * PI)) * 2 * PI; turnTo = 0; petChanged(); });
size(); run();
}
}
