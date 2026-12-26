// Local E2E only. Provider requests are intercepted; no real submissions, messages, or bookings.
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
  const crmRequests = [];
  const blockedRequests = [];
  let failNextSubmission = false;
  let failNextCrmRequest = false;
  await page.setRequestInterception(true);
  page.on('request', request => {
    if (request.url().startsWith('https://formspree.io/f/')) {
      if (request.method() === 'OPTIONS') return request.respond({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,OPTIONS', 'access-control-allow-headers': '*' } });
      if (request.method() === 'POST') {
        submissions.push(JSON.parse(request.postData() || '{}'));
        if (failNextSubmission) {
          failNextSubmission = false;
          return request.respond({ status: 503, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: '{"ok":false}' });
        }
      }
      return request.respond({ status: 200, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: '{"ok":true}' });
    }
    if (request.url() === `${origin}/api/hubspot-lead`) {
      const payload = JSON.parse(request.postData() || '{}');
      crmRequests.push(payload);
      if (failNextCrmRequest) {
        failNextCrmRequest = false;
        return request.respond({ status: 502, headers: { 'content-type': 'application/json' }, body: '{"ok":false,"code":"crm_sync_failed"}' });
      }
      return request.respond({ status: 200, headers: { 'content-type': 'application/json' }, body: '{"ok":true,"contactId":"test-contact","dealId":"test-deal"}' });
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

      const before = submissions.length;
      await page.type('[name="name"]', `FICTICIO ${item.id.toUpperCase()}`);
      await page.type('[name="contact"]', `${item.id}@example.test`);
      await page.type('[name="company"]', `Negocio ficticio ${item.id}`);
      if (lang === 'es' && item.id === 'pos') await page.$eval('form.form', form => { form.requestSubmit(); form.requestSubmit(); });
      else await page.click('button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes('Formspree recibió tu solicitud y quedó registrada en HubSpot.') || document.body.innerText.includes('Formspree received your request, and it was recorded in HubSpot.') || document.body.innerText.includes('No pudimos confirmar el envío.') || document.body.innerText.includes('We could not confirm the submission.') || document.body.innerText.includes('no pudimos confirmar la sincronización con HubSpot') || document.body.innerText.includes('could not confirm the HubSpot sync'));
      const state = await page.evaluate(() => ({ text: document.querySelector('.form')?.innerText, disabled: document.querySelector('.form button[type="submit"]')?.disabled, service: document.querySelector('[name="service"]')?.value }));
      assert.match(state.text || '', /Formspree recibió tu solicitud y quedó registrada en HubSpot\.|Formspree received your request, and it was recorded in HubSpot\./, `${lang}/${item.id}: mocked provider accepted and CRM synchronized (disabled=${state.disabled}, service=${state.service})`);
      assert.equal(submissions.length - before, 1, `${lang}/${item.id}: one mocked provider submission`);
      assert.equal(submissions.at(-1).service, (await page.$eval('[name="service"] option:checked', node => node.textContent)).trim());
      assert.match(submissions.at(-1).email, /@example\.test$/);
      assert.equal(submissions.at(-1).source_page, contactPath);
      assert.equal(submissions.at(-1).acquisition_channel, item.source);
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

  for (const [width, columns] of [[375, 1], [768, 2], [1440, 2]]) {
    await page.setViewport({ width, height: 950, deviceScaleFactor: 1 });
    await page.goto(`${origin}/`, { waitUntil: 'networkidle2' });
    const grid = '.solutions-by-need-cards';
    assert.equal(await page.$eval(grid, node => node.children.length), 4, `${width}px: all needs are inside the grid`);
    assert.equal(await page.$eval(grid, node => getComputedStyle(node).gridTemplateColumns.split(' ').length), columns, `${width}px: expected grid columns`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${width}px: no horizontal overflow`);
    const heights = await page.$$eval(`${grid} .solution-path-card`, nodes => nodes.map(node => node.getBoundingClientRect().height));
    if (width === 1440) assert.ok(Math.max(...heights) - Math.min(...heights) < 1, 'desktop cards share a row height');
    if (width === 375 || width === 1440) {
      const section = await page.$('section[aria-labelledby="solutions-by-need"]');
      const box = await section.boundingBox();
      await page.screenshot({ path: `docs/redesign/captures/needs-section-${width === 375 ? 'mobile' : 'desktop'}.png`, clip: box, captureBeyondViewport: true });
    }
  }

  await page.goto(`${origin}/contacto/?service=soporte-it`, { waitUntil: 'networkidle2' });
  const beforeSpam = submissions.length;
  await page.$eval('[name="_gotcha"]', node => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(node, 'bot'); node.dispatchEvent(new Event('input', { bubbles: true })); node.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.type('[name="name"]', 'FICTICIO SPAM');
  await page.type('[name="contact"]', 'spam@example.test');
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('No pudimos confirmar el envío.') || document.body.innerText.includes('We could not confirm the submission.'));
  assert.equal(submissions.length, beforeSpam, 'filled honeypot is blocked in browser');
  await page.reload({ waitUntil: 'networkidle2' });
  await page.type('[name="name"]', 'FICTICIO RETRY');
  await page.type('[name="contact"]', 'retry@example.test');
  failNextSubmission = true;
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('No pudimos confirmar el envío.') || document.body.innerText.includes('We could not confirm the submission.'));
  assert.equal(await page.$eval('[name="name"]', node => node.value), 'FICTICIO RETRY', 'failed request preserves entered data');
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('Formspree recibió tu solicitud y quedó registrada en HubSpot.') || document.body.innerText.includes('Formspree received your request, and it was recorded in HubSpot.'));

  await page.goto(`${origin}/contacto/?service=soporte-it`, { waitUntil: 'networkidle2' });
  await page.type('[name="name"]', 'FICTICIO CRM RETRY');
  await page.type('[name="contact"]', 'crm-retry@example.test');
  failNextCrmRequest = true;
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('no pudimos confirmar la sincronización con HubSpot') || document.body.innerText.includes('could not confirm the HubSpot sync'));
  const submissionsBeforeCrmRetry = submissions.length;
  const requestIdBeforeCrmRetry = crmRequests.at(-1).requestId;
  await page.click('button[type="submit"]');
  await page.waitForFunction(() => document.body.innerText.includes('Formspree recibió tu solicitud y quedó registrada en HubSpot.') || document.body.innerText.includes('Formspree received your request, and it was recorded in HubSpot.'));
  assert.equal(submissions.length, submissionsBeforeCrmRetry, 'CRM retry does not send duplicate Formspree notification');
  assert.equal(crmRequests.at(-1).requestId, requestIdBeforeCrmRetry, 'CRM retry reuses persistent request ID');

  assert.equal(submissions.length, 13, 'five fictitious profiles in two languages plus Formspree failure/retry and CRM failure/retry');
  assert.ok(blockedRequests.every(url => !url.startsWith('https://formspree.io/')), 'all non-mocked third-party requests blocked');
  assert.equal(crmRequests.length, 13, 'one CRM sync per accepted request plus one safe CRM retry');
  console.log('PASS five fictitious profiles in ES/EN, mobile/tablet/desktop; mocked Formspree/HubSpot success, Formspree retry, CRM retry without duplicate email, preserved form data; zero real provider requests.');
  console.log('LIMIT: Formspree and HubSpot acceptance are mocked. CRM account writes, administrator email delivery, WhatsApp conversation, and confirmed calendar booking remain unverified.');
} finally {
  await browser.close();
}
