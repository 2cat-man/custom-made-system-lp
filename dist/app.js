'use strict';
const params = new URLSearchParams(location.search);
let savedLanguage;
try { savedLanguage = localStorage.getItem('naoto-ishida-language'); } catch {}
let language = params.get('lang') === 'en' ? 'en' : params.get('lang') === 'ja' ? 'ja' : savedLanguage === 'en' ? 'en' : 'ja';
let selectedSalonScreen = 'dashboard';
const descriptions = {ja:'業務システムからiPhoneアプリまで。NAOTO ISHIDAが、あなたのアイデアを使える仕組みに。',en:'Custom business systems, web applications, and iPhone apps. NAOTO ISHIDA turns your ideas into useful software.'};
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll('[data-ja][data-en]').forEach(el => { el.textContent = el.dataset[next]; });
  document.querySelectorAll('[data-placeholder-ja]').forEach(el => { el.placeholder = el.getAttribute(`data-placeholder-${next}`); });
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === next)));
  document.querySelectorAll('[data-plant]').forEach(el => { el.src = `assets/plant-${next}.webp`; });
  updateSalonGallery();
  document.title = next === 'ja' ? 'NAOTO ISHIDA | システム・アプリ開発' : 'NAOTO ISHIDA | Custom Systems & iPhone Apps';
  document.querySelector('meta[name="description"]').content = descriptions[next];
  try {localStorage.setItem('naoto-ishida-language',next);} catch {}
  const url = new URL(location.href); url.searchParams.set('lang',next); history.replaceState(null,'',url);
}
document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.lang)));
setLanguage(language);
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('inquiry-form').addEventListener('submit',event=>{
  event.preventDefault();
  const select=document.getElementById('inquiry-type');
  const message=document.getElementById('inquiry-message').value.trim();
  if (!message) {document.getElementById('inquiry-message').setCustomValidity(language==='ja'?'ご相談内容を入力してください。':'Please describe your idea.');document.getElementById('inquiry-message').reportValidity();return;}
  const subject=(language==='ja'?'開発のご相談：':'Development inquiry: ')+select.options[select.selectedIndex].textContent;
  const body=language==='ja'?`NAOTO ISHIDA 様\n\n${message}\n\nご希望の時期：\nご予算の目安：\nお名前・会社名：\n`:`Hello NAOTO ISHIDA,\n\n${message}\n\nPreferred timeline:\nApproximate budget:\nName / Company:\n`;
  location.href=`mailto:naoto19770225@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
document.getElementById('inquiry-message').addEventListener('input',event=>event.target.setCustomValidity(''));
const dialog=document.getElementById('image-dialog');
document.querySelectorAll('[data-zoom],[data-zoom-plant]').forEach(button=>button.addEventListener('click',()=>{
  const img=document.getElementById('dialog-image');
  img.src=button.hasAttribute('data-zoom-plant')?`assets/plant-${language}.webp`:button.dataset.zoom;
  img.alt=button.querySelector('img[data-plant],.work-phone img,.business-display img,#salon-main-image')?.alt||'App / service screen';
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

function updateSalonGallery() {
  const titles={dashboard:{ja:'ダッシュボード',en:'Dashboard'},timetable:{ja:'予約タイムテーブル',en:'Reservation timetable'},customer:{ja:'顧客登録',en:'Customer registration'}};
  document.querySelectorAll('[data-salon-screen]').forEach(image=>{image.src=`assets/salon-${image.dataset.salonScreen}-${language}.jpg`;});
  const main=document.getElementById('salon-main-image');
  if (!main) return;
  main.dataset.salonScreen=selectedSalonScreen;
  main.src=`assets/salon-${selectedSalonScreen}-${language}.jpg`;
  main.alt=`Salon-office — ${titles[selectedSalonScreen][language]} (${language==='ja'?'サンプルデータ':'sample data'})`;
  document.getElementById('salon-main-view').dataset.zoom=main.getAttribute('src');
  document.getElementById('salon-view-title').textContent=titles[selectedSalonScreen][language];
  document.querySelectorAll('[data-salon-select]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.salonSelect===selectedSalonScreen)));
}
document.querySelectorAll('[data-salon-select]').forEach(button=>button.addEventListener('click',()=>{selectedSalonScreen=button.dataset.salonSelect;updateSalonGallery();}));
