// Law Office of Mario Zapata — main.js
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.getElementById('mobile-nav');
const mobileLinks = mobileNav ? mobileNav.querySelectorAll('a') : [];
function openNav() { mobileNav.classList.add('open'); mobileNav.setAttribute('aria-hidden','false'); hamburger.setAttribute('aria-expanded','true'); mobileLinks.forEach(a=>a.removeAttribute('tabindex')); }
function closeNav() { mobileNav.classList.remove('open'); mobileNav.setAttribute('aria-hidden','true'); hamburger.setAttribute('aria-expanded','false'); mobileLinks.forEach(a=>a.setAttribute('tabindex','-1')); }
if (hamburger && mobileNav) {
  hamburger.addEventListener('click',()=>mobileNav.classList.contains('open')?closeNav():openNav());
  mobileLinks.forEach(l=>l.addEventListener('click',closeNav));
  document.addEventListener('click',e=>{if(!mobileNav.contains(e.target)&&!hamburger.contains(e.target))closeNav();});
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',function(e){const t=document.querySelector(this.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});
});
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
const form=document.querySelector('.contact-form');
if(form)form.addEventListener('submit',()=>{const b=form.querySelector('button[type="submit"]');if(b){b.textContent='Sending...';b.disabled=true;}});
