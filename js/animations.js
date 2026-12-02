/* Hero: pincel pintando a parede (SVG + dashoffset + displacement). Roda uma vez por sessão. */
(()=>{
const {$,$$}=FT,coats=$$('.coat'),brush=$('#brush'),lines=$$('.hero .ln');
const L=coats[0].getTotalLength(),DUR=6200;
const low=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.hardwareConcurrency||4)<=2||(navigator.connection&&navigator.connection.saveData);
let seen=false;try{seen=sessionStorage.getItem('ft-intro')}catch(e){}
coats.forEach(p=>{p.style.strokeDasharray=L;p.style.strokeDashoffset=L});
const ease=t=>.5-Math.cos(Math.PI*t)/2;
let raf,t0,done=false;
/* Cerdas do pincel + respingos de tinta durante a pintura */
const bris=$('#bris'),NS='http://www.w3.org/2000/svg';
for(let i=0;i<40;i++){const l=document.createElementNS(NS,'line'),y=-112+i*5.7;l.setAttribute('x1',-38);l.setAttribute('x2',16);l.setAttribute('y1',y);l.setAttribute('y2',y+(Math.random()*3-1.5));l.setAttribute('stroke',i%3?'#cdb994':'#e9dcc2');l.setAttribute('stroke-width',1.3);bris&&bris.appendChild(l)}
const spl=$('#spl');let lastS=0;
const spat=pt=>{if(!spl||done||performance.now()-lastS<110)return;lastS=performance.now();const c=document.createElementNS(NS,'circle');c.setAttribute('cx',pt.x-10+Math.random()*50);c.setAttribute('cy',pt.y+Math.random()*250-125);c.setAttribute('r',2+Math.random()*5);c.setAttribute('class','drop');spl.appendChild(c);setTimeout(()=>c.remove(),1000)};
const apply=p=>{coats.forEach(c=>c.style.strokeDashoffset=L*(1-p));
 const pt=coats[0].getPointAtLength(L*p);spat(pt);brush.setAttribute('transform',`translate(${pt.x} ${pt.y})`);
 lines.forEach(l=>+l.dataset.at<=p&&l.classList.add('in'))};
const finish=()=>{if(done)return;done=true;cancelAnimationFrame(raf);apply(1);lines.forEach(l=>l.classList.add('in'));
 document.body.classList.add('painted');try{sessionStorage.setItem('ft-intro',1)}catch(e){}
 /* Pincel sai da tela */
 brush.style.transition='transform .9s cubic-bezier(.6,0,.9,.4),opacity .9s';brush.style.transform='translate(900px,40px)';brush.style.opacity=0;setTimeout(()=>brush.remove(),1000)};
const step=n=>{t0=t0||n;const p=Math.min((n-t0)/DUR,1);apply(ease(p));p<1?raf=requestAnimationFrame(step):finish()};
if(low||seen){brush.remove();coats.forEach(c=>c.style.strokeDashoffset=0);lines.forEach(l=>l.classList.add('in'));done=true;document.body.classList.add('painted')}
else raf=requestAnimationFrame(step);
$('#skipIntro').addEventListener('click',finish);
addEventListener('scroll',()=>{if(scrollY>40&&!done)finish()},{passive:true});
})();

/* Parallax moderado da parede com o mouse (só desktop) */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const hero=FT.$('.hero');hero.addEventListener('mousemove',e=>{hero.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));hero.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))})}
