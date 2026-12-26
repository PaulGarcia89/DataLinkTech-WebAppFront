// D1-backed HubSpot conversion relay. No form contents or contact details are accepted.
// Preview mode never calls Telegram. Production is intentionally not configured here.
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const paths = new Set(['/', '/contacto/', '/soluciones/', '/industrias/', '/industrias/restaurantes/', '/industrias/warehouse/', '/plataforma/', '/ia-y-automatizacion/', '/marketing-digital/', '/software-a-medida/', '/redes-e-infraestructura/', '/seguridad-y-control/', '/soporte-it/', '/diseno-web/', '/nosotros/', '/guias/', '/medicion-de-productividad/', '/other/']);
const j = (status, data={}) => new Response(JSON.stringify({ok:status<400, ...data}), {status, headers:{'content-type':'application/json','cache-control':'no-store','x-content-type-options':'nosniff'}});
const encoder = new TextEncoder();
async function authorized(request, secret) {
  if (typeof secret !== 'string' || secret.length < 32) return false;
  const a = request.headers.get('authorization') || '';
  if (a.length > 2048) return false;
  const [ha,hb] = await Promise.all([a,'Bearer '+secret].map(s=>crypto.subtle.digest('SHA-256',encoder.encode(s))));
  const aa=new Uint8Array(ha),bb=new Uint8Array(hb);
  let difference=0; for(let i=0;i<aa.length;i++) difference |= aa[i]^bb[i];
  return difference===0;
}
async function body(request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')||'')) throw 415;
  if (Number(request.headers.get('content-length'))>8192 || !request.body) throw 413;
  const reader=request.body.getReader(); let size=0; const chunks=[];
  try {
    for (;;) { const {done,value}=await reader.read(); if(done)break; size+=value.byteLength; if(size>8192){await reader.cancel();throw 413;} chunks.push(value); }
  } finally { reader.releaseLock(); }
  const bytes=new Uint8Array(size); let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  let parsed; try {parsed=JSON.parse(new TextDecoder().decode(bytes));}catch{throw 400;}
  if(!parsed || typeof parsed!=='object' || Array.isArray(parsed)) throw 400;
  return parsed;
}
export function normalize(input, now=Date.now()) {
  const keys=['id','session_id','event','path','event_time','crm_deal_id'];
  if(Object.keys(input).some(k=>!keys.includes(k))) throw 400;
  const {id,session_id,event,path,event_time,crm_deal_id}=input;
  if(typeof id!=='string'||!uuid.test(id)||session_id!==id||event!=='contact_form_submitted'||
      typeof path!=='string'||!paths.has(path.startsWith('/en/')?path.slice(3):path)||
      typeof event_time!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(event_time)||
      !Number.isFinite(Date.parse(event_time))||Math.abs(now-Date.parse(event_time))>86400000||
      typeof crm_deal_id!=='string'||!/^\d{1,30}$/.test(crm_deal_id)) throw 400;
  return {id,session_id,event,path,event_time,crm_deal_id};
}
// A single SQLite statement updates both counters or neither, even across Worker instances.
// Existing windows expire relative to their first accepted request, not calendar boundaries.
export async function rate(db,bucket,now=Date.now()) {
  if(typeof bucket!=='string'||! /^[a-f0-9]{64}$/.test(bucket)) throw 400;
  const cutoff=now-600000;
  const result=await db.prepare(`
    INSERT INTO lead_rate(bucket,started,count)
    SELECT incoming.bucket, ?, 1 FROM
      (SELECT ? AS bucket UNION ALL SELECT 'global') AS incoming
    WHERE NOT EXISTS (
      SELECT 1 FROM lead_rate WHERE started > ?
      AND ((bucket=? AND count>=5) OR (bucket='global' AND count>=100))
    )
    ON CONFLICT(bucket) DO UPDATE SET
      count=CASE WHEN lead_rate.started<=? THEN 1 ELSE lead_rate.count+1 END,
      started=CASE WHEN lead_rate.started<=? THEN excluded.started ELSE lead_rate.started END
    RETURNING bucket
  `).bind(now,bucket,cutoff,bucket,cutoff,cutoff).all();
  return result.results.length===2;
}
export async function enqueue(db,event,now=Date.now(),limit=60) {
  // The PK is the durable idempotency key. Do not spend quota on a duplicate.
  const previous=await db.prepare('SELECT body FROM events WHERE id=?').bind(event.id).first();
  const same = old => {const v=JSON.parse(old.body);return v.id===event.id&&v.session_id===event.session_id&&v.event===event.event&&v.path===event.path&&v.crm_deal_id===event.crm_deal_id;};
  if(previous) return same(previous)?'duplicate':'conflict';
  const ins=await db.prepare(`
    INSERT OR IGNORE INTO events(id,body,created,status)
    SELECT ?,?,?,'pending' WHERE (SELECT COUNT(*) FROM events WHERE created>?)<?
    RETURNING id
  `).bind(event.id,JSON.stringify(event),now,now-60000,limit).all();
  if(ins.results.length===1)return 'accepted';
  const raced=await db.prepare('SELECT body FROM events WHERE id=?').bind(event.id).first();
  return raced?(same(raced)?'duplicate':'conflict'):'limited';
}
export async function deliverOne(db,send,now=Date.now(),onlyId=null) {
  const lease=crypto.randomUUID();
  const row=await db.prepare(`
    UPDATE events SET status='sending',lease_until=?,lease_token=?
    WHERE id=(SELECT id FROM events WHERE
       ((status='pending' AND next_attempt<=?) OR (status='sending' AND lease_until<=?))
       AND (? IS NULL OR id=?) ORDER BY created LIMIT 1) RETURNING id,body,attempts
  `).bind(now+60000,lease,now,now,onlyId,onlyId).first();
  if(!row)return false;
  try {
    await send(JSON.parse(row.body));
    await db.prepare("UPDATE events SET status='sent',lease_until=0,lease_token=NULL WHERE id=? AND lease_token=?").bind(row.id,lease).run();
  } catch(error) {
    const attempts=row.attempts+1;
    const delay=Math.max(Math.min(300000,1000*2**Math.min(attempts,9)), Math.min(3600000,Number(error?.retryAfterMs)||0));
    await db.prepare("UPDATE events SET status='pending',attempts=?,next_attempt=?,lease_until=0,lease_token=NULL WHERE id=? AND lease_token=?").bind(attempts,now+delay,row.id,lease).run();
  }
  return true;
}
function configured(env) {
  if(!env.DB || typeof env.CONVERSION_WEBHOOK_SECRET!=='string'||env.CONVERSION_WEBHOOK_SECRET.length<32) return false;
  if(['preview','email','email-test'].includes(env.ALERT_MODE)) return true;
  return env.ALERT_MODE==='telegram' && typeof env.TELEGRAM_BOT_TOKEN==='string' && env.TELEGRAM_BOT_TOKEN.length>20 && /^-?\d+$/.test(env.TELEGRAM_CHAT_ID||'');
}
export async function handle(request,env,ctx) {
  try {
    if(!configured(env)) return j(503,{code:'not_configured'});
    if(!await authorized(request,env.CONVERSION_WEBHOOK_SECRET))return j(401,{code:'unauthorized'});
    const path=new URL(request.url).pathname;
    if(path==='/health'&&request.method==='GET'){
      await env.DB.prepare('SELECT COUNT(*) AS n FROM events WHERE 0').first();
      return j(200,{mode:env.ALERT_MODE});
    }
    if(request.method!=='POST')return j(405);
    if(path==='/lead-rate-limit'){
      const data=await body(request);
      if(Object.keys(data).length!==1 || !Object.hasOwn(data,'bucket'))throw 400;
      return j(await rate(env.DB,data.bucket)?200:429);
    }
    if(path==='/verified-conversion'){
      const event=normalize(await body(request));
      const result=await enqueue(env.DB,event);
      if(result==='accepted' && canEmail(env) && ctx?.waitUntil && (env.ALERT_MODE==='email' || event.id===env.ALERT_TEST_EVENT_ID)) {
        ctx.waitUntil(deliverOne(env.DB,e=>sendEmail(env,e),Date.now(),event.id).catch(()=>{}));
      }
      return j(result==='conflict'?409:result==='limited'?429:202,{result,mode:env.ALERT_MODE});
    }
    return j(404);
  } catch(error){return j(typeof error==='number'?error:503,{code:typeof error==='number'?'invalid_request':'unavailable'});}
}
async function telegram(env,event) {
  // The only dynamic URL segment is the bot credential. Never log it or upstream errors.
  const text='🟢 LEAD CONFIRMADO\nPágina: '+event.path+'\nCRM: https://app-na2.hubspot.com/contacts/248534843/record/0-3/'+event.crm_deal_id;
  const r=await fetch('https://api.telegram.org/bot'+env.TELEGRAM_BOT_TOKEN+'/sendMessage',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:env.TELEGRAM_CHAT_ID,text}),signal:AbortSignal.timeout(10000),redirect:'error'});
  if(!r.ok){const error=new Error('delivery_failed');error.retryAfterMs=Math.max(0,Number(r.headers.get('retry-after'))||0)*1000;throw error;}
  if(!(await r.json()).ok)throw new Error('delivery_failed');
}
// Fixed internal destination; the Cloudflare binding also restricts the recipient.
const EMAIL_TO='info@datalinkcorporation.com';
const EMAIL_FROM='notificaciones@alerts.datalinkcorporation.com';
function canEmail(env){
  return ['email','email-test'].includes(env.ALERT_MODE) && typeof env.EMAIL?.send==='function' &&
    (env.ALERT_MODE!=='email-test' || (typeof env.ALERT_TEST_EVENT_ID==='string' && uuid.test(env.ALERT_TEST_EVENT_ID)));
}
async function sendEmail(env,event){
  if(!canEmail(env) || (env.ALERT_MODE==='email-test' && event.id!==env.ALERT_TEST_EVENT_ID)) throw new Error('email_not_ready');
  const link='https://app-na2.hubspot.com/contacts/248534843/record/0-3/'+event.crm_deal_id;
  const result=await env.EMAIL.send({from:EMAIL_FROM,to:EMAIL_TO,
    subject:'DataLink | Nuevo prospecto'+(env.ALERT_MODE==='email-test'?' (PRUEBA)':''),
    text:'Se registró una solicitud de evaluación tecnológica. Consulta la oportunidad en HubSpot: '+link});
  if(typeof result?.messageId!=='string' || !result.messageId)throw new Error('email_not_accepted');
  // The D1 sent status indicates provider acceptance, not final mailbox delivery.
}
const worker={
  fetch:handle,
  async scheduled(_controller,env){
    if(!configured(env))return;
    // Preview never attempts delivery. Email-test claims only the designated QA UUID.
    if(canEmail(env)) {
      await deliverOne(env.DB,event=>sendEmail(env,event),Date.now(),env.ALERT_MODE==='email-test'?env.ALERT_TEST_EVENT_ID:null);
    } else if(env.ALERT_MODE==='telegram') {
      await deliverOne(env.DB,event=>telegram(env,event));
    } else return;
    await env.DB.prepare('DELETE FROM lead_rate WHERE started <= ?').bind(Date.now()-600000).run();
  }
};
export default worker;
