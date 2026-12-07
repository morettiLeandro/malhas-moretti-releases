'use strict';
const query=document.getElementById('query'), clear=document.getElementById('clear'), topics=[...document.querySelectorAll('.topic')], count=document.getElementById('count'), empty=document.getElementById('empty');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function filter(){const words=normalize(query.value).split(/\s+/).filter(Boolean);let n=0;for(const t of topics){const hay=normalize(t.textContent+' '+t.dataset.search);t.hidden=!words.every(w=>hay.includes(w));if(!t.hidden)n++;}count.textContent=n===1?'1 assunto encontrado':n+' assuntos disponíveis';empty.hidden=n!==0;clear.hidden=!query.value;}
query.addEventListener('input',filter);
clear.addEventListener('click',()=>{query.value='';filter();query.focus();});
function openHash(){const id=location.hash.slice(1);const t=topics.find(x=>x.id===id);if(t){query.value='';filter();t.querySelector('details').open=true;t.scrollIntoView({block:'start'});}}
window.addEventListener('hashchange',openHash);
document.querySelectorAll('.quick a').forEach(a=>a.addEventListener('click',()=>{if(location.hash===a.hash)openHash();}));
if(location.hash)openHash();