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
function mode(){document.body.classList.toggle('still',paused);const btn=$('#freeze');btn.innerHTML=paused?'<svg class="hi" aria-hidden="true" viewBox="0 0 24 24" fill="none" width="19" height="19" stroke-linecap="round" stroke-linejoin="round"><path d="M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z" stroke="currentColor" strokeLinejoin="round" stroke-width="1.5"/></svg> Play':'<svg class="hi" aria-hidden="true" viewBox="0 0 24 24" fill="none" width="19" height="19" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7C4 5.58579 4 4.87868 4.43934 4.43934C4.87868 4 5.58579 4 7 4C8.41421 4 9.12132 4 9.56066 4.43934C10 4.87868 10 5.58579 10 7V17C10 18.4142 10 19.1213 9.56066 19.5607C9.12132 20 8.41421 20 7 20C5.58579 20 4.87868 20 4.43934 19.5607C4 19.1213 4 18.4142 4 17V7Z" stroke="currentColor" stroke-width="1.5"/><path d="M14 7C14 5.58579 14 4.87868 14.4393 4.43934C14.8787 4 15.5858 4 17 4C18.4142 4 19.1213 4 19.5607 4.43934C20 4.87868 20 5.58579 20 7V17C20 18.4142 20 19.1213 19.5607 19.5607C19.1213 20 18.4142 20 17 20C15.5858 20 14.8787 20 14.4393 19.5607C14 19.1213 14 18.4142 14 17V7Z" stroke="currentColor" stroke-width="1.5"/></svg> Pause';btn.ariaLabel=paused?'Play motion':'Pause motion';render()}
$('#freeze').onclick=()=>{paused=!paused;mode()};media.onchange=()=>{paused=media.matches;mode()};mode();
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
for(const link of document.querySelectorAll('[data-photo]')){
 const preview=()=>{const img=$('.preview img'),src='assets/'+link.dataset.photo+'.webp';if(img.getAttribute('src')===src)return;img.src=src;img.alt='Maritime photograph';if(!paused)img.animate([{clipPath:'inset(0 100% 0 0)',scale:'1.1'},{clipPath:'inset(0)',scale:'1'}],{duration:550,easing:'ease-out'})};link.onmouseenter=link.onfocus=preview;
}
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){reveal.unobserve(e.target);if(!paused)e.target.animate([{translate:'0 34px',opacity:.3},{translate:'0',opacity:1}],{duration:620,easing:'ease-out'})}}));document.querySelectorAll('main h2,.list a,.mosaic button,.links a').forEach(e=>reveal.observe(e));
for(const a of document.querySelectorAll('.list a,.links a'))a.insertAdjacentHTML('beforeend','<svg class="hi" aria-hidden="true" viewBox="0 0 24 24" fill="none" width="19" height="19" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6.65032C9 6.65032 15.9383 6.10759 16.9154 7.08463C17.8924 8.06167 17.3496 15 17.3496 15M16.5 7.5L6.5 17.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" stroke-width="1.5"/></svg>');
