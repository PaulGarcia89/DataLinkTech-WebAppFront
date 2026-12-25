// Narrow PostHog ingestion gateway. It must sit behind HTTPS and an ingress
// configured not to log request metadata. No arbitrary upstreams or paths.
import { normalize } from './server.mjs';
const endpoints = { us: 'https://us.i.posthog.com/e/', eu: 'https://eu.i.posthog.com/e/' };
const allowedEvents = new Set(['visitor_session_started','page_viewed','service_viewed','pricing_viewed','evaluation_clicked','whatsapp_clicked','demo_requested','contact_form_started']);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export function sanitizePayload(payload, key) {
 if (!payload || payload.api_key !== key || !Array.isArray(payload.batch) || payload.batch.length < 1 || payload.batch.length > 10) throw new Error('invalid payload');
 const batch = payload.batch.map(item => {
  if (!item || !allowedEvents.has(item.event) || !item.properties || !uuid.test(item.properties.distinct_id || '')) throw new Error('invalid event');
  const p=item.properties;
  const event=normalize({id:item.uuid,event:item.event,session_id:p.session_id,path:p.path,previous_path:p.previous_path,event_time:p.event_time,service:p.service,source:p.source,device:p.device});
  return { uuid:event.id, event:event.event, timestamp:event.event_time, properties:{token:key,distinct_id:p.distinct_id,session_id:event.session_id,path:event.path,...(event.previous_path ? {previous_path:event.previous_path} : {}),...(event.service ? {service:event.service} : {}),...(event.source ? {source:event.source} : {}),...(event.device ? {device:event.device} : {}),event_time:event.event_time,$process_person_profile:false} };
 });
 return {api_key:key,batch};
}
export function privacyProxy({key,region,origin,send=fetch,limit=120}) {
 const upstream=endpoints[region];
 if (!upstream || !/^phc_[A-Za-z0-9_-]+$/.test(key || '')) throw new Error('Proxy configuration invalid');
 let allowedOrigin; try {const u=new URL(origin); if(u.protocol!=='https:' || u.origin!==origin) throw Error(); allowedOrigin=u.origin;} catch { throw new Error('Proxy origin invalid'); }
 let windowStart=Date.now(),count=0;
 return async (req,res) => {
  const headers={'cache-control':'no-store','vary':'Origin','content-type':'application/json'};
  const okOrigin=req.headers.origin === allowedOrigin;
  if(okOrigin) headers['access-control-allow-origin']=allowedOrigin;
  const reply=(code,body={ok:code<400})=>{res.writeHead(code,headers);res.end(JSON.stringify(body));};
  if (!okOrigin) return reply(403);
  if (req.method==='OPTIONS') {headers['access-control-allow-methods']='POST, OPTIONS';headers['access-control-allow-headers']='content-type';return reply(204);}
  if (req.method!=='POST' || req.url!=='/e/') return reply(404);
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')) return reply(415);
  const now=Date.now(); if(now-windowStart>=60000){windowStart=now;count=0;} if(++count>limit) return reply(429);
  let body='';
  try {
   for await(const chunk of req){body+=chunk; if(Buffer.byteLength(body)>16384)return reply(413);}
   const clean=sanitizePayload(JSON.parse(body),key);
   // Only these headers are forwarded; client IP, cookies, referrer and query are not forwarded.
   let response;
   try { response=await send(upstream,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(clean),signal:AbortSignal.timeout(10000)}); } catch { return reply(502); }
   return reply(response.ok ? 200 : 502, response.ok ? {status:1} : {ok:false});
  } catch {return reply(400);}
 };
}
