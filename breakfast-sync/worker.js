// One encrypted record per family, shared by the phones that have the family code. The phones encrypt before sending, so nothing here is readable.
// Every call is a POST with a plain text body, so browsers send no extra preflight request. {op:'get'|'put'|'del', id, rev, data}
const SITES=['https://shahartakofisher.com','https://www.shahartakofisher.com'];
const MAX=150000,FAMILIES=3000,DAY=864e5,KEEP=400*DAY;   // characters per family, how many families, days without any use until a record is removed
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
export default{async fetch(q,env){
  const site=q.headers.get('Origin')||'',ok=(env.SITES?env.SITES.split(' '):SITES).includes(site);
  const say=(status,body)=>new Response(body?JSON.stringify(body):null,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',Vary:'Origin',...(ok?{'Access-Control-Allow-Origin':site}:{}),...(body?{'Content-Type':'application/json'}:{})}});
  if(!ok)return say(403);if(q.method!=='POST')return say(405);if(+q.headers.get('Content-Length')>MAX+1000)return say(413);
  try{
    if(!(await env.LIMIT.limit({key:q.headers.get('CF-Connecting-IP')||'-'})).success)return say(429);
    const text=await q.text();if(text.length>MAX+1000)return say(413);
    let m;try{m=JSON.parse(text)}catch(e){return say(400)}
    if(!m||typeof m.id!=='string'||!/^[\w-]{43}$/.test(m.id)||!Number.isSafeInteger(m.rev)||m.rev<0)return say(400);
    // the table holds only a fingerprint of the id, so a copy of the table does not open the door to change it
    const id=hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m.id))),now=Date.now(),run=(sql,...a)=>env.DB.prepare(sql).bind(...a);
    const read=async rev=>{const r=await run('SELECT rev,seen,CASE WHEN rev=?2 THEN NULL ELSE data END AS data FROM family WHERE id=?1',id,rev).first();
      if(r&&now-r.seen>7*DAY)await run('UPDATE family SET seen=?2 WHERE id=?1',id,now).run();return r};
    if(m.op==='get'){const r=await read(m.rev);return r?say(200,r.data===null?{rev:r.rev}:{rev:r.rev,data:r.data}):say(404)}
    if(m.op==='del'){await run('DELETE FROM family WHERE id=?1',id).run();return say(200,{rev:0})}
    if(m.op!=='put'||typeof m.data!=='string'||!m.data||m.data.length>MAX||!/^[\w-]+$/.test(m.data))return say(400);
    if(m.rev===0){
      await run('DELETE FROM family WHERE seen<?1',now-KEEP).run();
      const r=await run('INSERT INTO family(id,rev,data,seen) SELECT ?1,1,?2,?3 WHERE (SELECT COUNT(*) FROM family)<?4 ON CONFLICT(id) DO NOTHING',id,m.data,now,FAMILIES).run();
      if(r.meta.changes)return say(200,{rev:1});const c=await read(0);return c?say(409,{rev:c.rev,data:c.data}):say(507)}
    // only who has seen the latest version may write the next one
    const r=await run('UPDATE family SET rev=rev+1,data=?3,seen=?4 WHERE id=?1 AND rev=?2',id,m.rev,m.data,now).run();
    if(r.meta.changes)return say(200,{rev:m.rev+1});const c=await read(-1);return c?say(409,{rev:c.rev,data:c.data}):say(404);
  }catch(e){return say(503)}}};
