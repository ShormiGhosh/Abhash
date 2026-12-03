// Fixed, synthetic aggregate reporting data for the explicitly requested judge walkthrough.
// Never mixed with browser care records or represented as confirmed disease or national surveillance.
export const reportingAreas=[
 {id:'dhaka',en:'Dhaka',bn:'ঢাকা',screened:1200,fever:312,cough:180,referred:420,verified:260,reported:55,sites:18,target:24},
 {id:'chattogram',en:'Chattogram',bn:'চট্টগ্রাম',screened:800,fever:192,cough:120,referred:250,verified:150,reported:30,sites:12,target:18},
 {id:'khulna',en:'Khulna',bn:'খুলনা',screened:640,fever:96,cough:128,referred:210,verified:135,reported:20,sites:11,target:14},
 {id:'barishal',en:'Barishal',bn:'বরিশাল',screened:400,fever:88,cough:36,referred:130,verified:70,reported:20,sites:5,target:10},
 {id:'rajshahi',en:'Rajshahi',bn:'রাজশাহী',screened:520,fever:52,cough:88,referred:155,verified:100,reported:15,sites:9,target:12},
 {id:'rangpur',en:'Rangpur',bn:'রংপুর',screened:360,fever:43,cough:61,referred:110,verified:66,reported:14,sites:6,target:11},
 {id:'sylhet',en:'Sylhet',bn:'সিলেট',screened:280,fever:45,cough:25,referred:90,verified:50,reported:10,sites:4,target:9},
 {id:'mymensingh',en:'Mymensingh',bn:'ময়মনসিংহ',screened:320,fever:38,cough:72,referred:110,verified:65,reported:15,sites:5,target:10}
];
export function reportingRows(period='30',concern='fever'){
 const scale=period==='7'?.25:1;
 return reportingAreas.map(a=>{const screened=Math.round(a.screened*scale),count=Math.round(a[concern]*scale),referred=Math.round(a.referred*scale),verified=Math.round(a.verified*scale),reported=Math.round(a.reported*scale);return {...a,screened,count,referred,verified,reported,unresolved:referred-verified-reported,share:count/screened*100,coverage:a.sites/a.target*100,suppressed:count<10};});
}
export const signalLevel=(row,metric='share')=>row.suppressed?'protected':(metric==='count'?row.count>=150:Math.round(row.share)>=20)?'high':(metric==='count'?row.count>=70:Math.round(row.share)>=12)?'elevated':'lower';
