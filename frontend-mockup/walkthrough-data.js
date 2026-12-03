import {state,createEpisode,issueReferral,activeReferral,persist} from './core.js';

export const staffSeedToken='ABHASH-SEED-STAFF-01';
export function ensureStaffSeed(){
 let ep=state().episodes.find(e=>e.walkthroughOwner==='staff');
 if(!ep){ep=createEpisode({pathway:'cough',scenario:'normal',area:'khulna'});ep.walkthroughOwner='staff';issueReferral(ep,'sample-river');persist();}
 return activeReferral(ep);
}
