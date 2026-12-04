// Frontend documentation tooling only: visits localhost and captures actual UI.
import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const args=process.argv.slice(2),index=args.indexOf('--base-url');
const base=new URL(index<0?'http://127.0.0.1:3000/':args[index+1]);
if(!['127.0.0.1','localhost','[::1]'].includes(base.hostname)||base.protocol!=='http:'||base.username||base.password||base.search||base.hash)throw Error('Use a localhost static preview URL without credentials, query or hash.');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'docs/screenshots');await mkdir(output,{recursive:true});
const browser=await chromium.launch({channel:'chrome'}),captures=[],errors=[],requests=[];
try{
 const context=await browser.newContext({viewport:{width:1440,height:1000},locale:'en-GB',timezoneId:'Asia/Dhaka',reducedMotion:'reduce'});
 await context.addInitScript(()=>localStorage.setItem('abhash.language','en'));
 const page=await context.newPage();
 page.on('pageerror',error=>errors.push(String(error)));
 page.on('request',request=>{if(/^https?:/.test(request.url()))requests.push({url:request.url(),method:request.method()});});
 page.on('websocket',socket=>errors.push('Unexpected WebSocket: '+socket.url()));
 const ready=async()=>{await page.waitForFunction(()=>document.body.dataset.rendering==='false');await page.locator('main h1').waitFor({state:'visible'});if(await page.getByRole('heading',{name:'This page could not open'}).count())throw Error('Route render failed');};
 const visit=async route=>{await page.goto(new URL('#/'+route,base).href);await ready();};
 const capture=async(name,description)=>{
  const originalViewport=page.viewportSize();
  if(/^(government|verify)-/.test(name))await page.setViewportSize({width:1440,height:1400});
  await ready();await page.evaluate(async()=>{await document.fonts.ready;const images=[...document.images];images.forEach(image=>image.loading='eager');await Promise.all(images.map(image=>image.decode().catch(()=>{})));document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});
  const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,missingImages:[...document.images].filter(image=>!image.naturalWidth).map(image=>image.getAttribute('src'))}));
  if(layout.overflow||layout.missingImages.length)throw Error(JSON.stringify({name,...layout}));
  await page.screenshot({path:path.join(output,name+'.png'),animations:'disabled'});
  captures.push({file:name+'.png',description,route:new URL(page.url()).hash,language:await page.locator('html').getAttribute('lang'),viewport:page.viewportSize()});
  await page.setViewportSize(originalViewport);
 };
 await visit('');await capture('home-en-desktop','Patient home, English desktop; fresh browser state.');
 await visit('screen?source=self&pathway=cough');await capture('screen-en-desktop','Consent before intake; no diagnosis or inference.');
 await page.locator('#demo-consent').check();await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.locator('#duration').fill('21');await capture('screen-question-en-desktop','Manual rehearsal input: 21 days; not clinically interpreted.');
 await page.getByRole('button',{name:'Continue',exact:true}).click();await page.locator('input[name="impact"][value="unknown"]').check();await page.getByRole('button',{name:'Continue',exact:true}).click();await page.locator('select[name="area"]').selectOption('khulna');await page.getByRole('button',{name:'Review the information',exact:true}).click();await page.getByRole('button',{name:'Confirm information',exact:true}).click();
 await page.getByRole('button',{name:'Compare services',exact:true}).click();await capture('facilities-en-desktop','Listed fictional services for the confirmed rehearsal episode.');
 await page.locator('[data-select-facility]').first().click();await capture('referral-en-desktop','Browser-local reference and QR created by the rehearsal; not a booking.');
 await page.getByRole('link',{name:'Return to My Care',exact:true}).click();await capture('care-en-desktop','Same browser-local patient episode after creating a reference.');
 for(const [route,name,description] of [
  ['assistant','assistant','Fixed help topics and local notes; no AI service.'],
  ['medicines','medicines','Retained educational medicine reference; not clinical validation.'],
  ['community','community','Local structured feedback; no shared community dataset.'],
  ['account','account','Workspace choices; no authentication.'],
  ['pharmacies','pharmacies','Fictional assisted-access directory.'],
  ['help','help','Help and storage/service limits.'],
  ['pharmacist','pharmacist','Pharmacist role home and its guided journey.'],
  ['pharmacy','pharmacy','Local assisted-session desk.'],
  ['staff','staff','Facility staff home with the prepared QR walkthrough.'],
  ['verify?seed=arrival','verify','Prepared Riverbank record; arrival/evaluation actions are local frontend events.'],
  ['dashboard','dashboard','Original programme workspace; activity belongs to this browser.'],
  ['government','government','Explicitly seeded grouped concern signals; no real disease counts.'],
  ['government?tab=coverage','government-coverage','Seeded active/planned-site coverage.'],
  ['government?tab=outcomes','government-outcomes','Seeded referral outcomes; attendance and evaluation remain distinct.']
 ]){await visit(route);await capture(name+'-en-desktop',description);}
 await visit('');await page.locator('[data-language="bn"]').click();await capture('home-bn-desktop','Patient home, Bangla desktop.');
 await page.setViewportSize({width:390,height:844});await visit('');await capture('home-bn-mobile','Patient home, Bangla phone viewport.');
 await context.close();
 const unexpected=requests.filter(request=>request.method!=='GET'||new URL(request.url).origin!==base.origin);
 if(errors.length||unexpected.length)throw Error(JSON.stringify({errors,unexpected}));
 await writeFile(path.join(output,'manifest.json'),JSON.stringify({capturedAt:new Date().toISOString(),method:'Actual local Chrome screenshots; browser fixtures only; no generated mockup images.',baseURL:base.href,network:{requests:requests.length,unexpected:0},captures},null,2)+'\n');
 const gallery=['# Abhash webpage screenshots','','Actual Chrome captures of the current frontend, taken on 4 December 2026. All displayed records and figures are rehearsal fixtures. These images do not establish operational services or clinical outcomes.','','[Return to the main README](../README.md) · [User workflows](../USER_WORKFLOWS.md) · [Capture manifest](screenshots/manifest.json)','','Regenerate with `npm run screenshots -- --base-url http://127.0.0.1:3000/` after starting the local preview; substitute its printed port. No image generation is used.',''];
 for(const [i,capture] of captures.entries())gallery.push(`## ${i+1}. ${capture.file.replace(/\.png$/,'').replaceAll('-',' ')}`,'',capture.description,'',`Route: \`${capture.route}\`. Language: **${capture.language}**. Viewport: **${capture.viewport.width} × ${capture.viewport.height}**.`,'',`![${capture.description}](screenshots/${capture.file})`,'');
 await writeFile(path.join(root,'docs/SCREENSHOTS.md'),gallery.join('\n'));
 console.log(`Captured ${captures.length} screenshots with no missing images, overflow, external requests or browser exceptions.`);
}finally{await browser.close();}
