// Browser-only prototype. Never submits entered information to a service.
import {careScene,sceneForRoute} from './illustrations.js';
export {careScene};
export const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
let pref;try{pref=localStorage.getItem('abhash.language');}catch{}
export let language=pref==='en'?'en':'bn';
export const t=(en,bn)=>language==='bn'?bn:en;
export function setLanguage(v){language=v==='en'?'en':'bn';try{localStorage.setItem('abhash.language',language);}catch{}document.documentElement.lang=language;document.dispatchEvent(new Event('languagechange'));}
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const icon=(n,c='')=>`<svg class="icon ${c}" aria-hidden="true" focusable="false"><use href="./assets/icons.svg#${n}"></use></svg>`;
export const pair=v=>typeof v==='object'?v?.[language]??v?.en??'':v??'';
export const fmt=v=>new Intl.NumberFormat(language==='bn'?'bn-BD':'en-BD').format(v);
export const money=v=>v===null?t('Cost unconfirmed','খরচ নিশ্চিত নয়'):v===0?t('No listed service fee','তালিকায় সেবা ফি নেই'):`৳${fmt(v)}`;
export const when=v=>new Intl.DateTimeFormat(language==='bn'?'bn-BD':'en-BD',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Dhaka'}).format(new Date(v));
export const route=()=>new URL(location.hash.slice(1)||'/',location.origin);
export const navigate=p=>{if(location.hash===`#${p}`)document.dispatchEvent(new Event('rerender'));else location.hash=p;};
export function query(values){const u=route();Object.entries(values).forEach(([k,v])=>v===''||v===null?u.searchParams.delete(k):u.searchParams.set(k,v));history.replaceState(null,'',`#${u.pathname}${u.search}`);}
export function announce(message){const n=$('#announcer');if(n){n.textContent='';requestAnimationFrame(()=>n.textContent=message);}}
export const link=(href,label,primary=false,ico='arrow-right')=>`<a class="btn ${primary?'btn-primary':''}" href="#${href}">${label}${ico?icon(ico):''}</a>`;
export const alert=(text,type='info')=>`<div class="notice notice-${type}" role="${type==='error'?'alert':'note'}">${icon(type==='error'?'triangle-alert':type==='success'?'circle-check':'info')}<div>${text}</div></div>`;
export const heading=(title,desc='',aside='')=>`<header class="page-heading"><div class="page-heading-copy"><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}${aside?`<div class="heading-action">${aside}</div>`:''}</div>${sceneForRoute(route().pathname.slice(1))}</header>`;
export const field=(label,control,help='')=>`<label class="field"><span>${label}</span>${control}${help?`<small>${help}</small>`:''}</label>`;
export const empty=(title,text,action='')=>`<section class="empty-state">${careScene('online-doctor','empty-care-scene')}<h2>${title}</h2><p>${text}</p>${action}</section>`;
const KEY='abhash.demo.v2',SAVED='abhash.saved.v2';
const fresh=()=>({version:2,episodes:[],referrals:[],events:[],active:null,consent:false,votes:[0,0,0,0,0,0],voteVersion:1,voted:false,directory:{},directoryHistory:[]});
let memory;try{memory=JSON.parse(sessionStorage.getItem(KEY)||localStorage.getItem(SAVED)||'null');}catch{}
if(memory?.version!==2||!Array.isArray(memory.episodes)||!Array.isArray(memory.referrals)||!Array.isArray(memory.events)||!Array.isArray(memory.votes)||memory.votes.length!==6||!memory.directory||!Array.isArray(memory.directoryHistory))memory=fresh();
// Remove the old illustrative vote baseline while preserving a saved person's response.
if(memory.voteVersion!==1){memory.votes=memory.votes.map((v,i)=>Math.max(0,v-[12,10,6,4,7,9][i]));memory.voteVersion=1;}
export const state=()=>memory;
export function persist(){try{sessionStorage.setItem(KEY,JSON.stringify(memory));}catch{}try{if(memory.consent){const own=memory.episodes.filter(e=>e.source!=='pharmacy'),ids=new Set(own.map(e=>e.id));localStorage.setItem(SAVED,JSON.stringify({...memory,episodes:own,referrals:memory.referrals.filter(r=>ids.has(r.episodeId)),events:memory.events.filter(e=>ids.has(e.episodeId)),active:ids.has(memory.active)?memory.active:own.at(-1)?.id||null}));}else localStorage.removeItem(SAVED);}catch{}}
export function saveConsent(v){memory.consent=v;persist();}
export function resetDemo(){memory=fresh();persist();try{localStorage.removeItem('abhash.frontend.preview');sessionStorage.removeItem('abhash.frontend.preview.shared');sessionStorage.removeItem('abhash.frontend.preview.active');}catch{}}
export function hasLegacy(){try{return Boolean(localStorage.getItem('abhash.frontend.preview'));}catch{return false;}}
export const episode=id=>memory.episodes.find(e=>e.id===(id||memory.active));
export const referral=token=>memory.referrals.find(r=>r.token===token||r.id===token);
export const activeReferral=ep=>memory.referrals.find(r=>r.id===ep?.referralId);
export function event(ep,type,ref=null,detail=''){memory.events.push({id:crypto.randomUUID(),episodeId:ep.id,referralId:ref?.id||null,type,detail,at:new Date().toISOString()});persist();}
export function createEpisode({pathway='cough',scenario='normal',area='khulna',source='self',pharmacy=null}){const ep={id:`ABHASH-CARE-${crypto.randomUUID().slice(0,8).toUpperCase()}`,pathway,scenario,area,source,pharmacy,createdAt:new Date().toISOString(),referralId:null,barrier:null,withdrawn:false};memory.episodes.push(ep);memory.active=ep.id;event(ep,'intake_confirmed');return ep;}
export function issueReferral(ep,facilityId){const old=activeReferral(ep);if(old?.facilityId===facilityId&&['awaiting','self-reported'].includes(old.status))return old;if(old&&!['cancelled','replaced'].includes(old.status)){old.status='replaced';event(ep,'referral_replaced',old);}const ref={id:`ABHASH-REF-${10001+memory.referrals.length}`,token:crypto.randomUUID(),episodeId:ep.id,facilityId,status:'awaiting',evaluation:'not-recorded',createdAt:new Date().toISOString()};memory.referrals.push(ref);ep.referralId=ref.id;event(ep,'referral_issued',ref);return ref;}
export function confirmAttendance(ref){if(['verified','replaced','cancelled'].includes(ref.status))return false;ref.status='verified';event(episode(ref.episodeId),'attendance_verified',ref);return true;}
export function markReported(ep){const ref=activeReferral(ep);if(ref?.status==='awaiting'||ref?.status==='blocked'){ref.status='self-reported';event(ep,'attendance_reported',ref);}}
export function markBlocked(ep,barrier){const ref=activeReferral(ep);ep.barrier=barrier;if(ref&&!['verified','cancelled','replaced'].includes(ref.status)){ref.status='blocked';event(ep,'visit_blocked',ref,barrier);}}
export function hasVerifiedAttendance(ep){const ids=new Set();for(const e of memory.events.filter(e=>e.episodeId===ep.id)){if(e.type==='attendance_verified')ids.add(e.referralId);if(e.type==='confirmation_corrected')ids.delete(e.referralId);}return ids.size>0;}
export const labels={referral_cancelled:['Reference cancelled','রেফারেন্স বাতিল হয়েছে'],confirmation_corrected:['Confirmation corrected; now unverified','নিশ্চিতকরণ সংশোধিত; এখন অনিশ্চিত'],awaiting:['Awaiting visit','যাওয়ার অপেক্ষায়'],'self-reported':['Visit reported · unverified','যাওয়ার কথা জানানো · যাচাই হয়নি'],verified:['Attendance confirmed','উপস্থিতি নিশ্চিত'],blocked:['Needs another plan','নতুন পরিকল্পনা প্রয়োজন'],replaced:['Replaced','বদলে দেওয়া হয়েছে'],cancelled:['Cancelled','বাতিল'],unverified:['Not yet confirmed','এখনো নিশ্চিত নয়'],declined:['Follow-up declined','ফলো-আপ বন্ধ'],intake_confirmed:['Intake confirmed','তথ্য নিশ্চিত করা হয়েছে'],referral_issued:['Reference created','রেফারেন্স তৈরি হয়েছে'],referral_replaced:['Earlier reference replaced','আগের রেফারেন্স বদলেছে'],attendance_reported:['Visit reported; confirmation pending','যাওয়ার কথা জানানো হয়েছে; নিশ্চিতকরণ বাকি'],attendance_verified:['Attendance independently confirmed','কেন্দ্র থেকে উপস্থিতি নিশ্চিত'],visit_blocked:['Visit blocked; support requested','যেতে বাধা; সহায়তা চাওয়া হয়েছে'],evaluation_started:['Evaluation recorded separately','মূল্যায়ন আলাদাভাবে নথিভুক্ত'],followup_declined:['Optional follow-up stopped','ঐচ্ছিক ফলো-আপ বন্ধ'],service_unavailable:['Service unavailable','সেবা পাওয়া যাচ্ছে না']};
export const statusText=k=>labels[k]?t(...labels[k]):k;
export const badge=k=>`<span class="badge status-${k}">${icon(k==='verified'?'circle-check':k==='blocked'?'route':'clock')}${statusText(k)}</span>`;
export function confirmDialog(title,text,action,fn){const d=document.createElement('dialog');d.className='modal';d.setAttribute('aria-labelledby','confirmation-title');d.innerHTML=`<div class="modal-box"><h2 id="confirmation-title">${title}</h2><p>${text}</p><div class="modal-action"><form method="dialog"><button class="btn">${t('Keep it','রেখে দিন')}</button></form><button class="btn btn-error" data-confirm>${action}</button></div></div>`;document.body.append(d);$('[data-confirm]',d).onclick=()=>{d.close();fn();};d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();}
export function copyText(text){if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(text).then(()=>announce(t('Reference copied','রেফারেন্স কপি হয়েছে'))).catch(()=>announce(t('Select the readable reference to copy it.','লেখা রেফারেন্সটি নির্বাচন করে কপি করুন।')));announce(t('Select the readable reference to copy it.','লেখা রেফারেন্সটি নির্বাচন করে কপি করুন।'));return Promise.resolve();}
export function download(name,content,type='text/plain;charset=utf-8'){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const viewCache=new Map();
export async function loadView(name){if(!viewCache.has(name))viewCache.set(name,fetch(`./views/${name}.html`).then(async r=>{if(!r.ok)throw new Error('View unavailable');const h=document.createElement('div');h.innerHTML=await r.text();return $('template',h).content;}));return (await viewCache.get(name)).cloneNode(true);}
