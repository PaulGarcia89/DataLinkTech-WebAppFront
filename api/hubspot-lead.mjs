import { createHash, createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { normalizeLead } from '../server/lead-validation.mjs';
import { createHandler as legacyHandler } from '../server/legacy-hubspot-lead.mjs';

const API = 'https://api.hubapi.com';
const ID = 'dl_request_id';
const HASH = 'dl_payload_hash';
const PHONE = 'dl_phone_e164';
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...(status === 429 ? { 'retry-after': '600' } : {}) },
});
class Failure extends Error {
  constructor(code, status = 503) { super(code); this.status = status; }
}
function client(token, fetchImpl) {
  return async (path, method = 'GET', body) => {
    const r = await fetchImpl(API + path, { method, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(8000), redirect: 'error' });
    if (r.status === 404) return null;
    if (!r.ok) throw new Failure(r.status === 409 ? 'conflict' : 'crm_unavailable', r.status === 409 ? 409 : 503);
    return r.status === 204 ? {} : r.json();
  };
}
const objectPath = (type, key, property) => `/crm/v3/objects/${type}/${encodeURIComponent(key)}?idProperty=${property}&properties=${type === 'deals' ? `${ID},${HASH},pipeline,dealstage` : 'email,phone,firstname,company'}${type === 'deals' ? '&associations=contacts' : ''}`;
async function prerequisites(api, phoneOnly, env) {
  const pipelines = await api('/crm/v3/pipelines/deals');
  const stage = pipelines?.results?.find(p => p.id === 'default')?.stages?.find(s => s.id === 'appointmentscheduled');
  if (stage?.label !== 'Nuevo prospecto') throw new Failure('crm_configuration');
  for (const [type, name, unique] of [['deals', ID, true], ['deals', HASH, false], ...(phoneOnly ? [['contacts', PHONE, true]] : [])]) {
    const prop = await api(`/crm/v3/properties/${type}/${name}`);
    if (!prop || prop.type !== 'string' || (unique && prop.hasUniqueValue !== true)) throw new Failure('crm_configuration');
  }
  if (phoneOnly && env.HUBSPOT_PHONE_INDEX_VERIFIED !== 'true') throw new Failure('phone_configuration');
}
async function contactFor(data, api) {
  const property = data.email ? 'email' : PHONE;
  const identity = data.email || data.phone;
  const path = objectPath('contacts', identity, property);
  let found = await api(path);
  if (!data.email) {
    // Detect ambiguity in legacy phone records too. Existing records must be indexed
    // into the unique phone property before enabling phone-only submissions.
    const legacy = await api('/crm/v3/objects/contacts/search', 'POST', {
      filterGroups: [{ filters: [{ propertyName: 'phone', operator: 'EQ', value: data.phone }] }], properties: ['phone'], limit: 2,
    });
    if ((legacy?.total || legacy?.results?.length || 0) > 1 || legacy?.results?.some(c => !found || c.id !== found.id)) throw new Failure('contact_review_required', 409);
  }
  const properties = { firstname: data.name, ...(data.email ? { email: data.email } : { phone: data.phone, [PHONE]: data.phone }), ...(data.company ? { company: data.company } : {}) };
  if (found) {
    await api(`/crm/v3/objects/contacts/${encodeURIComponent(found.id)}`, 'PATCH', { properties });
    return found.id;
  }
  try { found = await api('/crm/v3/objects/contacts', 'POST', { properties }); }
  catch (error) {
    // A unique identity rejects cross-instance races. A timeout is reconciled on retry.
    if (error.message !== 'conflict') throw error;
    found = await api(path);
  }
  if (!found?.id) throw new Failure('crm_unavailable');
  return found.id;
}
async function sync(data, api, env) {
  const fingerprint = createHash('sha256').update(JSON.stringify(data)).digest('hex');
  const path = objectPath('deals', data.requestId, ID);
  await prerequisites(api, !data.email, env);
  let deal = await api(path);
  if (deal && deal.properties?.[HASH] !== fingerprint) throw new Failure('request_conflict', 409);
  if (!deal) {
    const contactId = await contactFor(data, api);
    const properties = {
      [ID]: data.requestId, [HASH]: fingerprint,
      dealname: `Web | ${data.company || data.name} | ${data.service}`.slice(0, 250),
      pipeline: 'default', dealstage: 'appointmentscheduled',
      description: [`Solicitud: ${data.requestId}`, `Fecha: ${new Date().toISOString()}`, `Empresa: ${data.company}`, `Servicio: ${data.service}`, `Motivo: ${data.message}`, `Industria: ${data.industry}`, `Módulos: ${data.modules}`, `Página: ${data.sourcePage}`, `Canal consentido: ${data.acquisitionChannel}`, `Idioma: ${data.language}`, 'Aviso de privacidad aceptado. Sin suscripción a marketing.'].join('\n'),
    };
    try {
      await api('/crm/v3/objects/deals', 'POST', { properties, associations: [{ to: { id: contactId }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 3 }] }] });
    } catch (error) { if (error.message !== 'conflict') throw error; }
    deal = await api(path);
  }
  if (!deal || deal.properties?.[HASH] !== fingerprint) throw new Failure('request_conflict', 409);
  let contacts = deal.associations?.contacts?.results || [];
  if (contacts.length === 0) {
    // Reconcile a partial provider operation using the confirmed unique identity;
    // never guess an association or create another contact on this path.
    const contact = await api(objectPath('contacts', data.email || data.phone, data.email ? 'email' : PHONE));
    if (!contact?.id) throw new Failure('association_unconfirmed');
    await api(`/crm/v3/objects/deals/${encodeURIComponent(deal.id)}/associations/contacts/${encodeURIComponent(contact.id)}/3`, 'PUT');
    deal = await api(path);
    contacts = deal?.associations?.contacts?.results || [];
  }
  if (contacts.length !== 1) throw new Failure('association_unconfirmed');
  // Verify the associated contact still exists. Never expose CRM IDs to the browser.
  if (!(await api(`/crm/v3/objects/contacts/${encodeURIComponent(contacts[0].id)}`))?.id) throw new Failure('association_unconfirmed');
  return deal.id;
}
async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Failure('invalid_request', 400);
  let length = 0; const parts = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 12000) { await reader.cancel(); throw new Failure('payload_too_large', 413); }
      parts.push(Buffer.from(value));
    }
    return JSON.parse(Buffer.concat(parts).toString('utf8'));
  } catch (e) { if (e instanceof Failure) throw e; throw new Failure('invalid_request', 400); }
}
export function createHandler({ env = process.env, fetchImpl = globalThis.fetch, allowedOrigins = [] } = {}) {
  return async request => {
    try {
      const origin = request.headers.get('origin');
      const allowed = ['https://www.datalinkcorporation.com', 'https://datalinkcorporation.com', ...(env.VERCEL_URL ? [`https://${env.VERCEL_URL}`] : []), ...allowedOrigins];
      if (!allowed.includes(origin)) return json({ ok: false, code: 'origin_not_allowed' }, 403);
      if (request.method !== 'POST') return json({ ok: false, code: 'method_not_allowed' }, 405);
      if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) return json({ ok: false, code: 'invalid_content_type' }, 415);
      if (Number(request.headers.get('content-length')) > 12000) return json({ ok: false, code: 'payload_too_large' }, 413);
      let data;
      try { data = normalizeLead(await readBody(request)); }
      catch (e) { return json({ ok: false, code: e instanceof Failure ? e.message : 'invalid_request' }, e instanceof Failure ? e.status : 400); }
      if (!env.HUBSPOT_ACCESS_TOKEN || !env.LEAD_RELAY_URL || !env.CONVERSION_WEBHOOK_SECRET || env.CONVERSION_WEBHOOK_SECRET.length < 32 || !env.LEAD_RATE_HASH_SECRET || env.LEAD_RATE_HASH_SECRET.length < 32) throw new Failure('lead_not_configured');
      const relay = new URL(env.LEAD_RELAY_URL);
      if (relay.protocol !== 'https:' || relay.username || relay.password || relay.search || relay.hash) throw new Failure('lead_not_configured');
      const relayCall = async (path, body) => {
        const response = await fetchImpl(new URL(path, relay), { method: 'POST', headers: { authorization: `Bearer ${env.CONVERSION_WEBHOOK_SECRET}`, 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(5000), redirect: 'error' });
        if (response.status === 429) throw new Failure('rate_limited', 429);
        if (!response.ok || (await response.json()).ok !== true) throw new Failure('relay_unavailable');
      };
      // Vercel overwrites this header to prevent spoofing. Do not expose this handler behind an untrusted direct origin.
      const ip = request.headers.get('x-forwarded-for') || '';
      if (!isIP(ip)) throw new Failure('request_context_unavailable');
      const bucket = createHmac('sha256', env.LEAD_RATE_HASH_SECRET).update(ip).digest('hex');
      await relayCall('/lead-rate-limit', { bucket });
      const dealId = await sync(data, client(env.HUBSPOT_ACCESS_TOKEN, fetchImpl), env);
      // Durable queue acceptance, not Telegram delivery, is part of acceptance.
      // Same request UUID means retries cannot enqueue another alert.
      await relayCall('/verified-conversion', {
        id: data.requestId, session_id: data.requestId, event: 'contact_form_submitted',
        path: data.sourcePage, event_time: new Date().toISOString(), crm_deal_id: dealId,
      });
      return json({ ok: true, submissionVersion: 1 });
    } catch (e) {
      // No payloads, identifiers, token, or upstream response body in logs.
      return json({ ok: false, code: e instanceof Failure ? e.message : 'lead_unavailable' }, e instanceof Failure ? e.status : 503);
    }
  };
}
// Rollback is explicit; it never follows a failure in the HubSpot-only mode.
export const fetch = process.env.LEAD_PROVIDER === 'hubspot' ? createHandler() : legacyHandler();
