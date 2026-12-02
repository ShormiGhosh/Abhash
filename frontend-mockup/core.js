// Shared browser utilities. Views are same-origin static HTML assets.
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export let language = 'en';
const views = new Map();

export async function loadView(group, name = group) {
  if (!views.has(group)) {
    views.set(group, fetch(`./views/${group}.html`).then(response => {
      if (!response.ok) throw new Error(`Could not open ${group} view.`);
      return response.text();
    }).then(html => {
      const container = document.createElement('div');
      container.innerHTML = html;
      return container;
    }));
  }
  return (await views.get(group)).querySelector(`template[id="${name}"]`).content.cloneNode(true);
}

export function localize(root = document) {
  $$('[data-en][data-bn]', root).forEach(node => { node.textContent = node.dataset[language]; });
  for (const attribute of ['placeholder', 'aria-label', 'title', 'alt']) {
    const key = attribute.replace(/(^|-)(\w)/g, (_, dash, letter) => letter.toUpperCase());
    $$(`[data-en-${attribute}][data-bn-${attribute}]`, root).forEach(node => {
      node.setAttribute(attribute, node.dataset[language + key]);
    });
  }
  $$('[data-localized-lang]', root).forEach(node => node.lang = language);
  $$('.language-option', root).forEach((button, index) => button.setAttribute('aria-pressed', String(index === (language === 'en' ? 0 : 1))));
}
export function setLanguage(value) {
  language = value;
  document.documentElement.lang = value;
  localize();
  document.dispatchEvent(new Event('languagechange'));
}
export function copy(node, en, bn = en) {
  if (!node) return;
  node.dataset.en = en;
  node.dataset.bn = bn;
  node.textContent = language === 'en' ? en : bn;
}
export function paragraph(parent, en, bn, className = '', role = 'status') {
  let node = $(`:scope > p[data-notice="${className || 'default'}"]`, parent);
  if (!node) {
    node = document.createElement('p'); node.className = className;
    node.dataset.notice = className || 'default'; node.setAttribute('role', role); parent.append(node);
  }
  copy(node, en, bn);
  return node;
}
export function on(root, selector, type, callback) {
  $$(selector, root).forEach(node => node.addEventListener(type, event => callback(event, node)));
}
export const navigate = path => { location.hash = path; };
export function locationView() {
  return new URL(location.hash.slice(1) || '/', location.origin);
}
export function choiceStyles(root) {
  $$('input[type="radio"]', root).forEach(input => {
    const label = input.closest('label');
    if (label?.classList.contains('choice-card')) label.classList.toggle('choice-card-selected', input.checked);
    if (label?.classList.contains('community-choice')) label.classList.toggle('is-selected', input.checked);
  });
}

const key = 'abhash.frontend.preview';
let memory;
function initialState() {
  return {version:1, care:[], active:null, community:[12,10,6,4,7,9], actions:[], referrals:[{
    id:'ABHASH-REF-10001', token:'11111111-1111-4111-8111-111111111111', status:'PENDING', concern:0,
    centre:'NTP-KHL-KMCH', pharmacy:'DEMO-KHL-RAHMAN', careId:null,
  }]};
}
function validState(value) {
  return value?.version === 1 && Array.isArray(value.care) && Array.isArray(value.referrals)
    && Array.isArray(value.community) && value.community.length === 6 && Array.isArray(value.actions);
}
export function state() {
  if (memory) return memory;
  try { const value = JSON.parse(localStorage.getItem(key)); if (validState(value)) memory = value; } catch { /* Memory fallback. */ }
  memory ||= initialState();
  try {
    const shared = JSON.parse(sessionStorage.getItem(key + '.shared') || '[]');
    if (Array.isArray(shared)) memory.care.push(...shared.filter(item => item.source === 'pharmacy' && !memory.care.some(saved => saved.id === item.id)));
    const active = sessionStorage.getItem(key + '.active');
    if (active) memory.active = active;
  } catch { /* Shared-device previews can still run in memory. */ }
  return memory;
}
export function persist() {
  const current = state();
  try {
    sessionStorage.setItem(key + '.shared', JSON.stringify(current.care.filter(item => item.source === 'pharmacy')));
    if (current.active) sessionStorage.setItem(key + '.active', current.active); else sessionStorage.removeItem(key + '.active');
  } catch { /* The current tab remains usable. */ }
  try {
    const care = current.care.filter(item => item.source !== 'pharmacy');
    localStorage.setItem(key, JSON.stringify({...current, care, active:care.some(item => item.id === current.active) ? current.active : null}));
  } catch { /* The current tab remains usable. */ }
}
export function activeCare(id) {
  return state().care.find(item => item.id === (id || state().active));
}
export function addReferral(care) {
  let referral = state().referrals.find(item => item.careId === care.id);
  if (!referral) {
    referral = {id:`ABHASH-REF-${10001 + state().referrals.length}`, token:crypto.randomUUID(),
      status:'PENDING', concern:care.concern, centre:care.centre, pharmacy:care.pharmacy, careId:care.id};
    state().referrals.push(referral);
  }
  care.referral = referral.id;
  persist();
  return referral;
}
export const referralFor = care => state().referrals.find(item => item.id === care?.referral);

// Fill public reference slots without putting submitted input into HTML.
export function fillReferences(root, care, referral = referralFor(care)) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const replace = text => text.replace(/\{\{careId\}\}/g, care?.id || '')
    .replace(/\{\{referralId\}\}/g, referral?.id || '')
    .replace(/\{\{token\}\}/g, referral?.token || '');
  while (walker.nextNode()) walker.currentNode.textContent = replace(walker.currentNode.textContent);
  $$('*', root).forEach(node => {
    [...node.attributes].forEach(attribute => {
      if (attribute.value.includes('{{')) node.setAttribute(attribute.name, replace(attribute.value));
    });
  });
}
