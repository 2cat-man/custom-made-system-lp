'use strict';
const params = new URLSearchParams(location.search);
let savedLanguage;
try { savedLanguage = localStorage.getItem('clearfield-language'); } catch {}
let language = params.get('lang') === 'en' ? 'en' : params.get('lang') === 'ja' ? 'ja' : savedLanguage === 'en' ? 'en' : 'ja';
const descriptions = {ja:'業務システムからiPhoneアプリまで。CLEARFIELD SYSTEMSが、あなたのアイデアを使える仕組みに。',en:'Custom business systems, web applications, and iPhone apps. CLEARFIELD SYSTEMS turns your ideas into useful software.'};
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll('[data-ja][data-en]').forEach(el => { el.textContent = el.dataset[next]; });
  document.querySelectorAll('[data-placeholder-ja]').forEach(el => { el.placeholder = el.getAttribute(`data-placeholder-${next}`); });
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === next)));
  document.querySelectorAll('[data-plant]').forEach(el => { el.src = `assets/plant-${next}.webp`; });
  document.title = next === 'ja' ? 'CLEARFIELD SYSTEMS | システム・アプリ開発' : 'CLEARFIELD SYSTEMS | Custom Systems & iPhone Apps';
  document.querySelector('meta[name="description"]').content = descriptions[next];
  try {localStorage.setItem('clearfield-language',next);} catch {}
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
  const body=language==='ja'?`CLEARFIELD SYSTEMS ご担当者様\n\n${message}\n\nご希望の時期：\nご予算の目安：\nお名前・会社名：\n`:`Hello CLEARFIELD SYSTEMS,\n\n${message}\n\nPreferred timeline:\nApproximate budget:\nName / Company:\n`;
  location.href=`mailto:info@clearfieldsystems.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
document.getElementById('inquiry-message').addEventListener('input',event=>event.target.setCustomValidity(''));
const dialog=document.getElementById('image-dialog');
document.querySelectorAll('[data-zoom],[data-zoom-plant]').forEach(button=>button.addEventListener('click',()=>{
  const img=document.getElementById('dialog-image');
  img.src=button.hasAttribute('data-zoom-plant')?`assets/plant-${language}.webp`:button.dataset.zoom;
  img.alt=button.querySelector('img[data-plant],.work-phone img,.sept-display img,.cami-screen')?.alt||'App / service screen';
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
