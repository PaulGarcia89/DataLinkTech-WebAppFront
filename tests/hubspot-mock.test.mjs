import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mockHubSpot } from './helpers/hubspot.mjs';
import { createHandler } from '../api/hubspot-lead.mjs';
const origin = 'https://preview.datalink.test';
const env = { HUBSPOT_ACCESS_TOKEN: 'mock-token-only', HUBSPOT_PHONE_INDEX_VERIFIED: 'true', LEAD_RELAY_URL: 'https://relay.example.test', CONVERSION_WEBHOOK_SECRET: 'x'.repeat(32), LEAD_RATE_HASH_SECRET: 'r'.repeat(32) };
const sample = () => ({ requestId: randomUUID(), name: 'FICTICIO Ada', email: 'ada@example.test', phone: '', company: 'Prueba ficticia', service: 'soporte-it', message: 'No contactar. Prueba.', sourcePage: '/contacto/', acquisitionChannel: 'google', analyticsConsent: true, privacyAccepted: true, language: 'es', honeypot: '' });
const request = (data, headers = {}) => new Request(`${origin}/api/hubspot-lead`, { method: 'POST', headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': '192.0.2.1', ...headers }, body: JSON.stringify(data) });
const setup = (overrides = {}) => {
  const mock = mockHubSpot();
  const handler = () => createHandler({ env: { ...env, ...overrides }, fetchImpl: mock.fetchImpl, allowedOrigins: [origin] });
  return { mock, handler };
};
let checks = 0;
const check = async (name, run) => { await run(); checks++; console.log(`PASS ${name}`); };
await check('email normalized, one deal, associated contact, privacy, no PII in alerts or response', async () => {
  const { mock, handler } = setup(); const lead = { ...sample(), email: ' ADA@EXAMPLE.TEST ' };
  const r = await handler()(request(lead)); assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: true, submissionVersion: 1 });
  assert.equal(mock.contacts[0].properties.email, 'ada@example.test');
  assert.equal(mock.deals[0].properties.dealstage, 'appointmentscheduled');
  assert.equal(mock.alerts.size, 1); assert.doesNotMatch(JSON.stringify([...mock.alerts.values()]), /ada|example.test|Prueba/);
  assert.ok(mock.calls.every(c => !c.path.includes('/forms/') && !c.path.includes('subscription')));
});
await check('sequential retries and independent function instances cannot duplicate records/queued alerts', async () => {
  const { mock, handler } = setup(); const lead = sample();
  const results = await Promise.all(Array.from({ length: 8 }, () => handler()(request(lead))));
  assert.ok(results.every(r => r.status === 200));
  assert.equal((await handler()(request(lead))).status, 200);
  assert.equal(mock.contacts.length, 1); assert.equal(mock.deals.length, 1); assert.equal(mock.alerts.size, 1);
  assert.equal((await handler()(request({ ...lead, message: 'changed' }))).status, 409);
  assert.equal((await handler()(request({ ...lead, requestId: randomUUID() }))).status, 200);
  assert.equal(mock.contacts.length, 1); assert.equal(mock.deals.length, 2);
});
await check('phone-only E.164, no fabricated email, ambiguity and missing index fail closed', async () => {
  const { mock, handler } = setup(); const lead = { ...sample(), email: '', phone: '(305) 555-0123' };
  assert.equal((await handler()(request(lead))).status, 200);
  assert.equal(mock.contacts[0].properties.phone, '+13055550123'); assert.ok(!('email' in mock.contacts[0].properties));
  assert.equal((await handler()(request({ ...sample(), email: '', phone: '-------' }))).status, 400);
  const other = setup({ HUBSPOT_PHONE_INDEX_VERIFIED: '' }); assert.equal((await other.handler()(request(lead))).status, 503);
  const ambiguous = setup(); ambiguous.mock.ambiguous = true; assert.equal((await ambiguous.handler()(request(lead))).status, 409); assert.equal(ambiguous.mock.contacts.length, 0);
});
await check('partial deal write / lost response / alert failure recover without duplicate writes', async () => {
  for (const flag of ['failDeal', 'loseDealResponse', 'failAlert']) {
    const { mock, handler } = setup(); const lead = sample(); mock[flag] = true;
    assert.equal((await handler()(request(lead))).status, 503);
    assert.equal((await handler()(request(lead))).status, 200);
    assert.equal(mock.contacts.length, 1); assert.equal(mock.deals.length, 1); assert.equal(mock.alerts.size, 1);
  }
});
await check('association must be confirmed, stage and unique properties verified before writes', async () => {
  for (const flag of ['wrongStage', 'missingProperty', 'noAssociation', 'failContact']) {
    const { mock, handler } = setup(); mock[flag] = true;
    assert.equal((await handler()(request(sample()))).status, 503); assert.equal(mock.alerts.size, 0);
    if (flag !== 'noAssociation') assert.equal(mock.deals.length, 0);
  }
});
await check('partial association repaired from confirmed identity on retry', async () => {
  const { mock, handler } = setup(); const lead=sample(); mock.noAssociation=true;
  assert.equal((await handler()(request(lead))).status,503);
  mock.noAssociation=false;
  assert.equal((await handler()(request(lead))).status,200);
  assert.equal(mock.contacts.length,1);assert.equal(mock.deals.length,1);assert.equal(mock.alerts.size,1);
});
await check('consent gating, spam, origin, size/content type, rate limit and missing secrets', async () => {
  const { mock, handler } = setup(); const lead = sample();
  for (const patch of [{ privacyAccepted: false }, { honeypot: 'bot' }, { service: 'arbitrary' }, { sourcePage: '/person@example.test/' }, { message: 'x'.repeat(2001) }]) assert.equal((await handler()(request({ ...lead, ...patch }))).status, 400);
  assert.equal(mock.calls.length, 0);
  assert.equal((await handler()(request(lead, { origin: 'https://evil.test' }))).status, 403);
  assert.equal((await handler()(request(lead, { 'content-type': 'text/plain' }))).status, 415);
  assert.equal((await handler()(request({ ...lead, message: 'x'.repeat(13000) }))).status, 413);
  mock.limited = true; assert.equal((await handler()(request(lead))).status, 429); assert.equal(mock.contacts.length, 0);
  mock.limited = false; assert.equal((await handler()(request({ ...lead, analyticsConsent: false }))).status, 200);
  assert.match(mock.deals[0].properties.description, /Canal consentido: unknown/);
  const missing = setup({ HUBSPOT_ACCESS_TOKEN: '' }); assert.equal((await missing.handler()(request(sample()))).status, 503); assert.equal(missing.mock.calls.length, 0);
});
console.log(`${checks} HubSpot-only mock groups passed. No live provider calls.`);
