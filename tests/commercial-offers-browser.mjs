// Run with NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/test123 and npm run dev -- --webpack --port 3100.
// All external requests are blocked or simulated. No real leads or messages are sent.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox']});
try {
 const page=await browser.newPage(); let submissions=0; let fail=true;
 await page.setRequestInterception(true);
 page.on('request',req=>{
  if(req.url().startsWith('https://formspree.io/f/test123')) {
   if(req.method()==='OPTIONS') return req.respond({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST,OPTIONS','access-control-allow-headers':'*'}});
   submissions++;return req.respond({status:fail?500:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:fail?'{}':'{"ok":true}'});
  }
  if(!req.url().startsWith('http://localhost:3100/')) return req.abort();
  return req.continue();
 });
 await page.goto('http://localhost:3100/',{waitUntil:'networkidle2'});
 await page.click('button::-p-text(Rechazar estadísticas)');
 const options=[['Necesito resolver un problema','soporte-it'],['Quiero mejorar mi tecnología','orientacion'],['Quiero automatizar mi negocio','ia-y-automatizacion']];
 for(const [label,value] of options){
  await page.goto('http://localhost:3100/',{waitUntil:'networkidle2'});
  await page.click(`a::-p-text(${label})`);
  await page.waitForFunction(v=>location.pathname==='/contacto/' && document.querySelector('[name=service]')?.value===v,{},value);
 }
 const english=[['I need to solve a problem','soporte-it'],['I want to improve my technology','orientacion'],['I want to automate my business','ia-y-automatizacion']];
 for(const [label,value] of english){
  await page.goto('http://localhost:3100/en/',{waitUntil:'networkidle2'});
  await page.click(`a::-p-text(${label})`);
  await page.waitForFunction(v=>location.pathname==='/en/contacto/' && document.querySelector('[name=service]')?.value===v,{},value);
 }
 await page.setViewport({width:375,height:812,deviceScaleFactor:1});
 await page.goto('http://localhost:3100/',{waitUntil:'networkidle2'});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 const violations=await page.evaluate(async()=>await window.axe.run('section[aria-labelledby="engagement-title"]'));
 assert.deepEqual(violations.violations.map(v=>v.id),[]);
 await page.evaluate(()=>window.scrollTo(0,0));
 let box=await (await page.$('section[aria-labelledby="engagement-title"]')).boundingBox();
 await page.screenshot({path:'docs/redesign/captures/oferta-comercial-movil.png',clip:box,captureBeyondViewport:true});
 await page.setViewport({width:1440,height:900,deviceScaleFactor:1});
 await page.evaluate(()=>window.scrollTo(0,0));
 box=await (await page.$('section[aria-labelledby="engagement-title"]')).boundingBox();
 await page.screenshot({path:'docs/redesign/captures/oferta-comercial-escritorio.png',clip:box,captureBeyondViewport:true});
 await page.goto('http://localhost:3100/',{waitUntil:'networkidle2'});
 await page.click('a::-p-text(Quiero automatizar mi negocio)');
 await page.waitForFunction(()=>location.pathname==='/contacto/' && document.querySelector('[name=service]')?.value==='ia-y-automatizacion');
 assert.match(await page.$eval('.consultation-card a',a=>a.href),/^https:\/\/calendar\.google\.com\//);
 assert.match(await page.$eval('form a[href*="wa.me"]',a=>a.href),/^https:\/\/wa\.me\//);
 await page.type('[name=name]','Prueba ficticia'); await page.type('[name=contact]','test@example.test');
 await page.click('button[type=submit]');
 await page.waitForFunction(()=>document.body.innerText.includes('No pudimos confirmar el envío.'));
 assert.equal(await page.$eval('[name=name]',e=>e.value),'Prueba ficticia');
 fail=false; await page.click('button[type=submit]');
 await page.waitForFunction(()=>document.body.innerText.includes('Formspree recibió tu solicitud.'));
 assert.equal(submissions,2);
 console.log('PASS: tres rutas, selector ES/EN, formulario simulado en fallo y éxito, enlaces, móvil y axe.');
} finally {await browser.close()}
