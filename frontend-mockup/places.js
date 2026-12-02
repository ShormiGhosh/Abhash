import { $, $$, copy, localize, language } from './core.js';
import { content } from './content.js';

export const facility = id => content.facilities.find(item => item.id === id);
export const area = id => content.areas.find(item => item.id === id) || content.areas[3];
export const pharmacy = id => content.pharmacies.find(item => item.id === id);
export function distance(left, right) {
  const radians = degrees => degrees * Math.PI / 180;
  const a = Math.sin(radians(right.latitude - left.latitude) / 2) ** 2
    + Math.cos(radians(left.latitude)) * Math.cos(radians(right.latitude))
    * Math.sin(radians(right.longitude - left.longitude) / 2) ** 2;
  return 12742 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
export function ranked(areaId) {
  return content.facilities.map(place => ({place, km:distance(area(areaId), place)})).sort((a, b) => a.km - b.km);
}
const pair = (node, value) => copy(node, value.en, value.bn);
export function fillPlace(root, record) {
  const place = facility(record.centre);
  if (!place) return;
  const concern = record.concern || 0, service = place.services[concern];
  pair($('.facility-recommendation h3', root), place.name);
  const result = $$('.facility-recommendation p', root);
  copy(result[0], `${place.area.en} · ${place.district.en}`, `${place.area.bn} · ${place.district.bn}`);
  pair(result[1], service);
  pair($('[data-summary="centre"] > strong', root), place.name);
  copy($('[data-summary="centre"] > small', root), `${place.area.en} · ${service.en}`, `${place.area.bn} · ${service.bn}`);
  const summary = $('[data-summary="screening"] small [data-en]', root);
  copy(summary, `Area: ${area(record.area).label.en}`, `এলাকা: ${area(record.area).label.bn}`);
  const referral = $$('.referral-detail-list dd', root);
  pair(referral[0], content.pathways[concern].label); pair(referral[1], place.name);
  copy(referral[2], `${place.area.en} · ${place.district.en}`, `${place.area.bn} · ${place.district.bn}`); pair(referral[3], service);
  const help = $$('.referral-help .number-list li [data-en]', root);
  copy(help[1], `Go to ${place.name.en}`, `${place.name.bn}-এ যান`);
  const verification = $$('.verification-details .detail-list dd', root);
  pair(verification[1], place.name); copy(verification[2], `${place.area.en} · ${place.district.en}`, `${place.area.bn} · ${place.district.bn}`); pair(verification[3], service);
  localize(root);
}
export function fillPharmacy(root, id) {
  const shop = pharmacy(id);
  if (!shop) return;
  $$('[data-en]', root).forEach(node => {
    if (node.dataset.en === content.pharmacies[0].name.en) pair(node, shop.name);
    if (node.dataset.en === content.pharmacies[0].area.en) pair(node, shop.area);
    if (node.dataset.en.includes('This screening is being assisted by')) copy(node, `This screening is being assisted by ${shop.name.en}.`, `${shop.name.bn} এই স্ক্রিনিংয়ে সহায়তা করছে।`);
  });
  $$('code.pharmacy-id', root).forEach(node => { node.textContent = shop.id; });
  $$('.entry-details dd', root).forEach((node, index) => { if (index === 0) node.textContent = shop.id; if (index === 1) pair(node, shop.name); if (index === 2) pair(node, shop.area); });
  $$('a[href*="source=pharmacy"]', root).forEach(link => { link.href = `#/screen?source=pharmacy&pharmacy=${encodeURIComponent(shop.id)}`; });
  localize(root);
}
export function mapControls(root) {
  $$('.preview-map-controls', root).forEach(controls => {
    let zoom = 1;
    controls.addEventListener('click', event => {
      if (!event.target.closest('button')) return;
      zoom = Math.max(1, Math.min(3, zoom + (event.target.closest('button').getAttribute('aria-label') === 'Zoom in' ? .25 : -.25)));
      controls.parentElement.dataset.zoom = zoom;
      const label = language === 'en' ? `Static map preview, zoom ${zoom}` : `নমুনা মানচিত্র, জুম ${zoom}`;
      controls.parentElement.setAttribute('aria-label', label);
    });
  });
}
