const bar = document.getElementById('progress');
function update() {
  const range = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (range > 0 ? Math.min(100, Math.max(0, scrollY / range * 100)) : 0) + '%';
}
addEventListener('scroll', update, {passive:true});
addEventListener('resize', update);
update();
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:550,easing:'cubic-bezier(.2,.7,.2,1)'});
      io.unobserve(e.target);
    }
  }),{threshold:.12});
  document.querySelectorAll('.section,.project,.stats').forEach(x=>io.observe(x));
}
