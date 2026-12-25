// Run against the local server with NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/test123.
// Requests to third parties are intercepted and never sent.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
const executablePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const browser = await puppeteer.launch({executablePath, headless:true, args:['--no-sandbox']});
try {
 const page = await browser.newPage(); let submits=0;
 await page.setRequestInterception(true);
 page.on('request',req=>{
  if(req.url().startsWith('https://formspree.io/f/test123')) {
   if(req.method()==='OPTIONS') return req.respond({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'*'}});
   submits++; return req.respond({status:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:'{"ok":true}'});
  }
  if(!req.url().startsWith('http://localhost:3100/')) return req.abort();
  return req.continue();
 });
 await page.goto('http://localhost:3100/contacto/',{waitUntil:'networkidle2'});
 const booking = await page.$eval('.consultation-card a', a=>a.href);
 assert.match(booking,/^https:\/\/calendar\.google\.com\//);
 await page.click('button::-p-text(Rechazar estadísticas)');
 assert.equal(await page.evaluate(()=>!!document.querySelector('#datalink-google-analytics')),false);
 await page.click('button::-p-text(Preferencias de estadísticas)');
 await page.click('button::-p-text(Aceptar estadísticas)');
 await page.waitForSelector('#datalink-google-analytics');
 await page.type('[name=name]','Prueba ficticia');
 await page.type('[name=contact]','test@example.test');
 await page.select('[name=service]','ia-y-automatizacion');
 await page.click('button[type=submit]');
 await page.waitForFunction(()=>document.body.textContent.includes('Formspree recibió tu solicitud.'));
 assert.equal(submits,1);
 console.log('PASS: consentimiento, enlace de agenda y formulario con proveedor simulado.');
} finally { await browser.close(); }
