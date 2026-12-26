// Standalone Node 24 service. Run one instance with a persistent SQLite volume.
import { createServer } from 'node:http';
import { timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import { privacyProxy } from './privacy-proxy.mjs';

const names = new Set(['visitor_session_started','page_viewed','service_viewed','pricing_viewed','evaluation_clicked','whatsapp_clicked','demo_requested','contact_form_started','contact_form_submitted','appointment_confirmed']);
const routes = new Set(['/','/contacto/','/soluciones/','/industrias/','/industrias/restaurantes/','/industrias/warehouse/','/plataforma/','/ia-y-automatizacion/','/marketing-digital/','/software-a-medida/','/redes-e-infraestructura/','/seguridad-y-control/','/soporte-it/','/diseno-web/','/nosotros/','/guias/','/medicion-de-productividad/','/other/']);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const levels = { full: names, commercial: new Set(['visitor_session_started','evaluation_clicked','whatsapp_clicked','demo_requested','contact_form_submitted','appointment_confirmed']), conversions: new Set(['contact_form_submitted','appointment_confirmed']) };
const route = value => { if (typeof value !== 'string') return false; const v = value.startsWith('/en/') ? value.slice(3) : value; return routes.has(v); };
export function normalize(input) {
 if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('invalid');
 const {id,event,session_id,path,previous_path,event_time,source,device,service,crm_deal_id} = input;
 if (!uuid.test(id || '') || !uuid.test(session_id || '') || !names.has(event) || !route(path) || (previous_path && !route(previous_path)) || typeof event_time !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(event_time) || !Number.isFinite(Date.parse(event_time)) || Math.abs(Date.now() - Date.parse(event_time)) > 86400000) throw new Error('invalid');
 if (source && !['direct','google','facebook','instagram','other'].includes(source)) throw new Error('invalid');
 if (device && !['mobile','tablet','desktop'].includes(device)) throw new Error('invalid');
 if (service && !['ia-y-automatizacion','marketing-digital','software-a-medida','redes-e-infraestructura','seguridad-y-control','soporte-it','diseno-web'].includes(service)) throw new Error('invalid');
 if (crm_deal_id !== undefined && (event !== 'contact_form_submitted' || typeof crm_deal_id !== 'string' || !/^[0-9]{1,30}$/.test(crm_deal_id))) throw new Error('invalid');
 return {id,event,session_id,path, ...(crm_deal_id ? {crm_deal_id} : {}), ...(previous_path ? {previous_path} : {}), event_time, ...(source ? {source} : {}), ...(device ? {device} : {}), ...(service ? {service} : {})};
}
export function createStore(file=':memory:') {
 const db = new DatabaseSync(file);
 db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS events (id TEXT PRIMARY KEY, body TEXT NOT NULL, created INTEGER NOT NULL, status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL DEFAULT 0)');
 db.exec('CREATE TABLE IF NOT EXISTS lead_rate (bucket TEXT PRIMARY KEY, started INTEGER NOT NULL, count INTEGER NOT NULL)');
 return {
  rate(bucket, now=Date.now()) {
   if (!/^[a-f0-9]{64}$/.test(bucket)) throw Error('invalid');
   db.exec('BEGIN IMMEDIATE');
   try {
    db.prepare('DELETE FROM lead_rate WHERE started <= ?').run(now-600000);
    for (const [key, max] of [[bucket, 5], ['global', 100]]) {
     const row=db.prepare('SELECT count FROM lead_rate WHERE bucket=?').get(key);
     if (row && row.count >= max) {db.exec('COMMIT');return false;}
    }
    for (const key of [bucket, 'global']) db.prepare('INSERT INTO lead_rate(bucket,started,count) VALUES (?,?,1) ON CONFLICT(bucket) DO UPDATE SET count=count+1').run(key,now);
    db.exec('COMMIT');return true;
   } catch(error) {db.exec('ROLLBACK');throw error;}
  },
  accept(event, level, limit, now=Date.now()) {
   if (!levels[level]) throw new Error('invalid level');
   if (db.prepare('SELECT 1 FROM events WHERE id=?').get(event.id)) return 'duplicate';
   const count = db.prepare('SELECT COUNT(*) AS n FROM events WHERE created > ?').get(now-60000).n;
   if (count >= limit) return 'limited';
   db.prepare('INSERT INTO events (id,body,created,status) VALUES (?,?,?,?)').run(event.id,JSON.stringify(event),now,levels[level].has(event.event)?'pending':'ignored');
   return 'accepted';
  },
  async deliver(send, now=Date.now()) {
   const row = db.prepare("SELECT * FROM events WHERE status='pending' AND next_attempt<=? ORDER BY created LIMIT 1").get(now);
   if (!row) return false;
   try { await send(JSON.parse(row.body)); db.prepare("UPDATE events SET status='sent' WHERE id=?").run(row.id); }
   catch (error) { const attempts = row.attempts + 1; const delay = Math.max(Math.min(300000,1000*2**Math.min(attempts, 9)), Math.min(3600000, Number(error?.retryAfterMs) || 0)); db.prepare('UPDATE events SET status=?,attempts=?,next_attempt=? WHERE id=?').run('pending',attempts,now+delay,row.id); }
   return true;
  },
  close() { db.close(); }
 };
}
function authorized(value, secret) { const a=Buffer.from(value || ''); const b=Buffer.from(`Bearer ${secret}`); return a.length===b.length && timingSafeEqual(a,b); }
export function handler({store,secret,conversionSecret,level='full',limit=60}) {
 return async (req,res) => {
  const reply=(code)=>{res.writeHead(code,{'content-type':'application/json','cache-control':'no-store'});res.end(JSON.stringify({ok:code<400}));};
  if (req.method !== 'POST' || !['/webhook','/verified-conversion','/lead-rate-limit'].includes(req.url)) return reply(404);
  const rate = req.url === '/lead-rate-limit';
  const conversion = req.url === '/verified-conversion' || rate;
  const expected = conversion ? conversionSecret : secret;
  if (!expected || !authorized(req.headers.authorization,expected)) return reply(401);
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return reply(415);
  let body=''; try { for await (const chunk of req) { body+=chunk; if (Buffer.byteLength(body)>8192) return reply(413); } if (rate) return reply(store.rate(JSON.parse(body).bucket) ? 200 : 429); const event=normalize(JSON.parse(body)); if (conversion !== ['contact_form_submitted','appointment_confirmed'].includes(event.event)) return reply(400); const result=store.accept(event,level,limit); return reply(result==='limited'?429:202); } catch { return reply(400); }
 };
}
export function message(e) {
 const title = {visitor_session_started:'🔵 NUEVO VISITANTE',page_viewed:'👁️ NAVEGACIÓN',evaluation_clicked:'🟡 SOLICITUD DE EVALUACIÓN',whatsapp_clicked:'🟡 WHATSAPP',demo_requested:'🟡 DEMOSTRACIÓN',contact_form_submitted:'🟢 LEAD CONFIRMADO',appointment_confirmed:'🟢 CITA CONFIRMADA'}[e.event] || '🟡 ACTIVIDAD COMERCIAL';
 return [title,`Sesión: ${e.session_id}`,`Evento: ${e.event}`,`Página: ${e.path}`,e.previous_path && `Página anterior: ${e.previous_path}`,e.service && `Servicio: ${e.service}`,e.source && `Origen: ${e.source}`,`Hora: ${e.event_time}`,e.crm_deal_id && `CRM: https://app-na2.hubspot.com/contacts/248534843/record/0-3/${e.crm_deal_id}`].filter(Boolean).join('\n');
}
async function main() {
 const { WEBHOOK_SECRET, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, ALERTS_ENABLED, CONVERSION_WEBHOOK_SECRET, ALERT_LEVEL='full', ALERT_RATE_PER_MINUTE='60', ALERT_DB_PATH, POSTHOG_PROXY_ENABLED, POSTHOG_PROJECT_KEY, POSTHOG_REGION, POSTHOG_ALLOWED_ORIGIN } = process.env;
 if (ALERTS_ENABLED !== 'true' || !WEBHOOK_SECRET || WEBHOOK_SECRET.length < 32 || !TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID || !CONVERSION_WEBHOOK_SECRET || CONVERSION_WEBHOOK_SECRET.length < 32 || CONVERSION_WEBHOOK_SECRET === WEBHOOK_SECRET || !ALERT_DB_PATH || !levels[ALERT_LEVEL]) throw new Error('Alert service is not configured');
 const limit=Number(ALERT_RATE_PER_MINUTE); if (!Number.isInteger(limit) || limit<1 || limit>1000) throw new Error('Invalid rate limit');
 const store=createStore(ALERT_DB_PATH);
 const send=async e=>{ const r=await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:TELEGRAM_CHAT_ID,text:message(e)}),signal:AbortSignal.timeout(10000)}); if (!r.ok) { const error = new Error('Telegram delivery failed'); error.retryAfterMs = Math.max(0, Number(r.headers.get('retry-after')) || 0) * 1000; throw error; } const result = await r.json(); if (!result.ok) throw new Error('Telegram delivery failed'); };
 let running=false; setInterval(async()=>{if(running)return; running=true; try {await store.deliver(send);} finally {running=false;}},1000).unref();
 const webhook=handler({store,secret:WEBHOOK_SECRET,conversionSecret:CONVERSION_WEBHOOK_SECRET,level:ALERT_LEVEL,limit});
 const proxy=POSTHOG_PROXY_ENABLED === 'true' ? privacyProxy({key:POSTHOG_PROJECT_KEY,region:POSTHOG_REGION,origin:POSTHOG_ALLOWED_ORIGIN}) : null;
 createServer((req,res)=> { if (req.url === '/e/' && proxy) return proxy(req,res); return webhook(req,res); }).listen(Number(process.env.PORT || 3101),'127.0.0.1');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(()=>{console.error('Alert service failed to start');process.exitCode=1});
