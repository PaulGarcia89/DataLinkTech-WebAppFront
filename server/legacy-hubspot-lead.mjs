const HUBSPOT_API = "https://api.hubapi.com";
const PIPELINE_ID = "default";
const STAGE_ID = "appointmentscheduled";
const STAGE_LABEL = "Nuevo prospecto";
const inFlight = new Map();

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...(origin ? { "access-control-allow-origin": origin, "vary": "Origin" } : {}),
    },
  });
}

function validPayload(data) {
  return data && typeof data === "object" && !data.submissionVersion &&
    typeof data.requestId === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.requestId) &&
    typeof data.name === "string" && data.name.trim().length > 0 && data.name.length <= 100 &&
    typeof data.email === "string" && data.email.length <= 254 &&
    typeof data.phone === "string" && data.phone.length <= 30 &&
    (data.email.trim() ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) : /^[+()\d\s.\-]{7,25}$/.test(data.phone.trim())) &&
    typeof data.company === "string" && data.company.length <= 150 &&
    typeof data.service === "string" && data.service.trim().length > 0 && data.service.length <= 120 &&
    typeof data.message === "string" && data.message.length <= 2000 &&
    typeof data.sourcePage === "string" && /^\/(?!\/)[^?#]{0,200}$/.test(data.sourcePage) &&
    ["google", "facebook", "instagram", "direct", "other"].includes(data.acquisitionChannel) &&
    typeof data.honeypot === "string" && data.honeypot.length <= 200;
}

function clean(value, max) {
  return value.trim().replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, max);
}

function makeDealName(data) {
  const company = clean(data.company || data.name, 80);
  const service = clean(data.service, 80);
  return `DL-${data.requestId} | ${company} | ${service}`.slice(0, 250);
}

function createHubSpotClient(token, fetchImpl) {
  return async (path, options = {}) => {
    const response = await fetchImpl(`${HUBSPOT_API}${path}`, {
      ...options,
      signal: AbortSignal.timeout(9000),
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
        ...(options.headers || {}),
      },
    });
    if (!response.ok) throw new Error(`hubspot_http_${response.status}`);
    return response.status === 204 ? null : response.json();
  };
}

async function syncLead(data, api) {
  const pipelines = await api("/crm/v3/pipelines/deals");
  const pipeline = pipelines.results?.find(item => item.id === PIPELINE_ID);
  const stage = pipeline?.stages?.find(item => item.id === STAGE_ID);
  if (!pipeline || !stage || stage.label !== STAGE_LABEL) throw new Error("pipeline_stage_mismatch");

  const email = clean(data.email, 254).toLowerCase();
  const phone = clean(data.phone, 30);
  const identityProperty = email ? "email" : "phone";
  const identity = email || phone;
  const found = await api("/crm/v3/objects/contacts/search", {
    method: "POST",
    body: JSON.stringify({
      filterGroups: [{ filters: [{ propertyName: identityProperty, operator: "EQ", value: identity }] }],
      properties: ["email", "phone", "firstname", "company"],
      limit: 2,
    }),
  });
  if (found.results?.length > 1) throw new Error("contact_ambiguous");

  const name = clean(data.name, 100);
  const contactProperties = {
    firstname: name,
    ...(email ? { email } : {}),
    ...(phone ? { phone } : {}),
    ...(data.company.trim() ? { company: clean(data.company, 150) } : {}),
  };
  let contactId;
  if (found.results?.[0]) {
    contactId = found.results[0].id;
    await api(`/crm/v3/objects/contacts/${encodeURIComponent(contactId)}`, {
      method: "PATCH",
      body: JSON.stringify({ properties: contactProperties }),
    });
  } else {
    const created = await api("/crm/v3/objects/contacts", {
      method: "POST",
      body: JSON.stringify({ properties: contactProperties }),
    });
    contactId = created.id;
  }

  const dealname = makeDealName(data);
  const existing = await api("/crm/v3/objects/deals/search", {
    method: "POST",
    body: JSON.stringify({
      filterGroups: [{ filters: [{ propertyName: "dealname", operator: "EQ", value: dealname }] }],
      properties: ["dealname", "pipeline", "dealstage"],
      limit: 2,
    }),
  });
  if (existing.results?.length > 1) throw new Error("deal_request_id_ambiguous");

  let dealId;
  if (existing.results?.[0]) {
    dealId = existing.results[0].id;
  } else {
    const description = [
      `Servicio solicitado: ${clean(data.service, 120)}`,
      `Mensaje: ${clean(data.message, 2000) || "(sin mensaje adicional)"}`,
      `Origen: ${clean(data.acquisitionChannel, 20)}`,
      `Página: ${clean(data.sourcePage, 200)}`,
      `Solicitud: ${data.requestId}`,
    ].join("\n");
    const created = await api("/crm/v3/objects/deals", {
      method: "POST",
      body: JSON.stringify({ properties: { dealname, description, pipeline: PIPELINE_ID, dealstage: STAGE_ID } }),
    });
    dealId = created.id;
  }

  await api(`/crm/v3/objects/deals/${encodeURIComponent(dealId)}/associations/contacts/${encodeURIComponent(contactId)}/3`, { method: "PUT" });
  return { contactId, dealId };
}

export function createHandler({ env = process.env, fetchImpl = globalThis.fetch, allowedOrigins = [] } = {}) {
  return async function handle(request) {
    const origin = request.headers.get("origin") || "";
    const allowed = new Set([
      "https://www.datalinkcorporation.com",
      "https://datalinkcorporation.com",
      ...(env.VERCEL_URL ? [`https://${env.VERCEL_URL}`] : []),
      ...allowedOrigins,
    ]);
    if (!allowed.has(origin)) return json({ ok: false, code: "origin_not_allowed" }, 403);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": origin, "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", "access-control-max-age": "600", "vary": "Origin" } });
    if (request.method !== "POST") return json({ ok: false, code: "method_not_allowed" }, 405, origin);
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 12000) return json({ ok: false, code: "payload_too_large" }, 413, origin);
    let raw;
    try { raw = await request.text(); } catch { return json({ ok: false, code: "invalid_request" }, 400, origin); }
    if (raw.length > 12000) return json({ ok: false, code: "payload_too_large" }, 413, origin);
    let data;
    try { data = JSON.parse(raw); } catch { return json({ ok: false, code: "invalid_request" }, 400, origin); }
    if (!validPayload(data)) return json({ ok: false, code: "invalid_request" }, 400, origin);
    if (data.honeypot) return json({ ok: false, code: "spam_rejected" }, 400, origin);
    const token = env.HUBSPOT_ACCESS_TOKEN;
    if (!token) return json({ ok: false, code: "crm_not_configured" }, 503, origin);

    const key = data.requestId;
    if (inFlight.has(key)) return inFlight.get(key).then(result => json(result, 200, origin)).catch(() => json({ ok: false, code: "crm_sync_failed" }, 502, origin));
    const work = (async () => {
      try {
        const result = await syncLead(data, createHubSpotClient(token, fetchImpl));
        return { ok: true, ...result };
      } catch {
        // Do not log credentials, request bodies, or HubSpot response payloads.
        throw new Error("crm_sync_failed");
      }
    })();
    inFlight.set(key, work);
    try { return json(await work, 200, origin); }
    catch { return json({ ok: false, code: "crm_sync_failed" }, 502, origin); }
    finally { inFlight.delete(key); }
  };
}

export const fetch = createHandler();
