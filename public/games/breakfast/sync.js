// Two parents, one set of data. Each phone keeps working alone; changes meet through a small server (server/worker.js) that sees only encrypted text.
// The family code is the key. It never leaves the phones: the server gets a separate id that is derived from it.
{
/* ---------- merging, no browser needed ---------- */
const plain=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const text=x=>Array.isArray(x)?'['+x.map(text).join()+']':plain(x)?'{'+Object.keys(x).filter(k=>x[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+text(x[k])).join()+'}':JSON.stringify(x===undefined?null:x);
const same=(a,b)=>text(a)===text(b);
const name=x=>plain(x)?(x.k?x.k+'|'+x.id:String(x.id||x.n)):String(x);
const DAYBOX=['day','box','dish','crisp','done','last'];   // one child's box moves as a whole, so a sandwich never mixes with another box
// base: what both had last time. What only one side changed is taken; when both changed the same thing, the later one (mineLater) wins.
const pick=(b,m,t,w)=>same(m,b)?t:same(t,b)?m:w?m:t;
const list=(b,m,t,w,item)=>{const B=new Map((b||[]).map(x=>[name(x),x])),M=new Map(m.map(x=>[name(x),x])),out=[];
  for(const y of t){const n=name(y);if(M.has(n))out.push(item(B.get(n),M.get(n),y,w));else if(!B.has(n))out.push(y)}
  const T=new Set(t.map(name));for(const x of m)if(!T.has(name(x))&&!B.has(name(x)))out.push(x);return out};
const each=(b,m,t,w,skip=[])=>{const o={};for(const k of new Set([...Object.keys(t),...Object.keys(m)])){if(skip.includes(k))continue;const v=pick((b||{})[k],m[k],t[k],w);if(v!==undefined)o[k]=v}return o};
const child=(b,m,t,w)=>{const cut=x=>x?Object.fromEntries(DAYBOX.map(k=>[k,x[k]])):undefined,o=each(b,m,t,w,[...DAYBOX,'log','know','turn','hist','ate','had','plan','alg','found','own','wh','sw','did']);
  Object.assign(o,(m.day||'')!==(t.day||'')&&!same(cut(m),cut(b))&&!same(cut(t),cut(b))?cut((m.day||'')>(t.day||'')?m:t):pick(cut(b),cut(m),cut(t),w));
  for(const f of ['log','know','turn','hist','ate','had','plan'])o[f]=each((b||{})[f],m[f]||{},t[f]||{},w);for(const f of ['alg','found','own','wh','sw','did'])o[f]=list((b||{})[f],m[f]||[],t[f]||[],w,pick);return o};
const merge=(b,m,t,w)=>{b=b||{};const o={};for(const k of new Set([...Object.keys(t),...Object.keys(m)])){
  if(!(k in m)||!(k in t))o[k]=k in m?m[k]:t[k];   // a phone with an older version of the game does not know every field
  else if(['recipe','swap','kinds','eve','dish','meal','tick','bag','house'].includes(k)&&plain(m[k])&&plain(t[k]))o[k]=each(b[k],m[k],t[k],w);   // two parents can write two recipes at once
  else o[k]=Array.isArray(m[k])&&Array.isArray(t[k])?list(b[k],m[k],t[k],w,k==='kids'?child:pick):pick(b[k],m[k],t[k],w)}
  if(!o.kids||!o.kids.length)o.kids=(w?m:t).kids;return o};
const OWN=['pin','ready','cur'];   // stays on each phone
const shared=S=>JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(S).filter(([k])=>!OWN.includes(k)))));

/* ---------- the code: 128 random bits and a check, in letters that are hard to confuse ---------- */
const AZ='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const sum=s=>{let a=7;for(const c of s)a=(a*33+AZ.indexOf(c))%1021;return AZ[a>>5]+AZ[a&31]};
const toCode=bytes=>{let n=0n,s='';for(const x of bytes)n=n<<8n|BigInt(x);for(let i=0;i<26;i++){s=AZ[Number(n&31n)]+s;n>>=5n}s+=sum(s);return s.match(/.{4}/g).join('-')};
// also finds the code inside a whole pasted message
const readCode=t=>{const m=String(t||'').toUpperCase().match(/(?:[0-9A-Z]{4}[-\s]?){6}[0-9A-Z]{4}/g);for(const x of m||[]){const s=x.replace(/[-\s]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');if([...s].every(c=>AZ.includes(c))&&sum(s.slice(0,26))===s.slice(26))return s.match(/.{4}/g).join('-')}return ''};
const toBytes=code=>{let n=0n;for(const c of code.replace(/-/g,'').slice(0,26))n=n<<5n|BigInt(AZ.indexOf(c));const b=new Uint8Array(16);for(let i=15;i>=0;i--){b[i]=Number(n&255n);n>>=8n}return b};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const enc=new TextEncoder(),dec=new TextDecoder();
const open=async code=>{const C=globalThis.crypto.subtle,k=await C.importKey('raw',toBytes(code),'HKDF',false,['deriveBits','deriveKey']),how=x=>({name:'HKDF',hash:'SHA-256',salt:enc.encode('breakfast-buddy'),info:enc.encode(x)});
  return {id:b64(new Uint8Array(await C.deriveBits(how('id'),k,256))),key:await C.deriveKey(how('key'),k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}};
const lock=async(key,o)=>{const iv=globalThis.crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await globalThis.crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o)))),u=new Uint8Array(12+d.length);u.set(iv);u.set(d,12);return b64(u)};
const unlock=async(key,s)=>{const u=un64(s);return JSON.parse(dec.decode(await globalThis.crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},key,u.subarray(12))))};

/* ---------- one phone ---------- */
// host: rel the number of the food list, get() the current state, set(state) show a merged one, busy() a child is in the middle of something, tell() the status changed
// url: one address or several to the same server. A network that blocks one may let the next through; the one that answered is asked first from then on
const phone=(url,host,store,send=fetch)=>{const ways=[].concat(url);let way=0,why='',fam=store.read(),keys=null,busy=false,again=false,timer=0,status=fam?fam.gone?'gone':'wait':'off',seen=fam?text(shared(host.get())):'';
  const show=N=>{host.set(JSON.parse(JSON.stringify(N)));seen=text(shared(host.get()));if(host.show)host.show()};   // always a copy: the base must not change together with what is on the screen. show() comes last: what it changes, like an item that ran out leaving the box, is news to send
  const keep=()=>store.write(fam),set=s=>{if(s!==status||s==='ok'){status=s;host.tell()}};
  const NOT=(kind,e)=>Object.assign(Error(kind),{why:kind,of:e});
  const ask=async(at,o,ms)=>{const r=await send(at,{...o,signal:AbortSignal.timeout?AbortSignal.timeout(ms):undefined}),t=await r.text();
    if(r.status===200||r.status===409){const m=JSON.parse(t);if(!Number.isSafeInteger(m.rev))throw Error('not ours');return {...m,status:r.status}}
    if(t||r.status===404&&r.headers.get('Cache-Control')!=='no-store'||r.status===405||r.status>500&&r.status!==503&&r.status!==507)throw Error('not ours '+r.status);   // our server refuses without a word, and marks it no-store. Anything else comes from something on the way, and its 404 must not end the sharing
    return {status:r.status}};
  const call=async(k,op,rev,data,last)=>{const o={method:'POST',body:JSON.stringify({op,id:k.id,rev,data}),keepalive:!!last&&(data||'').length<60000,credentials:'omit',referrerPolicy:'no-referrer'};let bad;
    for(let i=0;i<ways.length;i++){const w=(way+i)%ways.length;try{const r=await ask(ways[w],o,i+1<ways.length?8000:15000);way=w;return r}catch(e){bad=e}}
    throw NOT('net',bad)};
  const dirty=()=>!!fam&&!fam.gone&&!same(shared(host.get()),fam.base);
  const later=(ms=2500)=>{clearTimeout(timer);timer=setTimeout(run,ms)};
  const run=async last=>{if(!fam||fam.gone)return;if(busy){again=true;return}busy=true;again=false;const me=fam;
    try{const k=keys||(keys=await open(fam.code));
      for(let i=0;i<4;i++){let r;
        if(dirty()){const mine=shared(host.get());r=await call(k,'put',me.rev,await lock(k.key,{v:1,rel:host.rel,at:me.at||0,S:mine}),last===true);if(fam!==me)return;if(r.status===200){me.base=mine;me.rev=r.rev;me.when=Date.now();keep();set('ok');if(dirty())continue;break}}
        else r=await call(k,'get',me.rev);
        if(fam!==me)return;
        if(r.status===404){me.gone=true;me.base=null;keep();set('gone');break}
        if(r.status!==200&&r.status!==409){why='server '+r.status;set('wait');break}
        if(!r.data){me.when=Date.now();keep();set('ok');break}
        const t=await unlock(k.key,r.data);if(fam!==me)return;
        if((t.rel||0)>(host.rel||0)){set('old');break}   // written by a newer game: it may hold foods this one does not know and would throw out. Nothing is taken or sent until this phone updates
        if(host.busy()){later(3000);break}   // not while a child is in the middle of a sandwich
        const mine=shared(host.get()),N=merge(me.base,mine,t.S,(me.at||0)>=(t.at||0));
        me.base=t.S;me.rev=r.rev;me.when=Date.now();if(!same(N,mine))show(N);keep();set('ok');if(!dirty())break}
    }catch(e){if(fam===me){why=e.why||'here '+e.name;set('wait')}}finally{busy=false;if(again)later(300)}};
  return {status:()=>status,why:()=>status==='wait'?why:'',code:()=>fam?fam.code:'',when:()=>fam?fam.when:0,run,later,dirty,
    changed:()=>{if(!fam||fam.gone)return;const s=text(shared(host.get()));if(s===seen)return;seen=s;fam.at=Date.now();keep();later()},
    start:async()=>{const code=toCode(globalThis.crypto.getRandomValues(new Uint8Array(16))),k=await open(code),S=shared(host.get()),at=Date.now(),r=await call(k,'put',0,await lock(k.key,{v:1,rel:host.rel,at,S}));if(r.status!==200)throw NOT('server '+r.status);fam={code,rev:r.rev,base:S,at,when:at};keys=k;seen=text(S);keep();set('ok');return true},
    look:async code=>{const k=await open(code),r=await call(k,'get',0);if(r.status===404)return null;if(r.status!==200)throw NOT('server '+r.status);const t=await unlock(k.key,r.data);if((t.rel||0)>(host.rel||0))return {old:true};return {S:t.S,go:()=>{fam={code,rev:r.rev,base:t.S,at:t.at||0,when:Date.now()};keys=k;show(t.S);keep();set('ok')}}},
    leave:()=>{fam=null;keys=null;clearTimeout(timer);keep();set('off')},
    end:async()=>{const k=keys||await open(fam.code),r=await call(k,'del',0);if(r.status!==200)throw NOT('server '+r.status);fam=null;keys=null;clearTimeout(timer);keep();set('off');return true},
    reload:()=>{fam=store.read();keys=null;status=fam?fam.gone?'gone':'wait':'off'}}};
const api={merge,shared,same,toCode,readCode,toBytes,open,lock,unlock,phone};
if(typeof module!=='undefined')module.exports=api;else window.Sync=api;
}
