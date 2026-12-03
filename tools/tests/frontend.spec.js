import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async({page})=>{await page.addInitScript(()=>localStorage.setItem('abhash.language','en'));});
const ready=async page=>{const name=new URL(page.url()).hash.slice(2).split('?')[0]||'home';await expect(page.locator('body')).toHaveAttribute('data-page',name);await expect(page.locator('body')).toHaveAttribute('data-rendering','false');await expect(page.locator('main h1')).toBeVisible();await expect(page.getByRole('heading',{name:'This page could not open'})).toHaveCount(0);};
async function journey(page,{pathway='cough',scenario='normal',source='self'}={}){
 await page.goto(`/#/screen?source=${source}${source==='pharmacy'?'&pharmacy=DEMO-KHL-RAHMAN':''}&pathway=${pathway}&scenario=${scenario}`);
 await page.locator('#demo-consent').check();await page.getByRole('button',{name:'Continue',exact:true}).click();
 for(let i=0;i<3;i++){if(i===0)await page.locator('#duration').fill(pathway==='cough'?'21':'3');else if(i===1)await page.locator('input[name="impact"][value="unknown"]').check();else await page.locator('select[name="area"]').selectOption('khulna');await page.getByRole('button',{name:i===2?'Review the information':'Continue',exact:true}).click();}
 await expect(page.getByRole('heading',{name:'Does this look right?'})).toBeVisible();await expect(page.locator('main')).toContainText('Not sure · unknown');
 await page.getByRole('button',{name:'Confirm information',exact:true}).click();
}
async function reference(page,options={}){await journey(page,options);await page.getByRole('button',{name:'Compare services',exact:true}).click();await page.locator('[data-select-facility]').first().click();await expect(page.locator('[data-reference-id]')).toBeVisible();const id=await page.locator('[data-reference-id]').innerText();return id;}

test('all routes render in both languages at phone and desktop widths without external requests',async({page})=>{
 test.setTimeout(200000);
 const errors=[],external=[],sceneNames=new Set();page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:4173'))external.push(r.url());});
 for(const lang of ['en','bn']){
  await page.addInitScript(v=>localStorage.setItem('abhash.language',v),lang);
  for(const width of [390,1440]){await page.setViewportSize({width,height:900});for(const route of ['','screen','care','facilities','assistant','medicines','community','account','pharmacies','pharmacy','dashboard','dashboard?tab=directory','referral?sample=1','verify','help','pharmacist','staff','government','government?tab=coverage','government?tab=outcomes']){await page.goto('/#/'+route);await ready(page);await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${lang} ${width} ${route}`).toBeTruthy();expect(await page.locator('main h1').count()).toBe(1);const copy=await page.evaluate(()=>[document.title,document.body.innerText,...[...document.querySelectorAll('[aria-label],[placeholder],[title]')].map(el=>[el.getAttribute('aria-label'),el.getAttribute('placeholder'),el.getAttribute('title')].join(' '))].join(' '));expect(copy,`${lang} ${width} ${route} public copy`).not.toMatch(/\b(?:samples?|examples?|prototypes?|fictional|demo|mockup|illustrative)\b|নমুনা|কাল্পনিক|প্রোটোটাইপ|উদাহরণ|Storyset|Freepik|Amico|Heliodor|Subtle Patterns|Paper Fibers|Lucide|CC BY-SA|artwork.*acknowledgements|watermark|ইলাস্ট্রেশন:|টেক্সচার:|আইকন:/i);}}
 }
 for(const route of ['screen','facilities','care','referral?sample=1','dashboard','medicines','pharmacies','assistant']){await page.goto('/#/'+route);await ready(page);sceneNames.add(await page.locator('.page-care-scene').getAttribute('data-care-scene'));}
 expect(sceneNames.size).toBeGreaterThanOrEqual(7);
 expect(errors).toEqual([]);expect(external).toEqual([]);
});

test('cough attendance is independent of evaluation, duplicates and corrections are handled',async({page})=>{
 const id=await reference(page);await page.getByRole('link',{name:'Explore facility confirmation',exact:true}).click();await expect(page.locator('[data-confirm-attendance]')).toBeEnabled();await page.locator('[data-confirm-attendance]').click();await expect(page.locator('[data-confirm-attendance]')).toBeDisabled();await expect(page.locator('[data-verification-result]')).toContainText('Not recorded. Attendance alone does not establish evaluation.');
 await page.locator('[data-record-evaluation]').click();await expect(page.locator('[data-record-evaluation]')).toBeDisabled();
 const snapshot=await page.evaluate(async()=>{const c=await import('/core.js');return c.state();});expect(snapshot.events.filter(e=>e.type==='attendance_verified')).toHaveLength(1);expect(snapshot.events.filter(e=>e.type==='evaluation_started')).toHaveLength(1);
 await page.getByText('Correct an attendance entry',{exact:true}).click();await page.locator('[data-correct]').click();await page.locator('[data-confirm]').click();await expect(page.locator('[data-verification-result]')).toContainText('Not yet confirmed');
 await page.goto('/#/dashboard?cohort=session');await expect(page.locator('.workspace-metrics')).toContainText('Verified attendance');const metrics=await page.locator('.workspace-metrics strong').allTextContents();expect(metrics).toEqual(['1','0','0','1']);
});

test('blocked work visit replaces a referral within the same episode',async({page})=>{
 const first=await reference(page,{scenario:'blocked'});await page.getByRole('link',{name:'Return to My Care',exact:true}).click();await page.getByRole('link',{name:'Visit support',exact:true}).click();await page.locator('input[name="barrier"][value="work"]').check();await page.getByRole('button',{name:'Find the next step',exact:true}).click();await expect(page.getByRole('heading',{name:'First, check what has changed'})).toBeVisible();await page.getByRole('button',{name:'Continue planning the visit',exact:true}).click();await page.getByRole('link',{name:'Explore suitable support',exact:true}).click();await expect(page.locator('#evening')).toBeChecked();await expect(page.locator('[data-facility-list]')).toContainText('Evening Community Clinic');await page.locator('[data-select-facility]').first().click();await expect(page.locator('[data-reference-id]')).not.toHaveText(first);
 const s=await page.evaluate(async()=>{const c=await import('/core.js');return c.state();});expect(s.episodes).toHaveLength(1);expect(s.referrals).toHaveLength(2);expect(s.referrals[0].status).toBe('replaced');
});

test('fever, no match, urgent and AI unavailable examples retain their intended boundaries',async({page})=>{
 await reference(page,{pathway:'fever'});await page.goto('/#/care');await page.getByRole('button',{name:'I attended · report only',exact:true}).click();await expect(page.locator('.next-action')).toContainText('not yet confirmed');
 await journey(page,{scenario:'no-match'});await page.getByRole('button',{name:'Compare services',exact:true}).click();await expect(page.getByRole('heading',{name:'No suitable service found'})).toBeVisible();await expect(page.locator('[data-select-facility]')).toHaveCount(0);
 await journey(page,{scenario:'urgent'});await expect(page.getByRole('link',{name:'Open urgent help',exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Compare services',exact:true})).toHaveCount(0);
 await page.goto('/#/screen?source=self&pathway=cough&scenario=ai-unavailable');await page.locator('#demo-consent').check();await page.getByRole('button',{name:'Continue',exact:true}).click();await expect(page.locator('.notice')).toContainText('Guided questions remain available');
});

test('medicine pagination, URL filters and unknown service availability work',async({page})=>{
 await page.goto('/#/medicines');await expect(page.locator('.medicine-item')).toHaveCount(12);await expect(page.locator('[data-medicine-count]')).toContainText('103 results');await page.getByRole('button',{name:'Next',exact:true}).click();await expect(page).toHaveURL(/page=2/);await page.locator('#medicine-query').fill('does-not-exist');await expect(page.getByRole('heading',{name:'Nothing matches yet'})).toBeVisible();await page.getByRole('button',{name:'Clear filters',exact:true}).click();await expect(page.locator('.medicine-item')).toHaveCount(12);
 await page.goto('/#/facilities?availability=all');await expect(page.locator('[data-select-facility="sample-north"]')).toBeDisabled();await page.locator('[data-compare]').nth(0).check();await page.locator('[data-compare]').nth(1).check();await expect(page.locator('#compare-panel table')).toBeVisible();
});

test('shared sessions never enter the saved patient copy; deletion needs confirmation',async({page})=>{
 await reference(page);await page.getByRole('link',{name:'Return to My Care',exact:true}).click();await page.locator('[data-save-device]').check();
 await reference(page,{source:'pharmacy',scenario:'no-phone'});await page.getByRole('link',{name:'Return to My Care',exact:true}).click();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('abhash.saved.v2')).episodes.some(e=>e.source==='pharmacy'))).toBeFalsy();await expect(page.locator('[data-save-device]')).toHaveCount(0);
 await page.locator('[data-clear-episode]').click();await expect(page.locator('dialog')).toBeVisible();await page.getByRole('button',{name:'Keep it',exact:true}).click();await expect(page.locator('.next-action')).toBeVisible();await page.locator('[data-clear-episode]').click();await page.locator('[data-confirm]').click();await expect(page.locator('dialog')).toHaveCount(0);
});

test('directory edits change eligibility and invalid hours are rejected',async({page})=>{
 await page.goto('/#/dashboard?tab=directory');await page.locator('#directory-form select[name="availability"]').selectOption('unavailable');await page.locator('#directory-form input[name="start"]').fill('20');await page.locator('#directory-form input[name="end"]').fill('10');await page.getByRole('button',{name:'Save changes on this device',exact:true}).click();await expect(page.locator('[data-directory-status]')).toContainText('end hour later');await page.locator('#directory-form input[name="start"]').fill('9');await page.locator('#directory-form input[name="end"]').fill('16');await page.getByRole('button',{name:'Save changes on this device',exact:true}).click();await page.goto('/#/facilities');await ready(page);await expect(page.locator('[data-select-facility="sample-river"]')).toHaveCount(0);
});

test('accessibility checks cover main templates, keyboard dialogs and reduced motion',async({page})=>{
 test.setTimeout(90000);
 for(const route of ['','screen?source=self&pathway=cough','facilities','medicines','care','assistant','verify','dashboard?tab=directory','referral?sample=1']){await page.goto('/#/'+route);await ready(page);const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(a.violations,route+' '+a.violations.map(v=>v.id).join(',')).toEqual([]);}
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await ready(page);expect(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');await page.keyboard.press('Tab');await expect(page.locator('.skip-link')).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('main')).toBeFocused();
});

test('Bangla default, explicit language choice survives reload, printing is privacy aware',async({browser})=>{
 const context=await browser.newContext();const page=await context.newPage();await page.goto('http://127.0.0.1:4173/');await expect(page.locator('html')).toHaveAttribute('lang','bn');await page.locator('[data-language="en"]').click();await expect(page.locator('html')).toHaveAttribute('lang','en');await page.reload();await expect(page.locator('html')).toHaveAttribute('lang','en');await page.goto('http://127.0.0.1:4173/#/referral?sample=1');await page.emulateMedia({media:'print'});await expect(page.locator('#shell-header')).toBeHidden();await expect(page.locator('.print-concern')).toBeHidden();await expect(page.locator('.reference-qr img')).toBeVisible();await context.close();
});

test('storage refusal, unsafe sample text and incorrect receiving facilities fail safely',async({page})=>{
 await page.addInitScript(()=>{for(const key of ['localStorage','sessionStorage'])Object.defineProperty(window,key,{value:{getItem(){throw new Error('blocked');},setItem(){throw new Error('blocked');},removeItem(){throw new Error('blocked');}},configurable:true});});
 await page.goto('/#/');await ready(page);await expect(page.locator('html')).toHaveAttribute('lang','bn');await page.locator('[data-language="en"]').click();await page.goto('/#/referral?sample=1');await ready(page);await page.getByRole('link',{name:'Explore facility confirmation',exact:true}).click();await page.locator('#staff-facility').selectOption('sample-evening');await page.getByRole('button',{name:'Find referral',exact:true}).click();await expect(page.locator('[data-verification-error]')).toContainText('another facility');await expect(page.locator('[data-confirm-attendance]')).toHaveCount(0);
 await page.goto('/#/assistant');await page.locator('#chat-question').fill('<img src=x onerror=alert(1)>');await page.getByRole('button',{name:'Add note',exact:true}).click();await expect(page.locator('.chat-messages img')).toHaveCount(0);await expect(page.locator('.chat-messages')).toContainText('<img src=x onerror=alert(1)>');
});

test('unavailable service after arrival preserves attendance through replacement, and cancellation is explicit',async({page})=>{
 await reference(page,{scenario:'unavailable'});await page.getByRole('link',{name:'Explore facility confirmation',exact:true}).click();await page.locator('[data-confirm-attendance]').click();await page.locator('[data-unavailable]').click();await expect(page.locator('[data-record-evaluation]')).toBeDisabled();await page.getByRole('link',{name:'View patient timeline',exact:true}).click();await page.getByRole('link',{name:'Find another suitable service',exact:true}).click();await page.getByRole('button',{name:'Continue planning the visit',exact:true}).click();await page.getByRole('link',{name:'Explore suitable support',exact:true}).click();await page.locator('[data-select-facility]').first().click();
 const s=await page.evaluate(async()=>{const c=await import('/core.js');return {episodes:c.state().episodes.length,verified:c.hasVerifiedAttendance(c.episode()),refs:c.state().referrals.length};});expect(s).toEqual({episodes:1,verified:true,refs:2});
 await page.locator('[data-cancel-reference]').click();await page.locator('[data-confirm]').click();await expect(page.getByRole('link',{name:'Choose another service',exact:true})).toBeVisible();
});

test('illustrated neighbourhood links remain keyboard accessible and decorative scenes load locally',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');await ready(page);
 const neighbourhood=page.locator('.care-neighbourhood');
 await expect(neighbourhood.getByRole('link')).toHaveCount(3);
 for(const selector of ['.home-hero-scene img','.neighbourhood-people img']){
  const picture=page.locator(selector);await picture.scrollIntoViewIfNeeded();await expect(picture).toBeVisible();await expect.poll(()=>picture.evaluate(img=>img.complete&&img.naturalWidth>0)).toBeTruthy();await expect(picture).toHaveAttribute('alt','');
 }
 const assistance=neighbourhood.getByRole('link',{name:'A helping hand'});await assistance.focus();await page.keyboard.press('Enter');await expect(page).toHaveURL(/#\/pharmacies$/);await ready(page);await expect(page.locator('.page-care-scene')).toBeVisible();
 await page.goto('/#/referral?sample=1');await ready(page);await page.emulateMedia({media:'print'});await expect(page.locator('.page-care-scene')).toBeHidden();await expect(page.locator('.reference-qr img')).toBeVisible();
});

test('eight distinct licensed SVG scenes use the site palette and contain no executable elements',async({page,request})=>{
 const names=['doctors','online-doctor','medical-prescription','medicine','hospital-patient','medical-care','pharmacist','health-professional-team'];
 const bodies=new Set();
 for(const name of names){const response=await request.get('/assets/illustrations/'+name+'.svg');expect(response.ok()).toBeTruthy();const svg=await response.text();bodies.add(svg);expect(svg).toContain('Storyset / Freepik');expect(svg).toMatch(/#173d8f|#147d68/);expect(svg).not.toMatch(/#ba68c8|<script|<foreignObject|\son\w+=/i);}
 expect(bodies.size).toBe(8);await page.goto('/#/help?topic=about');await ready(page);await expect(page.locator('a[href*="storyset"],a[href*="paper-fibers"],a[href*="lucide.dev"]')).toHaveCount(0);await page.goto('/');await ready(page);
 await page.locator('[data-story="1"]').click();await expect(page.locator('.story-care-scene')).toHaveAttribute('data-care-scene','doctors');await page.locator('[data-story="2"]').click();await expect(page.locator('.story-care-scene')).toHaveAttribute('data-care-scene','medical-prescription');
});

test('teal cover previews respond to concern choice and keyboard selection in both languages',async({page})=>{
 for(const lang of ['en','bn']){
  await page.addInitScript(value=>localStorage.setItem('abhash.language',value),lang);await page.goto('/');await ready(page);
  await page.locator('[data-home-path="fever"]').click();await expect(page.locator('#home-start')).toHaveAttribute('href','#/screen?source=self&pathway=fever');await expect(page.locator('.home-hero-scene')).toHaveAttribute('data-care-scene','medical-care');
  const find=page.locator('[data-cover-step="1"]');await find.focus();await page.keyboard.press('Enter');await expect(find).toHaveAttribute('aria-pressed','true');await expect(page.locator('.home-hero-scene')).toHaveAttribute('data-care-scene','doctors');await expect(page.locator('[data-cover-link]')).toHaveAttribute('href','#/facilities?pathway=fever');await page.locator('[data-cover-link]').click();await ready(page);await expect(page.locator('#service-pathway')).toHaveValue('fever');
  await page.goto('/');await ready(page);await page.locator('[data-cover-step="2"]').click();await expect(page.locator('.home-hero-scene')).toHaveAttribute('data-care-scene','medical-prescription');await expect(page.locator('[data-cover-link]')).toHaveAttribute('href','#/care');
 }
});

test('public entry points use personal records, honest empty metrics and the About page',async({page})=>{
 await page.goto('/');await ready(page);
 await expect(page.locator('a[href*="sample="]')).toHaveCount(0);
 await page.locator('[data-cover-step="2"]').click();await page.locator('[data-cover-link]').click();await ready(page);
 await expect(page).toHaveURL(/#\/care$/);
 expect(await page.evaluate(async()=>{const c=await import('/core.js');return c.state().episodes.length;})).toBe(0);
 await page.goto('/#/screen?pathway=cough');await ready(page);await expect(page.locator('#scenario,[data-fill]')).toHaveCount(0);
 await page.goto('/#/dashboard');await ready(page);await expect(page.locator('.workspace-metrics strong')).toHaveText(['0','0','0','0']);await expect(page.locator('[data-cohort="sample"]')).toHaveCount(0);
 await page.goto('/#/community');await ready(page);await expect(page.locator('.bar-row strong')).toHaveText(['0 (0%)','0 (0%)','0 (0%)','0 (0%)','0 (0%)','0 (0%)']);
 await page.locator('input[name="barrier"][value="0"]').check();await page.locator('#community-form button').click();await expect(page.locator('.bar-row strong').first()).toHaveText('1 (100%)');await expect(page.locator('.bar-row strong').nth(1)).toHaveText('0 (0%)');
 await page.locator('#shell-footer').getByRole('link',{name:'About Abhash',exact:true}).click();await ready(page);await expect(page.locator('#about')).toBeInViewport();await expect(page.locator('#credits')).toHaveCount(0);
});

test('legacy seeded votes migrate without removing the saved local response',async({page})=>{
 await page.addInitScript(()=>sessionStorage.setItem('abhash.demo.v2',JSON.stringify({version:2,episodes:[],referrals:[],events:[],active:null,consent:false,votes:[12,11,6,4,7,9],voted:true,directory:{},directoryHistory:[]})));
 await page.goto('/#/community');await ready(page);await expect(page.locator('.bar-row strong')).toHaveText(['0 (0%)','1 (100%)','0 (0%)','0 (0%)','0 (0%)','0 (0%)']);await expect(page.locator('#community-form button')).toBeDisabled();
});

test('Telegram entry explains pending access and returns to the web journey in both languages',async({page})=>{
 for(const lang of ['en','bn']){
  await page.addInitScript(v=>localStorage.setItem('abhash.language',v),lang);
  await page.goto('/');await ready(page);
  const entry=page.locator('.cover-telegram [data-telegram-bot]');
  await expect(entry).toHaveAttribute('href','#/help?topic=telegram');
  await expect(page.locator('#telegram-access-note')).toContainText(lang==='en'?'Coming soon':'শিগগিরই আসছে');
  await entry.focus();await page.keyboard.press('Enter');await ready(page);
  await expect(page.locator('#telegram')).toBeInViewport();
  await page.locator('#telegram a').click();await ready(page);await expect(page).toHaveURL(/#\/screen\?source=self$/);
 }
});

test('configured Telegram links use the official destination without exposing browser records',async({page})=>{
 await page.route('**/site-config.js',async route=>{const response=await route.fetch();const source=await response.text();await route.fulfill({response,body:source.replace("telegramBotUrl=''","telegramBotUrl='https://t.me/abhash_test_bot'")});});
 await page.goto('/');await ready(page);
 const entry=page.locator('.cover-telegram [data-telegram-bot]');
 await expect(entry).toHaveAttribute('href','https://t.me/abhash_test_bot');await expect(entry).toHaveAttribute('target','_blank');await expect(entry).toHaveAttribute('rel','noopener noreferrer');await expect(page.locator('#telegram-access-note')).not.toContainText('Coming soon');
 await page.goto('/#/help?topic=telegram');await ready(page);await expect(page.locator('#telegram [data-telegram-bot]')).toHaveAttribute('href','https://t.me/abhash_test_bot');
 const urls=await page.evaluate(async()=>{const {getTelegramBotUrl}=await import('/site-config.js');return ['https://t.me/abhash_test_bot','https://t.me/a_bot','https://t.me/AbhashCareBot/','https://example.org/abhash_test_bot','https://t.me.evil.org/abhash_test_bot','javascript:alert(1)','http://t.me/abhash_test_bot','https://user:pass@t.me/abhash_test_bot','https://t.me/abhash_test_bot?patient=123','https://t.me/abhash_test_bot#care','https://t.me/not_a_service','https://t.me:443/abhash_test_bot',''].map(value=>getTelegramBotUrl(value));});
 expect(urls).toEqual(['https://t.me/abhash_test_bot','https://t.me/a_bot','https://t.me/AbhashCareBot/','','','','','','','','','https://t.me/abhash_test_bot','']);
});
