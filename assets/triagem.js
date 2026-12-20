(function(){
'use strict';
var box=document.querySelector('[data-triagem]');
if(!box)return;
var passos=[].slice.call(box.querySelectorAll('[data-passo]'));
var res=box.querySelector('[data-resultado]');
var resumo=box.querySelector('[data-resumo]');
var enviar=box.querySelector('[data-enviar]');var url='';
var tpl=box.getAttribute('data-msg');
var num=box.getAttribute('data-wa');
var escolhas=[];
function mostrar(i){
 passos.forEach(function(p,k){p.hidden=(k!==i);});
 res.hidden=true;
 var h=passos[i].querySelector('h3');if(h)h.focus({preventScroll:false});
}
function atualizar(){url='https://api.whatsapp.com/send?phone='+num+'&text='+encodeURIComponent(resumo.value);}
enviar.addEventListener('click',function(){atualizar();var w=window.open(url,'_blank','noopener');if(!w){window.location.href=url;}});
function fim(){
 passos.forEach(function(p){p.hidden=true;});
 var msg=tpl.replace('{1}',escolhas[0]).replace('{2}',escolhas[1]).replace('{3}',escolhas[2]);
 resumo.value=msg;
 atualizar();
 res.hidden=false;
 var h=res.querySelector('h3');if(h)h.focus();
}
passos.forEach(function(p,i){
 p.addEventListener('click',function(e){
  var b=e.target.closest('.triagem-opcao');
  if(b){escolhas[i]=b.textContent.trim();escolhas.length=i+1;if(i<passos.length-1)mostrar(i+1);else fim();return;}
  if(e.target.closest('[data-voltar]')){escolhas.length=Math.max(0,i-1);mostrar(i-1);}
 });
});
resumo.addEventListener('input',atualizar);
box.querySelector('[data-reiniciar]').addEventListener('click',function(){escolhas=[];mostrar(0);});
})();
