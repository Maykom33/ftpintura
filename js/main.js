/* Núcleo: helpers, rastreamento, renderização de conteúdo, carregamento de imagens */
(()=>{
const C=window.FT_CONFIG,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const track=(n,p={})=>{try{(window.dataLayer=window.dataLayer||[]).push({event:n,...p});window.gtag&&gtag('event',n,p);window.fbq&&fbq('trackCustom',n,p)}catch(e){}};
const waLink=t=>C.whatsapp?`https://wa.me/${C.whatsapp.replace(/\D/g,'')}${t?'?text='+encodeURIComponent(t):''}`:null;
window.FT={C,$,$$,track,waLink};
/* Carrega scripts de rastreamento só se houver ID configurado */
const addJS=s=>{const e=document.createElement('script');e.async=true;e.src=s;document.head.appendChild(e)};
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
if(C.gtm){dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});addJS('https://www.googletagmanager.com/gtm.js?id='+C.gtm)}
const gid=C.ga4||C.gadsId;if(gid){addJS('https://www.googletagmanager.com/gtag/js?id='+gid);gtag('js',new Date());C.ga4&&gtag('config',C.ga4);C.gadsId&&gtag('config',C.gadsId)}
if(C.metaPixel){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};n.queue=[];n.loaded=!0;t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',C.metaPixel);fbq('track','PageView')}
/* Imagens: usa a foto real se existir; senão mantém o placeholder ilustrativo */
FT.loadImg=el=>{const f=el.dataset.img,r=el.dataset.remote;if(!f)return;el.classList.add('loading');
 const done=()=>el.classList.remove('loading');
 const t=(u,fail)=>{const i=new Image();i.decoding='async';i.onload=()=>{el.style.backgroundImage=`url(${u})`;el.classList.add('has');done()};i.onerror=fail;i.src=u};
 /* 1º foto própria em assets/images; 2º foto gratuita (Pexels); 3º placeholder */
 t('assets/images/'+f,()=>r?t(r,done):done())};
/* Renderização */
$('#cards').innerHTML=FT_SERVICES.map(s=>`<article class="card"><div class="card-img ph" data-img="${s.img}" data-remote="${s.r||''}" role="img" aria-label="Imagem ilustrativa: ${s.n}"></div><div class="card-body"><i data-lucide="${s.i}"></i><h3>${s.n}</h3><p>${s.d}</p><a class="link" href="#orcamento" data-service="${s.f||s.n}" data-track="clique_orcamento">Solicitar orçamento</a></div></article>`).join('');
const cats=[["todos","Todos"],["residencial","Residencial"],["comercial","Comercial"],["fachadas","Fachadas"],["madeira","Madeira"],["acabamentos","Acabamentos"]];
$('#filters').innerHTML=cats.map(([k,l],i)=>`<button type="button" data-f="${k}" aria-pressed="${!i}">${l}</button>`).join('');
$('#gallery').innerHTML=FT_GALLERY.map((g,i)=>`<button class="g-item" data-cat="${g.cat}" data-i="${i}" aria-label="Ampliar: ${g.alt}"><div class="ph" data-img="${g.img}"><span style="left:12px;bottom:12px">Espaço para foto — ${g.cat}</span></div></button>`).join('');
$('#diffs').innerHTML=FT_DIFFS.map(([i,t])=>`<div class="diff rv"><i data-lucide="${i}"></i><h3>${t}</h3></div>`).join('');
const T=C.testimonials;
$('#tests').innerHTML=T.length?T.map(t=>`<figure class="test rv">${t.foto?`<img src="${t.foto}" alt="" loading="lazy">`:''}<div class="stars" aria-label="Nota ${t.nota} de 5">${'★'.repeat(t.nota||5)}</div><blockquote>${t.texto}</blockquote><figcaption><strong>${t.nome}</strong></figcaption></figure>`).join('')
 :`<div class="empty"><p>As avaliações dos nossos clientes aparecerão aqui. Já contratou a FT Pinturas? Conte como foi sua experiência no Google.</p>${C.googleReviewUrl?`<a class="btn btn-dark" href="${C.googleReviewUrl}" target="_blank" rel="noopener" data-track="clique_avaliar_google">Avaliar no Google</a>`:'<a class="btn btn-dark" href="#contato">Fale com a gente</a>'}</div>`;
const info=[];
info.push(`<li><a href="${waLink()||'#orcamento'}" data-wa data-track="clique_whatsapp">WhatsApp: ${C.whatsapp?'falar agora':'solicite pelo formulário'}</a></li>`);
if(C.instagram)info.push(`<li><a href="${C.instagram}" target="_blank" rel="noopener" data-track="clique_instagram">Instagram</a></li>`);
info.push(`<li>Atendimento: ${C.regiao}</li>`);if(C.horario)info.push(`<li>Horário: ${C.horario}</li>`);
$('#info').innerHTML=info.join('');
$$('[data-wa]').forEach(a=>{const l=waLink();if(l){a.href=l;a.target='_blank';a.rel='noopener'}else a.href='#orcamento'});
$('#yr').textContent=new Date().getFullYear();
$$('.ph[data-img]').forEach(FT.loadImg);
document.addEventListener('click',e=>{const t=e.target.closest('[data-track]');if(t)track(t.dataset.track)});
window.addEventListener('load',()=>window.lucide&&lucide.createIcons());
if(window.lucide)lucide.createIcons();
})();
