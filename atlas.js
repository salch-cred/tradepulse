const $=s=>document.querySelector(s), hero=$('header'), media=matchMedia('(prefers-reduced-motion: reduce)');
let paused=media.matches,pending=false;
const clamp=v=>Math.min(1,Math.max(v,0));
function render(){
 pending=false;
 const p=paused?0:clamp(-hero.getBoundingClientRect().top/Math.max(1,hero.offsetHeight-$('.stage').offsetHeight));
 const smooth=x=>x*x*(3-2*x);
 hero.style.setProperty('--p',p);hero.style.setProperty('--q',smooth(clamp((p-.08)/.22)));hero.style.setProperty('--r',smooth(clamp((p-.6)/.23)));
 $('.intro').inert=p>.25;$('.arrival').inert=p<.68;
}
function update(){if(!pending){requestAnimationFrame(render);pending=true}}
function mode(){document.body.classList.toggle('still',paused);const btn=$('#freeze');btn.textContent=paused?'▷  Play':'Ⅱ  Pause';btn.ariaLabel=paused?'Play motion':'Pause motion';render()}
$('#freeze').onclick=()=>{paused=!paused;mode()};media.onchange=()=>{paused=media.matches;mode()};mode();
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
for(const link of document.querySelectorAll('[data-photo]')){
 const preview=()=>{const img=$('.preview img'),src='assets/'+link.dataset.photo+'.webp';if(img.getAttribute('src')===src)return;img.src=src;img.alt='Maritime photograph';if(!paused)img.animate([{clipPath:'inset(0 100% 0 0)',scale:'1.1'},{clipPath:'inset(0)',scale:'1'}],{duration:550,easing:'ease-out'})};link.onmouseenter=link.onfocus=preview;
}
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){reveal.unobserve(e.target);if(!paused)e.target.animate([{translate:'0 34px',opacity:.3},{translate:'0',opacity:1}],{duration:620,easing:'ease-out'})}}));document.querySelectorAll('main h2,.list a,.mosaic button,.links a').forEach(e=>reveal.observe(e));