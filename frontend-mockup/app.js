import {$,t,language,setLanguage,loadView,route,announce,empty,link} from './core.js';
import {shell,home,helpView,account} from './pages.js';
import {screening} from './screening.js';
import {care,referralView,verification} from './care.js';
import {facilities} from './places.js';
import {medicines,community,pharmaciesView,pharmacyWorkspace,dashboard} from './browse.js';
import {chat,releaseMedia} from './media.js';
import {pharmacistHome,staffHome} from './portals.js';
import {government} from './government.js';
import {syncRole,walkthroughBar} from './roles.js';

const screens={pharmacist:[pharmacistHome,'Pharmacist home','ফার্মাসিস্ট হোম'],staff:[staffHome,'Facility staff home','কেন্দ্রের কর্মী হোম'],government:[government,'Government overview','সরকারি পর্যবেক্ষণ'],home:[home,'Home','হোম'],screen:[screening,'Start a check','যাচাই শুরু'],care:[care,'My Care','আমার সেবা'],facilities:[facilities,'Find care','সেবা খুঁজুন'],assistant:[chat,'Guided help','নির্দেশিত সহায়তা'],medicines:[medicines,'Medicine library','ওষুধের তথ্য'],community:[community,'Community','কমিউনিটি'],account:[account,'Workspaces','কর্মক্ষেত্র'],pharmacies:[pharmaciesView,'Assisted access','সহায়তাপ্রাপ্ত সেবা'],pharmacy:[pharmacyWorkspace,'Assisted workspace','সহায়তাপ্রাপ্ত কর্মক্ষেত্র'],dashboard:[dashboard,'Programme','কর্মসূচি'],referral:[referralView,'Reference','রেফারেন্স'],verify:[verification,'Facility desk','কেন্দ্রের ডেস্ক'],help:[helpView,'Help & privacy','সহায়তা ও গোপনীয়তা']};
let revision=0,initial=true;
async function render(){const current=++revision;const url=route(),name=url.pathname.slice(1)||'home',screen=screens[name];releaseMedia();document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.documentElement.lang=language;syncRole(url);shell(url.pathname);document.body.dataset.page=name;document.body.dataset.rendering='true';$('#view-root').setAttribute('aria-busy','true');
 try{const fragment=screen?await loadView(name):document.createDocumentFragment();if(current!==revision)return;const host=$('#view-root');host.replaceChildren(fragment);if(!screen){host.innerHTML=`<main id="main-content" class="page-main container page-content" tabindex="-1">${empty(t('This route is not on the map','এই পথটি মানচিত্রে নেই'),t('Return home or find a care service.','হোমে ফিরুন বা সেবা খুঁজুন।'),link('/',t('Return home','হোমে ফিরুন'),true))}</main>`;}else{await screen[0]($('#main-content'),url);walkthroughBar($('#main-content'),url);}if(current!==revision)return;document.title=`${screen?t(screen[1],screen[2]):t('Page not found','পেজ পাওয়া যায়নি')} | Abhash`;document.body.dataset.rendering='false';host.setAttribute('aria-busy','false');window.scrollTo({top:0,behavior:'instant'});if(!initial){$('#main-content')?.focus({preventScroll:true});announce(document.title);}initial=false;if(name==='help'){const topic=url.searchParams.get('topic');const section=topic==='credits'?'about':topic;if(['privacy','about','telegram'].includes(section))document.getElementById(section)?.scrollIntoView({block:'start'});}
 }catch(error){if(current!==revision)return;console.error(error);$('#view-root').innerHTML=`<main id="main-content" class="container page-content" tabindex="-1"><h1>${t('This page could not open','পেজটি খোলা যায়নি')}</h1><p>${t('Check your connection and reload. Your browser records have not been submitted anywhere.','সংযোগ দেখে আবার পেজটি খুলুন। ব্রাউজারের তথ্য কোথাও পাঠানো হয়নি।')}</p>${link('/',t('Return home','হোমে ফিরুন'))}</main>`;}
}
document.querySelector('.skip-link').onclick=e=>{e.preventDefault();$('#main-content')?.focus();};
window.addEventListener('hashchange',render);document.addEventListener('languagechange',render);document.addEventListener('rerender',render);window.addEventListener('pagehide',releaseMedia);
render();
