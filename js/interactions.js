/* Interações: header, menu, seção ativa, reveal, filtros, lightbox, comparador, cursor */
(()=>{
const {$,$$}=FT,body=document.body,hd=$('.site-header'),burger=$('.burger');
addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>innerHeight*.6),{passive:true});
const setMenu=o=>{body.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};
burger.addEventListener('click',()=>setMenu(!body.classList.contains('menu-open')));
$$('nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
/* Revelação na rolagem (Intersection Observer) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
/* Indicador de seção atual */
const links=$$('nav a[href^="#"]:not(.btn)'),map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const grp={inicio:'inicio',servicos:'servicos',projetos:'projetos','antes-depois':'projetos',sobre:'sobre',diferenciais:'sobre',orcamento:'contato',depoimentos:'contato',contato:'contato'};
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a===map.get(grp[e.target.id])))}}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>so.observe(s));
/* Comparador antes/depois: mouse, toque e teclado via input range */
const ba=$('#ba'),r=$('#baRange');r.addEventListener('input',()=>ba.style.setProperty('--p',r.value+'%'));
/* Filtros */
const items=$$('.g-item');let vis=items;
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 items.forEach(i=>i.hidden=!(b.dataset.f==='todos'||i.dataset.cat===b.dataset.f));vis=items.filter(i=>!i.hidden)});
/* Lightbox */
const lb=$('#lb'),li=$('#lbImg');let cur=0,opener;
const show=i=>{cur=(i+vis.length)%vis.length;const src=vis[cur].querySelector('.ph');li.style.backgroundImage=src.classList.contains('has')?src.style.backgroundImage:'';li.classList.toggle('has',src.classList.contains('has'));li.setAttribute('aria-label',vis[cur].getAttribute('aria-label'))};
const open=i=>{opener=document.activeElement;lb.hidden=false;show(i);$('.lb-x').focus()},close=()=>{lb.hidden=true;opener&&opener.focus()};
$('#gallery').addEventListener('click',e=>{const b=e.target.closest('.g-item');if(b)open(vis.indexOf(b))});
$('.lb-x').onclick=close;$('.lb-p').onclick=()=>show(cur-1);$('.lb-n').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
/* Cursor personalizado: só desktop com mouse, nunca esconde o cursor do sistema */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const c=document.createElement('div');c.className='cursor';c.setAttribute('aria-hidden','true');body.appendChild(c);let x=0,y=0,tx=0,ty=0;
 addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});(function f(){x+=(tx-x)*.25;y+=(ty-y)*.25;c.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(f)})();
 document.addEventListener('mouseover',e=>c.classList.toggle('big',!!e.target.closest('a,button,.ba')))}
})();

/* Cards com inclinação 3D e botões magnéticos (desktop, sem reduced-motion) */
(()=>{const {$$}=FT;if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
$$('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.28}px`});b.addEventListener('pointerleave',()=>b.style.translate='')})})();
