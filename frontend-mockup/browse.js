import { $, $$, copy, on, paragraph, persist, state, navigate } from './core.js';
import { content } from './content.js';
import { fillPharmacy, mapControls } from './places.js';
import { refreshQR } from './care.js';

const digits = value => String(value).replace(/\d/g, n => '০১২৩৪৫৬৭৮৯'[n]);
export function medicines(root) {
  const cards = $$('.medicine-card',root), query = $('#medicine-query',root), category = $('#medicine-category',root);
  const grid = $('.medicine-grid',root);
  const empty = document.createElement('section'); empty.className = 'clay-card'; empty.hidden = true;
  const message = document.createElement('p'); copy(message,'No medicine matches this search. Try a generic name.','এই অনুসন্ধানে কোনো ওষুধ পাওয়া যায়নি। জেনেরিক নাম দিয়ে আবার চেষ্টা করুন।'); empty.append(message); grid.after(empty);
  function filter() {
    const term = query.value.trim().toLocaleLowerCase(); let count = 0;
    cards.forEach(card => {
      const keywords = $$('[data-en]',card).flatMap(node => [node.dataset.en,node.dataset.bn]).join(' ').toLocaleLowerCase();
      const label = $('.status-pill [data-en]',card)?.dataset.en;
      card.hidden = !(keywords.includes(term) && (category.value === 'ALL' || label === category.value));
      if (!card.hidden) count++;
    });
    copy($('.medicine-result-count',root), `${count} results`, `${digits(count)}টি ফল`);
    grid.hidden = count === 0; empty.hidden = count > 0;
  }
  query.addEventListener('input',filter); category.addEventListener('change',filter); filter();
}

export function community(root) {
  const form = $('.feedback-card form',root), button = $('.community-submit',root);
  function totals() {
    const counts = state().community, total = counts.reduce((sum,value) => sum + value,0);
    copy($('.support-card > strong',root), new Intl.NumberFormat('en-BD').format(total),new Intl.NumberFormat('bn-BD').format(total));
    $$('.community-result',root).forEach((row,index) => {
      const percentage = Math.round(counts[index] / total * 100);
      copy($('strong',row), `${percentage}%`, `${digits(percentage)}%`);
      const bar = $('.community-result-bar',row); bar.setAttribute('aria-valuenow',percentage); $('span',bar).style.width = `${percentage}%`;
    });
  }
  form.addEventListener('change',() => { button.disabled = !$('input:checked',form); $$('.community-choice',form).forEach(label => label.classList.toggle('is-selected',$('input',label).checked)); });
  form.addEventListener('submit',event => {
    event.preventDefault(); const inputs = $$('input',form), index = inputs.findIndex(input => input.checked); if (index < 0 || button.disabled) return;
    state().community[index]++; persist(); totals(); $('fieldset',form).disabled = true; button.disabled = true;
    copy($('[data-en]',button),'Feedback received','মতামত গ্রহণ করা হয়েছে');
    paragraph($('.feedback-card',root),'Thank you. Your anonymous response has been added to the totals.','ধন্যবাদ। আপনার নামবিহীন উত্তরটি মোট ফলাফলে যোগ হয়েছে।','community-success');
  });
  totals();
}

export function account(root) {
  const form = $('.account-form',root);
  form.addEventListener('submit',event => {
    event.preventDefault(); form.reset();
    paragraph($('.account-auth-card',root),'Preview complete. No account was created and no credentials were saved or sent.','নমুনা দেখা হয়েছে। কোনো অ্যাকাউন্ট তৈরি হয়নি, তথ্য সংরক্ষণ বা পাঠানো হয়নি।');
  });
}

export function pharmacyWorkspace(root, url) {
  const select = $('#pharmacy-dashboard-select',root), requested = url.searchParams.get('pharmacy');
  if (content.pharmacies.some(shop => shop.id === requested)) select.value = requested;
  function totals() {
    const id = select.value, visits = state().care.filter(item => item.pharmacy === id), referrals = state().referrals.filter(item => item.pharmacy === id), done = referrals.filter(item => item.status === 'COMPLETED').length;
    fillPharmacy($('.pharmacy-qr-card',root),id);
    $('[data-pharmacy-dashboard]',root).dataset.pharmacyDashboard = id;
    const title = $('.pharmacy-dashboard-identity h2',root);
    const shop = content.pharmacies.find(item => item.id === id); if (title) copy(title,shop.name.en,shop.name.bn);
    const metrics = $$('.metrics-grid .metric-value',root);
    const values = [16 + visits.length,8 + referrals.length,5 + done,`${((5+done)/(8+referrals.length)*100).toFixed(1)}%`];
    values.forEach((value,index) => { if (metrics[index]) copy(metrics[index],String(value),digits(value)); });
    const credits = [(16 + visits.length) * 5,(8 + referrals.length) * 10,(5 + done) * 25,0];
    $$('.reward-event-list strong',root).forEach((node,index) => { node.textContent = credits[index]; });
    $('.earnings',root).textContent = `৳ ${credits.reduce((sum,value) => sum + value,0).toFixed(2)}`;
    refreshQR(root);
  }
  select.addEventListener('change',() => navigate(`/pharmacy?pharmacy=${select.value}`));
  on(root,'.pharmacy-dashboard-toolbar button','click',totals); totals();
}

export function dashboard(root) {
  const signalCards = $$('.syndrome-signal-item',root), filterButtons = $$('.pathway-filter button',root);
  filterButtons.forEach((button,index) => button.addEventListener('click',() => {
    filterButtons.forEach((item,itemIndex) => { item.classList.toggle('button-primary',index === itemIndex); item.classList.toggle('button-quiet',index !== itemIndex); });
    signalCards.forEach((card,cardIndex) => { card.hidden = index !== 0 && index !== cardIndex+1; });
  }));
  signalCards.forEach((card,index) => {
    $$('button',card).forEach((button,actionIndex) => button.addEventListener('click',() => {
      state().actions.unshift({concern:index,kind:actionIndex === 1 ? 'ARRANGE_OUTREACH' : index === 2 ? 'CHECK_WATER_SAFETY' : 'REVIEW_SIGNAL'}); persist();
      paragraph($('.syndrome-signal-card',root),'Public-health action recorded.','জনস্বাস্থ্য পদক্ষেপ নথিভুক্ত হয়েছে।'); recentActions();
    }));
  });
  function recentActions() {
    $('.recent-action-list',root)?.remove(); if (!state().actions.length) return;
    const list = document.createElement('div'); list.className = 'recent-action-list';
    const heading = document.createElement('h3'); copy(heading,'Recent recorded actions','সাম্প্রতিক নথিভুক্ত পদক্ষেপ'); list.append(heading);
    state().actions.slice(0,5).forEach(action => { const row = document.createElement('p'), concern = content.pathways[action.concern].label, area = content.areas[action.concern].label; copy(row,`${concern.en} · ${area.en} · ${action.kind}`,`${concern.bn} · ${area.bn} · ${action.kind}`); list.append(row); }); $('.syndrome-signal-card',root).append(list);
  }
  function totals() {
    const completed = state().referrals.filter(item => item.status === 'COMPLETED').length;
    const counts = [120 + state().care.length,72 + state().care.filter(item => item.source === 'self').length,48 + state().care.filter(item => item.source === 'pharmacy').length,42 + state().referrals.length,28 + completed];
    $$('.metrics-grid-six .metric-value',root).forEach((node,index) => {
      const value = index === 5 ? `${(counts[4]/counts[3]*100).toFixed(1)}%` : String(counts[index]); copy(node,value,digits(value));
    });
    $$('.funnel-stage',root).forEach((stage,index) => {
      const count = counts[[0,3,4][index]]; copy($('strong',stage),String(count),digits(count)); $('.funnel-track span',stage).style.width = `${count/counts[0]*100}%`;
    }); recentActions();
  }
  on(root,'.government-dashboard-toolbar button','click',totals); totals();
  const areaButtons = $$('.hotspot-area-button',root), panel = $('.selected-area-panel',root);
  areaButtons.forEach((button,index) => button.addEventListener('click',() => {
    areaButtons.forEach(item => { item.setAttribute('aria-pressed',String(item === button)); item.classList.toggle('is-selected',item === button); });
    copy($('h3',panel),content.areas[index].label.en,content.areas[index].label.bn);
    const values = [[30,12,12,8],[20,8,8,5],[15,5,5,3],[25,8,8,5],[10,3,3,2],[8,3,3,2],[7,2,2,2],[5,2,2,1]][index];
    $$('.area-activity-metrics dd',panel).forEach((node,i) => copy(node,String(values[i]),digits(values[i])));
    const level = index < 4 ? 'red' : index < 6 ? 'watch' : 'normal'; panel.className = `selected-area-panel hotspot-${level}`;
    const pill = $('.status-pill',panel); pill.className = `status-pill status-${index < 4 ? 'risk' : index < 6 ? 'warning' : 'success'}`;
    copy($('[data-en]',pill),index < 4 ? 'Red warning' : index < 6 ? 'Watch' : 'Normal',index < 4 ? 'লাল সতর্কতা' : index < 6 ? 'নজরে রাখুন' : 'স্বাভাবিক'); $('.red-area-actions',panel).hidden = index >= 4;
  })); mapControls(root);
}
