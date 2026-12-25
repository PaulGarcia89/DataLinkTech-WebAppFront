// Run with NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/test123 npm run dev -- --port 3100
// Requests are intercepted locally; no submissions leave the browser.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
(async () => {
 const browser = await puppeteer.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 try {
  const page = await browser.newPage();
  let mode = 'error', requests = 0;
  await page.setRequestInterception(true);
  page.on('request', req => {
   if (req.url().startsWith('https://formspree.io/f/test123')) { if (req.method() === 'OPTIONS') return req.respond({status:204, headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'}}); requests++; return req.respond({status:mode === 'error' ? 500 : 200, headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:'{}'}); }
   return req.continue();
  });
  for (const width of [375,390,768,1024,1440]) {
   await page.setViewport({width,height:900,deviceScaleFactor:1});
   await page.goto('http://localhost:3100/',{waitUntil:'networkidle2'});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true,`overflow at ${width}`);
   assert.match(await page.$eval('h1',e=>e.innerText),/Soluciones IT/);
   if(width===390||width===1440) await page.screenshot({path:`/workspace/cro-evidence/after-${width}.png`,fullPage:true});
  }
  await page.goto('http://localhost:3100/contacto/',{waitUntil:'networkidle2'});
  await page.click('button[type=submit]');
  await page.waitForSelector('#name-error');
  assert.equal(requests,0);
  await page.type('[name=name]','Prueba'); await page.type('[name=company]','Empresa prueba'); await page.type('[name=email]','invalid');
  await page.select('[name=service]',await page.$eval('[name=service] option:nth-child(2)',e=>e.value));
  await page.click('button[type=submit]'); await page.waitForSelector('#email-error'); assert.equal(requests,0);
  await page.$eval('[name=email]',e=>e.value=''); await page.type('[name=email]','test@example.test');
  await page.click('button[type=submit]'); await page.waitForFunction(()=>document.body.innerText.includes('No pudimos enviar tu solicitud'));
  assert.equal(await page.$eval('[name=name]',e=>e.value),'Prueba');
  mode='success'; await page.$eval('form.form', form => { form.requestSubmit(); form.requestSubmit(); }); await page.waitForFunction(()=>document.body.innerText.includes('Recibimos tu solicitud'));
  assert.equal(requests,2); assert.equal(await page.$eval('[name=name]',e=>e.value),'');
  await page.goto('http://localhost:3100/en/',{waitUntil:'networkidle2'});
  assert.match(await page.$eval('h1',e=>e.innerText),/IT solutions/);
  console.log('PASS: 5 viewports, ES/EN heading, validation, error retention and mocked success; no external submissions');
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
