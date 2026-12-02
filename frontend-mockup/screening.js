import { $, $$, loadView, localize, on, choiceStyles, state, persist, addReferral, fillReferences, navigate, copy } from './core.js';
import { content } from './content.js';
import { ranked, fillPlace, fillPharmacy } from './places.js';
import { audioPreview, releaseMedia } from './media.js';

// Deterministic UI branches only. Answers never leave the current screen.
function previewOutcome(concern, answers) {
  if (content.pathways[concern].urgent.some(name => answers[name] === 'yes')) return 'urgent';
  if (Number(answers['cough-days']) >= 14 || Object.values(answers).includes('yes')) return 'evaluation';
  return 'info';
}
export function screening(root, url) {
  const shop = url.searchParams.get('pharmacy');
  const source = url.searchParams.get('source') === 'pharmacy' ? 'pharmacy' : 'self';
  if (source === 'pharmacy') fillPharmacy(root, shop);
  let concern = 0, answers = {}, outcome = 'info', audio = 'skipped', saved;
  let turn = 0;
  function choices() {
    $$('.pathway-card', root).forEach((button, index) => button.addEventListener('click', () => {
      concern = index; answers = {}; stage('consent');
    }));
  }
  async function stage(name) {
    const revision = ++turn;
    const view = name === 'audio' ? 'audio' : name === 'result' ? `result-${outcome}-${concern}`
      : name === 'complete' ? `complete-${outcome}-${concern}` : `${name}-${concern}`;
    const fragment = await loadView('screen', view);
    if (revision !== turn || !root.isConnected) return;
    releaseMedia();
    const card = $('.screening-card', root);
    card.replaceWith(fragment);
    const current = $('.screening-card', root);
    fillPlace(current, {concern, centre:ranked(answers.area)[0].place.id, area:answers.area});
    localize(current);
    if (name === 'consent') {
      const buttons = $$('.form-actions button', current);
      buttons[0].addEventListener('click', async () => {
        const fragment = await loadView('screen');
        const next = $('.screening-card', fragment);
        current.replaceWith(next); localize(next); choices();
      });
      buttons[1].addEventListener('click', () => stage('questions'));
    }
    if (name === 'questions') {
      const form = $('form', current);
      if ($('#cough-days', form)) $('#cough-days', form).name = 'cough-days';
      $$('input', form).forEach(input => {
        if (input.type === 'radio') input.checked = answers[input.name] === input.value;
        else input.value = answers[input.name] || '';
      });
      function validate() {
        answers = Object.fromEntries(new FormData(form));
        const names = new Set($$('input[type=radio]', form).map(input => input.name));
        $('button[type=submit]', form).disabled = ![...names].every(name => answers[name]) || !form.checkValidity();
        choiceStyles(form);
      }
      form.addEventListener('input', validate); validate();
      $('.form-actions button[type=button]', form).addEventListener('click', () => stage('consent'));
      form.addEventListener('submit', event => {
        event.preventDefault(); validate(); if ($('button[type=submit]', form).disabled) return;
        outcome = previewOutcome(concern, answers); stage(concern === 0 ? 'audio' : 'result');
      });
    }
    if (name === 'audio') audioPreview(current, choice => { audio = choice; stage('result'); }, () => stage('questions'));
    if (name === 'result') $$('.form-actions button', current).forEach((button, index) => button.addEventListener('click', () => {
      saved = {id:`ABHASH-CARE-${crypto.randomUUID().slice(0,8).toUpperCase()}`, concern, outcome,
        area:answers.area, centre:ranked(answers.area)[0].place.id, source, ...(source === 'pharmacy' ? {pharmacy:shop} : {}), audio};
      state().care.push(saved); state().active = saved.id;
      if (index === 1 && outcome !== 'info') addReferral(saved);
      persist(); stage('complete');
    }));
    if (name === 'complete') {
      const referral = state().referrals.find(item => item.id === saved.referral);
      fillReferences(current, saved, referral);
      if (referral) {
        const link = $('a', current).cloneNode(true); link.href = `#/referral?token=${referral.token}`;
        copy($('[data-en]', link), 'View referral and QR', 'রেফারেল ও কিউআর দেখুন'); $('.button-row', current).prepend(link);
      }
      $('a[href*="/care"]', current).href = `#/care?patient=${saved.id}&source=${source}`;
      on(current, 'button', 'click', async () => {
        state().care = state().care.filter(item => item.id !== saved.id); state().active = null; persist();
        if (location.hash === '#/screen?source=self') location.hash = '#/screen?source=self&fresh=1'; else navigate('/screen?source=self');
      });
    }
  }
  choices();
}
