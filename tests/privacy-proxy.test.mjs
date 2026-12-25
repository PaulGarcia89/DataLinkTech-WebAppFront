import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { privacyProxy, sanitizePayload } from '../services/visitor-alerts/privacy-proxy.mjs';
const key='phc_synthetic', origin='https://example.test';
const event = () => ({uuid:crypto.randomUUID(),event:'page_viewed',properties:{token:key,distinct_id:crypto.randomUUID(),session_id:crypto.randomUUID(),path:'/contacto/',source:'direct',event_time:new Date().toISOString(),email:'synthetic@example.test',$current_url:'https://example.test/?secret=synthetic'}});
const payload = () => ({api_key:key,batch:[event()]});
test('allows only safe properties and refuses conversions and unsafe routes',()=>{
 const input=payload(); const clean=sanitizePayload(input,key);
 assert.doesNotMatch(JSON.stringify(clean),/synthetic@example|secret=/);
 assert.throws(()=>sanitizePayload({...input,api_key:'other'},key));
 assert.throws(()=>sanitizePayload({api_key:key,batch:[{...event(),event:'contact_form_submitted'}]},key));
 const unsafe=event(); unsafe.properties.path='/contacto/synthetic@example.test';
 assert.throws(()=>sanitizePayload({api_key:key,batch:[unsafe]},key));
});
test('proxy fixes the destination, strips headers, enforces origin and throttles',async()=>{
 const sent=[]; const server=createServer(privacyProxy({key,origin,region:'us',limit:1,send:async(url,options)=>{sent.push({url,options});return {ok:true};}}));
 await new Promise(r=>server.listen(0,'127.0.0.1',r)); const base=`http://127.0.0.1:${server.address().port}`;
 const post=(o,body=payload())=>fetch(base+'/e/',{method:'POST',headers:{origin:o,'content-type':'application/json','x-forwarded-for':'192.0.2.123',cookie:'private=example'},body:JSON.stringify(body)});
 try {
  assert.equal((await post('https://other.test')).status,403);
  assert.equal((await post(origin)).status,200);
  assert.equal((await post(origin)).status,429);
  assert.equal(sent.length,1); assert.equal(sent[0].url,'https://us.i.posthog.com/e/');
  assert.deepEqual(sent[0].options.headers,{'content-type':'application/json'});
  assert.doesNotMatch(sent[0].options.body,/192\.0\.2\.123|synthetic@example|secret=/);
 } finally {server.close();}
});
test('failed upstream is reported without exposing credentials',async()=>{
 const server=createServer(privacyProxy({key,origin,region:'eu',send:async()=>{throw Error('network')}}));
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try { const response=await fetch(`http://127.0.0.1:${server.address().port}/e/`,{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(payload())});assert.equal(response.status,502);assert.doesNotMatch(await response.text(),/phc_synthetic/); } finally {server.close();}
});
