// Eight distinct local Storyset Amico scenes; blue/jade accents, original skin tones.
const variants=new Set(['doctors','online-doctor','medical-prescription','medicine','hospital-patient','medical-care','pharmacist','health-professional-team']);
const aliases={team:'doctors',accessible:'medical-care',bedside:'hospital-patient'};
const sceneByRoute={screen:'online-doctor',facilities:'doctors',care:'medical-care',referral:'medical-prescription',verify:'doctors',dashboard:'health-professional-team',assistant:'online-doctor',medicines:'medicine',community:'health-professional-team',pharmacies:'pharmacist',pharmacy:'pharmacist',account:'doctors',help:'medical-care'};

export function careScene(kind='doctors',className='',priority=false){
 const variant=variants.has(kind)?kind:aliases[kind]||'doctors';
 return `<span class="care-scene care-scene-${variant} ${className}" data-care-scene="${variant}" aria-hidden="true"><img src="./assets/illustrations/${variant}.svg" width="500" height="500" alt="" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async" draggable="false"></span>`;
}

export const sceneForRoute=name=>careScene(sceneByRoute[name]||'doctors','page-care-scene');

export function careNeighbourhood(t,icon){
 const nodes=[
  ['home','/screen?source=self','Start at home','নিজের জায়গা থেকে শুরু','users'],
  ['pharmacy','/pharmacies','A helping hand','সহায়তা নিন','hand-heart'],
  ['clinic','/facilities','Suitable care','উপযুক্ত সেবা','building-2']
 ];
 return `<section class="care-neighbourhood container" aria-labelledby="neighbourhood-title"><div class="neighbourhood-copy"><h2 id="neighbourhood-title">${t('Care belongs in your everyday world.','সেবা থাকুক আপনার পরিচিত জগতেই।')}</h2><p>${t('On your own, with someone beside you, or at a suitable care service. Explore the ways into the same journey.','নিজে, পাশে কারও সহায়তা নিয়ে, অথবা উপযুক্ত সেবা কেন্দ্রে। একই সেবাযাত্রায় যাওয়ার পথগুলো দেখুন।')}</p><p class="helper-text">${t('Illustrated sample neighbourhood · not a geographic map','নমুনা সেবার পাড়া · ভৌগোলিক মানচিত্র নয়')}</p></div><div class="neighbourhood-map"><svg class="neighbourhood-connections" viewBox="0 0 720 350" preserveAspectRatio="none" aria-hidden="true"><path class="neighbourhood-path" d="M100 160H295Q355 160 355 220V245Q355 275 395 275H570Q625 275 625 215V160"/><path class="neighbourhood-path-alt" d="M100 160V285Q100 315 140 315H285"/></svg>${nodes.map(([kind,href,en,bn,ico])=>`<a href="#${href}" class="neighbourhood-stop neighbourhood-${kind}"><span class="neighbourhood-building" aria-hidden="true"><span class="building-roof"></span><span class="building-sign">${icon(ico)}</span><span class="building-windows"><i></i><i></i><i></i></span><span class="building-door"></span></span><span class="neighbourhood-label">${t(en,bn)}${icon('arrow-up-right')}</span></a>`).join('')}<span class="neighbourhood-tree tree-one" aria-hidden="true"></span><span class="neighbourhood-tree tree-two" aria-hidden="true"></span>${careScene('medical-care','neighbourhood-people')}</div></section>`;
}
