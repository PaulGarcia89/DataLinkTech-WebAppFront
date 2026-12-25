// Test the exported site served at http://localhost:3188; block all third-party requests.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const browser = await puppeteer.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox']});
try {
 const page=await browser.newPage();
 await page.setRequestInterception(true);
 page.on('request',r=>r.url().startsWith('http://localhost:3188/')?r.continue():r.abort());
 await page.setViewport({width:375,height:812,deviceScaleFactor:1});
 for (const [path, phrase] of [
  ['/soporte-it/','Soporte IT para pequeñas empresas'],
  ['/redes-e-infraestructura/','WiFi empresarial y redes'],
  ['/seguridad-y-control/','cámaras de seguridad'],
  ['/ia-y-automatizacion/','Automatización con IA'],
  ['/industrias/restaurantes/','Soporte POS y tecnología para restaurantes'],
  ['/en/soporte-it/','IT support for small businesses'],
  ['/en/redes-e-infraestructura/','Business WiFi and networking'],
  ['/en/seguridad-y-control/','Security camera installation'],
  ['/en/ia-y-automatizacion/','AI automation for restaurants'],
  ['/en/industrias/restaurantes/','Restaurant POS support and technology'],
 ]) {
  await page.goto('http://localhost:3188'+path,{waitUntil:'networkidle2'});
  assert.match(await page.$eval('main',el=>el.innerText),new RegExp(phrase,'i'));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,path);
  assert.ok(await page.$('link[rel=canonical]'));
  assert.ok(await page.$('link[hreflang=es]'));
  assert.ok(await page.$('link[hreflang=en]'));
 }
 await page.goto('http://localhost:3188/soporte-it/?email=ficticio@example.test',{waitUntil:'networkidle2'});
 await page.click('button::-p-text(Rechazar estadísticas)');
 assert.equal(await page.evaluate(()=>!!document.querySelector('#datalink-google-analytics')),false);
 await page.click('button::-p-text(Preferencias de estadísticas)');
 await page.click('button::-p-text(Aceptar estadísticas)');
 await page.waitForSelector('#datalink-google-analytics');
 const events=await page.evaluate(()=>(window.dataLayer||[]).map(e=>Array.from(e)).filter(e=>e[0]==='event'&&e[1]==='service_viewed'));
 assert.equal(events.length,1);
 assert.equal(events[0][2].service,'soporte-it');
 assert.doesNotMatch(JSON.stringify(events),/example\.test/);
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 const report=await page.evaluate(async()=>await window.axe.run('section[aria-labelledby=local-service-title]'));
 assert.deepEqual(report.violations.map(v=>v.id),[]);
 await page.evaluate(()=>window.scrollTo(0,0));
 const box=await (await page.$('section[aria-labelledby="local-service-title"]')).boundingBox();
 await page.screenshot({path:'docs/redesign/captures/seo-soporte-movil.png',clip:box,captureBeyondViewport:true});
 console.log('PASS: cinco temas ES/EN, canónicas, hreflang, ancho móvil y medición de servicio con consentimiento.');
} finally {await browser.close()}
