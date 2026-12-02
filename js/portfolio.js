(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CATS=['Todos','Excel','Word','PowerPoint','Power BI','Automação','Sistemas e bancos de dados'];
const P=[
{c:'Excel',tool:'excel',tl:'Excel',kind:'bars',col:'#107c41',n:'Controle de vendas mensal',d:'Registro de vendas com totais por vendedor e produto e gráfico de metas.',what:'Lançamento simples de vendas, cálculo automático de totais e comparação com a meta do mês.'},
{c:'Excel',tool:'excel',tl:'Excel',kind:'table',col:'#107c41',n:'Estoque com alerta de reposição',d:'Entradas, saídas e aviso de produtos abaixo do mínimo.',what:'Saldo atualizado a cada movimentação e destaque visual para itens que precisam ser repostos.'},
{c:'Word',tool:'word',tl:'Word',kind:'doc',col:'#185abd',n:'Modelo de contrato editável',d:'Contrato com campos para preencher e formatação padronizada.',what:'Estilos prontos, numeração automática de cláusulas e campos de preenchimento.'},
{c:'Word',tool:'word',tl:'Word',kind:'doc',col:'#185abd',n:'Relatório padronizado',d:'Capa, sumário automático e estilos consistentes.',what:'Um modelo para que todos os relatórios da empresa sigam o mesmo padrão visual.'},
{c:'PowerPoint',tool:'powerpoint',tl:'PowerPoint',kind:'slide',col:'#c43e1c',n:'Apresentação comercial',d:'Slides para apresentar a empresa, os serviços e os diferenciais.',what:'Template com identidade visual, layouts reutilizáveis e gráficos editáveis.'},
{c:'Power BI',tool:'powerbi',tl:'Power BI',kind:'bars',col:'#c99700',n:'Painel de indicadores de vendas',d:'Visão geral de faturamento, ticket médio e desempenho por período.',what:'Filtros por período e produto, com indicadores atualizados a partir da sua base de dados.'},
{c:'Automação',tool:'automate',tl:'Power Automate',kind:'flow',col:'#0b6fd1',n:'Aviso automático de novas respostas',d:'Cada resposta recebida gera uma notificação e um registro organizado.',what:'Um fluxo que liga um formulário a uma lista e avisa a equipe, sem trabalho manual.'},
{c:'Sistemas e bancos de dados',tool:'access',tl:'Access',kind:'table',col:'#a4373a',n:'Cadastro de clientes',d:'Formulários de cadastro e consultas em um banco de dados simples.',what:'Cadastro com busca rápida, histórico de contatos e relatório de clientes.'}];
const th=(k)=>{const s={bars:'<rect x="20" y="70" width="22" height="30" rx="3"/><rect x="52" y="48" width="22" height="52" rx="3"/><rect x="84" y="60" width="22" height="40" rx="3"/><rect x="116" y="30" width="22" height="70" rx="3"/><rect x="148" y="40" width="22" height="60" rx="3"/>',
table:'<rect x="16" y="16" width="168" height="16" rx="3"/><g opacity=".35"><rect x="16" y="40" width="168" height="12" rx="3"/><rect x="16" y="58" width="168" height="12" rx="3"/><rect x="16" y="76" width="168" height="12" rx="3"/><rect x="16" y="94" width="168" height="12" rx="3"/></g>',
doc:'<rect x="62" y="8" width="76" height="104" rx="6" opacity=".25"/><rect x="72" y="22" width="40" height="8" rx="2"/><g opacity=".5"><rect x="72" y="42" width="56" height="5" rx="2"/><rect x="72" y="54" width="56" height="5" rx="2"/><rect x="72" y="66" width="44" height="5" rx="2"/><rect x="72" y="78" width="56" height="5" rx="2"/></g>',
slide:'<rect x="24" y="14" width="152" height="92" rx="8" opacity=".25"/><rect x="40" y="30" width="70" height="10" rx="3"/><g opacity=".5"><rect x="40" y="50" width="52" height="6" rx="2"/><rect x="40" y="62" width="40" height="6" rx="2"/></g><circle cx="140" cy="72" r="20"/>',
flow:'<rect x="14" y="46" width="42" height="28" rx="8"/><rect x="79" y="46" width="42" height="28" rx="8" opacity=".6"/><rect x="144" y="46" width="42" height="28" rx="8" opacity=".35"/><path d="M58 60h19M123 60h19" stroke="currentColor" stroke-width="3" fill="none"/>'};
return `<svg viewBox="0 0 200 120" fill="currentColor" role="img" aria-label="Ilustração da demonstração">${s[k]}</svg>`};
$('#filters').innerHTML=CATS.map((c,i)=>`<button type="button" aria-pressed="${i===0}" data-cat="${c}">${c}</button>`).join('');
$('#portGrid').innerHTML=P.map((p,i)=>`<article class="card proj reveal" style="--c:${p.col}" data-cat="${p.c}"><div class="th">${th(p.kind)}<em>Demonstração</em></div><div class="bd"><small>${p.tl}</small><h3>${p.n}</h3><p>${p.d}</p></div><button class="btn ghost" data-i="${i}">Ver projeto</button></article>`).join('');
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('#portGrid .proj').forEach(c=>c.hidden=!(b.dataset.cat==='Todos'||c.dataset.cat===b.dataset.cat))});
$('#portGrid').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;const p=P[b.dataset.i];
 window.M365.openModal(`<h3>${p.n}</h3><p><b>Ferramenta:</b> ${p.tl}</p><p>${p.d}</p><p><b>O que esta demonstração mostra:</b> ${p.what}</p><p><em>Projeto fictício, criado apenas para ilustrar o que é possível. Não é um trabalho realizado para cliente.</em></p><button class="btn pri" id="mq">Quero algo assim</button>`);
 $('#mq').onclick=()=>{$('#modal').close();window.M365.goQuote({tools:[p.tool],text:`Quero algo parecido com "${p.n}": ${p.d}`})}});
window.M365.observe();
})();
