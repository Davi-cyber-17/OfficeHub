/* Configuração e dados compartilhados. Edite CONFIG para trocar contatos e nome. */
window.M365 = {
  CONFIG: {
    empresa: 'OfficeHub',
    slogan: 'Soluções Digitais',
    whatsapp: '5511994536354',            // só números, com DDI+DDD
    email: 'contato@seudominio.com.br',
    instagram: 'https://instagram.com/seu_perfil',
    linkedin: 'https://www.linkedin.com/company/sua-empresa',
    endpoint: ''                          // futuro: 'php/orcamento.php'. Vazio = modo demonstração
  },
  SERVICES: [
    {id:'excel',img:'assets/images/excel.png',name:'Microsoft Excel',letter:'X',color:'#107c41',desc:'Planilhas que organizam e calculam por você.',items:['Planilhas personalizadas','Planilhas financeiras','Controle de estoque','Controle de vendas','Controle de clientes','Dashboards','Fórmulas e funções avançadas','Macros e VBA','Automatização de planilhas']},
    {id:'word',img:'assets/images/word.png',name:'Microsoft Word',letter:'W',color:'#185abd',desc:'Documentos com aparência profissional e fáceis de reutilizar.',items:['Documentos profissionais','Modelos de contratos','Relatórios','Formatação profissional','Documentos automatizados','Modelos editáveis']},
    {id:'powerpoint',img:'assets/images/powerpoint.png',name:'Microsoft PowerPoint',letter:'P',color:'#c43e1c',desc:'Apresentações claras para convencer e explicar.',items:['Apresentações profissionais','Apresentações comerciais','Apresentações acadêmicas','Slides animados','Templates personalizados','Apresentações corporativas']},
    {id:'powerbi',img:'assets/images/powerbi.png',name:'Microsoft Power BI',letter:'BI',color:'#c99700',desc:'Seus números em painéis fáceis de entender.',items:['Dashboards interativos','Relatórios empresariais','Visualização de dados','Indicadores de desempenho','Análise de vendas','Relatórios financeiros']},
    {id:'access',img:'assets/images/access.png',name:'Microsoft Access',letter:'A',color:'#a4373a',desc:'Bancos de dados para guardar e consultar informações.',items:['Bancos de dados','Sistemas de cadastro','Controle de clientes','Gestão de informações','Sistemas administrativos']},
    {id:'automate',img:'assets/images/automate.png',name:'Microsoft Power Automate',letter:'PA',color:'#0b6fd1',desc:'Tarefas repetitivas feitas sozinhas.',items:['Automação de processos','Fluxos automatizados','Integração entre ferramentas','Notificações automáticas','Organização de tarefas']},
    {id:'forms',img:'assets/images/forms.png',name:'Microsoft Forms',letter:'F',color:'#008272',desc:'Formulários e pesquisas para coletar respostas.',items:['Formulários personalizados','Pesquisas','Questionários','Formulários de cadastro','Coleta de dados']},
    {id:'outlook',img:'assets/images/outlook.png',name:'Microsoft Outlook',letter:'O',color:'#0078d4',desc:'E-mails e agenda mais organizados.',items:['Organização de e-mails','Modelos de mensagens','Automação de rotinas compatíveis','Organização de agendas']},
    {id:'onenote',img:'assets/images/onenote.png',img2:'assets/images/onedrive.png',name:'Microsoft OneNote e OneDrive',letter:'N',color:'#7719aa',desc:'Informações e arquivos no lugar certo.',items:['Organização de informações','Estruturação de documentos','Organização de arquivos','Estruturas de pastas e compartilhamento']},
    {id:'outras',img:'assets/images/outras.png',name:'Outras soluções Microsoft 365',letter:'+',color:'#4b5b78',desc:'Projetos que não cabem em uma só ferramenta.',items:['Soluções que combinam várias ferramentas','Organização de equipes e arquivos compartilhados','Orientação para escolher a ferramenta certa']}
  ],
  NEEDS: [
    {t:'Preciso de uma planilha para controlar minhas vendas.',tool:'excel',s:'Controle de vendas'},
    {t:'Quero uma apresentação profissional para minha empresa.',tool:'powerpoint',s:'Apresentações corporativas'},
    {t:'Preciso organizar meu estoque automaticamente.',tool:'excel',s:'Controle de estoque'},
    {t:'Quero um dashboard para acompanhar meus resultados.',tool:'powerbi',s:'Dashboards interativos'},
    {t:'Preciso de um sistema para cadastrar meus clientes.',tool:'access',s:'Sistemas de cadastro'},
    {t:'Quero automatizar tarefas repetitivas.',tool:'automate',s:'Automação de processos'},
    {t:'Preciso de um formulário para receber solicitações.',tool:'forms',s:'Formulários personalizados'}
  ]
};
(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const {CONFIG:C,SERVICES,NEEDS}=window.M365,ico=s=>[s.img,s.img2].filter(Boolean).map(u=>`<span class="tile ic"><img src="${u}" alt="" loading="lazy"></span>`).join(''), tool=id=>SERVICES.find(s=>s.id===id);
$$('[data-brand]').forEach(e=>e.textContent=C.empresa);$$('[data-slogan]').forEach(e=>e.textContent='| '+C.slogan);const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* Serviços e necessidades */
const svcG=$('#svcGrid');if(svcG)svcG.innerHTML=SERVICES.map(s=>`<article class="card svc reveal" style="--c:${s.color}"><span class="tiles">${ico(s)}</span><h3>${s.name}</h3><p>${s.desc}</p><ul>${s.items.map(i=>`<li>${i}</li>`).join('')}</ul><button class="btn ghost" data-quote data-tool="${s.id}">Solicitar orçamento</button></article>`).join('');
const needG=$('#needGrid');if(needG)needG.innerHTML=NEEDS.map(n=>{const s=tool(n.tool);return `<article class="card need reveal" style="--c:${s.color}"><span class="tiles">${ico(s)}</span><q>${n.t}</q><button class="btn ghost" data-quote data-tool="${n.tool}" data-service="${n.s}" data-text="${n.t}">Quero algo assim</button></article>`}).join('');

/* Ir ao orçamento a partir de qualquer página: guarda a escolha e abre orcamento.html
   (na própria página de orçamento, orcamento.js substitui esta função) */
window.M365.goQuote=(opts={})=>{try{sessionStorage.setItem('officehub_quote',JSON.stringify(opts))}catch(e){}location.href='orcamento.html'};
/* Botões que levam ao orçamento */
document.addEventListener('click',e=>{const b=e.target.closest('[data-quote]');if(!b)return;
  window.M365.goQuote({tools:b.dataset.tool?[b.dataset.tool]:[],service:b.dataset.service,text:b.dataset.text})});

/* FAQ */
const FAQ=[
['Como funciona a solicitação de orçamento?','Você preenche o formulário contando o que precisa. Analisamos e enviamos uma proposta com valor, prazo e o que está incluso. Só seguimos se você aprovar.'],
['Quanto custa desenvolver uma planilha personalizada?','Depende do tamanho e da complexidade: quantidade de abas, fórmulas, automações e relatórios. Cada projeto é orçado individualmente. Se quiser, informe uma faixa de investimento no formulário.'],
['Posso solicitar um projeto utilizando mais de uma ferramenta?','Sim. No formulário você pode marcar várias ferramentas, por exemplo Excel e Power BI no mesmo projeto.'],
['Vocês desenvolvem projetos do zero?','Sim. Também podemos partir de um arquivo que você já tem e melhorá-lo. Envie como referência no formulário.'],
['Posso solicitar alterações?','Sim. A quantidade de ajustes incluídos fica combinada na proposta.'],
['Qual é o prazo de entrega?','Varia conforme o projeto. Informe o prazo desejado no formulário e confirmamos na proposta se é possível.'],
['Como receberei meu projeto?','Os arquivos são entregues por e-mail ou por link de nuvem (como o OneDrive), conforme combinado na proposta.'],
['Vocês oferecem suporte após a entrega?','Conforme o pacote contratado. O tipo e a duração do suporte ficam descritos no orçamento.']];
const faqL=$('#faqList');if(faqL){faqL.innerHTML=FAQ.map((q,i)=>`<div class="qa"><h3><button id="q${i}" aria-expanded="false" aria-controls="a${i}">${q[0]}</button></h3><div class="ans" id="a${i}" role="region" aria-labelledby="q${i}"><p>${q[1]}</p></div></div>`).join('');
faqL.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=b.closest('.qa').classList.toggle('open');b.setAttribute('aria-expanded',o)})}

/* Contato (links configuráveis em CONFIG) */
const wa=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de um orçamento.')}`;
const links=[['WhatsApp','Conversar agora',wa,'#1fa855'],['E-mail',C.email,'mailto:'+C.email,'#0f5bd8'],['Instagram','Ver perfil',C.instagram,'#c13584'],['LinkedIn','Ver página',C.linkedin,'#0a66c2']];
const contG=$('#contactGrid');if(contG)contG.innerHTML=links.map(l=>`<a class="card contact" style="--c:${l[3]}" href="${l[2]}" target="_blank" rel="noopener"><b>${l[0]}</b><span>${l[1]}</span></a>`).join('');
const fc=$('#footContact');if(fc)fc.innerHTML=links.map(l=>`<a href="${l[2]}" target="_blank" rel="noopener">${l[0]}</a>`).join('');
const wf=$('#waFloat');if(wf)wf.href=wa;

/* Menu, navegação, topo */
const nav=$('#nav'),burger=$('#burger'),head=$('#top'),up=$('#toTop');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
addEventListener('scroll',()=>{head.classList.toggle('scrolled',scrollY>8);up.hidden=scrollY<600},{passive:true});
up.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

/* Modal e textos legais */
const modal=$('#modal');
window.M365.openModal=html=>{$('#modalBody').innerHTML=html;modal.showModal()};
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.x'))modal.close()});
const LEGAL={privacidade:['Política de privacidade','<p>Nesta versão de demonstração, os dados digitados no formulário de orçamento permanecem no seu navegador e não são enviados nem armazenados em servidor.</p><p>Quando o envio por servidor for ativado, esta política deverá descrever quais dados são coletados, para que são usados, por quanto tempo ficam guardados e como solicitar a exclusão (LGPD).</p><p><em>Texto-modelo: revise com um profissional antes de publicar.</em></p>'],
termos:['Termos de uso','<p>Os orçamentos são propostas individuais. Valores, prazos, número de ajustes e suporte pós-entrega são definidos na proposta aceita pelo cliente.</p><p>Microsoft 365 e os nomes dos aplicativos são marcas da Microsoft Corporation. Este site não tem vínculo com a Microsoft.</p><p><em>Texto-modelo: revise com um profissional antes de publicar.</em></p>']};
document.addEventListener('click',e=>{const b=e.target.closest('[data-legal]');if(b)window.M365.openModal(`<h3>${LEGAL[b.dataset.legal][0]}</h3>${LEGAL[b.dataset.legal][1]}`)});

/* Animação ao rolar */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12}):null;
window.M365.observe=()=>$$('.reveal:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'));
window.M365.observe();
})();
