(() => {
const {SERVICES,CONFIG:C}=window.M365,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const f=$('#quoteForm');let step=1;const TOTAL=3;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tools=()=>$$('input[name=ferramentas]:checked',f).map(i=>i.value);

$('#toolList').innerHTML=SERVICES.map(s=>`<label class="chip"><input type="checkbox" name="ferramentas" value="${s.id}"><span><img class="ci" src="${s.img}" alt="">${s.name.replace('Microsoft ','')}</span></label>`).join('');
function renderSvc(){
 const keep=new Set($$('input[name=servicos]:checked',f).map(i=>i.value)),box=$('#svcList'),sel=SERVICES.filter(s=>tools().includes(s.id));
 box.innerHTML=sel.length?sel.map(s=>`<div class="svc-group"><b>${s.name}</b><div class="chips">${s.items.map(i=>{const v=s.name+': '+i;return `<label class="chip"><input type="checkbox" name="servicos" value="${esc(v)}" ${keep.has(v)?'checked':''}><span>${i}</span></label>`}).join('')}</div></div>`).join(''):
 `<p class="hint">${$('#unsure').checked?'Sem problema! Descreva sua necessidade abaixo e indicamos o melhor caminho.':'Escolha uma ferramenta acima para ver os serviços.'}</p>`}
renderSvc();
$('#toolList').addEventListener('change',renderSvc);$('#unsure').addEventListener('change',renderSvc);

/* Máscara de telefone */
const tel=$('#tel');tel.addEventListener('input',()=>{const d=tel.value.replace(/\D/g,'').slice(0,11);
 tel.value=(d.length>10?d.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3'):d.length>6?d.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3'):d.length>2?d.replace(/(\d{2})(\d*)/,'($1) $2'):d).replace(/-$/,'')});

/* Arquivos (apenas nomes; sem upload nesta versão) */
f.elements['arquivos[]'].addEventListener('change',e=>{const fl=[...e.target.files];let m='';
 if(fl.length>5)m='Escolha no máximo 5 arquivos.';else if(fl.some(x=>x.size>10*1048576))m='Cada arquivo deve ter até 10 MB.';
 if(m)e.target.value='';setErr('arquivos',m);$('#fileNames').innerHTML=m?'':fl.map(x=>`<li>${esc(x.name)}</li>`).join('')});

/* Validação */
const R={nome:v=>v.trim().split(/\s+/).filter(Boolean).length>=2||'Informe nome e sobrenome.',
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Informe um e-mail válido, como nome@email.com.',
 telefone:v=>/^\(\d{2}\) \d{4,5}-\d{4}$/.test(v)||'Informe DDD e número, como (11) 91234-5678.',
 objetivo:v=>!!v||'Escolha o objetivo do projeto.',
 descricao:v=>v.trim().length>=20||'Conte um pouco mais (mínimo de 20 caracteres).',
 prazo:v=>!!v||'Escolha um prazo.'};
const STEP={1:['nome','email','telefone'],2:['ferramentas','objetivo','descricao','prazo']};
function setErr(n,m){const w=$(`[data-field="${n}"]`,f);if(!w)return;w.classList.toggle('bad',!!m);$('.err',w).textContent=m||''}
function check(n){const r=n==='ferramentas'?(tools().length||$('#unsure').checked||'Escolha uma ferramenta ou marque que precisa de orientação.'):R[n](f.elements[n].value);setErr(n,r===true?'':r);return r===true}
function valid(s){const bad=(STEP[s]||[]).filter(n=>!check(n));if(bad.length){const el=$(`[data-field="${bad[0]}"]`,f);(el.querySelector('input,select,textarea')||el).focus()}return !bad.length}
f.addEventListener('blur',e=>{const n=e.target.name;if(R[n]&&e.target.value)check(n)},true);
['nome','email','telefone','objetivo','descricao','prazo'].forEach(n=>f.elements[n].addEventListener('input',()=>$(`[data-field="${n}"]`,f).classList.contains('bad')&&check(n)));
f.addEventListener('change',()=>$(`[data-field="ferramentas"]`,f).classList.contains('bad')&&check('ferramentas'));

/* Dados e resumo */
const data=()=>{const g=n=>f.elements[n].value.trim();return{Nome:g('nome'),'E-mail':g('email'),'Telefone/WhatsApp':g('telefone'),Empresa:g('empresa')||'Não informada',
 Ferramentas:SERVICES.filter(s=>tools().includes(s.id)).map(s=>s.name).concat($('#unsure').checked?['Preciso de orientação']:[]).join(', '),
 Serviços:$$('input[name=servicos]:checked',f).map(i=>i.value).join('; ')||'A definir',Objetivo:g('objetivo'),Descrição:g('descricao'),
 'Arquivos de referência':[...f.elements['arquivos[]'].files].map(x=>x.name).join(', ')||'Nenhum',Prazo:g('prazo'),'Faixa de investimento':g('faixa')||'A definir no orçamento'}};
const dl=d=>Object.entries(d).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
const txt=d=>'Solicitação de orçamento\n\n'+Object.entries(d).map(([k,v])=>`${k}: ${v}`).join('\n');

function show(n,scroll=true){step=n;$$('fieldset[data-step]',f).forEach(s=>s.hidden=+s.dataset.step!==n);
 $$('#steps li').forEach((li,i)=>{li.classList.toggle('on',i+1===n);li.classList.toggle('done',i+1<n)});
 $('#bar').style.width=n/TOTAL*100+'%';$('#prev').hidden=n===1;$('#next').hidden=n===TOTAL;$('#send').hidden=n!==TOTAL;
 if(n===TOTAL){$('#summary').innerHTML=dl(data());$('#sendErr').textContent=''}
 if(scroll)$('#orcamento').scrollIntoView({behavior:'smooth'})}
const next=()=>{if(valid(step))show(step+1)};
$('#next').onclick=next;$('#prev').onclick=()=>show(step-1);
f.addEventListener('submit',async e=>{e.preventDefault();if(step<TOTAL)return next();
 const d=data();let sent=false;
 if(C.endpoint){const b=$('#send');b.disabled=true;
  try{const r=await fetch(C.endpoint,{method:'POST',body:new FormData(f)});if(!r.ok)throw 0;sent=true}
  catch{$('#sendErr').textContent='Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.';b.disabled=false;return}b.disabled=false}
 finish(d,sent)});

function finish(d,sent){
 const wa=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt(d))}`,dn=$('#done');
 dn.innerHTML=`<h3>${sent?'Solicitação enviada':'Quase lá! Envie sua solicitação'}</h3>`+
  (sent?'<p class="hint">Recebemos seu pedido e retornaremos com o orçamento.</p>':'<p class="note"><b>Falta só um passo:</b> clique em "Enviar pelo WhatsApp" para mandar sua solicitação para a OfficeHub. Nenhum dado é armazenado neste site.</p>')+
  `<dl class="sum">${dl(d)}</dl><div class="acts"><a class="btn pri" href="${wa}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a><button class="btn ghost" id="copy" type="button">Copiar resumo</button><button class="btn ghost" id="again" type="button">Nova solicitação</button></div>`;
 f.hidden=true;dn.hidden=false;dn.focus();dn.scrollIntoView({behavior:'smooth',block:'start'});
 $('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(txt(d));e.target.textContent='Resumo copiado'}catch{e.target.textContent='Não foi possível copiar'}};
 $('#again').onclick=()=>{f.reset();$('#fileNames').innerHTML='';renderSvc();$$('.field.bad').forEach(w=>setErr(w.dataset.field,''));dn.hidden=true;f.hidden=false;show(1)}}

/* Ponto de entrada para os botões "Quero algo assim" e "Solicitar orçamento" */
window.M365.goQuote=({tools:t=[],service,text}={})=>{
 if(f.hidden){f.hidden=false;$('#done').hidden=true}
 t.forEach(id=>{const i=$(`input[name=ferramentas][value="${id}"]`,f);if(i)i.checked=true});renderSvc();
 if(service){const i=$$('input[name=servicos]',f).find(x=>x.value.endsWith(': '+service));if(i)i.checked=true}
 if(text&&!f.elements.descricao.value.trim())f.elements.descricao.value=text;
 show(1,false);$('#orcamento').scrollIntoView({behavior:'smooth'})};
show(1,false);

/* Veio de outra página (ex.: clicou em "Solicitar orçamento" de um serviço) */
try{const q=sessionStorage.getItem('officehub_quote');if(q){sessionStorage.removeItem('officehub_quote');window.M365.goQuote(JSON.parse(q))}}catch(e){}
})();
