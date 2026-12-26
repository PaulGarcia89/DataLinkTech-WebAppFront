// Local E2E only. Provider requests are intercepted; no real submissions, messages, or bookings.
import { createHandler } from '../api/hubspot-lead.mjs';
import { mockHubSpot } from './helpers/hubspot.mjs';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const origin = process.env.E2E_BASE_URL || 'http://localhost:3100';
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--no-sandbox'],
});

const cases = [
  { id: 'pos', path: '/industrias/restaurantes/', service: 'soporte-it', heading: { es: /restaurantes/i, en: /restaurant/i }, source: 'google', width: 375 },
  { id: 'cameras-network', path: '/seguridad-y-control/', service: 'seguridad-y-control', heading: { es: /seguridad|cámaras/i, en: /security|camera/i }, source: 'facebook', width: 768 },
  { id: 'monthly-it', path: '/soporte-it/', service: 'soporte-it', heading: { es: /soporte/i, en: /support/i }, source: 'instagram', width: 1440 },
  { id: 'restaurant-ai', path: '/ia-y-automatizacion/', service: 'ia-y-automatizacion', heading: { es: /automatización|inteligencia/i, en: /automation|artificial intelligence/i }, source: 'google', width: 375 },
  { id: 'saas', path: '/plataforma/', service: 'demo-saas', heading: { es: /plataforma|software/i, en: /platform|software/i }, source: 'direct', width: 1440 },
];

try {
  const page = await browser.newPage();
  const submissions = [];
  const blockedRequests = [];
  const mock = mockHubSpot();
  const handler = createHandler({ env: { HUBSPOT_ACCESS_TOKEN: 'mock-token-only', HUBSPOT_PHONE_INDEX_VERIFIED: 'true', LEAD_RELAY_URL: 'https://relay.example.test', CONVERSION_WEBHOOK_SECRET: 'x'.repeat(32), LEAD_RATE_HASH_SECRET: 'r'.repeat(32) }, fetchImpl: mock.fetchImpl, allowedOrigins: [origin] });
  await page.setRequestInterception(true);
  page.on('request', async request => {
    if (request.url() === `${origin}/api/hubspot-lead`) {
      submissions.push(JSON.parse(request.postData()));
      const result = await handler(new Request(request.url(), { method: 'POST', headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': '192.0.2.1' }, body: request.postData() }));
      return request.respond({ status: result.status, headers: { 'content-type': 'application/json' }, body: await result.text() });
    }
    if (request.url().startsWith(origin)) return request.continue();
    blockedRequests.push(request.url());
    return request.abort();
  });

  for (const lang of ['es', 'en']) {
    for (const item of cases) {
      await page.setViewport({ width: item.width, height: item.width < 500 ? 812 : 950, deviceScaleFactor: 1 });
      const localizedPath = lang === 'en' ? `/en${item.path}` : item.path;
      const entryUrl = `${origin}${localizedPath}?utm_source=${item.source}&utm_medium=test&utm_campaign=ficticio`;
      await page.goto(entryUrl, { waitUntil: 'networkidle2' });
      await page.evaluate(() => [...document.querySelectorAll('button')].find(button => /rechazar estadísticas|reject analytics/i.test(button.innerText))?.click());
      assert.match(await page.$eval('main', node => node.innerText), item.heading[lang], `${lang}/${item.id}: entry content`);
      assert.equal(await page.$eval('html', node => node.getAttribute('data-scroll-behavior')), 'smooth', `${lang}/${item.id}: Next navigation scroll behavior is declared`);
      assert.ok(await page.$('main h1'), `${lang}/${item.id}: one page H1 exists`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${lang}/${item.id}: no horizontal overflow`);
      assert.doesNotMatch(await page.$eval('body', node => node.innerText), /\$\s?\d|USD\s?\d|\d+\s?\/\s?(mes|month)/i, `${lang}/${item.id}: no public prices`);

      if (item.id === 'pos') {
        const demoSection = '#demo-restaurante';
        for (const [choice, expected] of [[{ es: 'Reserva de mesa', en: 'Table reservation' }, /7:00/], [{ es: 'Pedido semanal', en: 'Weekly order' }, /12 almuerzos|12 lunches/i]]) {
          await page.click(`button::-p-text(${choice[lang]})`);
          await page.waitForFunction(text => document.activeElement?.textContent?.includes(text), {}, lang === 'en' ? 'Send example reply' : 'Enviar respuesta de ejemplo');
          await page.keyboard.press('Enter');
          await page.waitForFunction(text => document.activeElement?.textContent?.includes(text), {}, lang === 'en' ? 'See organized information' : 'Ver información organizada');
          await page.keyboard.press('Enter');
          await page.waitForFunction(() => document.querySelector('#demo-restaurante')?.innerText.includes('Pendiente de revisión') || document.querySelector('#demo-restaurante')?.innerText.includes('Awaiting team review'));
          assert.match(await page.$eval(demoSection, node => node.innerText), expected, `${lang}: fictitious restaurant demo summary`);
          await page.click(`a::-p-text(${lang === 'en' ? 'I want a solution for my business' : 'Quiero una solución para mi negocio'})`);
          await page.waitForFunction(() => document.querySelector('[name="service"]')?.value === 'ia-y-automatizacion');
          await page.goto(entryUrl, { waitUntil: 'networkidle2' });
        }
      }

      const contactPath = lang === 'en' ? '/en/contacto/' : '/contacto/';
      await page.goto(`${origin}${contactPath}?service=${item.service}&utm_source=${item.source}`, { waitUntil: 'networkidle2' });
      await page.waitForFunction(value => document.querySelector('[name="service"]')?.value === value, {}, item.service);

      if (item.id === 'pos') {
        const viewport=page.viewport();
        await page.setViewport({...viewport,height:1400});
        await page.evaluate(()=>window.scrollTo(0,document.querySelector('form.form').getBoundingClientRect().top+scrollY-110));
        await page.screenshot({path:`docs/redesign/captures/hubspot-form-${lang}-mobile.png`});
        await page.setViewport(viewport);
      }
      const before = submissions.length;
      await page.type('[name="name"]', `FICTICIO ${item.id.toUpperCase()}`);
      await page.type('[name="contact"]', `${item.id}@example.test`);
      await page.type('[name="company"]', `Negocio ficticio ${item.id}`);
      await page.click('[name="privacyAccepted"]');
      if (lang === 'es' && item.id === 'pos') await page.$eval('form.form', form => { form.requestSubmit(); form.requestSubmit(); });
      else await page.click('button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes('Recibimos tu solicitud.') || document.body.innerText.includes('We received your request.') || document.body.innerText.includes('No pudimos confirmar el envío.') || document.body.innerText.includes('We could not confirm the submission.') || document.body.innerText.includes('no pudimos confirmar la sincronización con HubSpot') || document.body.innerText.includes('could not confirm the HubSpot sync'));
      const state = await page.evaluate(() => ({ text: document.querySelector('.form')?.innerText, disabled: document.querySelector('.form button[type="submit"]')?.disabled, service: document.querySelector('[name="service"]')?.value }));
      assert.match(state.text || '', /Recibimos tu solicitud\.|We received your request\./, `${lang}/${item.id}: mocked provider accepted and CRM synchronized (disabled=${state.disabled}, service=${state.service})`);
      assert.equal(submissions.length - before, 1, `${lang}/${item.id}: one mocked provider submission`);
      assert.equal(submissions.at(-1).service, item.service);
      assert.match(submissions.at(-1).email, /@example\.test$/);
      assert.equal(submissions.at(-1).sourcePage, contactPath);
      assert.equal(submissions.at(-1).acquisitionChannel, 'unknown');
      assert.equal(Object.hasOwn(submissions.at(-1), 'request_type'), false, 'service is the only request classification');
      assert.ok(await page.$('a[href*="wa.me/"]'), `${lang}/${item.id}: WhatsApp fallback is visible`);
      assert.ok(await page.$('a[href*="calendar.google.com"], a[href*="calendar.app.google"], a[href*="calendly.com"]'), `${lang}/${item.id}: booking link visible`);
      assert.equal(await page.$('button[type="submit"]'), null, `${lang}/${item.id}: successful form removes the submit button`);
      assert.equal(submissions.length - before, 1, `${lang}/${item.id}: one lead submission per completion`);

      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const violations = await page.evaluate(async () => (await window.axe.run('main')).violations.map(item => ({ id: item.id, impact: item.impact, nodes: item.nodes.length })));
      assert.deepEqual(violations, [], `${lang}/${item.id}: axe main landmark`);
    }
  }

  await page.goto(`${origin}/contacto/?service=soporte-it`, { waitUntil: 'networkidle2' });
  const beforeSpam = submissions.length;
  await page.$eval('[name="_gotcha"]', node => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(node, 'bot'); node.dispatchEvent(new Event('input', { bubbles: true })); node.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.type('[name="name"]', 'FICTICIO SPAM');
  await page.type('[name="contact"]', 'spam@example.test');
  await page.click('[name="privacyAccepted"]');
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('No pudimos confirmar el envío.') || document.body.innerText.includes('We could not confirm the submission.'));
  assert.equal(submissions.length, beforeSpam, 'filled honeypot is blocked in browser');
  await page.reload({ waitUntil: 'networkidle2' });
  await page.type('[name="name"]', 'FICTICIO RETRY');
  await page.type('[name="contact"]', 'retry@example.test');
  await page.click('[name="privacyAccepted"]');
  mock.failAlert = true;
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('No pudimos confirmar el envío.') || document.body.innerText.includes('We could not confirm the submission.'));
  assert.equal(await page.$eval('[name="name"]', node => node.value), 'FICTICIO RETRY', 'failed request preserves entered data');
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('Recibimos tu solicitud.') || document.body.innerText.includes('We received your request.'));

  const requestIds = submissions.slice(-2).map(item => item.requestId);
  assert.equal(requestIds[0], requestIds[1], 'partial-error retry uses original request');
  assert.equal(mock.contacts.length, 6, 'five profile identities plus retry');
  assert.equal(mock.deals.length, 11, 'one distinct deal per profile/language plus retry');
  assert.equal(mock.alerts.size, 11, 'no duplicate alerts on retry');
  for (const lang of ['es', 'en']) {
    const contactPath = lang === 'en' ? '/en/contacto/' : '/contacto/';
    await page.goto(`${origin}${contactPath}?service=orientacion`, {waitUntil:'networkidle2'});
    await page.type('[name="name"]', 'FICTICIO PHONE');
    await page.type('[name="contact"]', '(305) 555-0123');
    await page.click('button[type="submit"]');
    assert.ok(await page.$('[aria-invalid="true"]'), 'privacy is required');
    await page.click('[name="privacyAccepted"]');
    await page.click('button[type="submit"]');
    await page.waitForSelector('.form-status');
    assert.equal(submissions.at(-1).email, '');
  }
  assert.equal(mock.contacts.length, 7, 'phone identity reused across languages');
  assert.equal(mock.deals.length, 13);
  assert.ok(blockedRequests.every(url => !url.includes('formspree')), 'zero Formspree requests in active mode');
  await page.goto(origin, {waitUntil:'networkidle2'});
  assert.ok(await page.$('a[download][href="/assets/checklist-automatizacion.pdf"]'), 'lead magnet stays ungated');
  console.log('PASS HubSpot-only entry points: five profiles ES/EN, responsive/axe, demo CTA, privacy, phone/email, partial retry, unique contact/deal/alert, no Formspree. Real handler; upstream API simulated.');
} finally {
  await browser.close();
}
