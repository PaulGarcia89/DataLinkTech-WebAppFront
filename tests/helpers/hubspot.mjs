import assert from 'node:assert/strict';
const env = { HUBSPOT_ACCESS_TOKEN: 'mock-token-only', HUBSPOT_PHONE_INDEX_VERIFIED: 'true', LEAD_RELAY_URL: 'https://relay.example.test', CONVERSION_WEBHOOK_SECRET: 'x'.repeat(32), LEAD_RATE_HASH_SECRET: 'r'.repeat(32) };
const response = (body, status = 200) => new Response(status === 204 ? null : JSON.stringify(body), { status });
export function mockHubSpot() {
  const contacts = [], deals = [], alerts = new Map(), calls = [];
  const state = { contacts, deals, alerts, calls, failAlert: false, loseDealResponse: false, failDeal: false, limited: false, wrongStage: false, missingProperty: false, ambiguous: false, failContact: false, noAssociation: false };
  state.fetchImpl = async (url, options = {}) => {
    const u = new URL(url), path = u.pathname, method = options.method || 'GET';
    const body = options.body ? JSON.parse(options.body) : null;
    calls.push({ path, method, body, host: u.hostname });
    // Force interleaving: separate handler instances share only the provider's unique constraints.
    await new Promise(resolve => setTimeout(resolve, 1));
    if (u.hostname === 'relay.example.test') {
      assert.equal(options.headers.authorization, `Bearer ${env.CONVERSION_WEBHOOK_SECRET}`);
      if (path === '/lead-rate-limit') return response({ ok: !state.limited }, state.limited ? 429 : 200);
      if (state.failAlert) {state.failAlert = false; return response({ ok: false }, 503);}
      alerts.set(body.id, body);
      return response({ ok: true }, 202);
    }
    assert.equal(u.hostname, 'api.hubapi.com');
    assert.equal(options.headers.authorization, 'Bearer mock-token-only');
    if (path === '/crm/v3/pipelines/deals') return response({ results: [{ id: 'default', stages: [{ id: 'appointmentscheduled', label: state.wrongStage ? 'Other' : 'Nuevo prospecto' }] }] });
    if (path.startsWith('/crm/v3/properties/')) return state.missingProperty ? response({}, 404) : response({ type: 'string', hasUniqueValue: !path.endsWith('dl_payload_hash') });
    if (path === '/crm/v3/objects/contacts/search') return response({ total: state.ambiguous ? 2 : 0, results: state.ambiguous ? [{ id: '7' }, { id: '8' }] : [] });
    if (path === '/crm/v3/objects/contacts' && method === 'POST') {
      if (state.failContact) return response({}, 503);
      const p = body.properties;
      if (contacts.some(c => p.email ? c.properties.email === p.email : c.properties.dl_phone_e164 === p.dl_phone_e164)) return response({}, 409);
      const contact = { id: String(100 + contacts.length), properties: p }; contacts.push(contact); return response(contact);
    }
    if (path.startsWith('/crm/v3/objects/contacts/')) {
      const key = decodeURIComponent(path.split('/').at(-1));
      const prop = u.searchParams.get('idProperty');
      const contact = contacts.find(c => prop ? c.properties[prop] === key : c.id === key);
      if (!contact) return response({}, 404);
      if (method === 'PATCH') Object.assign(contact.properties, body.properties);
      return response(contact);
    }
    if (path === '/crm/v3/objects/deals' && method === 'POST') {
      if (state.failDeal) { state.failDeal = false; return response({}, 503); }
      if (deals.some(d => d.properties.dl_request_id === body.properties.dl_request_id)) return response({}, 409);
      const deal = { id: String(200 + deals.length), properties: body.properties, associations: { contacts: { results: state.noAssociation ? [] : [{ id: body.associations[0].to.id }] } } };
      deals.push(deal);
      if (state.loseDealResponse) { state.loseDealResponse = false; throw Error('synthetic network loss after write'); }
      return response(deal);
    }
    if (/^\/crm\/v3\/objects\/deals\/\d+\/associations\/contacts\/\d+\/3$/.test(path) && method === 'PUT') {
      const parts=path.split('/'); const deal=deals.find(d=>d.id===parts[5]);
      if (state.noAssociation) return response({},503);
      deal.associations.contacts.results=[{id:parts[8]}];return response({},204);
    }
    if (path.startsWith('/crm/v3/objects/deals/')) {
      const key = decodeURIComponent(path.split('/').at(-1));
      const deal = deals.find(d => d.properties.dl_request_id === key);
      return deal ? response(deal) : response({}, 404);
    }
    throw Error(`Unexpected mock: ${method} ${path}`);
  };
  return state;
}
