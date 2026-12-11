(function(){
'use strict';
var DATA=Array.isArray(window.CATALOGO_ARTIGOS)?window.CATALOGO_ARTIGOS:[];
var L=(document.documentElement.lang||'pt').slice(0,2);if(['pt','en','es','fr'].indexOf(L)<0)L='pt';
var LOC={pt:'pt-PT',en:'en-GB',es:'es-ES',fr:'fr-FR'}[L];
var S={
pt:{one:'1 artigo',many:'{n} artigos',estado:{novo:'Novo',usado:'Usado/Recondicionado',pecas:'Para peças'},disp:{reservado:'Reservado',vendido:'Vendido'},
 conf:'Disponibilidade, entrega e total a confirmar.',sum:'Estado, acessórios e condições',specs:'Características',
 lab:['Estado anunciado','Bateria','Acessórios incluídos','Garantia','Software','Disponibilidade','Entrega ou levantamento','Preço e total'],
 dEstado:{novo:'Novo. Estado e embalagem a confirmar.',usado:'Usado/Recondicionado. Marcas de utilização e eventuais defeitos a confirmar.',pecas:'Para peças ou reparação. Estado de funcionamento a confirmar.'},
 dBat:'Autonomia e estado de conservação a confirmar.',dAcc:'A confirmar, incluindo a presença de carregador.',dGar:'Condições e prazo a confirmar antes da venda.',dSoft:'Sem software ou licenças incluídos, salvo indicação expressa.',
 dDisp:'A confirmar antes de qualquer compra ou reserva.',dEnt:'Modalidade, local, prazo e eventuais encargos a combinar.',dPreco:'Preço anunciado: {p}. O valor total e eventuais encargos de entrega são confirmados antes da venda.',
 nota:'Pede esclarecimentos pelo formulário. O envio do pedido não confirma uma compra nem uma reserva.',btn:'Pedir informações sobre este artigo',btnV:'Consultar alternativas',fotos:'Ver fotografias de {t}',
 tit:'Pedido sobre o {t} — {ref}',msg:'Gostaria de confirmar disponibilidade, estado, garantia, entrega e valor total do {t} ({ref}).',
 ctaT:'Procuras outro equipamento?',ctaP:'Consulta a disponibilidade de portáteis, desktops e componentes.',ctaB:'Consultar disponibilidade',contacto:'contacto.html#orcamento',
 fechar:'Fechar',ant:'Anterior',seg:'Seguinte'},
en:{one:'1 item',many:'{n} items',estado:{novo:'New',usado:'Used/Refurbished',pecas:'For parts'},disp:{reservado:'Reserved',vendido:'Sold'},
 conf:'Availability, delivery and total to be confirmed.',sum:'Condition, accessories and terms',specs:'Features',
 lab:['Stated condition','Battery','Accessories included','Warranty','Software','Availability','Delivery or collection','Price and total'],
 dEstado:{novo:'New. Condition and packaging to be confirmed.',usado:'Used/Refurbished. Signs of wear and possible defects to be confirmed.',pecas:'For parts or repair. Working condition to be confirmed.'},
 dBat:'Battery life and condition to be confirmed.',dAcc:'To be confirmed, including whether a charger is included.',dGar:'Terms and period to be confirmed before sale.',dSoft:'No software or licences included unless expressly stated.',
 dDisp:'To be confirmed before any purchase or reservation.',dEnt:'Method, place, timing and any charges to be agreed.',dPreco:'Advertised price: {p}. The total and any delivery charges are confirmed before the sale.',
 nota:'Ask any questions through the form. Sending a request does not confirm a purchase or reservation.',btn:'Ask about this item',btnV:'Ask about alternatives',fotos:'View photos of {t}',
 tit:'Enquiry about {t} — {ref}',msg:'I would like to confirm availability, condition, warranty, delivery and the total price of the {t} ({ref}).',
 ctaT:'Looking for other equipment?',ctaP:'Ask about availability of laptops, desktops and components.',ctaB:'Check availability',contacto:'contacto.html#orcamento',
 fechar:'Close',ant:'Previous',seg:'Next'},
es:{one:'1 artículo',many:'{n} artículos',estado:{novo:'Nuevo',usado:'Usado/Reacondicionado',pecas:'Para piezas'},disp:{reservado:'Reservado',vendido:'Vendido'},
 conf:'Disponibilidad, entrega y total por confirmar.',sum:'Estado, accesorios y condiciones',specs:'Características',
 lab:['Estado anunciado','Batería','Accesorios incluidos','Garantía','Software','Disponibilidad','Entrega o recogida','Precio y total'],
 dEstado:{novo:'Nuevo. Estado y embalaje por confirmar.',usado:'Usado/Reacondicionado. Marcas de uso y posibles defectos por confirmar.',pecas:'Para piezas o reparación. Estado de funcionamiento por confirmar.'},
 dBat:'Autonomía y estado de conservación por confirmar.',dAcc:'Por confirmar, incluida la presencia del cargador.',dGar:'Condiciones y plazo por confirmar antes de la venta.',dSoft:'Sin software ni licencias incluidos, salvo indicación expresa.',
 dDisp:'Por confirmar antes de cualquier compra o reserva.',dEnt:'Modalidad, lugar, plazo y posibles gastos por acordar.',dPreco:'Precio anunciado: {p}. El importe total y los posibles gastos de envío se confirman antes de la venta.',
 nota:'Pide aclaraciones mediante el formulario. El envío de la solicitud no confirma una compra ni una reserva.',btn:'Pedir información sobre este artículo',btnV:'Consultar alternativas',fotos:'Ver fotografías de {t}',
 tit:'Solicitud sobre {t} — {ref}',msg:'Me gustaría confirmar disponibilidad, estado, garantía, entrega e importe total de {t} ({ref}).',
 ctaT:'¿Buscas otro equipo?',ctaP:'Consulta la disponibilidad de portátiles, equipos de sobremesa y componentes.',ctaB:'Consultar disponibilidad',contacto:'contacto.html#orcamento',
 fechar:'Cerrar',ant:'Anterior',seg:'Siguiente'},
fr:{one:'1 article',many:'{n} articles',estado:{novo:'Neuf',usado:'Occasion/Reconditionné',pecas:'Pour pièces'},disp:{reservado:'Réservé',vendido:'Vendu'},
 conf:'Disponibilité, livraison et total à confirmer.',sum:'État, accessoires et conditions',specs:'Caractéristiques',
 lab:['État annoncé','Batterie','Accessoires inclus','Garantie','Logiciels','Disponibilité','Livraison ou retrait','Prix et total'],
 dEstado:{novo:'Neuf. État et emballage à confirmer.',usado:'Occasion/Reconditionné. Traces d’usage et éventuels défauts à confirmer.',pecas:'Pour pièces ou réparation. État de fonctionnement à confirmer.'},
 dBat:'Autonomie et état de conservation à confirmer.',dAcc:'À confirmer, y compris la présence du chargeur.',dGar:'Conditions et durée à confirmer avant la vente.',dSoft:'Aucun logiciel ni licence inclus, sauf mention expresse.',
 dDisp:'À confirmer avant tout achat ou réservation.',dEnt:'Mode, lieu, délai et éventuels frais à convenir.',dPreco:'Prix annoncé : {p}. Le montant total et les éventuels frais de livraison sont confirmés avant la vente.',
 nota:'Demandez des précisions via le formulaire. L’envoi de la demande ne confirme ni un achat ni une réservation.',btn:'Demander des informations sur cet article',btnV:'Voir les alternatives',fotos:'Voir les photos de {t}',
 tit:'Demande concernant {t} — {ref}',msg:'Je souhaiterais confirmer la disponibilité, l’état, la garantie, la livraison et le prix total de {t} ({ref}).',
 ctaT:'Vous cherchez un autre équipement ?',ctaP:'Renseignez-vous sur la disponibilité des portables, ordinateurs de bureau et composants.',ctaB:'Vérifier la disponibilité',contacto:'contacto.html#orcamento',
 fechar:'Fermer',ant:'Précédent',seg:'Suivant'}
}[L];
var COMP=['teclados','lcd','memorias','discos','baterias','carregadores','motherboards','processadores','graficas','fontes','refrigeracao','dobradicas','cabos','rede','outros'];
var ROOT=(function(){var s=document.currentScript||document.querySelector('script[src*="catalogo-loja"]');var u=s&&s.src?new URL('.',s.src):null;return u?new URL('../',u).href:'';})();
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function tr(a){var o=a[L]||{};return {titulo:o.titulo||a.titulo,resumo:o.resumo||a.resumo||'',specs:(o.specs&&o.specs.length?o.specs:a.specs)||[]};}
function money(n){n=Number(n);if(!isFinite(n))return '';var d=Math.round(n)===n?0:2;return new Intl.NumberFormat(LOC,{style:'currency',currency:'EUR',minimumFractionDigits:d,maximumFractionDigits:d}).format(n);}
function img(src){return /^https?:/.test(src)?src:ROOT+src.replace(/^\//,'');}
function catLabel(names,c){var n=names[c]||c;return n.indexOf(' / ')>-1?n.split(' / ')[1]:n;}
var grid,count,title,empty,pedido,form,state={key:'todos'},dlg;
function match(a,key){if(key==='todos')return true;if(key==='componentes')return COMP.indexOf(a.cat)>-1;return a.cat===key;}
function card(a,names){var t=tr(a),est=a.estado||'usado',disp=a.disp||'disponivel',sold=disp==='vendido';
 var fotos=(a.fotos||[]).filter(Boolean);var photo=fotos.length?'<button type="button" class="photo-btn" data-gal="'+esc(a.ref)+'" aria-label="'+esc(S.fotos.replace('{t}',t.titulo))+'"><img alt="'+esc(t.titulo)+'" decoding="async" loading="lazy" src="'+esc(img(fotos[0]))+'"/>'+(fotos.length>1?'<span class="photo-count">'+fotos.length+' ▸</span>':'')+'</button>':'<div class="photo-btn photo-empty" aria-hidden="true"></div>';
 var dl=[S.dEstado[est]+(a.estadoNota?' '+esc(a.estadoNota):''),a.bateria||S.dBat,a.acessorios||S.dAcc,a.garantia||S.dGar,a.software||S.dSoft,a.disponibilidade||S.dDisp,a.entrega||S.dEnt,S.dPreco.replace('{p}',money(a.preco))];
 var dlh='';for(var i=0;i<8;i++)dlh+='<dt>'+esc(S.lab[i])+'</dt><dd>'+(i===0?S.dEstado[est]+(a.estadoNota?' '+esc(a.estadoNota):''):esc(dl[i]))+'</dd>';
 var specs=t.specs.length?'<ul class="product-specs">'+t.specs.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ul>':'';
 var badge='<span class="badge">'+esc(S.estado[est]||est)+'</span>'+(disp!=='disponivel'?'<span class="badge badge-'+disp+'">'+esc(S.disp[disp])+'</span>':'');
 return '<article class="product'+(sold?' is-sold':'')+'" id="'+esc(a.ref.toLowerCase())+'" data-ref="'+esc(a.ref)+'"><div class="photo">'+photo+'</div><div class="content"><p class="reference">'+esc(a.ref)+' · '+esc(catLabel(names,a.cat)).toUpperCase()+'</p><div class="badges">'+badge+'</div><h2>'+esc(t.titulo)+'</h2>'+(t.resumo?'<p>'+esc(t.resumo)+'</p>':'')+'<p class="price">'+esc(money(a.preco))+'</p><p class="small">'+esc(S.conf)+'</p><details class="product-condition-details"><summary>'+esc(S.sum)+'</summary>'+specs+'<dl>'+dlh+'</dl><p class="small">'+esc(S.nota)+'</p></details><div class="actions">'+(sold?'<a class="btn" href="'+S.contacto+'">'+esc(S.btnV)+'</a>':'<a class="btn primary" href="#pedido" data-pedir="'+esc(a.ref)+'">'+esc(S.btn)+'</a>')+'</div></div></article>';}
function cta(){return '<div class="product-cta-card"><span aria-hidden="true" class="product-cta-icon">+</span><h3>'+esc(S.ctaT)+'</h3><p>'+esc(S.ctaP)+'</p><a class="btn" href="'+S.contacto+'">'+esc(S.ctaB)+'</a></div>';}
function render(names){var list=DATA.filter(function(a){return match(a,state.key);});
 grid.innerHTML=list.map(function(a){return card(a,names);}).join('')+(list.length?cta():'');
 if(count)count.textContent=list.length===1?S.one:S.many.replace('{n}',list.length);
 if(empty)empty.hidden=list.length>0;
 if(pedido&&!list.some(function(a){return a.ref===pedido.dataset.ref;}))pedido.hidden=true;}
function find(ref){for(var i=0;i<DATA.length;i++)if(DATA[i].ref===ref)return DATA[i];}
function openForm(ref,names){var a=find(ref);if(!a||!pedido)return;var t=tr(a),est=S.estado[a.estado||'usado'];
 pedido.hidden=false;pedido.dataset.ref=ref;var h=pedido.querySelector('h2');if(h)h.textContent=S.tit.replace('{t}',t.titulo).replace('{ref}',a.ref);
 var f=pedido.querySelector('form');if(f){var r=f.querySelector('[name=referencia]'),ar=f.querySelector('[name=artigo]'),m=f.querySelector('[name=mensagem]');if(r)r.value=a.ref;if(ar)ar.value=t.titulo+' — '+est+' — '+a.preco+' EUR';if(m)m.value=S.msg.replace('{t}',t.titulo).replace('{ref}',a.ref);}
 setTimeout(function(){pedido.scrollIntoView({behavior:'smooth',block:'start'});var n=pedido.querySelector('input[name=nome]');if(n)n.focus({preventScroll:true});},30);}
function gallery(ref){var a=find(ref);if(!a)return;var f=(a.fotos||[]).filter(Boolean);if(!f.length)return;var t=tr(a),i=0;
 if(!dlg){dlg=document.createElement('dialog');dlg.className='foto-dialog';document.body.appendChild(dlg);dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});}
 function show(){dlg.innerHTML='<div class="foto-box"><button type="button" class="foto-close" aria-label="'+esc(S.fechar)+'">×</button><img alt="'+esc(t.titulo)+' ('+(i+1)+'/'+f.length+')" src="'+esc(img(f[i]))+'"/>'+(f.length>1?'<div class="foto-nav"><button type="button" data-d="-1" aria-label="'+esc(S.ant)+'">‹</button><span>'+(i+1)+' / '+f.length+'</span><button type="button" data-d="1" aria-label="'+esc(S.seg)+'">›</button></div>':'')+'</div>';
  dlg.querySelector('.foto-close').onclick=function(){dlg.close();};
  Array.prototype.forEach.call(dlg.querySelectorAll('[data-d]'),function(b){b.onclick=function(){i=(i+Number(b.dataset.d)+f.length)%f.length;show();};});}
 show();if(!dlg.open)dlg.showModal();}
window.CatalogoLoja={init:function(names,buttons){
 (function(){var X={"pt": {"livros": "Livros técnicos", "smartwatches": "Smartwatches", "hifi": "Hi-Fi e áudio", "monitores": "Monitores", "impressoras": "Impressoras", "tablets": "Tablets", "powerbanks": "Powerbanks", "perifericos": "Periféricos", "armazenamento": "Discos externos e pens", "consumiveis": "Tinteiros e toners", "routers": "Routers e rede"}, "en": {"livros": "Technical books", "smartwatches": "Smartwatches", "hifi": "Hi-Fi and audio", "monitores": "Monitors", "impressoras": "Printers", "tablets": "Tablets", "powerbanks": "Power banks", "perifericos": "Peripherals", "armazenamento": "External drives and USB sticks", "consumiveis": "Ink and toner", "routers": "Routers and networking"}, "es": {"livros": "Libros técnicos", "smartwatches": "Relojes inteligentes (smartwatch)", "hifi": "Hi-Fi y audio", "monitores": "Monitores", "impressoras": "Impresoras", "tablets": "Tablets", "powerbanks": "Baterías externas (powerbanks)", "perifericos": "Periféricos", "armazenamento": "Discos externos y memorias USB", "consumiveis": "Tintas y tóneres", "routers": "Routers y redes"}, "fr": {"livros": "Livres techniques", "smartwatches": "Montres connectées", "hifi": "Hi-Fi et audio", "monitores": "Moniteurs", "impressoras": "Imprimantes", "tablets": "Tablettes", "powerbanks": "Batteries externes (powerbanks)", "perifericos": "Périphériques", "armazenamento": "Disques externes et clés USB", "consumiveis": "Encres et toners", "routers": "Routeurs et réseau"}}[L]||{"pt": {"monitores": "Monitores", "impressoras": "Impressoras", "tablets": "Tablets", "powerbanks": "Powerbanks", "perifericos": "Periféricos", "armazenamento": "Discos externos e pens", "consumiveis": "Tinteiros e toners", "routers": "Routers e rede"}, "en": {"monitores": "Monitors", "impressoras": "Printers", "tablets": "Tablets", "powerbanks": "Power banks", "perifericos": "Peripherals", "armazenamento": "External drives and USB sticks", "consumiveis": "Ink and toner", "routers": "Routers and networking"}, "es": {"monitores": "Monitores", "impressoras": "Impresoras", "tablets": "Tablets", "powerbanks": "Baterías externas (powerbanks)", "perifericos": "Periféricos", "armazenamento": "Discos externos y memorias USB", "consumiveis": "Tintas y tóneres", "routers": "Routers y redes"}, "fr": {"monitores": "Moniteurs", "impressoras": "Imprimantes", "tablets": "Tablettes", "powerbanks": "Batteries externes (powerbanks)", "perifericos": "Périphériques", "armazenamento": "Disques externes et clés USB", "consumiveis": "Encres et toners", "routers": "Routeurs et réseau"}}.pt,ord=['monitores','impressoras','tablets','smartwatches','hifi','powerbanks','perifericos','armazenamento','consumiveis','routers','livros'];
  var sb=document.querySelector('.sidebar');if(sb){var anchor=sb.querySelector('details');var self=this;
   ord.forEach(function(k){if(sb.querySelector('[data-category="'+k+'"]'))return;var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.dataset.category=k;b.textContent=X[k];
    b.onclick=function(){window.CatalogoLoja.select(k);};if(anchor)sb.insertBefore(b,anchor);else sb.appendChild(b);buttons.push(b);});}
  ord.forEach(function(k){if(!names[k])names[k]=X[k];});}).call(this);grid=document.getElementById('catalogo-artigos');if(!grid)return;count=document.getElementById('count');title=document.getElementById('category-title');empty=document.getElementById('empty');pedido=document.getElementById('pedido');
 grid.addEventListener('click',function(e){var b=e.target.closest('[data-pedir]');if(b){e.preventDefault();openForm(b.dataset.pedir,names);return;}var g=e.target.closest('[data-gal]');if(g){e.preventDefault();gallery(g.dataset.gal);}});
 this.select=function(key){state.key=key;if(title)title.textContent=names[key]||'Catálogo';buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.category===key));});render(names);};
 var h=(location.hash||'').replace('#','');
 this.select('todos');
 if(h&&find(h.toUpperCase()))setTimeout(function(){var el=document.getElementById(h.toLowerCase());if(el)el.scrollIntoView({block:'center'});},100);}};
})();