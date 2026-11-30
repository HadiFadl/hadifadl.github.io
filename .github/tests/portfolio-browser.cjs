const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser = await chromium.launch({headless:true});
 const context = await browser.newContext({viewport:{width:1280,height:900},permissions:['clipboard-read','clipboard-write']});
 const page = await context.newPage();
 const errors = [];
 page.on('pageerror', e => errors.push(e.message));
 const base = 'http://127.0.0.1:8765';
 async function go(path){await page.goto(base+path,{waitUntil:'domcontentloaded'}); await page.waitForFunction(()=>document.readyState==='complete');}
 async function count(selector){return page.locator(selector).count();}
 await go('/');
 const metrics=await page.locator('.portfolio-stats strong').allTextContents();assert.equal(metrics.length,4);metrics.forEach(n=>assert.ok(Number(n)>0));
 await go('/research/');
 const pubs=await count('#publications [data-entry]');assert.ok(pubs>=13);
 const topic=page.locator('.research-map [data-topic="context"]');await topic.click();
 assert.equal(await topic.getAttribute('aria-pressed'),'true');
 const filtered=await count('#publications [data-entry]:not([hidden])');assert.ok(filtered>0&&filtered<pubs, 'Context filter '+filtered+'/'+pubs);
 await page.locator('#publications [data-clear]').click();assert.equal(await count('#publications [data-entry]:not([hidden])'),pubs);
 const service=await count('#academic-service [data-entry]');assert.ok(service>=19);
 await page.locator('[data-service-group="journal"]').click();assert.equal(await count('#academic-service [data-entry]:not([hidden])'),3);
 await page.locator('#academic-service [data-clear]').click();
 assert.equal(await count('#academic-service [data-entry]:not([hidden])'),service);
 const cert=page.locator('#academic-service [data-certificate]').first();await cert.click();await page.locator('dialog[open] img').waitFor();await page.waitForFunction(()=>{const i=document.querySelector('dialog[open] img');return i&&i.complete&&i.naturalWidth>0});await page.locator('dialog button').click();assert.equal(await count('dialog[open]'),0);
 await go('/articles/');const articles=await count('#article-library [data-entry]');assert.ok(articles>100);
 await page.locator('[data-explorer="articles"] [data-topic="etl"]').click();
 assert.ok(await count('#article-library [data-entry]:not([hidden])')>0);
 await page.locator('#article-library [data-clear]').click();assert.equal(await count('#article-library [data-entry]:not([hidden])'),24);
 await page.locator('[data-more]').click();assert.equal(await count('#article-library [data-entry]:not([hidden])'),48);
 await go('/2026-11-25-iconet-temporal-evidence/');const copy=page.locator('[data-copy-label="Copy BibTeX"]');await copy.click();
 const bib=await page.evaluate(()=>navigator.clipboard.readText());assert.ok(bib.includes('@inproceedings{')&&bib.includes('11794620')&&bib.includes(' and ')&&bib.includes('1--6'));
 await page.setViewportSize({width:390,height:844});await go('/research/');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'Mobile overflow');
 await go('/articles/');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'Mobile article overflow');
 assert.deepEqual(errors,[]);console.log('Browser checks passed:',{metrics,pubs,filtered,service,articles});
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
