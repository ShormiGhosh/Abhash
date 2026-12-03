import {$,$$,t,icon,link,route,navigate,esc,state,episode,activeReferral} from './core.js';

export const roles={
 patient:{en:'Patient',bn:'রোগী',icon:'heart-handshake',home:'/'},
 pharmacist:{en:'Pharmacist',bn:'ফার্মাসিস্ট',icon:'building-2',home:'/pharmacist'},
 staff:{en:'Facility staff',bn:'কেন্দ্রের কর্মী',icon:'clipboard-check',home:'/staff'},
 government:{en:'Government',bn:'সরকারি পর্যবেক্ষক',icon:'globe',home:'/government'}
};
let selected='patient';
try{const saved=sessionStorage.getItem('abhash.role');if(roles[saved])selected=saved;}catch{}
export const currentRole=()=>selected;
export function syncRole(url){
 const path=url.pathname;
 if(path==='/government')selected='government';
 else if(['/staff','/verify'].includes(path))selected='staff';
 else if(['/pharmacist','/pharmacy','/pharmacies'].includes(path)||path==='/screen'&&url.searchParams.get('source')==='pharmacy')selected='pharmacist';
 else if(['/care','/referral','/facilities'].includes(path)){
  const token=url.searchParams.get('token'),reference=token?state().referrals.find(r=>r.token===token||r.id===token):null;
  const explicit=url.searchParams.get('patient')||reference?.episodeId,ep=explicit?episode(explicit):null;
  selected=ep?ep.source==='pharmacy'?'pharmacist':selected==='staff'&&url.searchParams.has('patient')?'staff':'patient':selected==='pharmacist'?'pharmacist':'patient';
 }
 else if(path==='/'||path==='/screen')selected='patient';
 try{sessionStorage.setItem('abhash.role',selected);}catch{}
 return selected;
}
export function roleNavigation(){
 return {
 patient:[['/','Home','হোম'],['/screen?source=self','Start a check','যাচাই শুরু'],['/facilities','Find care','সেবা খুঁজুন'],['/care','My care','আমার সেবা']],
 pharmacist:[['/pharmacist','Home','হোম'],['/pharmacy','Assisted sessions','সহায়তাপ্রাপ্ত সেশন'],['/pharmacies','Access points','সহায়ক কেন্দ্র']],
 staff:[['/staff','Home','হোম'],['/verify','Scan & validate','স্ক্যান ও যাচাই']],
 government:[['/government','Overview','সারাংশ'],['/government?tab=coverage','Service coverage','সেবার বিস্তৃতি'],['/government?tab=outcomes','Care outcomes','সেবাযাত্রার ফল']]
 }[selected];
}
export function roleSwitcher(){return `<nav class="role-switcher" aria-label="${t('Choose your user view','ব্যবহারকারীর ধরন বাছুন')}"><div class="container">${Object.entries(roles).map(([id,r])=>`<a href="#${r.home}" data-role="${id}" ${selected===id?'aria-current="page"':''}>${icon(r.icon)}<span>${t(r.en,r.bn)}</span></a>`).join('')}</div></nav>`;}

export const journeySteps=role=>{
 const eligible=e=>!e.walkthroughOwner&&(role==='pharmacist'?e.source==='pharmacy':e.source==='self');
 const ep=state().episodes.find(e=>e.id===state().active&&eligible(e))||state().episodes.findLast(eligible),ref=activeReferral(ep);
 const patient=ep?`patient=${ep.id}`:'';
 const steps={
 patient:[['/screen?source=self&pathway=cough','Answer & confirm','উত্তর ও নিশ্চিতকরণ','Consent, three questions and a review of your answers.','সম্মতি, তিনটি প্রশ্ন ও উত্তর মিলিয়ে দেখা।'],[`/facilities${patient?'?'+patient:''}`,'Compare suitable care','উপযুক্ত সেবা তুলনা','Check the service, listed hours and cost.','সেবা, তালিকাভুক্ত সময় ও খরচ দেখুন।'],[ref?`/referral?token=${ref.token}`:'/care','Keep the reference','রেফারেন্স রাখুন','Print the slip or save readable instructions.','স্লিপ প্রিন্ট করুন বা নির্দেশনা রাখুন।'],[`/care${patient?'?'+patient:''}${patient?'&':'?'}tab=support`,'Resolve a blocked visit','যাওয়ার বাধা সমাধান','Recheck changes and choose an alternative within the same journey.','পরিবর্তন দেখে একই যাত্রায় বিকল্প বাছুন।']],
 pharmacist:[['/screen?source=pharmacy&pharmacy=DEMO-KHL-RAHMAN&pathway=cough','Ask for consent','সম্মতি নিন','Explain assistance and let the person answer.','সহায়তার ভূমিকা বুঝিয়ে ব্যক্তিকে উত্তর দিতে দিন।'],['/pharmacy','Guide & keep the reference','পথ দেখান ও রেফারেন্স রাখুন','Review only the current assisted session.','শুধু বর্তমান সহায়তাপ্রাপ্ত সেশন দেখুন।'],['/pharmacy','Print & clear the device','প্রিন্ট ও ডিভাইসের কপি মুছুন','Return the reference and finish the shared session.','রেফারেন্স দিন ও শেয়ার করা সেশন শেষ করুন।']],
 staff:[['/verify?seed=arrival','Load the seed QR','প্রস্তুত কিউআর খুলুন','Open a scoped receiving-facility record.','গ্রহণকারী কেন্দ্রের নির্দিষ্ট রেকর্ড খুলুন।'],['/verify?seed=arrival','Validate attendance','উপস্থিতি যাচাই','Check the destination, then record arrival once.','কেন্দ্র মিলিয়ে একবার উপস্থিতি রাখুন।'],['/verify?seed=arrival','Record evaluation separately','মূল্যায়ন আলাদা রাখুন','Evaluation, unavailable service and correction have their own actions.','মূল্যায়ন, সেবা না থাকা ও সংশোধনের আলাদা কাজ আছে।']],
 government:[['/government','Explore area signals','এলাকার সংকেত দেখুন','Compare concern volume and share across divisions.','বিভাগ অনুযায়ী উদ্বেগের সংখ্যা ও অনুপাত তুলনা করুন।'],['/government?tab=coverage','Check service coverage','সেবার বিস্তৃতি দেখুন','Compare active access points and available services.','সক্রিয় সহায়ক কেন্দ্র ও সেবা তুলনা করুন।'],['/government?tab=outcomes','Review care completion','সেবাযাত্রার ফল দেখুন','Separate attendance, self-report and unresolved outcomes.','উপস্থিতি, নিজের জানানো ও অমীমাংসিত ফল আলাদা দেখুন।']]
 };return role==='patient'&&!ep?steps.patient.map(step=>['/screen?source=self&pathway=cough',...step.slice(1)]):steps[role];
};
export function judgeJourney(role){const steps=journeySteps(role);return `<section class="judge-journey container" aria-labelledby="judge-journey-${role}"><div class="judge-intro"><div><h2 id="judge-journey-${role}">${t('Walk the complete journey','সম্পূর্ণ সেবাযাত্রা ঘুরে দেখুন')}</h2><p>${t('A guided route for judges. Follow the steps, try the actions, and see what changes.','বিচারকদের জন্য নির্দেশিত পথ। ধাপ ধরে কাজ করুন ও পরিবর্তন দেখুন।')}</p></div><button class="btn btn-outline" data-start-tour="${role}">${t('Start guided journey','নির্দেশিত যাত্রা শুরু')}${icon('arrow-right')}</button></div><ol class="judge-stops">${steps.map(([href,en,bn,de,db],i)=>`<li><span class="judge-step-number">${i+1}</span><div><a href="#${href}">${t(en,bn)}${icon('arrow-up-right')}</a><p>${t(de,db)}</p></div></li>`).join('')}</ol></section>`;}
export function bindJudgeJourney(root){$$('[data-start-tour]',root).forEach(button=>button.onclick=()=>{const role=button.dataset.startTour;try{sessionStorage.setItem('abhash.walkthrough',role);}catch{}navigate(journeySteps(role)[0][0]);});}
export function walkthroughBar(root,url){
 let role;try{role=sessionStorage.getItem('abhash.walkthrough');}catch{}
 if(!roles[role]||role!=='government'&&url.pathname===roles[role].home)return;
 const panel=document.createElement('aside');panel.className='walkthrough-bar container';panel.setAttribute('aria-label',t('Guided journey controls','নির্দেশিত যাত্রার নিয়ন্ত্রণ'));
 if(role==='government'&&url.pathname==='/government'){
  const step=url.searchParams.get('tab')==='coverage'?1:url.searchParams.get('tab')==='outcomes'?2:0,stops=journeySteps(role);
  panel.dataset.guidedStep=String(step);
  panel.innerHTML=`<div>${icon('route')}<span>${t('Guided journey','নির্দেশিত যাত্রা')} · ${step+1}/3 · ${t(stops[step][1],stops[step][2])}</span></div><p>${t(stops[step][3],stops[step][4])}</p>${step<2?link(stops[step+1][0],t('Next step','পরের ধাপ'),false,'arrow-right'):''}<button class="text-button" data-exit-tour>${step===2?t('Finish guide','নির্দেশনা শেষ করুন'):t('Exit guide','নির্দেশনা বন্ধ')}</button>`;
 }else panel.innerHTML=`<div>${icon('route')}<span>${t(roles[role].en,roles[role].bn)} · ${t('Guided journey','নির্দেশিত যাত্রা')}</span></div><a href="#${roles[role].home}">${t('View all steps','সব ধাপ দেখুন')}</a><button class="text-button" data-exit-tour>${t('Exit guide','নির্দেশনা বন্ধ')}</button>`;
 root.prepend(panel);$('[data-exit-tour]',panel).onclick=()=>{try{sessionStorage.removeItem('abhash.walkthrough');}catch{}panel.remove();};
}
