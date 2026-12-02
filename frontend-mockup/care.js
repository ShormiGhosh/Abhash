import { $, $$, loadView, localize, copy, paragraph, on, state, persist, activeCare, addReferral, referralFor, fillReferences, navigate } from './core.js';
import { content } from './content.js';
import { facility, area, ranked, fillPlace, mapControls, pharmacy } from './places.js';
import { qrImage } from './qr-code.js';
import { scanner } from './media.js';

const barrierActions = ['PLAN_SUITABLE_TIME','SHOW_ANOTHER_CENTRE','EXPLAIN_EVALUATION','PRIVACY_AND_SUPPORT','SEEK_TRANSPORT_SUPPORT','EXPLAIN_WHY_EVALUATION_MATTERS','HUMAN_SUPPORT'];
const statusLabels = {PENDING:['Pending','অপেক্ষমাণ'],FOLLOW_UP:['Follow-up needed','ফলো-আপ প্রয়োজন'],COMPLETED:['Completed','সম্পন্ন']};
function updateStatus(root, referral) {
  if (!referral) return;
  const [en, bn] = statusLabels[referral.status];
  const pill = $('.ticket-header .status-pill,.verification-result .card-heading-row .status-pill', root);
  if (pill) { pill.className = `status-pill status-${referral.status === 'COMPLETED' ? 'success' : referral.status === 'FOLLOW_UP' ? 'warning' : 'neutral'}`; copy($('[data-en]', pill), en, bn); }
  copy($('[data-summary="referral"] > strong', root), en, bn);
  const status = $$('.referral-detail-list dd', root).at(-1);
  copy(status, `${en} (${referral.status})`, `${bn} (${referral.status})`);
}

export function refreshQR(root = document) {
  $$('img[data-qr-value]', root).forEach(image => {
    const shop = image.closest('.pharmacy-qr-card')?.querySelector('code')?.textContent;
    const href = shop ? `#/screen?source=pharmacy&pharmacy=${encodeURIComponent(shop)}` : image.dataset.link;
    if (!href) return;
    const value = new URL(href, location.href).href;
    try { image.src = qrImage(value); image.dataset.qrValue = value; }
    catch { image.src = qrImage(image.dataset.reference || shop); image.dataset.qrValue = image.dataset.reference || shop; }
  });
}

export async function careView(url) {
  const record = activeCare(url.searchParams.get('patient'));
  if (!record) return loadView('care');
  const referral = referralFor(record);
  const prefix = referral?.status === 'COMPLETED' ? 'care-completed-' : referral ? 'care-pending-' : 'care-';
  const fragment = await loadView('care', `${prefix}${record.outcome}-${record.concern}`);
  fillReferences(fragment, record, referral); fillPlace(fragment, record); updateStatus(fragment, referral);
  if (record.source === 'pharmacy') {
    const shop = pharmacy(record.pharmacy);
    const pill = $('.care-identity-side .status-pill [data-en]',fragment);
    if (shop) copy(pill,`Pharmacy session — ${shop.name.en}`,`ফার্মেসি সেশন — ${shop.name.bn}`);
    copy($('.care-session-card h2',fragment),'Shared-device session','শেয়ার করা ডিভাইসের সেশন');
    copy($('.care-session-card > p',fragment),'When finished, clear the browser copy from the pharmacy device so the next person cannot see it.','কাজ শেষ হলে ফার্মেসির ডিভাইস থেকে ব্রাউজার কপিটি মুছে দিন, যাতে পরের ব্যক্তি তা দেখতে না পান।');
  }
  return fragment;
}

export function care(root, url) {
  const record = activeCare(url.searchParams.get('patient'));
  const lookup = $('.care-lookup-form', root);
  if (lookup) {
    lookup.addEventListener('submit', event => {
      event.preventDefault(); const value = $('input', lookup).value.trim().toUpperCase();
      const found = state().care.find(item => item.id === value || item.phone === value);
      if (found) { state().active = found.id; persist(); navigate(`/care?patient=${found.id}`); }
      else paragraph(lookup, 'No care information was found on this device. Check the ID or start a screening.', 'এই ডিভাইসে সেবার তথ্য পাওয়া যায়নি। আইডি দেখুন অথবা স্ক্রিনিং শুরু করুন।', 'care-form-error', 'alert');
    }); return;
  }
  if (!record) return;
  const referral = referralFor(record);
  const feedback = (en, bn) => paragraph($('.care-feedback-region', root), en, bn, 'care-feedback');
  function continueReferral() { const referral = addReferral(record); navigate(`/referral?token=${referral.token}`); }
  on(root, '[data-action="continue-referral"],.next-action-card > button', 'click', continueReferral);
  on(root, '[data-action="check-referral"]', 'click', () => {
    const status = referralFor(record)?.status;
    feedback(status ? `Current referral status: ${statusLabels[status][0]}.` : 'No referral has been created.', status ? `বর্তমান রেফারেল অবস্থা: ${statusLabels[status][1]}।` : 'এখনো রেফারেল তৈরি হয়নি।');
  });
  on(root, '[data-action="explain-next"]', 'click', () => feedback($('.next-action-card p', root).textContent, $('.next-action-card p [data-bn]', root)?.dataset.bn || 'পেশাদার স্বাস্থ্যকর্মীর পরামর্শ নিন।'));
  on(root, '[data-action="clear-care"]', 'click', () => {
    state().care = state().care.filter(item => item.id !== record.id); state().active = null; persist();
    navigate('/care?cleared=1');
  });
  const phoneForm = $('.care-phone-form', root);
  if (phoneForm) {
    $('input', phoneForm).value = record.phone || '';
    phoneForm.addEventListener('submit', event => {
      event.preventDefault(); const value = $('input', phoneForm).value.trim();
      if (!/^01\d{9}$/.test(value)) { paragraph(phoneForm, 'Enter an 11-digit sample mobile number starting with 01.', '০১ দিয়ে শুরু ১১ সংখ্যার নমুনা মোবাইল নম্বর লিখুন।', 'care-form-error', 'alert'); return; }
      record.phone = value; persist(); paragraph(phoneForm, 'Sample number saved in this browser.', 'নমুনা নম্বর এই ব্রাউজারে সংরক্ষিত হয়েছে।', 'helper-text');
    });
  }
  let centreVisible = false;
  async function showCentres() {
    centreVisible = !centreVisible;
    const button = $('[data-action="view-centre"]', root); button.setAttribute('aria-expanded', String(centreVisible)); button.classList.toggle('care-action-active', centreVisible);
    $('#care-centre-panel', root)?.remove(); if (!centreVisible) return;
    const fragment = await loadView('care', 'care-centres');
    if (!root.isConnected) return;
    const panel = $('#care-centre-panel', fragment);
    const places = ranked(record.area), chosen = facility(record.centre);
    copy($('.card-heading-row h2', panel), area(record.area).label.en, area(record.area).label.bn);
    function showSelected() {
      const selected = facility(record.centre);
      copy($('.selected-centre-details h3', panel), selected.name.en, selected.name.bn);
      const details = $$('.selected-centre-details dd', panel);
      [selected.area,selected.district,selected.services[record.concern]].forEach((label,index) => copy(details[index],label.en,label.bn));
      $$('.centre-rank-option', panel).forEach(button => button.classList.toggle('centre-rank-option-selected', button.dataset.centre === selected.id));
      $('#care-centre', panel).value = selected.id;
    }
    const rankList = $('.centre-rank-list', panel), rankTemplate = $('.centre-rank-option', panel).cloneNode(true);
    rankList.replaceChildren();
    places.slice(0,6).forEach(({place,km},index) => {
      const button = rankTemplate.cloneNode(true); button.dataset.rank = index + 1; button.dataset.centre = place.id; button.disabled = Boolean(referral); $('svg', button)?.remove();
      $('.centre-rank-number', button).textContent = index + 1; copy($('strong', button),place.name.en,place.name.bn); copy($('small', button),`${place.area.en} · about ~${km.toFixed(1)} km`,`${place.area.bn} · আনুমানিক ~${km.toFixed(1)} কিমি`);
      button.addEventListener('click', () => { record.centre = place.id; persist(); fillPlace(root,record); showSelected(); }); rankList.append(button);
    });
    const select = $('#care-centre', panel); select.replaceChildren(); select.disabled = Boolean(referral);
    places.forEach(({place,km}) => { const option = document.createElement('option'); option.value = place.id; copy(option,`${place.name.en} — ${place.area.en} (~${km.toFixed(1)} km)`,`${place.name.bn} — ${place.area.bn} (~${km.toFixed(1)} km)`); select.append(option); });
    select.value = chosen.id;
    select.addEventListener('change', () => { record.centre = select.value; persist(); fillPlace(root,record); showSelected(); });
    $$('.centre-map-route-controls button', panel).forEach(button => button.addEventListener('click', () => paragraph($('.centre-map-route-controls', panel), 'This is a static location preview. Use the directions link to open a map.', 'এটি স্থির অবস্থানের নমুনা। মানচিত্র খুলতে দিকনির্দেশনার লিংক ব্যবহার করুন।', 'centre-map-route-note')));
    const mapLink = $('a[target="_blank"]', panel);
    if (mapLink) { mapLink.href = `https://www.google.com/maps/search/?api=1&query=${chosen.latitude},${chosen.longitude}`; mapLink.rel = 'noreferrer'; }
    $('.care-actions-section', root).after(panel); showSelected(); mapControls(panel); localize(panel);
  }
  on(root, '[data-action="view-centre"]', 'click', showCentres);
  let barrierEditing = false;
  async function showFollowup() {
    if (!referral || referral.status === 'COMPLETED') return;
    referral.status = 'FOLLOW_UP'; persist(); updateStatus(root, referral);
    $('[data-followup-message]', root)?.remove();
    const fragment = await loadView('care', record.barrier && !barrierEditing ? 'care-followup-action' : 'care-followup');
    if (!root.isConnected) return;
    const panel = $('[data-followup-message]', fragment); fillReferences(panel,record,referral);
    const nextAction = record.barrier && !barrierEditing
      ? content.followUpActionCopy[barrierActions[Object.keys(content.followUpBarrierLabels).indexOf(record.barrier)]].title
      : {en:'Tell us what prevented your visit',bn:'যেতে না পারার কারণটি জানান'};
    copy($('[data-next-action]',root),nextAction.en,nextAction.bn);
    copy($('[data-summary="next-action"] strong',root),nextAction.en,nextAction.bn);
    const form = $('form',panel);
    if (form) {
      form.addEventListener('change', () => { $('button[type=submit]', form).disabled = !$('input:checked',form); });
      form.addEventListener('submit', event => { event.preventDefault(); const input = $('input:checked',form); if (!input) return; record.barrier = input.value; persist(); barrierEditing = false; showFollowup(); });
    } else {
      const index = Object.keys(content.followUpBarrierLabels).indexOf(record.barrier);
      const action = content.followUpActionCopy[barrierActions[index]];
      const label = content.followUpBarrierLabels[record.barrier];
      copy($('[data-followup-action] > strong', panel),label.en,label.bn); copy($('[data-followup-action] h3',panel),action.title.en,action.title.bn); copy($('[data-followup-action] p',panel),action.detail.en,action.detail.bn);
      on(panel,'button','click',() => { barrierEditing = true; showFollowup(); });
    }
    $('.care-layout',root).after(panel); localize(panel);
    copy($('[data-summary="followup"] strong',root),'Needed','প্রয়োজন');
  }
  on(root, '[data-action="simulate-24-hours"],[data-action="missed-visit"]', 'click', showFollowup);
  if (referral?.status === 'FOLLOW_UP') showFollowup();
}

export async function referralView(url) {
  const token = url.searchParams.get('token');
  const referral = state().referrals.find(item => token ? item.token === token : item.id === activeCare()?.referral);
  if (!referral) return loadView('referral','referral-empty');
  const fragment = await loadView('referral', referral.careId ? `referral-${referral.concern}` : 'referral');
  const record = activeCare(referral.careId);
  fillReferences(fragment,record,referral); fillPlace(fragment,referral); updateStatus(fragment,referral);
  const image = $('img[data-qr-value]',fragment);
  image.dataset.link = `#/referral?token=${referral.token}`; image.dataset.reference = referral.id;
  return fragment;
}

export function verification(root) {
  const form = $('.field-stack',root);
  async function lookup(value) {
    $('[data-verification-result]',root)?.remove(); $('.verify-error',root)?.remove();
    if ($('#tb-centre-staff-pin',form).value !== '1234') { paragraph(form,'The demo PIN is missing or incorrect. Use 1234.','নমুনা পিন দেওয়া হয়নি বা ভুল হয়েছে। 1234 ব্যবহার করুন।','verify-error','alert'); return; }
    const referral = state().referrals.find(item => item.id === value.trim().toUpperCase() || value.includes(item.token));
    if (!referral) { paragraph(form,'This referral was not found. Check the ID or QR and try again.','এই রেফারেলটি পাওয়া যায়নি। আইডি বা কিউআর আবার দেখুন।','verify-error','alert'); return; }
    const fragment = await loadView('verify', referral.status === 'COMPLETED' ? 'verification-completed' : 'verification-result');
    if (!root.isConnected) return;
    fillReferences(fragment,activeCare(referral.careId),referral); fillPlace(fragment,referral); updateStatus(fragment,referral);
    $('.page-content',root).append(fragment); localize(root);
    on(root,'[data-confirm-evaluation]','click',() => { referral.status = 'COMPLETED'; persist(); lookup(referral.id); });
  }
  form.addEventListener('submit',event => { event.preventDefault(); lookup($('#referral-id',form).value); });
  scanner(root, value => { $('#referral-id',form).value = value; lookup(value); });
}
