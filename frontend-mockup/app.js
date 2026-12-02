import { $, $$, loadView, localize, setLanguage, locationView } from './core.js';
import { pharmacy } from './places.js';
import { screening } from './screening.js';
import { careView, care, referralView, verification, refreshQR } from './care.js';
import { chat, releaseMedia } from './media.js';
import { medicines, community, account, pharmacyWorkspace, dashboard } from './browse.js';

const titles = {home:'Your next step in care',screen:'Screening',care:'My care',referral:'Referral',verify:'Verification',pharmacy:'Pharmacy workspace',pharmacies:'Pharmacy directory',dashboard:'Public health',assistant:'Care companion',medicines:'Medicine Corner',community:'Community',account:'Account'};
let revision = 0, drawer, previousFocus;
function closeDrawer() {
  if (!drawer) return;
  releaseMedia(drawer); drawer.remove(); drawer = null;
  $('.assistant-launch-button')?.setAttribute('aria-expanded','false'); previousFocus?.focus();
}
async function openDrawer() {
  if (drawer) { closeDrawer(); return; }
  const fragment = await loadView('shell','drawer');
  drawer = $('.assistant-overlay',fragment); previousFocus = document.activeElement;
  $('.assistant-launcher').prepend(drawer); chat(drawer); localize(drawer);
  $('.assistant-launch-button').setAttribute('aria-expanded','true'); $('.assistant-close',drawer).addEventListener('click',closeDrawer); $('.assistant-close',drawer).focus();
}
document.addEventListener('keydown',event => {
  if (!drawer) return;
  if (event.key === 'Escape') closeDrawer();
  if (event.key === 'Tab') {
    const controls = $$('button:not(:disabled),textarea,a[href]',drawer), first = controls[0], last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { last.focus(); event.preventDefault(); }
    else if (!event.shiftKey && document.activeElement === last) { first.focus(); event.preventDefault(); }
  }
});
async function render() {
  const current = ++revision, url = locationView(), route = url.pathname.slice(1) || 'home';
  closeDrawer(); releaseMedia();
  let fragment;
  if (route === 'care') fragment = await careView(url);
  else if (route === 'referral') fragment = await referralView(url);
  else if (route === 'screen') {
    const source = url.searchParams.get('source');
    fragment = await loadView('screen',source === 'self' ? 'screen' : source === 'pharmacy' ? pharmacy(url.searchParams.get('pharmacy')) ? 'screen-assisted' : 'screen-invalid' : 'screen-entry');
  } else if (route === 'account') fragment = await loadView('account',url.searchParams.get('mode') === 'signup' ? 'signup' : 'account');
  else if (titles[route]) fragment = await loadView(route);
  else {
    fragment = document.createDocumentFragment(); const main = document.createElement('main'); main.id = 'main-content'; main.className = 'container page-content';
    const heading = document.createElement('h1'); heading.textContent = 'Page not found'; const link = document.createElement('a'); link.href = '#/'; link.className = 'button button-primary'; link.textContent = 'Return home'; main.append(heading,link); fragment.append(main);
  }
  if (revision !== current) return;
  const root = $('#view-root'); root.replaceChildren(fragment);
  const setup = {screen:screening,care,verify:verification,assistant:chat,medicines,community,account,pharmacy:pharmacyWorkspace,dashboard};
  setup[route]?.(root,url);
  refreshQR(root); localize(root);
  $$('#primary-navigation > a').forEach(link => {
    const active = link.getAttribute('href').split('?')[0] === `#${url.pathname}`;
    link.classList.toggle('active',active); if (active) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  $('#primary-navigation').classList.remove('is-open'); $('.menu-toggle').setAttribute('aria-expanded','false');
  $('.assistant-launcher').hidden = ['account','assistant','dashboard','pharmacy','verify'].includes(route);
  document.title = route === 'home' ? 'Abhash — Your next step in care' : `${titles[route] || 'Page not found'} | Abhash`;
  if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView(); else window.scrollTo({top:0,behavior:'instant'});
}
async function initialize() {
  const [background,header,footer,launcher] = await Promise.all(['background','header','footer','launcher'].map(name => loadView('shell',name)));
  document.body.prepend(background);
  $('#shell-header').append(header); $('#shell-footer').append(footer); document.body.append(launcher);
  $('.skip-link').addEventListener('click', event => {
    event.preventDefault(); const content = $('#main-content');
    content?.setAttribute('tabindex', '-1'); content?.focus({preventScroll:true}); content?.scrollIntoView({behavior:'instant'});
  });
  $$('.language-option').forEach((button,index) => button.addEventListener('click',() => setLanguage(index ? 'bn' : 'en')));
  $('.menu-toggle').addEventListener('click',event => { const open = $('#primary-navigation').classList.toggle('is-open'); event.currentTarget.setAttribute('aria-expanded',String(open)); });
  $('.assistant-launch-button').addEventListener('click',openDrawer);
  window.addEventListener('hashchange',() => render().catch(report)); await render();
}
function report(error) {
  console.error(error);
  const root = $('#view-root'); root.replaceChildren(); const main = document.createElement('main'); main.className = 'container page-content'; main.id = 'main-content';
  const heading = document.createElement('h1'); heading.textContent = 'Preview could not open'; const text = document.createElement('p'); text.textContent = 'Serve the frontend-mockup folder with a static file server, then reload this page.'; main.append(heading,text); root.append(main);
}
window.addEventListener('pagehide', () => releaseMedia());
window.addEventListener('scroll', () => {
  const length = document.documentElement.scrollHeight - innerHeight;
  $('.page-progress').style.transform = `scaleX(${length > 0 ? scrollY / length : 0})`;
}, {passive:true});
initialize().catch(report);
