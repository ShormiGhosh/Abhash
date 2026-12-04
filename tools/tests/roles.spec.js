import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async({page})=>{await page.addInitScript(()=>localStorage.setItem('abhash.language','en'));});
const ready=async page=>{await expect(page.locator('body')).toHaveAttribute('data-rendering','false');await expect(page.locator('main h1')).toBeVisible();await expect(page.getByRole('heading',{name:'This page could not open'})).toHaveCount(0);};

test('four header roles open distinct home pages and scoped navigation in both languages',async({page})=>{
 for(const lang of ['en','bn']){
  await page.addInitScript(v=>localStorage.setItem('abhash.language',v),lang);await page.goto('/');await ready(page);
  for(const [role,name] of [['pharmacist','pharmacist'],['staff','staff'],['government','government'],['patient','home']]){
   await page.locator(`[data-role="${role}"]`).click();await ready(page);await expect(page.locator('body')).toHaveAttribute('data-page',name);await expect(page.locator(`.role-switcher [data-role="${role}"]`)).toHaveAttribute('aria-current','page');await expect(page.locator('.role-switcher [aria-current=page]')).toHaveCount(1);await expect(page.locator('.judge-journey')).toBeVisible();
   if(role==='government')await expect(page.locator('#primary-navigation a[href^="#/care"]')).toHaveCount(0);
  }
 }
});

test('patient and pharmacist walkthroughs start real consented flows without pre-filling answers',async({page})=>{
 await page.goto('/');await ready(page);await page.locator('[data-start-tour="patient"]').click();await ready(page);await expect(page.locator('#demo-consent')).not.toBeChecked();await expect(page.locator('.walkthrough-bar')).toBeVisible();await page.locator('[data-exit-tour]').click();await expect(page.locator('.walkthrough-bar')).toHaveCount(0);
 await page.goto('/#/pharmacist');await ready(page);await page.locator('[data-start-tour="pharmacist"]').click();await ready(page);await expect(page).toHaveURL(/source=pharmacy/);await expect(page.locator('.role-switcher [data-role=pharmacist]')).toHaveAttribute('aria-current','page');await expect(page.locator('#demo-consent')).not.toBeChecked();
});

test('seed QR produces scoped lookup, separate attendance/evaluation and a correction history',async({page})=>{
 await page.goto('/#/staff');await ready(page);
 const pending=page.waitForEvent('download');await page.locator('[data-download-seed]').click();const downloaded=await pending;expect(downloaded.suggestedFilename()).toBe('abhash-staff-seed-qr.png');expect(await downloaded.path()).toBeTruthy();
 await page.getByRole('link',{name:'Use the seed QR',exact:true}).click();await ready(page);await expect(page.locator('[data-verification-result]')).toContainText('Riverbank Care Centre');
 await expect(page.locator('[data-seed-record]')).toContainText('Seeded walkthrough record');
 await page.locator('[data-confirm-attendance]').click();await expect(page.locator('[data-confirm-attendance]')).toBeDisabled();await expect(page.locator('[data-record-evaluation]')).toBeEnabled();
 const snapshot=()=>page.evaluate(async()=>{const c=await import('/core.js');return c.state();});
 let s=await snapshot();expect(s.events.filter(e=>e.type==='attendance_verified')).toHaveLength(1);expect(s.events.filter(e=>e.type==='evaluation_started')).toHaveLength(0);
 await page.locator('[data-record-evaluation]').click();s=await snapshot();expect(s.events.filter(e=>e.type==='evaluation_started')).toHaveLength(1);
 await page.reload();await ready(page);s=await snapshot();expect(s.episodes.filter(e=>e.walkthroughOwner==='staff')).toHaveLength(1);expect(s.referrals).toHaveLength(1);await expect(page.locator('[data-confirm-attendance]')).toBeDisabled();
 await expect(page.locator('[data-seed-record]')).toBeVisible();
 await page.getByText('Correct an attendance entry',{exact:true}).click();await page.locator('[data-correct]').click();await page.locator('[data-confirm]').click();await expect(page.locator('[data-verification-result]')).toContainText('Not yet confirmed');
 s=await snapshot();expect(s.events.filter(e=>e.type==='confirmation_corrected')).toHaveLength(1);
 await page.locator('#staff-facility').selectOption('sample-evening');await page.locator('#verification-reference').fill('ABHASH-SEED-STAFF-01');await page.locator('#verification-form button').click();await expect(page.locator('[data-verification-error]')).toContainText('another facility');await expect(page.locator('[data-confirm-attendance]')).toHaveCount(0);
});

test('a scanned seed QR uses the same lookup without depending on a camera',async({page})=>{
 await page.addInitScript(()=>{window.BarcodeDetector=class{async detect(){return [{rawValue:'ABHASH-SEED-STAFF-01'}];}};});
 await page.goto('/#/staff');await ready(page);const pending=page.waitForEvent('download');await page.locator('[data-download-seed]').click();const file=await pending,path=await file.path();
 await page.goto('/#/verify');await ready(page);await page.locator('[data-scan-file]').setInputFiles(path);await expect(page.locator('[data-confirm-attendance]')).toBeVisible();await expect(page.locator('[data-verification-result]')).toContainText('Riverbank Care Centre');
});

test('government map and table respond to filters and keyboard selection',async({page})=>{
 await page.goto('/#/government');await ready(page);await expect(page.locator('[data-map-area]')).toHaveCount(8);await expect(page.locator('[data-area-details]')).toContainText('312');await expect(page.locator('[data-area-details]')).toContainText('26%');
 const khulna=page.locator('[data-map-area=khulna]');await khulna.focus();await page.keyboard.press('Enter');await expect(khulna).toHaveAttribute('aria-pressed','true');await expect(page.locator('[data-area-details] h2')).toHaveText('Khulna');await expect(page.locator('[data-area-details]')).toContainText('96');
 // On phones the readable division buttons replace the scaled SVG labels.
 await page.setViewportSize({width:390,height:844});
 const divisions=page.getByRole('group',{name:'Choose a division',exact:true});
 await divisions.getByRole('button',{name:'Dhaka',exact:true}).click();await expect(page.locator('[data-selected-summary]')).toContainText('312');await expect(page.locator('[data-map-area=dhaka]')).toHaveAttribute('aria-pressed','true');
 const khulnaButton=divisions.getByRole('button',{name:'Khulna',exact:true});await khulnaButton.focus();await page.keyboard.press('Space');await expect(khulnaButton).toHaveAttribute('aria-pressed','true');await expect(page.locator('[data-area-details] h2')).toHaveText('Khulna');await expect(khulna).toHaveAttribute('aria-pressed','true');
 await page.setViewportSize({width:1440,height:1000});
 await page.locator('#report-concern').selectOption('cough');await expect(page.locator('[data-area-details]')).toContainText('128');await expect(page.locator('[data-area-details]')).toContainText('20%');await page.locator('#report-metric').selectOption('count');await expect(page).toHaveURL(/metric=count/);
 await page.locator('[data-review-area]').click();await expect(page.locator('[data-review-area]')).toBeDisabled();await expect(page.locator('[data-review-status]')).toContainText('No alert has been sent');
 const data=await page.evaluate(async()=>{const c=await import('/core.js');return c.state();});expect(data.episodes).toHaveLength(0);
});

test('small concern groups and complementary totals are suppressed in the UI and exported report',async({page})=>{
 await page.goto('/#/government?concern=cough&period=7&area=sylhet');await ready(page);await expect(page.locator('[data-area-details]')).toContainText('Protected');await expect(page.locator('[data-total-concerns]')).toHaveText('Protected');await expect(page.locator('[data-area-details]')).not.toContainText('9%');
 const pending=page.waitForEvent('download');await page.locator('[data-export-report]').click();const file=await pending;const stream=await file.createReadStream();const chunks=[];for await(const chunk of stream)chunks.push(chunk);const csv=Buffer.concat(chunks).toString();expect(csv).toContain('Sylhet,7,cough,70,protected,protected');expect(csv).not.toContain('ABHASH-CARE');
 await page.locator('[data-map-area=sylhet]').focus();await expect(page.locator('[data-map-area=sylhet]')).toHaveAttribute('aria-label',/Small group protected/);
});

test('coverage and outcome views use their own denominators and remain grouped',async({page})=>{
 await page.goto('/#/government?tab=coverage&area=dhaka');await ready(page);await expect(page.locator('[data-area-details]')).toContainText('75%');await expect(page.locator('[data-area-details]')).toContainText('18');await expect(page.locator('.map-legend')).toContainText('Below 55%');
 await page.locator('.page-tabs').getByRole('link',{name:'Care outcomes',exact:true}).click();await ready(page);const values=await page.locator('.outcome-columns strong').allTextContents();expect(values).toEqual(['1,475','896','179','400']);await expect(page.locator('.outcomes-report')).toContainText('61%');await expect(page.locator('main')).not.toContainText('ABHASH-CARE');
});

test('role homes and government views meet selected accessibility checks on phones',async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width:390,height:844});
 for(const route of ['pharmacist','staff','government','government?tab=coverage','government?tab=outcomes']){
  await page.goto('/#/'+route);await ready(page);await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route).toBeTruthy();const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(a.violations,route+' '+a.violations.map(v=>v.id).join(',')).toEqual([]);
 }
});

test('patient guide and care entry exclude another role’s active episode',async({page})=>{
 await page.goto('/#/verify?seed=arrival');await ready(page);await page.locator('[data-role=patient]').click();await ready(page);
 const emptyHrefs=await page.locator('.judge-stops a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));expect(emptyHrefs.every(href=>href==='#/screen?source=self&pathway=cough')).toBeTruthy();
 await page.goto('/#/care');await ready(page);await expect(page.locator('.next-action')).toHaveCount(0);await expect(page.locator('.episode-link')).toHaveCount(0);
 const own=await page.evaluate(async()=>{const c=await import('/core.js');const patient=c.createEpisode({source:'self'});const ref=c.issueReferral(patient,'sample-river');const assisted=c.createEpisode({source:'pharmacy',pharmacy:'DEMO-KHL-RAHMAN'});c.issueReferral(assisted,'sample-river');return {id:patient.id,token:ref.token};});
 await page.goto('/');await ready(page);await expect(page.locator('.judge-stops a').nth(2)).toHaveAttribute('href',`#/referral?token=${own.token}`);await page.locator('.judge-stops a').nth(2).click();await ready(page);await expect(page.locator('[data-role=patient]')).toHaveAttribute('aria-current','page');
 await page.goto('/#/care');await ready(page);await expect(page.locator('main')).toContainText(own.id);await expect(page.locator('[data-role=patient]')).toHaveAttribute('aria-current','page');
});

test('government opens on its map and selected summary, and guided steps stay active across tabs',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/#/government');await ready(page);await expect(page.locator('.report-filters')).not.toHaveAttribute('open','');
 const placement=await page.locator('.bangladesh-map').boundingBox();expect(placement.y).toBeLessThan(704);await expect(page.locator('[data-selected-summary]')).toBeInViewport();
 await page.locator('[data-show-journey]').click();await page.locator('[data-start-tour=government]').click();await ready(page);await expect(page.locator('.walkthrough-bar')).toHaveAttribute('data-guided-step','0');
 await page.locator('.walkthrough-bar .btn').click();await ready(page);await expect(page.locator('.walkthrough-bar')).toHaveAttribute('data-guided-step','1');await page.locator('.walkthrough-bar .btn').click();await ready(page);await expect(page.locator('.walkthrough-bar')).toHaveAttribute('data-guided-step','2');
 await page.locator('[data-exit-tour]').click();await expect(page.locator('.walkthrough-bar')).toHaveCount(0);
 await page.locator('.report-filters summary').click();await expect(page.locator('#report-period')).toBeVisible();
});
