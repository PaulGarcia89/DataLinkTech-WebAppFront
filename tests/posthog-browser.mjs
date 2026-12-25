// Start with NEXT_PUBLIC_POSTHOG_KEY=phc_test_synthetic NEXT_PUBLIC_POSTHOG_PROXY_HOST=https://proxy.example.test npm run dev -- --port 3100
// All non-local requests are intercepted and never leave Chromium.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
const browser = await puppeteer.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
try {
 const page=await browser.newPage(); const events=[];
 await page.setUserAgent('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36');
 await page.evaluateOnNewDocument(()=>Object.defineProperty(navigator,'webdriver',{get:()=>false}));
 await page.setRequestInterception(true);
 page.on('request', req => {
  if(req.url().startsWith('https://proxy.example.test')) {
   if(req.method()==='POST') { const payload=JSON.parse(req.postData()); events.push(...payload.batch); }
   return req.respond({status:200,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST,OPTIONS','access-control-allow-headers':'*','content-type':'application/json'},body:'{"status":1}'});
  }
  if(!req.url().startsWith('http://localhost:3100')) return req.abort();
  return req.continue();
 });
 await page.goto('http://localhost:3100/?utm_source=instagram&email=synthetic@example.test',{waitUntil:'networkidle2'});
 await page.evaluate(()=>localStorage.setItem('datalink-analytics-consent-v2','denied'));
 await page.reload({waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,500)); assert.equal(events.length,0);
 await page.evaluate(()=>localStorage.setItem('datalink-analytics-consent-v2','granted'));
 await page.reload({waitUntil:'networkidle2'}); await page.waitForFunction(()=>sessionStorage.getItem('datalink-monitor-started')==='1'); await new Promise(r=>setTimeout(r,1200));
 assert.equal(events.filter(e=>e.event==='visitor_session_started').length,1);
 assert.equal(events.filter(e=>e.event==='page_viewed').length,1);
 const id=events.find(e=>e.event==='page_viewed').properties.session_id;
 assert.equal(events[0].properties.source,'instagram');
 assert.doesNotMatch(JSON.stringify(events),/synthetic@example\.test/);
 await page.reload({waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,1000));
 assert.equal(events.filter(e=>e.event==='visitor_session_started').length,1);
 assert.equal(events.at(-1).properties.session_id,id);
 await page.$eval('a[href="/redes-e-infraestructura/"]', a => a.click()); await page.waitForFunction(()=>location.pathname.includes('redes-e-infraestructura')); await new Promise(r=>setTimeout(r,1500));
 assert.ok(events.some(e=>e.event==='service_viewed' && e.properties.service==='redes-e-infraestructura'));
 assert.ok(events.every(e=>e.properties.session_id===id));
 await page.evaluate(()=>document.querySelector('.pricing-grid')?.scrollIntoView()); await new Promise(r=>setTimeout(r,800));
 assert.ok(events.some(e=>e.event==='pricing_viewed'));
 await page.evaluate(()=>localStorage.setItem('datalink-analytics-consent-v2','denied')); const before=events.length;
 await page.goto('http://localhost:3100/contacto/',{waitUntil:'networkidle2'}); await new Promise(r=>setTimeout(r,800)); assert.equal(events.length,before);
 console.log('PASS: consent denial, one arrival per session, reload, sanitized traffic, route and service; all network mocked');
} finally {await browser.close();}
