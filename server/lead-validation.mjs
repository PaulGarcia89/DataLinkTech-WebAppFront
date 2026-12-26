import { parsePhoneNumberFromString } from 'libphonenumber-js/max';

export const services = new Set(['general', 'orientacion', 'demo-saas', 'software-a-medida', 'ia-y-automatizacion', 'redes-e-infraestructura', 'seguridad-y-control', 'soporte-it', 'diseno-web', 'marketing-digital', 'medicion-de-productividad']);
export const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clean = (v, max) => {
  if (typeof v !== 'string' || v.length > max || /[\u0000-\u001f\u007f]/.test(v.replace(/[\n\r\t]/g, ''))) throw Error('invalid_request');
  return v.trim();
};

export function normalizeLead(input) {
  if (!input || Array.isArray(input) || !uuid.test(input.requestId) || input.privacyAccepted !== true) throw Error('invalid_request');
  if (clean(input.honeypot, 200)) throw Error('spam_rejected');
  const name = clean(input.name, 100);
  const email = clean(input.email, 254).toLowerCase();
  const rawPhone = clean(input.phone, 30);
  if (!name || (!email && !rawPhone) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) throw Error('invalid_request');
  const parsed = rawPhone ? parsePhoneNumberFromString(rawPhone, 'US') : null;
  if (rawPhone && !parsed?.isValid()) throw Error('invalid_phone');
  if (!services.has(input.service) || !['es', 'en'].includes(input.language)) throw Error('invalid_request');
  const sourcePage = clean(input.sourcePage, 200);
  if (!/^\/(?:en\/)?contacto\/$/.test(sourcePage)) throw Error('invalid_request');
  const consent = input.analyticsConsent === true;
  const channel = consent ? input.acquisitionChannel : 'unknown';
  if (!['google', 'facebook', 'instagram', 'direct', 'other', 'unknown'].includes(channel)) throw Error('invalid_request');
  // Campaign labels are not stored verbatim: arbitrary query strings can contain PII.
  return {
    requestId: input.requestId.toLowerCase(), name, email, phone: parsed?.number || '',
    company: clean(input.company, 150), service: input.service, message: clean(input.message, 2000),
    industry: clean(input.industry || '', 100), modules: clean(input.modules || '', 500),
    language: input.language, sourcePage, acquisitionChannel: channel,
    analyticsConsent: consent, privacyAccepted: true,
  };
}
