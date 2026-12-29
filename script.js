'use strict';
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav-links');
function closeMenu(){ menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); nav.classList.remove('is-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('is-open');}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu();});
document.getElementById('year').textContent=String(new Date().getFullYear());
const form=document.getElementById('contactForm');
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 const data=new FormData(form);
 const name=String(data.get('name')).trim(),email=String(data.get('email')).trim(),message=String(data.get('message')).trim();
 const status=document.getElementById('formStatus');
 if(name.length<2||message.length<10){status.textContent='Please enter your name and a message of at least 10 characters.';return;}
 const subject='Portfolio enquiry from '+name;
 const body='Hi Satendra,\n\n'+message+'\n\nRegards,\n'+name+'\n'+email;
 const url='mailto:satendrakul786@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 status.textContent='Your email draft is ready. Send it in your mail app, or use the direct email link above. Your message has not been sent yet.';
 window.location.href=url;
});
