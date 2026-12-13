(() => {
'use strict';
const $=id=>document.getElementById(id);
const key=$('key'), hash=$('hash'), status=$('status'), make=$('make');
let epoch=0;
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
function reset(message='کلید و هش از صفحه پاک شدند.'){
  epoch++;
  key.value='';hash.value='';key.type='password';$('show').textContent='نمایش کلید';$('show').setAttribute('aria-pressed','false');
  $('results').hidden=true;$('clear').disabled=true;make.disabled=false;status.textContent=message;
}
make.addEventListener('click',async()=>{
  if(key.value&&!window.confirm('با ساخت کلید جدید، کلید قبلی از این صفحه پاک می‌شود. ادامه می‌دهی؟'))return;
  reset('در حال ساخت کلید…');const request=epoch;make.disabled=true;
  try {
    const bytes=crypto.getRandomValues(new Uint8Array(32)), raw=hex(bytes);bytes.fill(0);
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
    if(request!==epoch)return;
    key.value=raw;hash.value=hex(new Uint8Array(digest));$('results').hidden=false;$('clear').disabled=false;status.textContent='کلید و هش آماده‌اند. کلید خصوصی را ذخیره کن.';
  } catch {
    if(request===epoch)reset('این مرورگر Web Crypto را در این صفحه در دسترس نمی‌گذارد.');
  } finally {if(request===epoch)make.disabled=false;}
});
$('show').addEventListener('click',()=>{
  const reveal=key.type==='password';key.type=reveal?'text':'password';$('show').textContent=reveal?'پنهان‌کردن کلید':'نمایش کلید';$('show').setAttribute('aria-pressed',String(reveal));
});
async function copy(field,label){
  if(!field.value)return;
  try {await navigator.clipboard.writeText(field.value);status.textContent=label+' کپی شد.';}
  catch {field.focus();if(field===key&&key.type==='password'){$('show').click();}field.select();status.textContent='دسترسی کپی خودکار نبود؛ متن انتخاب‌شده را دستی کپی کن.';}
}
$('copy-key').addEventListener('click',()=>copy(key,'کلید خصوصی'));
$('copy-hash').addEventListener('click',()=>copy(hash,'هش'));
$('clear').addEventListener('click',()=>reset());
window.addEventListener('pagehide',()=>reset('برای ساخت دوباره، دکمهٔ ساخت کلید را بزن.'));
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
})();
