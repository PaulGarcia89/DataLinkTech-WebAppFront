import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createStore, handler, normalize, message } from '../services/visitor-alerts/server.mjs';
const secret='s'.repeat(32), conversionSecret='c'.repeat(32);
const sample = () => ({id:crypto.randomUUID(),event:'page_viewed',session_id:crypto.randomUUID(),path:'/contacto/',event_time:new Date().toISOString(),source:'direct',device:'mobile'});
test('validation strips arbitrary fields and rejects sensitive paths', () => {
 const e=sample(); e.email='synthetic@example.test'; assert.equal('email' in normalize(e),false);
 assert.throws(()=>normalize({...e,path:'/user/person@example.test/'}));
 assert.throws(()=>normalize({...e,source:'email@example.test'}));
 assert.doesNotMatch(message(normalize(e)),/example\.test/);
});
test('deduplication, levels, limits and retries are persisted in store', async () => {
 const store=createStore(); const e=normalize(sample());
 assert.equal(store.accept(e,'full',1,1000),'accepted');
 assert.equal(store.accept(e,'full',1,1000),'duplicate');
 assert.equal(store.accept(normalize(sample()),'full',1,1000),'limited');
 let calls=0; await store.deliver(async()=>{calls++;throw Error('unavailable')},1000);
 assert.equal(await store.deliver(async()=>{calls++},2000),false);
 await store.deliver(async()=>{calls++},4000); assert.equal(calls,2);
 const ignored=normalize({...sample(),event:'page_viewed'}); assert.equal(store.accept(ignored,'conversions',5,70000),'accepted');
 assert.equal(await store.deliver(async()=>{calls++},70000),false); store.close();
});
test('webhook authentication, validation and verified conversion isolation', async () => {
 const store=createStore(); const server=createServer(handler({store,secret,conversionSecret})); await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base=`http://127.0.0.1:${server.address().port}`;
 const send=(url,key,body)=>fetch(base+url,{method:'POST',headers:{authorization:`Bearer ${key}`,'content-type':'application/json'},body:JSON.stringify(body)});
 try {
  assert.equal((await send('/webhook','wrong',sample())).status,401);
  const e=sample(); assert.equal((await send('/webhook',secret,e)).status,202); assert.equal((await send('/webhook',secret,e)).status,202);
  const lead={...sample(),event:'contact_form_submitted'};
  assert.equal((await send('/webhook',secret,lead)).status,400);
  assert.equal((await send('/verified-conversion',secret,lead)).status,401);
  assert.equal((await send('/verified-conversion',conversionSecret,lead)).status,202);
 } finally {server.close();store.close();}
});
test('pending alerts survive restarts and repeated delivery failures', async () => {
 const { mkdtempSync, rmSync } = await import('node:fs');
 const { tmpdir } = await import('node:os');
 const { join } = await import('node:path');
 const dir=mkdtempSync(join(tmpdir(),'datalink-alerts-'));
 const file=join(dir,'queue.sqlite');
 let store=createStore(file);
 try {
  store.accept(normalize(sample()),'full',60,1000);
  for (let i=0;i<7;i++) await store.deliver(async()=>{throw Error('unavailable')},1000+i*400000);
  store.close(); store=createStore(file);
  let delivered=0;
  assert.equal(await store.deliver(async()=>{delivered++},4000000),true);
  assert.equal(delivered,1);
 } finally {store.close();rmSync(dir,{recursive:true,force:true});}
});
test('lead rate limit is atomic, shared across connections and survives restart', async () => {
 const {mkdtempSync,rmSync}=await import('node:fs'); const {tmpdir}=await import('node:os'); const {join}=await import('node:path');
 const dir=mkdtempSync(join(tmpdir(),'datalink-rate-')); const file=join(dir,'queue.sqlite');
 let a=createStore(file); let b=createStore(file);
 try {
  const bucket='a'.repeat(64);
  for(let i=0;i<5;i++) assert.equal((i%2 ? a : b).rate(bucket,1000),true);
  assert.equal(a.rate(bucket,1000),false); b.close();b=createStore(file);
  assert.equal(b.rate(bucket,1000),false);
  assert.equal(b.rate(bucket,601001),true);
  assert.throws(()=>a.rate('raw-ip'));
 } finally {a.close();b.close();rmSync(dir,{recursive:true,force:true});}
});
test('CRM alerts dedupe durably and include only an authenticated CRM record link', async () => {
 const store=createStore(); const event=normalize({...sample(),event:'contact_form_submitted',crm_deal_id:'200'});
 assert.match(message(event),/https:\/\/app-na2.hubspot.com\/contacts\/248534843\/record\/0-3\/200/);
 assert.throws(()=>normalize({...event,crm_deal_id:'https://evil.test'}));
 assert.equal(store.accept(event,'conversions',60),'accepted');
 assert.equal(store.accept(event,'conversions',60),'duplicate');
 let sent=0;await store.deliver(async()=>{sent++;});await store.deliver(async()=>{sent++;});assert.equal(sent,1);store.close();
});
