import {$,$$,t,icon,pair,esc,announce} from './core.js';
import {pathways} from './content.js';
import {careScene} from './illustrations.js';
import {getTelegramBotUrl} from './site-config.js';

const steps=()=>[
 {title:t('Understand your concern','আপনার উদ্বেগ বুঝুন'),text:t('Guided questions, one step at a time','নির্দেশিত প্রশ্নে ধাপে ধাপে এগোন'),icon:'message-circle'},
 {title:t('Find suitable care','উপযুক্ত সেবা খুঁজুন'),text:t('Compare the service, hours and cost','সেবা, সময় ও খরচ তুলনা করুন'),icon:'map-pin'},
 {title:t('Keep your next step','পরের ধাপ সঙ্গে রাখুন'),text:t('A reference to save or print','সেভ বা প্রিন্ট করার রেফারেন্স'),icon:'clipboard-check'}
];

export function homeCover(){
 const botUrl=getTelegramBotUrl();
 return `<section class="home-intro home-cover" aria-labelledby="cover-title"><div class="container home-cover-layout"><div class="cover-copy"><h1 id="cover-title">${t('Notice a concern.<br>Find your next<br><span>step in care.</span>','উদ্বেগ থেকে শুরু।<br>সেবার পথে<br><span>পরের ধাপ খুঁজুন।</span>')}</h1><p class="cover-description">${t('A little clarity can make the next step easier. Explore your concern, find care that fits, and keep the journey connected.','একটু স্পষ্টতা পরের ধাপ সহজ করে। আপনার উদ্বেগ বুঝুন, মানানসই সেবা খুঁজুন, আর সেবাযাত্রায় সঙ্গে থাকুন।')}</p><div class="concern-picker cover-path-options" role="group" aria-label="${t('Choose a concern','একটি উদ্বেগ বেছে নিন')}">${Object.entries(pathways).map(([key,p],i)=>`<button data-home-path="${key}" aria-pressed="${i===0}">${icon(p.icon)}<span>${pair(p)}</span>${icon('check','selection-check')}</button>`).join('')}</div><div class="cover-actions"><a id="home-start" class="btn home-start-button" href="#/screen?source=self&pathway=cough">${t('Start a check','যাচাই শুরু করুন')}${icon('arrow-up-right')}</a><a class="btn cover-assisted" href="#/pharmacies">${icon('hand-heart')}${t('With a helping hand','সহায়তা নিয়ে এগোন')}</a></div><p class="cover-guest">${icon('shield-check')}${t('Guest access. No personal details needed.','অ্যাকাউন্ট বা ব্যক্তিগত তথ্য প্রয়োজন নেই।')}</p><div class="cover-telegram"><a class="btn cover-assisted" href="${esc(botUrl||'#/help?topic=telegram')}" ${botUrl?'target="_blank" rel="noopener noreferrer"':''} data-telegram-bot aria-describedby="telegram-access-note">${icon('message-circle')}${t('Telegram bot','টেলিগ্রাম বট')}${icon(botUrl?'external-link':'arrow-up-right')}</a><p id="telegram-access-note">${botUrl?t('No Abhash app? Connect through Telegram.','আভাস অ্যাপ নেই? টেলিগ্রামে যুক্ত হোন।'):t('Coming soon · Another way to connect without the Abhash app.','শিগগিরই আসছে · আভাস অ্যাপ ছাড়াই যুক্ত হওয়ার আরেকটি পথ।')}</p></div></div><div class="cover-preview"><div class="cover-stage-visual"><svg class="cover-care-route" viewBox="0 0 520 300" aria-hidden="true"><path d="M40 230C40 90 180 20 320 60S475 185 420 230"/><path d="M65 250C120 170 365 300 470 155"/><circle cx="40" cy="230" r="10"/><circle cx="420" cy="230" r="10"/></svg><span class="cover-orbit-icon orbit-one" aria-hidden="true">${icon('heart-handshake')}</span><span class="cover-orbit-icon orbit-two" aria-hidden="true">${icon('shield-check')}</span>${careScene('online-doctor','home-hero-scene',true)}</div><p class="cover-preview-context" data-cover-context>${t('Cough & breathing · your care journey','কাশি ও শ্বাসের উদ্বেগ · আপনার সেবাযাত্রা')}</p><div class="cover-steps" role="group" aria-label="${t('Preview the care journey','সেবাযাত্রার ধাপ দেখুন')}">${steps().map((step,i)=>`<button class="cover-step" data-cover-step="${i}" aria-pressed="${i===0}"><span class="cover-step-icon">${icon(step.icon)}</span><span><strong>${step.title}</strong><small data-cover-step-description="${i}">${step.text}</small></span>${icon('arrow-up-right','cover-step-arrow')}</button>`).join('')}</div><div class="cover-step-action"><a href="#/screen?source=self&pathway=cough" class="text-button" data-cover-link>${t('Try these guided questions','নির্দেশিত প্রশ্নগুলো দেখুন')}${icon('arrow-right')}</a></div></div></div></section>`;
}

export function bindHomeCover(root){
 let pathway='cough',step=0;
 const update=(notify=true)=>{
  const concern=pair(pathways[pathway]);
  const scene=step===0?(pathway==='fever'?'medical-care':'online-doctor'):step===1?'doctors':'medical-prescription';
  $$('[data-home-path]',root).forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.homePath===pathway)));
  $$('[data-cover-step]',root).forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.coverStep)===step)));
  $('#home-start',root).href=`#/screen?source=self&pathway=${pathway}`;
  $('[data-cover-context]',root).textContent=`${concern} · ${t('your care journey','আপনার সেবাযাত্রা')}`;
  $('[data-cover-step-description="0"]',root).textContent=t(`Guided questions for ${pathway==='fever'?'fever concerns':'cough & breathing'}`,`${concern} নিয়ে নির্দেশিত প্রশ্ন`);
  const picture=$('.home-hero-scene',root);if(picture.dataset.careScene!==scene)picture.outerHTML=careScene(scene,'home-hero-scene',true);
  const action=$('[data-cover-link]',root);
  const hrefs=[`#/screen?source=self&pathway=${pathway}`,`#/facilities?pathway=${pathway}`,'#/care'];
  const labels=[t('Try these guided questions','নির্দেশিত প্রশ্নগুলো দেখুন'),t('Compare services','সেবা তুলনা করুন'),t('Open My Care','আমার সেবা খুলুন')];
  action.href=hrefs[step];action.innerHTML=`${labels[step]}${icon('arrow-right')}`;
  if(notify)announce(`${concern}. ${steps()[step].title}. ${labels[step]}.`);
 };
 $$('[data-home-path]',root).forEach(button=>button.onclick=()=>{pathway=button.dataset.homePath;update();});
 $$('[data-cover-step]',root).forEach(button=>button.onclick=()=>{step=Number(button.dataset.coverStep);update();});
 update(false);
}
