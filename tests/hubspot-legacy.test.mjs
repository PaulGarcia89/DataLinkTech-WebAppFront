import assert from "node:assert/strict";
import { createHandler } from "../server/legacy-hubspot-lead.mjs";

const origin = "https://preview.datalink.test";
const requestId = "da85ee33-1480-4c79-80f7-3e10b4371282";
const lead = {
  requestId,
  name: "Ada Ficticia",
  email: "ada@example.test",
  phone: "",
  company: "Restaurante de prueba",
  service: "Soporte POS",
  message: "Prueba sintética; no contactar.",
  sourcePage: "/contacto/",
  acquisitionChannel: "google",
  honeypot: "",
};

function response(value, status = 200) {
  return new Response(status === 204 ? null : JSON.stringify(value), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function mockHubSpot({ wrongStage = false, delayMs = 0 } = {}) {
  const contacts = [];
  const deals = [];
  const calls = [];
  const fetchImpl = async (url, options = {}) => {
    const pathname = new URL(url).pathname;
    const method = options.method || "GET";
    calls.push({ pathname, method });
    if (delayMs) await new Promise(resolve => setTimeout(resolve, delayMs));
    if (pathname === "/crm/v3/pipelines/deals") return response({ results: [{ id: "default", stages: [{ id: "appointmentscheduled", label: wrongStage ? "Other" : "Nuevo prospecto" }] }] });
    if (pathname === "/crm/v3/objects/contacts/search") {
      const body = JSON.parse(options.body);
      const { propertyName, value } = body.filterGroups[0].filters[0];
      return response({ results: contacts.filter(item => item.properties[propertyName] === value).map(({ id, properties }) => ({ id, properties })) });
    }
    if (pathname === "/crm/v3/objects/contacts" && method === "POST") {
      const item = { id: String(100 + contacts.length), properties: JSON.parse(options.body).properties };
      contacts.push(item);
      return response(item);
    }
    if (pathname.startsWith("/crm/v3/objects/contacts/") && method === "PATCH") {
      const id = pathname.split("/").at(-1);
      const item = contacts.find(candidate => candidate.id === id);
      Object.assign(item.properties, JSON.parse(options.body).properties);
      return response(item);
    }
    if (pathname === "/crm/v3/objects/deals/search") {
      const body = JSON.parse(options.body);
      const dealname = body.filterGroups[0].filters[0].value;
      return response({ results: deals.filter(item => item.properties.dealname === dealname) });
    }
    if (pathname === "/crm/v3/objects/deals" && method === "POST") {
      const item = { id: String(200 + deals.length), properties: JSON.parse(options.body).properties };
      deals.push(item);
      return response(item);
    }
    if (/^\/crm\/v3\/objects\/deals\/\d+\/associations\/contacts\/\d+\/3$/.test(pathname) && method === "PUT") return response(null, 204);
    throw new Error(`Unexpected mocked HubSpot request: ${method} ${pathname}`);
  };
  return { contacts, deals, calls, fetchImpl };
}

function makeRequest(payload = lead, requestOrigin = origin) {
  return new Request("https://preview.datalink.test/api/hubspot-lead", {
    method: "POST",
    headers: { origin: requestOrigin, "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
}

const mock = mockHubSpot();
const handler = createHandler({ env: { HUBSPOT_ACCESS_TOKEN: "mock-token-only" }, fetchImpl: mock.fetchImpl, allowedOrigins: [origin] });
const first = await handler(makeRequest());
assert.equal(first.status, 200);
assert.deepEqual(await first.json(), { ok: true, contactId: "100", dealId: "200" });
assert.equal(mock.contacts.length, 1);
assert.equal(mock.deals.length, 1);
assert.equal(mock.deals[0].properties.pipeline, "default");
assert.equal(mock.deals[0].properties.dealstage, "appointmentscheduled");
assert.match(mock.deals[0].properties.description, /Servicio solicitado: Soporte POS/);
assert.match(mock.deals[0].properties.description, /Origen: google/);

const retry = await handler(makeRequest());
assert.equal(retry.status, 200);
assert.deepEqual(await retry.json(), { ok: true, contactId: "100", dealId: "200" });
assert.equal(mock.contacts.length, 1, "email search reuses the existing contact");
assert.equal(mock.deals.length, 1, "persistent dealname request ID makes a sequential retry idempotent");

const invalid = await handler(makeRequest({ ...lead, service: "" }));
assert.equal(invalid.status, 400);
assert.equal((await invalid.json()).code, "invalid_request");
const forbidden = await handler(makeRequest(lead, "https://attacker.invalid"));
assert.equal(forbidden.status, 403);
const noToken = await createHandler({ env: {}, allowedOrigins: [origin], fetchImpl: mock.fetchImpl })(makeRequest());
assert.equal(noToken.status, 503);

const wrongStageMock = mockHubSpot({ wrongStage: true });
const wrongStage = await createHandler({ env: { HUBSPOT_ACCESS_TOKEN: "mock-token-only" }, fetchImpl: wrongStageMock.fetchImpl, allowedOrigins: [origin] })(makeRequest());
assert.equal(wrongStage.status, 502);
assert.equal(wrongStageMock.contacts.length, 0, "stage validation runs before any CRM write");

const concurrentMock = mockHubSpot({ delayMs: 5 });
const concurrentHandler = createHandler({ env: { HUBSPOT_ACCESS_TOKEN: "mock-token-only" }, fetchImpl: concurrentMock.fetchImpl, allowedOrigins: [origin] });
const concurrent = await Promise.all([concurrentHandler(makeRequest()), concurrentHandler(makeRequest())]);
assert.deepEqual(concurrent.map(item => item.status), [200, 200]);
assert.equal(concurrentMock.contacts.length, 1);
assert.equal(concurrentMock.deals.length, 1, "parallel duplicate calls within one function instance share the pending request");

console.log("PASS HubSpot mock: validate, create, associate, retry, same-instance concurrency, stage mismatch, missing token, and denied origin.");
