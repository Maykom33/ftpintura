/* Orçamento em etapas → mensagem organizada → WhatsApp */
(()=>{
const {$,$$,track,waLink}=FT;
const Q=[["servico","Qual serviço você procura?",["Pintura residencial","Pintura comercial","Pintura industrial","Pintura de fachada","Madeira","Outro"]],
["tamanho","Qual é o tamanho aproximado do projeto?",["Pequeno","Médio","Grande","Ainda não sei"]],
["prazo","Quando pretende realizar?",["O mais rápido possível","Nos próximos 15 dias","No próximo mês","Apenas pesquisando"]]];
const radios=Q.map(([k,t,o])=>`<fieldset class="qs"><legend>${t}</legend>${o.map(v=>`<label class="opt"><input type="radio" name="${k}" value="${v}"><span>${v}</span></label>`).join('')}</fieldset>`).join('');
$('#qsteps').innerHTML=radios+`<fieldset class="qs"><legend>Conte um pouco mais.</legend><label class="f" for="detalhes">Detalhes do ambiente, cores, situação atual (opcional)</label><textarea id="detalhes" name="detalhes" maxlength="800"></textarea></fieldset>
<fieldset class="qs"><legend>Como podemos entrar em contato?</legend><label class="f" for="nome">Nome</label><input id="nome" name="nome" type="text" autocomplete="name"><label class="f" for="tel">Telefone</label><input id="tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="(41) 90000-0000"><label class="f" for="local">Bairro/cidade</label><input id="local" name="local" type="text"></fieldset>`;
const steps=$$('.qs'),bar=$('.prog'),err=$('#qerr'),next=$('#qnext'),back=$('#qback');let s=0,started=false;
const val=k=>($('[name='+k+']:checked')||{}).value||'';
const check=()=>{const m=['Escolha um serviço para continuar.','Escolha o tamanho aproximado.','Escolha quando pretende realizar.'][s];
 if(s<3)return val(Q[s][0])?'':m;
 if(s===4){if($('#nome').value.trim().length<2)return'Informe seu nome.';if(!/^\d{10,13}$/.test($('#tel').value.replace(/\D/g,'')))return'Informe um telefone com DDD, por exemplo (41) 90000-0000.';if($('#local').value.trim().length<2)return'Informe seu bairro ou cidade.'}return''};
const go=n=>{s=n;steps.forEach((e,i)=>e.classList.toggle('on',i===s));bar.firstElementChild.style.width=(s+1)*20+'%';bar.setAttribute('aria-valuenow',s+1);
 back.style.visibility=s?'visible':'hidden';next.textContent=s===4?'Enviar pelo WhatsApp':'Continuar';err.textContent=''};
const message=()=>`Olá! Vim pelo site da FT Pinturas e gostaria de solicitar um orçamento.\n\n*Serviço:* ${val('servico')}\n*Tamanho do projeto:* ${val('tamanho')}\n*Prazo:* ${val('prazo')}\n*Detalhes:* ${$('#detalhes').value.trim()||'Não informado'}\n\n*Nome:* ${$('#nome').value.trim()}\n*Telefone:* ${$('#tel').value.trim()}\n*Bairro/cidade:* ${$('#local').value.trim()}`;
next.onclick=()=>{const m=check();if(m){err.textContent=m;return}
 if(s<4){go(s+1);return}
 track('envio_formulario');const l=waLink(message());
 if(l){track('clique_whatsapp');window.open(l,'_blank','noopener')}
 else err.textContent='O WhatsApp da empresa ainda não foi configurado (js/config.js, campo whatsapp).'};
back.onclick=()=>s&&go(s-1);
$('#qform').addEventListener('change',()=>{if(!started){started=true;track('inicio_formulario')}});
$('#qform').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();next.click()}});
/* Botões "Solicitar orçamento" dos cards já marcam o serviço */
document.addEventListener('click',e=>{const a=e.target.closest('[data-service]');if(!a)return;const r=$(`[name=servico][value="${a.dataset.service}"]`);if(r){r.checked=true;go(0)}});
go(0);
})();
