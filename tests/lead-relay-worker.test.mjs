import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import worker,{handle,rate,enqueue,deliverOne,normalize} from '../services/lead-relay-worker/worker.mjs';
const schema=readFileSync(new URL('../services/lead-relay-worker/schema.sql',import.meta.url),'utf8');
function adapter(path=':memory:'){
  const db=new DatabaseSync(path);db.exec(schema);
  return {close:()=>db.close(),prepare(sql){const st=db.prepare(sql);const bind=(...args)=>({all:async()=>({results:st.all(...args)}),first:async()=>st.get(...args)||null,run:async()=>st.run(...args)});return {...bind(),bind};}};
}
const secret='fixture-secret-which-is-not-real-00000000';
const env=db=>({DB:db,CONVERSION_WEBHOOK_SECRET:secret,ALERT_MODE:'preview'});
function req(path,payload,auth=secret,method='POST'){
 return new Request('https://fixture.invalid'+path,{method,headers:{authorization:auth?'Bearer '+auth:'','content-type':'application/json'},...(method==='POST'?{body:JSON.stringify(payload)}:{})});
}
function lead(id=crypto.randomUUID(),deal='1234567890',now=Date.now()){
 return {id,session_id:id,event:'contact_form_submitted',path:'/contacto/',event_time:new Date(now).toISOString(),crm_deal_id:deal};
}
test('fails closed and authenticates before parsing or reading DB',async()=>{
 const db=adapter();
 assert.equal((await handle(req('/health',null,'bad','GET'),env(db))).status,401);
 assert.equal((await handle(req('/health',null,secret,'GET'),{...env(db),ALERT_MODE:'telegram'})).status,503);
 const r=await handle(req('/health',null,secret,'GET'),env(db));assert.equal(r.status,200);assert.equal((await r.json()).mode,'preview');
 assert.equal((await handle(req('/verified-conversion',lead(),null),env(db))).status,401);
 assert.equal((await handle(req('/verified-conversion',{...lead(),email:'test@example.invalid'}),env(db))).status,400);
 assert.equal((await handle(req('/verified-conversion',{foo:'x'.repeat(9000)}),env(db))).status,413);
 assert.equal((await handle(req('/verified-conversion',{...lead(),path:'https://example.invalid/private'}),env(db))).status,400);
 db.close();
});
test('shared D1 SQL rate counters allow five then block, restore after 10 minutes',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'dl-d1-'));const path=join(dir,'db');const a=adapter(path),b=adapter(path);const now=Date.now();const bucket='a'.repeat(64);
 try{
  const decisions=await Promise.all(Array.from({length:6},(_,i)=>rate(i%2?a:b,bucket,now)));
  assert.equal(decisions.filter(Boolean).length,5);
  assert.equal(await rate(a,bucket,now+599999),false);
  assert.equal(await rate(b,bucket,now+600000),true);
 } finally {a.close();b.close();rmSync(dir,{recursive:true,force:true});}
});
test('global limit prevents partial increments',async()=>{
 const db=adapter();const now=Date.now();
 for(let i=0;i<100;i++) assert.equal(await rate(db,i.toString(16).padStart(64,'0'),now),true);
 const blocked='f'.repeat(64);assert.equal(await rate(db,blocked,now),false);
 assert.equal(await db.prepare('SELECT count FROM lead_rate WHERE bucket=?').bind(blocked).first(),null);
 assert.equal((await db.prepare("SELECT count FROM lead_rate WHERE bucket='global'").first()).count,100);
 db.close();
});
test('durable enqueue accepts retries without duplicate, rejects changed CRM identifier',async()=>{
 const db=adapter();const e=lead();
 const r1=await handle(req('/verified-conversion',e),env(db));assert.equal(r1.status,202);assert.equal((await r1.json()).result,'accepted');
 const r2=await handle(req('/verified-conversion',{...e,event_time:new Date(Date.now()+1000).toISOString()}),env(db));assert.equal(r2.status,202);assert.equal((await r2.json()).result,'duplicate');
 assert.equal((await handle(req('/verified-conversion',{...e,crm_deal_id:'999'}),env(db))).status,409);
 assert.equal((await db.prepare('SELECT count(*) AS n FROM events').first()).n,1);
 db.close();
});
test('concurrent duplicate acceptance and limit',async()=>{
 const db=adapter();const e=lead();const now=Date.now();
 const out=await Promise.all([enqueue(db,e,now,1),enqueue(db,e,now,1)]);
 assert.deepEqual(out.sort(),['accepted','duplicate']);
 assert.equal(await enqueue(db,lead(),now,1),'limited');db.close();
});
test('lease prevents overlapping deliveries, failure persists and retries',async()=>{
 const db=adapter();const now=Date.now();const e=lead(undefined,'123',now);await enqueue(db,e,now);
 let release;const barrier=new Promise(r=>{release=r});let sends=0;
 const first=deliverOne(db,async()=>{sends++;await barrier;const e=new Error('mock failure');e.retryAfterMs=5000;throw e;},now);
 // In the adapter the atomic UPDATE executes synchronously before its promise resolves.
 await Promise.resolve();assert.equal(await deliverOne(db,async()=>{sends++;},now),false);
 release();await first;
 assert.equal(sends,1);
 const row=await db.prepare('SELECT status,attempts,next_attempt FROM events WHERE id=?').bind(e.id).first();
 assert.deepEqual({...row},{status:'pending',attempts:1,next_attempt:now+5000});
 assert.equal(await deliverOne(db,async()=>{sends++;},now+4999),false);
 assert.equal(await deliverOne(db,async()=>{sends++;},now+5000),true);
 assert.equal((await db.prepare('SELECT status FROM events WHERE id=?').bind(e.id).first()).status,'sent');assert.equal(sends,2);db.close();
});
test('preview scheduled handler never sends or changes queued synthetic alerts',async()=>{
 const db=adapter();const e=lead();await enqueue(db,e);await worker.scheduled({},env(db));
 assert.equal((await db.prepare('SELECT status FROM events WHERE id=?').bind(e.id).first()).status,'pending');
 db.close();
});
test('expired lease can be reclaimed after interrupted invocation',async()=>{
 const db=adapter();const now=Date.now();const e=lead(undefined,'123',now);await enqueue(db,e,now);
 await db.prepare("UPDATE events SET status='sending',lease_until=?,lease_token='old' WHERE id=?").bind(now+60000,e.id).run();
 assert.equal(await deliverOne(db,async()=>{},now+59999),false);
 assert.equal(await deliverOne(db,async()=>{},now+60000),true);
 assert.equal((await db.prepare('SELECT status FROM events WHERE id=?').bind(e.id).first()).status,'sent');db.close();
});
