/* Efeitos visuais: progresso de rolagem, faixa de ferramentas, brilho que segue o mouse */
(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Barra de progresso */
const sp=document.createElement('div');sp.className='sp';sp.setAttribute('aria-hidden','true');document.body.prepend(sp);
const upd=()=>{const h=document.documentElement.scrollHeight-innerHeight;sp.style.setProperty('--p',h>0?Math.min(scrollY/h,1):0)};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();

/* Faixa com as ferramentas */
const S=(window.M365&&window.M365.SERVICES)||[];
const hero=$('.hero');
if(S.length&&hero){
  const set=S.map(s=>`<span><img src="${s.img}" alt="">${s.name.replace('Microsoft ','').replace(' e OneDrive','')}</span>`).join('');
  const m=document.createElement('div');m.className='marquee';m.setAttribute('aria-hidden','true');
  m.innerHTML=`<div class="mq-track">${set}${set}</div>`;
  hero.after(m);
}

/* Entrada escalonada dos cards */
$$('.grid').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i%4)*.09+'s')));

/* Brilho que segue o mouse nos cards */
document.addEventListener('pointermove',e=>{
  const c=e.target.closest&&e.target.closest('.card');
  if(!c)return;const r=c.getBoundingClientRect();
  c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');
},{passive:true});

/* Hero: luz e leve inclinação com o mouse */
if(hero&&!reduce&&matchMedia('(hover:hover)').matches){
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px');
    hero.style.setProperty('--px',(x-.5).toFixed(3));hero.style.setProperty('--py',(y-.5).toFixed(3));
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--px',0);hero.style.setProperty('--py',0)});
}
})();
