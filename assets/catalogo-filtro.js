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
var grid,count,title,empty,pedido,form,state={key:'todos',q:'',estado:'',disp:'',ord:'',pmin:'',pmax:''},dlg;
var DT={pt:{t:'Destaques do dia',n:'Seleção aleatória que muda todos os dias.',b:'Ver todos os artigos'},en:{t:'Today’s picks',n:'A random selection that changes every day.',b:'View all items'},es:{t:'Destacados del día',n:'Selección aleatoria que cambia cada día.',b:'Ver todos los artículos'},fr:{t:'Sélection du jour',n:'Sélection aléatoire qui change chaque jour.',b:'Voir tous les articles'}}[L];
var NDEST=6,_dest=null;
function hoje(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch(e){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}}
function rng(seed){var h=1779033703^seed.length;for(var i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19;}h=Math.imul(h^h>>>16,2246822507)^Math.imul(h^h>>>13,3266489909);var a=(h^=h>>>16)>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function destaques(){if(_dest)return _dest;var el=DATA.filter(function(a){return (a.disp||'disponivel')==='disponivel';});if(el.length<=NDEST)el=DATA.filter(function(a){return (a.disp||'disponivel')!=='vendido';});
 el=el.slice().sort(function(a,b){return a.ref<b.ref?-1:1;});var r=rng('infordomicilio-'+hoje());for(var i=el.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),x=el[i];el[i]=el[j];el[j]=x;}
 var out=[],cnt={};el.forEach(function(a){if(out.length<NDEST&&(cnt[a.cat]||0)<2){out.push(a.ref);cnt[a.cat]=(cnt[a.cat]||0)+1;}});el.forEach(function(a){if(out.length<NDEST&&out.indexOf(a.ref)<0)out.push(a.ref);});return _dest=out;}
function temDestaques(){return DATA.filter(function(a){return (a.disp||'disponivel')!=='vendido';}).length>NDEST;}
function match(a,key){if(key==='destaques')return filtrosAtivos()||destaques().indexOf(a.ref)>-1;if(key==='todos')return true;if(key==='componentes')return COMP.indexOf(a.cat)>-1;return a.cat===key;}
function card(a,names){var t=tr(a),est=a.estado||'usado',disp=a.disp||'disponivel',sold=disp==='vendido';
 var fotos=(a.fotos||[]).filter(Boolean);var photo=fotos.length?'<button type="button" class="photo-btn" data-gal="'+esc(a.ref)+'" aria-label="'+esc(S.fotos.replace('{t}',t.titulo))+'"><img alt="'+esc(t.titulo)+'" decoding="async" loading="lazy" src="'+esc(img(fotos[0]))+'"/>'+(fotos.length>1?'<span class="photo-count">'+fotos.length+' ▸</span>':'')+'</button>':'<div class="photo-btn photo-empty" aria-hidden="true"></div>';
 var dl=[S.dEstado[est]+(a.estadoNota?' '+esc(a.estadoNota):''),a.bateria||S.dBat,a.acessorios||S.dAcc,a.garantia||S.dGar,a.software||S.dSoft,a.disponibilidade||S.dDisp,a.entrega||S.dEnt,S.dPreco.replace('{p}',money(a.preco))];
 var dlh='';for(var i=0;i<8;i++)dlh+='<dt>'+esc(S.lab[i])+'</dt><dd>'+(i===0?S.dEstado[est]+(a.estadoNota?' '+esc(a.estadoNota):''):esc(dl[i]))+'</dd>';
 var specs=t.specs.length?'<ul class="product-specs">'+t.specs.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ul>':'';
 var badge='<span class="badge">'+esc(S.estado[est]||est)+'</span>'+(disp!=='disponivel'?'<span class="badge badge-'+disp+'">'+esc(S.disp[disp])+'</span>':'');
 return '<article class="product'+(sold?' is-sold':'')+'" id="'+esc(a.ref.toLowerCase())+'" data-ref="'+esc(a.ref)+'"><div class="photo">'+photo+'</div><div class="content"><p class="reference">'+esc(a.ref)+' · '+esc(catLabel(names,a.cat)).toUpperCase()+'</p><div class="badges">'+badge+'</div><h2>'+esc(t.titulo)+'</h2>'+(t.resumo?'<p>'+esc(t.resumo)+'</p>':'')+'<p class="price">'+esc(money(a.preco))+'</p><p class="small">'+esc(S.conf)+'</p><details class="product-condition-details"><summary>'+esc(S.sum)+'</summary>'+specs+'<dl>'+dlh+'</dl><p class="small">'+esc(S.nota)+'</p></details><div class="actions">'+(sold?'<a class="btn" href="'+S.contacto+'">'+esc(S.btnV)+'</a>':'<a class="btn primary" href="#pedido" data-pedir="'+esc(a.ref)+'">'+esc(S.btn)+'</a>')+'</div></div></article>';}
function cta(){return '<div class="product-cta-card"><span aria-hidden="true" class="product-cta-icon">+</span><h3>'+esc(S.ctaT)+'</h3><p>'+esc(S.ctaP)+'</p><a class="btn" href="'+S.contacto+'">'+esc(S.ctaB)+'</a></div>';}
function destNota(names){var n=document.getElementById('destaques-nota'),on=state.key==='destaques'&&!filtrosAtivos();if(title&&state.key==='destaques')title.textContent=on?names.destaques:(names.todos||'');
 if(!n&&grid){n=document.createElement('p');n.id='destaques-nota';n.className='small';n.innerHTML='<span></span> <button type="button" class="btn" data-ver-todos>'+esc(DT.b)+'</button>';n.firstChild.textContent=DT.n;grid.parentNode.insertBefore(n,grid);n.querySelector('button').addEventListener('click',function(){CatalogoLoja.select('todos');});}if(n)n.hidden=!on;}
function render(names){var list=sorted(DATA.filter(function(a){return match(a,state.key)&&pass(a);}));destNota(names);
 grid.innerHTML=list.map(function(a){return card(a,names);}).join('')+(list.length?cta():'');
 if(count)count.textContent=list.length===1?S.one:S.many.replace('{n}',list.length);
 if(empty)empty.hidden=list.length>0||filtrosAtivos();showNone(list.length,names);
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

var F={pt:{ph:'Pesquisar por título, categoria ou referência…',q:'Pesquisar por título, categoria ou referência',est:'Estado',estT:'Todos os estados',disp:'Disponibilidade',dispT:'Qualquer disponibilidade',dv:{disponivel:'Disponível',reservado:'Reservado',vendido:'Vendido'},ord:'Ordenar',ordO:['Ordem do catálogo','Preço: do mais baixo','Preço: do mais alto'],pmin:'Preço mín. (€)',pmax:'Preço máx. (€)',lim:'Limpar filtros',none:'Nenhum artigo corresponde aos filtros escolhidos.',todos:'Procurar em todo o catálogo'},
en:{ph:'Search by title, category or reference…',q:'Search by title, category or reference',est:'Condition',estT:'All conditions',disp:'Availability',dispT:'Any availability',dv:{disponivel:'Available',reservado:'Reserved',vendido:'Sold'},ord:'Sort',ordO:['Catalogue order','Price: lowest first','Price: highest first'],pmin:'Min. price (€)',pmax:'Max. price (€)',lim:'Clear filters',none:'No items match the selected filters.',todos:'Search the whole catalogue'},
es:{ph:'Buscar por título, categoría o referencia…',q:'Buscar por título, categoría o referencia',est:'Estado',estT:'Todos los estados',disp:'Disponibilidad',dispT:'Cualquier disponibilidad',dv:{disponivel:'Disponible',reservado:'Reservado',vendido:'Vendido'},ord:'Ordenar',ordO:['Orden del catálogo','Precio: de menor a mayor','Precio: de mayor a menor'],pmin:'Precio mín. (€)',pmax:'Precio máx. (€)',lim:'Borrar filtros',none:'Ningún artículo coincide con los filtros elegidos.',todos:'Buscar en todo el catálogo'},
fr:{ph:'Rechercher par titre, catégorie ou référence…',q:'Rechercher par titre, catégorie ou référence',est:'État',estT:'Tous les états',disp:'Disponibilité',dispT:'Toute disponibilité',dv:{disponivel:'Disponible',reservado:'Réservé',vendido:'Vendu'},ord:'Trier',ordO:['Ordre du catalogue','Prix : du plus bas','Prix : du plus élevé'],pmin:'Prix min. (€)',pmax:'Prix max. (€)',lim:'Effacer les filtres',none:'Aucun article ne correspond aux filtres choisis.',todos:'Rechercher dans tout le catalogue'}}[L];
function nz(s){return String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-\u2010\u2011]/g,'');}
var HAY={},SC={};function hay(a){if(HAY[a.ref])return HAY[a.ref];var ti=[a.titulo];['en','es','fr'].forEach(function(l){var o=a[l];if(o&&o.titulo)ti.push(o.titulo);});
 var ca=[],T=window.CATALOGO_TAXONOMIA;if(T&&T.categorias){var c=T.categorias.filter(function(x){return x.key===a.cat;})[0];if(c){['pt','en','es','fr'].forEach(function(l){ca.push((c.nome||{})[l]);});var g=(T.grupos||[]).filter(function(y){return y.id===c.grupo;})[0];if(g)['pt','en','es','fr'].forEach(function(l){ca.push((g.nome||{})[l]);});}else ca.push(a.cat);}else ca.push(a.cat);
 return HAY[a.ref]={t:nz(ti.join(' ')),c:nz(ca.join(' ')),r:nz(a.ref)};}
function pass(a){var q=nz(state.q).split(/\s+/).filter(Boolean);SC[a.ref]=0;if(q.length){var h=hay(a),s=0;for(var i=0;i<q.length;i++){if(h.t.indexOf(q[i])>-1)s+=2;else if(h.c.indexOf(q[i])>-1||h.r.indexOf(q[i])>-1)s+=1;else return false;}SC[a.ref]=s;}
 if(state.estado&&(a.estado||'usado')!==state.estado)return false;if(state.disp&&(a.disp||'disponivel')!==state.disp)return false;var p=Number(a.preco);
 if(state.pmin!==''&&!(p>=Number(state.pmin)))return false;if(state.pmax!==''&&!(p<=Number(state.pmax)))return false;return true;}
function sorted(l){if(state.q&&!state.ord){var ix={};l.forEach(function(a,i){ix[a.ref]=i;});return l.slice().sort(function(a,b){return (SC[b.ref]||0)-(SC[a.ref]||0)||ix[a.ref]-ix[b.ref];});}if(state.ord==='asc')return l.slice().sort(function(a,b){return Number(a.preco)-Number(b.preco);});if(state.ord==='desc')return l.slice().sort(function(a,b){return Number(b.preco)-Number(a.preco);});return l;}
function filtrosAtivos(){return !!(state.q||state.estado||state.disp||state.ord||state.pmin!==''||state.pmax!=='');}
var noneEl;function showNone(n,names){if(!noneEl)return;if(n>0||!filtrosAtivos()){noneEl.hidden=true;return;}noneEl.hidden=false;noneEl.innerHTML='<p>'+esc(F.none)+'</p>'+(state.key!=='todos'?'<button type="button" class="btn" data-todos="1">'+esc(F.todos)+'</button>':'');}
function buildFilters(names){var tb=document.querySelector('.toolbar');if(!tb||document.getElementById('cf-q'))return;
 if(!document.getElementById('cf-css')){var st=document.createElement('style');st.id='cf-css';st.textContent='.cat-filtros{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 14px;padding:12px;border:1px solid #d3e0e7;border-radius:12px;background:#f7fbfc}.cat-filtros .cf-q{grid-column:1/-1}.cat-filtros input,.cat-filtros select{width:100%;min-height:46px;padding:9px 12px;border:1px solid #9fb4c1;border-radius:10px;font:inherit;background:#fff}.cat-filtros input:focus,.cat-filtros select:focus{outline:3px solid #69e3da;outline-offset:1px}.cat-filtros .btn{min-height:46px}.cf-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.cf-none{margin:0 0 14px;padding:14px;border-radius:10px;background:#fff3d6;color:#5a3b00}.cf-none p{margin:0 0 8px}';document.head.appendChild(st);}
 var o=function(v,t){return '<option value="'+v+'">'+esc(t)+'</option>';};
 var box=document.createElement('div');box.className='cat-filtros';box.setAttribute('role','search');
 box.innerHTML='<div class="cf-q"><label class="cf-vh" for="cf-q">'+esc(F.q)+'</label><input id="cf-q" type="search" autocomplete="off" placeholder="'+esc(F.ph)+'"/></div>'+
 '<select id="cf-estado" aria-label="'+esc(F.est)+'">'+o('',F.estT)+o('novo',S.estado.novo)+o('usado',S.estado.usado)+o('pecas',S.estado.pecas)+'</select>'+
 '<select id="cf-disp" aria-label="'+esc(F.disp)+'">'+o('',F.dispT)+o('disponivel',F.dv.disponivel)+o('reservado',F.dv.reservado)+o('vendido',F.dv.vendido)+'</select>'+
 '<select id="cf-ord" aria-label="'+esc(F.ord)+'">'+o('',F.ordO[0])+o('asc',F.ordO[1])+o('desc',F.ordO[2])+'</select>'+
 '<input id="cf-pmin" type="number" min="0" step="1" inputmode="numeric" placeholder="'+esc(F.pmin)+'" aria-label="'+esc(F.pmin)+'"/>'+
 '<input id="cf-pmax" type="number" min="0" step="1" inputmode="numeric" placeholder="'+esc(F.pmax)+'" aria-label="'+esc(F.pmax)+'"/>'+
 '<button type="button" class="btn" id="cf-limpar">'+esc(F.lim)+'</button>';
 tb.parentNode.insertBefore(box,tb);noneEl=document.createElement('div');noneEl.className='cf-none';noneEl.hidden=true;noneEl.setAttribute('role','status');tb.parentNode.insertBefore(noneEl,tb.nextSibling);
 var tm,go=function(){render(names);};var g=function(id){return document.getElementById(id);};
 g('cf-q').addEventListener('input',function(){state.q=this.value.trim();clearTimeout(tm);tm=setTimeout(go,120);});
 g('cf-q').addEventListener('keydown',function(e){if(e.key==='Escape'){this.value='';state.q='';go();}});
 g('cf-estado').addEventListener('change',function(){state.estado=this.value;go();});g('cf-disp').addEventListener('change',function(){state.disp=this.value;go();});g('cf-ord').addEventListener('change',function(){state.ord=this.value;go();});
 g('cf-pmin').addEventListener('input',function(){state.pmin=this.value===''?'':String(Math.max(0,Number(this.value)||0));clearTimeout(tm);tm=setTimeout(go,200);});g('cf-pmax').addEventListener('input',function(){state.pmax=this.value===''?'':String(Math.max(0,Number(this.value)||0));clearTimeout(tm);tm=setTimeout(go,200);});
 g('cf-limpar').addEventListener('click',function(){state.q=state.estado=state.disp=state.ord='';state.pmin=state.pmax='';['cf-q','cf-estado','cf-disp','cf-ord','cf-pmin','cf-pmax'].forEach(function(i){g(i).value='';});go();});
 noneEl.addEventListener('click',function(e){if(e.target.closest('[data-todos]')&&window.CatalogoLoja&&CatalogoLoja.select)CatalogoLoja.select('todos');});
 var m=/[?&]q=([^&]*)/.exec(location.search);if(m){try{state.q=decodeURIComponent(m[1].replace(/\+/g,' ')).trim();g('cf-q').value=state.q;}catch(x){}}}
window.CatalogoLoja={init:function(names,buttons){grid=document.getElementById('catalogo-artigos');if(!grid)return;count=document.getElementById('count');title=document.getElementById('category-title');empty=document.getElementById('empty');pedido=document.getElementById('pedido');
 grid.addEventListener('click',function(e){var b=e.target.closest('[data-pedir]');if(b){e.preventDefault();openForm(b.dataset.pedir,names);return;}var g=e.target.closest('[data-gal]');if(g){e.preventDefault();gallery(g.dataset.gal);}});
 this.select=function(key){state.key=key;if(title)title.textContent=names[key]||'Catálogo';buttons.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.category===key));});render(names);};
 var h=(location.hash||'').replace('#','');
 buildFilters(names);
 var ini='todos';if(temDestaques()){names.destaques=DT.t;var sb=document.querySelector('.sidebar'),first=sb&&sb.querySelector('[data-category="todos"]');if(first&&!sb.querySelector('[data-category="destaques"]')){var bd=document.createElement('button');bd.type='button';bd.setAttribute('aria-pressed','false');bd.dataset.category='destaques';bd.textContent=DT.t;first.parentNode.insertBefore(bd,first);buttons.push(bd);bd.onclick=function(){CatalogoLoja.select('destaques');};}
  var pedido_=h&&find(h.toUpperCase());ini=(state.q||(pedido_&&destaques().indexOf(pedido_.ref)<0))?'todos':'destaques';}
 this.select(ini);
 if(h&&find(h.toUpperCase()))setTimeout(function(){var el=document.getElementById(h.toLowerCase());if(el)el.scrollIntoView({block:'center'});},100);}};
})();

(function(){if(window.__tituloAbre)return;window.__tituloAbre=1;
var st=document.createElement('style');st.textContent='#catalogo-artigos .product h2{cursor:pointer}#catalogo-artigos .product h2:hover{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}';document.head.appendChild(st);
document.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('#catalogo-artigos .product h2');if(!h||e.target.closest('a,button'))return;
 var s=window.getSelection&&String(window.getSelection());if(s)return;
 var d=h.closest('.product').querySelector('details.product-condition-details');if(d)d.open=!d.open;});})();
