'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav-links');
if(menu && nav){
 const closeMenu = () => {
   menu.setAttribute('aria-expanded','false');
   menu.setAttribute('aria-label','Open navigation');
   nav.classList.remove('is-open');
 };
 menu.addEventListener('click',()=>{
   const open=menu.getAttribute('aria-expanded')==='true';
   if(open)closeMenu();
   else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('is-open');}
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',event=>{
   if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}
 });
 window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu();});
}
const year=document.getElementById('year');
if(year)year.textContent=String(new Date().getFullYear());
const form=document.getElementById('contactForm');
if(form){
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const name=String(data.get('name')).trim(),email=String(data.get('email')).trim(),message=String(data.get('message')).trim();
  const status=document.getElementById('formStatus');
  if(name.length<2 || message.length<10){status.textContent='Please enter your name and a message of at least 10 characters.';return;}
  const subject='Portfolio enquiry from '+name;
  const body='Hi Satendra,\n\n'+message+'\n\nRegards,\n'+name+'\n'+email;
  const url='mailto:satendrakul786@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  status.textContent='Your email draft is ready. Send it in your mail app, or use the direct email link. Your message has not been sent yet.';
  window.location.href=url;
 });
}

// Motion system: enhancement only, observes each section once and respects accessibility preferences.
(function motionSystem(){
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 const stage=document.getElementById('appStage');
 // Interactive authentic website screens, with keyboard-accessible buttons and responsive device motion.
 document.querySelectorAll('.desktop-showcase').forEach(showcase=>{
  const buttons=[...showcase.querySelectorAll('[data-web]')];
  const images=[...showcase.querySelectorAll('.web-shot')];
  const announce=showcase.querySelector('.web-status');
  const setWeb = mode=>{
   if(!['home','services'].includes(mode))return;
   showcase.dataset.webView=mode;
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.web===mode)));
   images.forEach(img=>img.setAttribute('aria-hidden',String(!img.classList.contains('web-'+mode))));
   if(announce)announce.textContent=(mode==='home'?'Homepage':'Services website')+' shown.';
  };
  buttons.forEach(button=>button.addEventListener('click',()=>setWeb(button.dataset.web)));
  setWeb('home');
  const visual=showcase.querySelector('.desktop-stage');
  if(visual && window.matchMedia('(hover:hover) and (pointer:fine)').matches){
   let raf=0;
   const reset=()=>{if(raf)cancelAnimationFrame(raf);raf=0;visual.style.setProperty('--dx','0px');visual.style.setProperty('--dy','0px');};
   visual.addEventListener('pointermove',ev=>{
    if(reduce.matches)return;
    const rect=visual.getBoundingClientRect();
    const x=(ev.clientX-rect.left)/rect.width-.5, y=(ev.clientY-rect.top)/rect.height-.5;
    if(raf)cancelAnimationFrame(raf);
    raf=requestAnimationFrame(()=>{visual.style.setProperty('--dx',(x*12)+'px');visual.style.setProperty('--dy',(y*9)+'px');raf=0;});
   });
   visual.addEventListener('pointerleave',reset);reduce.addEventListener?.('change',reset);
  }
 });
 if(stage){
  const btns=[...document.querySelectorAll('.screen-options button')];
  const labels={home:'Property discovery',post:'Post a property',help:'Help centre'};
  btns.forEach(btn=>btn.addEventListener('click',()=>{
   const screen=btn.dataset.screen;
   if(!Object.hasOwn(labels,screen))return;
   stage.dataset.screen=screen;
   stage.classList.remove('reveal-visual');
   btns.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   const status=document.getElementById('screen-status');
   if(status)status.textContent=labels[screen]+' screenshot highlighted.';
  }));
 }
 const clearMotion=()=>{
  document.documentElement.classList.remove('motion-ready');
  document.querySelectorAll('.reveal-pending').forEach(el=>el.classList.add('is-visible'));
  const art=document.querySelector('.hero-art');
  if(art){art.style.setProperty('--px','0px');art.style.setProperty('--py','0px');}
 };
 if(!reduce.matches && 'IntersectionObserver' in window){
  document.documentElement.classList.add('motion-ready');
  const selectors='.studio-visual-heading,.visual-feature,.section-heading,.feature-copy,.motion-title,.motion-card,.motion-product,.desktop-showcase,.case-web-gallery figure,.project-card,.archive-heading,.archive-card,.about-grid>div,.job,.skills-grid article,.process,.education-grid article,.contact-grid>div,.contact-form,.case-top,.case-hero-media,.case-challenge,.case-process,.case-result,.case-next,.gallery,.detail-image';
  const reveal=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target;el.classList.add('is-visible');reveal.unobserve(el);
   });
  },{threshold:.06,rootMargin:'0px 0px -24px 0px'});
  document.querySelectorAll(selectors).forEach(el=>{
   const parent=el.parentElement;
   const siblings=Array.from(parent.children).filter(x=>x.matches('.project-card,.archive-card,.motion-card,.motion-product,.job,.skills-grid article,.education-grid article,.about-grid>div,.contact-form'));
   if(siblings.includes(el))el.style.setProperty('--reveal-delay',Math.min(siblings.indexOf(el),3)*65+'ms');
   if(el.getBoundingClientRect().top>window.innerHeight-30){el.classList.add('reveal-pending');reveal.observe(el);}
  });
  if(stage){stage.classList.add('reveal-visual');reveal.observe(stage);}
  const art=document.querySelector('.hero-art');
  if(art && window.matchMedia('(hover:hover) and (pointer:fine)').matches){
   let frame=0;
   art.addEventListener('pointermove',ev=>{
    if(reduce.matches)return;
    const rect=art.getBoundingClientRect();
    const x=Math.max(-1,Math.min(1,(ev.clientX-rect.left)/rect.width*2-1));
    const y=Math.max(-1,Math.min(1,(ev.clientY-rect.top)/rect.height*2-1));
    if(frame)cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{art.style.setProperty('--px',x*9+'px');art.style.setProperty('--py',y*8+'px');frame=0;});
   });
   art.addEventListener('pointerleave',()=>{if(frame)cancelAnimationFrame(frame);frame=0;art.style.setProperty('--px','0px');art.style.setProperty('--py','0px');});
  }
  reduce.addEventListener?.('change',()=>{if(reduce.matches){reveal.disconnect();clearMotion();}});
 }
 // Navigation position indicator and a lightweight scroll-reading progress line.
 const bar=document.querySelector('.scroll-progress span');
 const links=Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
 const sections=links.map(a=>({a,section:document.getElementById(a.getAttribute('href').slice(1))})).filter(x=>x.section);
 let ticking=false;
 function update(){
  const height=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  if(bar)bar.style.transform='scaleX('+Math.max(0,Math.min(1,window.scrollY/height))+')';
  let active=null;for(const item of sections){if(item.section.getBoundingClientRect().top<=Math.min(window.innerHeight*.38,200))active=item;}
  for(const item of sections){if(item===active)item.a.setAttribute('aria-current','location');else item.a.removeAttribute('aria-current');}
  ticking=false;
 }
 function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
 window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update();
})();


// Native, in-card playback. Never move the media into a page-level overlay.
(function motionGallery(){
 const videos=[...document.querySelectorAll('#motion .motion-inline video')];
 videos.forEach(video=>{
  video.addEventListener('play',()=>{videos.forEach(other=>{if(other!==video&&!other.paused)other.pause();});});
 });
 document.querySelectorAll('.nav-links a,.brand').forEach(link=>link.addEventListener('click',()=>{
  if(link.getAttribute('href')!=='#motion')videos.forEach(video=>video.pause());
 }));
 window.addEventListener('pagehide',()=>videos.forEach(video=>video.pause()));
})();

// Accessible horizontal reels: no automatic movement while watching a film.
(function reelCarousel(){
 const track=document.getElementById('reelTrack'),prev=document.getElementById('reelPrev'),next=document.getElementById('reelNext'),counter=document.getElementById('reelCounter');
 if(!track||!prev||!next||!counter)return;
 const cards=[...track.querySelectorAll('.motion-card')],reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const step=()=>cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:track.clientWidth;
 const update=()=>{
  const rect=track.getBoundingClientRect(),left=rect.left,right=rect.right;
  const visible=cards.map((card,i)=>({i,r:card.getBoundingClientRect()})).filter(({r})=>Math.min(r.right,right)-Math.max(r.left,left)>r.width*.45);
  if(visible.length)counter.textContent=(visible[0].i+1)+'–'+(visible.at(-1).i+1)+' / '+cards.length;
  prev.disabled=track.scrollLeft<=2; next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-3;
 };
 const move=direction=>track.scrollBy({left:step()*direction,behavior:reduced.matches?'auto':'smooth'});
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 track.addEventListener('keydown',event=>{if(event.target!==track)return;if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}else if(event.key==='Home'||event.key==='End'){event.preventDefault();track.scrollTo({left:event.key==='Home'?0:track.scrollWidth,behavior:reduced.matches?'auto':'smooth'});}});
 let ticking=false;track.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{update();ticking=false;});}},{passive:true});
 if('ResizeObserver'in window)new ResizeObserver(update).observe(track);else window.addEventListener('resize',update);update();
})();

// Precision motion: light follows the pointer inside the portrait frame, never the whole page.
(function studioLight(){
 const frame=document.querySelector('.studio-art');
 if(!frame||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let tick=0;frame.addEventListener('pointermove',event=>{const rect=frame.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width*100,y=(event.clientY-rect.top)/rect.height*100;if(tick)cancelAnimationFrame(tick);tick=requestAnimationFrame(()=>{frame.style.setProperty('--glow-x',x+'%');frame.style.setProperty('--glow-y',y+'%');tick=0;});});frame.addEventListener('pointerleave',()=>{if(tick)cancelAnimationFrame(tick);tick=0;frame.style.removeProperty('--glow-x');frame.style.removeProperty('--glow-y');});
})();
