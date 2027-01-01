const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const url=u=>/^(https?:\/\/|data:image\/)/i.test(u||'')?u:'';
const enc64=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_');
const dec=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
const enc=o=>LZString.compressToEncodedURIComponent(JSON.stringify(o));
const get=()=>{try{return JSON.parse(localStorage.convites)||[]}catch{return[]}},put=v=>{try{localStorage.convites=JSON.stringify(v)}catch{alert('Não foi possível guardar neste navegador.')}};
let D={id:Date.now(),category:'corporativo',layoutId:1,destaque:'',capa:'',bgImage:'',bgOpacity:35,bgBlur:4,fh:'',fb:'',cores:{},off:{},titulos:{},itens:[{i:'car',t:'Estacionamento gratuito'}],titulo:'Jantar de Gala Anual',org:'[Nome da empresa]',msg:'É com prazer que o convidamos para uma noite especial.',data:'2027-03-20T19:00',espaco:'[Nome do espaço]',morada:'[Morada], Luanda',maps:'',dress:'Formal / Gala',dressd:'Traje de cerimónia',logo:'',fotos:'',wa:'',c_nome:true,c_cargo:true,c_acomp:true,c_rest:true};
const BASE=structuredClone(D);
const C={c_nome:'Nome completo',c_cargo:'Empresa / Cargo',c_acomp:'Número de acompanhantes',c_rest:'Restrições alimentares'};
const when=()=>new Date(D.data+'+01:00');
const fotos=()=>D.fotos.split('\n').map(s=>s.trim()).filter(url);
const K={casamento:['Casamento & Noivado','Clássico Imperial','Editorial Moderno','Botânico'],festa:['Aniversário & Festas','VIP Black & Gold','Sunset & Lounge','Minimalista Chic'],infantil:['Infantil & Batizado','Nuvem & Pastel','Aventura & Safari','Batizado Angelical'],corporativo:['Corporativo & Gala','Executivo Moderno','Gala & Premiação','Lançamento & Tech'],geral:['Geral','Cartão Postal','Capa Full-Screen','Urbano & Dinâmico']};
// fundo, texto, destaque, texto no destaque, letra dos títulos, letra do corpo, cabeçalho, ordem dos blocos
const L={casamento:[['#fbf7ec','#3a3226','#9a7b2f','#fff','Playfair Display','Playfair Display','mono','cldgir'],['#fff','#111','#111','#fff','Cinzel','Poppins','capa','clgidr'],['#f4f1e6','#33402b','#a8543a','#fff','Cinzel','Poppins','','lcdigr']],
festa:[['#08080a','#f5efe0','#d9b45b','#111','Playfair Display','Poppins','','cldigr'],['#ffd9b8','#3d1f2b','#b03a4e','#fff','Poppins','Poppins','','gcldir'],['#f7f5f0','#161616','#161616','#fff','Poppins','Poppins','idade','lcdirg']],
infantil:[['#eaf5fc','#31465a','#a84868','#fff','Fredoka','Fredoka','','cldigr'],['#fff6dc','#33402f','#b0480f','#fff','Fredoka','Fredoka','foto','cgldir'],['#fdfbf6','#5a4d3c','#87693a','#fff','Great Vibes','Cinzel','idade','clidgr']],
corporativo:[['#eef1f5','#17243d','#1d3a6b','#fff','Poppins','Poppins','barra','cldigr'],['#0d0f16','#efeae0','#c9a96a','#111','Playfair Display','Poppins','','cdilgr'],['#070b14','#e6f1ff','#4fd1ff','#06121c','Montserrat','Montserrat','barra','icldrg']],
geral:[['#fffdf8','#2d2a26','#7a5a3a','#fff','Playfair Display','Poppins','','cldigr'],['#121212','#f5f5f5','#ffb347','#111','Poppins','Poppins','full','cildgr'],['#f2ff5c','#101010','#101010','#f2ff5c','Montserrat','Poppins','','lcidgr']]};
const conf=(c=D.category,n=D.layoutId)=>(L[c]||L.corporativo)[n-1]||L.corporativo[0];
const FONTS=['Poppins','Playfair Display','Montserrat','Great Vibes','Fredoka','Cinzel'];
const CARD={casamento:['#fffdf5','#ffffff','#e6e4d2'],festa:['#1c1b18','#fff1e6','#ffffff'],infantil:['#ffffff','#ffffff','#fffdf8'],corporativo:['#ffffff','#171a24','#0e1626'],geral:['#ffffff','#1e1e1e','#ffffff']};
const COR={a:'Principal / destaque',s:'Secundária / acentos',card:'Cartões / blocos',fg:'Texto principal',bg:'Cor sólida de fundo'};
const TD={c:'',m:'',l:'Localização',d:'Dress code',i:'Informações úteis',g:'Galeria',r:'Confirmar presença'};
const BL={logo:'Logótipo / Monograma',m:'Mensagem de boas-vindas',c:'Cronómetro',l:'Localização & Google Maps',d:'Dress code',i:'Informações adicionais',g:'Galeria de fotos',r:'Confirmação de presença'};
const IC={info:['Geral','M12 11v6M12 7v.01M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0'],gift:['Presentes','M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C7 7 7 2 12 7c5-5 5 0 0 0'],car:['Estacionamento','M3 17v-5l2-6h14l2 6v5zM3 12h18M6 17v3M18 17v3'],drink:['Bebidas','M4 4h16l-8 9zM12 13v7M8 20h8'],clock:['Horário','M12 7v5l4 2M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0'],child:['Crianças','M9 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M5 12l7 2 7-2M12 14v3l-4 5M12 17l4 5'],bed:['Alojamento','M3 20V6M3 16h18v4M3 11h18v5']};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${(IC[k]||IC.info)[1]}"/></svg>`;
const hex=v=>/^#[0-9a-f]{6}$/i.test(v||'');
const palette=()=>{const c=conf(),k=L[D.category]?D.category:'corporativo';return{a:c[2],s:c[2],bg:c[0],card:(CARD[k][D.layoutId-1]||CARD[k][0]),fg:c[1]}};
function norm(o){const n={...structuredClone(BASE),...o};
if(!o.itens&&typeof o.info=='string')n.itens=o.info.split('\n').filter(x=>x.trim()).map(t=>({i:'info',t}));
if(o.corOn&&!o.cores)n.cores={a:o.cor};if(o.fonte)n.fh=n.fb=o.fonte;delete n.info;delete n.corOn;delete n.cor;delete n.fonte;return n}
const lim=(v,max)=>Math.min(max,Math.max(0,+v||0));
// camada fixa com a fotografia; a cor sólida é a do próprio convite/página, por baixo
function fundo(){const u=url(D.bgImage).replace(/["\\\n\r]/g,encodeURIComponent);
return u?`<div class="fundo" aria-hidden="true" style="--op:${lim(D.bgOpacity,100)/100};--blur:${lim(D.bgBlur,20)}px"><div style="background-image:url(&quot;${esc(u)}&quot;)"></div></div>`:''}
function invite(){const [,,,,lh,lb,hero,order]=conf(),P=palette();for(const k in P)if(hex(D.cores[k]))P[k]=D.cores[k];
const n=parseInt(P.a.slice(1),16),on=((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000>140?'#111111':'#ffffff';
const font=(v,d)=>FONTS.includes(v)?v:FONTS.includes(d)?d:'Poppins',hf=font(D.fh,lh),bf=font(D.fb,lb),vis=k=>!D.off[k],tt=k=>esc(D.titulos[k]??(k=='i'&&D.category=='corporativo'?'Agenda e informações':TD[k]));
const d=when(),capa=url(D.capa)||fotos()[0],img=(cls)=>capa?`<img class="${cls}" src="${esc(capa)}" alt="Foto de capa">`:`<div class="${cls} vazia"></div>`;
const logo=vis('logo')&&url(D.logo)?`<img class="logo" src="${esc(D.logo)}" alt="Logótipo">`:'';
const mono=esc((D.destaque||D.titulo).split(/\s*(?:&|\be\b|\s)\s*/).filter(Boolean).slice(0,2).map(w=>w[0]).join(' · '));
const top={mono:vis('logo')?`<div class="mono">${mono}</div>`:'',capa:img('capa'),full:img('capa'),foto:img('circulo'),idade:D.destaque?`<div class="grande">${esc(D.destaque)}</div>`:''}[hero]||'';
const head=`<header class="h-${hero||'centro'}">${hero=='barra'?`<div class="barra">${logo}<span>${esc(D.org)}</span></div>`:logo}${top}<div class="titulo"><p class="org">${esc(D.org)}</p><h1>${esc(D.titulo)}</h1>${D.destaque&&hero!='idade'?`<p class="dest">${esc(D.destaque)}</p>`:''}<p>${isNaN(d)?'':d.toLocaleString('pt-PT',{dateStyle:'full',timeStyle:'short',timeZone:'Africa/Luanda'})}</p>${vis('m')?`${tt('m')?`<h2>${tt('m')}</h2>`:''}<p>${esc(D.msg)}</p>`:''}<button data-ics>Adicionar ao calendário</button></div></header>`;
const s=(k,t,x)=>`<section class="s-${k}">${t?`<h2>${t}</h2>`:''}${x}</section>`,info=D.itens.filter(x=>x.t.trim());
const B={c:s('c',tt('c'),'<div class="cd" data-cd></div>'),
l:s('l',tt('l'),`<div class="box"><b>${esc(D.espaco)}</b>\n${esc(D.morada)}</div>${url(D.maps)?`<a class="b" target="_blank" rel="noopener" href="${esc(D.maps)}">Abrir no Google Maps</a>`:''}<button data-copy>Copiar morada</button>`),
d:s('d',tt('d'),`<div class="box"><b>${esc(D.dress)}</b>\n${esc(D.dressd)}</div>`),
i:info.length?s('i',tt('i'),info.map(x=>`<div class="box item">${ico(x.i)}<span>${esc(x.t)}</span></div>`).join('')):'',
g:fotos().length?s('g',tt('g'),'<div class="g">'+fotos().map((p,i)=>`<img loading="lazy" src="${esc(p)}" alt="Foto ${i+1}" data-i="${i}">`).join('')+'</div>'):'',
r:s('r',tt('r'),`<form data-rsvp>${Object.keys(C).filter(k=>D[k]).map(k=>`<label>${C[k]}<input name="${C[k]}" ${k=='c_acomp'?'type="number" min="0"':''} ${k=='c_nome'?'required':''}></label>`).join('')}<button>Confirmar via WhatsApp</button></form>`)};
const foto=fundo();
return `<div class="inv t-${esc(D.category)}${+D.layoutId}${foto?' tem-foto':''}" style="--bg:${P.bg};--fg:${P.fg};--a:${P.a};--s:${P.s};--card:${P.card};--on:${on};--hf:'${esc(hf)}';--bf:'${esc(bf)}'">${foto}${head}<div class="corpo">${[...order].map(k=>vis(k)&&B[k]).filter(Boolean).join(D.category=='infantil'&&D.layoutId==1?'<div class="onda"></div>':'')}</div></div>`}
function tick(){const e=$('[data-cd]');if(!e)return;let s=Math.floor((when()-Date.now())/1000);if(isNaN(s))return;
e.innerHTML=s<=0?'<div><b>O evento já começou!</b></div>':[[s/86400,'Dias'],[s/3600%24,'Horas'],[s/60%60,'Min'],[s%60,'Seg']].map(([n,l])=>`<div><b>${Math.floor(n)}</b>${l}</div>`).join('')}
const draw=(el)=>{const y=el.firstElementChild?.scrollTop;el.innerHTML=invite();if(y)el.firstElementChild.scrollTop=y;tick()};
function down(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
let cur=0;const show=i=>{const f=fotos();cur=(i+f.length)%f.length;$('#lb img').src=f[cur]};
document.addEventListener('click',e=>{const t=e.target;
if(t.matches('[data-ics]')){const z=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),x=s=>String(s).replace(/([\\;,])/g,'\\$1').replace(/\n/g,'\\n'),d=when();
down('convite.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Convites//PT','BEGIN:VEVENT','UID:'+D.id+'@convites','DTSTAMP:'+z(new Date()),'DTSTART:'+z(d),'DTEND:'+z(new Date(+d+108e5)),'SUMMARY:'+x(D.titulo),'LOCATION:'+x(D.espaco+', '+D.morada),'END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar')}
if(t.matches('[data-copy]'))navigator.clipboard.writeText(D.morada).then(()=>t.textContent='Morada copiada',()=>prompt('Copie:',D.morada));
if(t.dataset.i){show(+t.dataset.i);$('#lb').showModal()}
if(t.dataset.n){+t.dataset.n?show(cur+ +t.dataset.n):$('#lb').close()}});
document.addEventListener('submit',e=>{if(!e.target.matches('[data-rsvp]'))return;e.preventDefault();
const r=Object.fromEntries(new FormData(e.target)),w=D.wa.replace(/\D/g,'');
if(!w)return alert('O organizador ainda não indicou o número de WhatsApp.');
open(`https://wa.me/${w}?text=`+encodeURIComponent(`*Confirmação de presença*\n${D.titulo}\n\n`+Object.entries(r).map(([k,v])=>`${k}: ${v||'-'}`).join('\n')),'_blank')});
const m=(location.hash+location.search).match(/[#?&](d|data)=([\w+$=-]+)/);
if(m){try{D=norm(m[1]=='d'?dec(m[2]):JSON.parse(LZString.decompressFromEncodedURIComponent(m[2])));document.title=D.titulo;$('#app').style.cssText='display:block;padding:0;max-width:480px';draw($('#app'));document.body.style.background=$('.inv').style.getPropertyValue('--bg')}catch{$('#app').textContent='Ligação de convite inválida.'}}
else if(!new URLSearchParams(location.search).get('e')){
const F=(k,l,t='text')=>`<label>${l}${t=='area'?`<textarea name="${k}" rows="3"></textarea>`:`<input name="${k}" type="${t}">`}</label>`,S=(k,l,o)=>`<label>${l}<select name="${k}">${o.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>`,G=(t,x)=>`<fieldset><legend>${t}</legend>${x}</fieldset>`,U=(k,l,mu)=>`<label>${l}<input type="file" accept="image/*" data-up="${k}" ${mu?'multiple':''}></label>`;
const f=$('#f');
f.innerHTML=G('Categoria e layout','<div id="cats"></div><div id="lays"></div>')+G('Personalizar Cores','<div id="cols"></div><div class="bgimg"><b>Imagem de Fundo (Background)</b>'+F('bgImage','Link da imagem (URL)','url')+U('bgImage','Ou carregar do computador / telemóvel')+[['bgOpacity','Opacidade da imagem',100,'%'],['bgBlur','Desfoque (blur)',20,'px']].map(([k,l,m,u])=>`<label>${l}: <output data-out="${k}" data-u="${u}"></output><input type="range" name="${k}" min="0" max="${m}" step="1"></label>`).join('')+'<button type="button" id="bgrm">Remover Imagem de Fundo</button></div><button type="button" id="reset">Repor Cores Originais do Layout</button>')+G('Tipografia','<div id="typo"></div>')+G('Identidade',F('logo','Logótipo (URL)')+U('logo','Ou carregar logótipo')+F('destaque','Nomes, idade ou nome em destaque')+F('capa','Foto de capa (URL)')+U('capa','Ou carregar capa'))+G('Evento',F('titulo','Título')+F('org','Organizador')+F('msg','Mensagem de boas-vindas','area')+F('data','Data e hora (Luanda)','datetime-local'))
+G('Localização',F('espaco','Nome do espaço')+F('morada','Morada completa')+F('maps','Link do Google Maps','url'))
+G('Detalhes',`<label>Dress code<input name="dress" list="dresses"></label><datalist id="dresses">${['Formal / Gala','Executivo / Business','Casual Chic','Temático'].map(x=>`<option value="${x}">`).join('')}</datalist>`+F('dressd','Descrição'))
+G('Galeria',F('fotos','URLs das fotos (uma por linha)','area')+U('fotos','Ou carregar fotos (tornam o link muito longo)',1))
+G('RSVP',F('wa','WhatsApp (com indicativo, ex.: 244…)','tel')+Object.entries(C).map(([k,l])=>`<label class="c"><input type="checkbox" name="${k}">${l}</label>`).join(''))
+G('Mostrar / ocultar e títulos','<div id="blocks"></div>')+G('Itens das informações adicionais','<div id="items"></div><button type="button" data-act="add">+ Adicionar item</button>')+`<button type="button" id="gen">Gerar e copiar link do convite</button><input id="out" readonly aria-label="Link do convite"><button type="button" id="test">Testar em novo separador</button>`+G('Histórico e backup',`<label>Convites guardados<select id="hist"></select></label><button type="button" id="exp">Exportar JSON</button><label>Importar JSON<input type="file" id="imp" accept=".json"></label>`);
const TABS=[['Design',['Categoria','Personalizar','Tipografia']],['Dados',['Identidade','Evento','Localização','Detalhes','Galeria','RSVP']],['Organizar & Editar Itens',['Mostrar','Itens']],['Evento online',['Registo']]];
f.insertAdjacentHTML('afterbegin',`<nav>${TABS.map((t,i)=>`<button type="button" class="chip" data-tab="${i}">${t[0]}</button>`).join('')}</nav>`);
const tab=n=>{for(const s of f.querySelectorAll('fieldset')){const t=s.querySelector('legend').textContent,i=TABS.findIndex(x=>x[1].some(p=>t.startsWith(p)));s.hidden=i>=0&&i!=n}for(const c of f.querySelectorAll('[data-tab]'))c.setAttribute('aria-pressed',c.dataset.tab==n)};
const colors=()=>{const P=palette();$('#cols').innerHTML=Object.entries(COR).map(([k,l])=>{const v=hex(D.cores[k])?D.cores[k]:P[k];return `<div class="row"><span>${l}</span><input type="color" aria-label="${l}" data-col="${k}" value="${v}"><input aria-label="${l} (HEX)" data-hex="${k}" value="${v}" maxlength="7"></div>`}).join('')};
const typo=()=>$('#typo').innerHTML=[['all','Geral (títulos e textos)'],['fh','Títulos'],['fb','Textos']].map(([k,l])=>`<p>${l}</p>`+['',...FONTS].map(n=>`<button type="button" class="chip" data-font="${k}:${n}" style="font-family:'${n}'" aria-pressed="${k=='all'?D.fh===n&&D.fb===n:D[k]===n}">${n||'Do layout'}</button>`).join('')).join('');
const blocks=()=>$('#blocks').innerHTML=Object.entries(BL).map(([k,l])=>`<div class="blk"><label class="c"><input type="checkbox" role="switch" data-on="${k}" ${D.off[k]?'':'checked'}>${l}</label>${k in TD?`<input aria-label="Título: ${l}" placeholder="Título da secção" data-title="${k}" value="${esc(D.titulos[k]??TD[k])}">`:''}</div>`).join('');
const items=()=>$('#items').innerHTML=D.itens.map((x,i)=>`<div class="row" data-i2="${i}"><select aria-label="Ícone">${Object.entries(IC).map(([k,v])=>`<option value="${k}" ${x.i==k?'selected':''}>${v[0]}</option>`).join('')}</select><input aria-label="Texto do item" value="${esc(x.t)}"><button type="button" data-act="up" aria-label="Subir">↑</button><button type="button" data-act="down" aria-label="Descer">↓</button><button type="button" data-act="del" aria-label="Apagar">✕</button></div>`).join('');
const panel=()=>{colors();typo();blocks();items()};
f.addEventListener('input',e=>{const t=e.target,d=t.dataset,row=t.closest('[data-i2]');
if(d.col||d.hex){const k=d.col||d.hex;if(!hex(t.value))return;D.cores[k]=t.value;f.querySelector(d.col?`[data-hex="${k}"]`:`[data-col="${k}"]`).value=t.value}
else if(d.on)D.off[d.on]=!t.checked;else if(d.title)D.titulos[d.title]=t.value;else if(row)D.itens[row.dataset.i2][t.tagName=='SELECT'?'i':'t']=t.value;else return;draw($('#pv'))});
f.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
if(d.tab)return tab(+d.tab);
if(t.id=='reset'){D.cores={};colors()}
else if(t.id=='bgrm'){D.bgImage='';f.elements.bgImage.value=''}
else if(d.font){const [k,n]=d.font.split(':');if(k=='all')D.fh=D.fb=n;else D[k]=n;typo()}
else if(d.act){const i=+t.closest('[data-i2]')?.dataset.i2,a=D.itens;if(d.act=='add')a.push({i:'info',t:'Novo item'});if(d.act=='del')a.splice(i,1);const j=d.act=='up'?i-1:d.act=='down'?i+1:-1;if(a[j]&&a[i])[a[i],a[j]]=[a[j],a[i]];items()}
else return;draw($('#pv'))});
const outs=()=>{for(const o of f.querySelectorAll('[data-out]'))o.textContent=D[o.dataset.out]+o.dataset.u};
const fill=()=>{panel();for(const k in D){const i=f.elements[k];if(i)i.type=='checkbox'?i.checked=D[k]:i.value=D[k]}pick();outs();draw($('#pv'))};
const pick=()=>{$('#cats').innerHTML=Object.entries(K).map(([k,v])=>`<button type="button" class="chip" data-cat="${k}" aria-pressed="${D.category==k}">${v[0]}</button>`).join('');$('#lays').innerHTML=(K[D.category]||K.corporativo).slice(1).map((n,i)=>{const c=conf(D.category,i+1);return `<button type="button" class="card" data-lay="${i+1}" aria-pressed="${D.layoutId==i+1}"><span style="background:${c[0]};color:${c[2]}">Aa</span>${n}</button>`}).join('')};
f.addEventListener('click',e=>{const t=e.target.closest('[data-cat],[data-lay]');if(!t||(t.dataset.cat?t.dataset.cat==D.category:+t.dataset.lay==D.layoutId))return;if(t.dataset.cat){D.category=t.dataset.cat;D.layoutId=1}else D.layoutId=+t.dataset.lay;D.cores={};colors();pick();draw($('#pv'))});
const hist=()=>$('#hist').innerHTML='<option value="">Escolher…</option>'+get().map(c=>`<option value="${esc(c.id)}">${esc(c.titulo)}</option>`).join('')+'<option value="new">+ Novo convite</option>';
const link=()=>{put([D,...get().filter(c=>c.id!=D.id)]);hist();const p=location.pathname.replace(/[^/]*$/,'');return $('#out').value=location.origin+p+(location.pathname.endsWith('pre-visualizacao.html')?'pre-visualizacao.html':'convite.html')+(enc(D).length<7000?'?data=':'#data=')+enc(D)};
f.addEventListener('input',e=>{const i=e.target;if(!i.name)return;
D[i.name]=i.type=='checkbox'?i.checked:i.type=='range'?+i.value:i.value;
if(i.type!='range')return draw($('#pv'));
// sliders: só mudam as variáveis CSS, sem redesenhar (evita piscar)
outs();const s=$('#pv .fundo')?.style;if(s){s.setProperty('--op',D.bgOpacity/100);s.setProperty('--blur',D.bgBlur+'px')}});
f.addEventListener('change',async e=>{const i=e.target;
if(i.dataset.up=='bgImage'){const file=i.files[0];if(!file)return;
try{const b=await createImageBitmap(file),c=document.createElement('canvas'),x=c.getContext('2d');let max=1280,q=.7,out;
// reduz qualidade e depois dimensão até ficar abaixo de ~250 mil caracteres
do{const r=Math.min(1,max/Math.max(b.width,b.height));c.width=Math.round(b.width*r);c.height=Math.round(b.height*r);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(q>.5)q-=.1;else max*=.85}while(out.length>250000&&max>400);
D.bgImage=out;fill()}catch{alert('Não foi possível ler esta imagem. Use um ficheiro JPG, PNG ou WebP.')}
i.value=''}
else if(i.dataset.up){const k=i.dataset.up,max=k=='logo'?200:k=='capa'?800:360,out=[];
for(const file of i.files){const b=await createImageBitmap(file),r=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*r;c.height=b.height*r;c.getContext('2d').drawImage(b,0,0,c.width,c.height);out.push(k=='logo'?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.65))}
D[k]=k!='fotos'?out[0]:[...fotos(),...out].join('\n');fill()}
if(i.id=='hist'&&i.value){D=i.value=='new'?{...structuredClone(D),id:Date.now(),evId:undefined,titulo:'Novo evento'}:norm(get().find(c=>c.id==i.value));fill()}
if(i.id=='imp'){try{const v=JSON.parse(await i.files[0].text()).filter(c=>c.id&&typeof c.titulo=='string');put([...v,...get().filter(c=>!v.some(n=>n.id==c.id))]);hist()}catch{alert('Ficheiro inválido.')}}});
$('#gen').onclick=e=>{const l=link();navigator.clipboard.writeText(l).then(()=>e.target.textContent='Link copiado',()=>$('#out').select())};
$('#test').onclick=()=>open(link(),'_blank');
$('#exp').onclick=()=>down('convites.json',JSON.stringify(get()),'application/json');
const save=()=>{try{localStorage.rascunho=JSON.stringify(D)}catch{}};
try{if(localStorage.rascunho)D=norm(JSON.parse(localStorage.rascunho))}catch{}
for(const ev of ['input','change','click'])document.addEventListener(ev,()=>setTimeout(save));
addEventListener('pagehide',save);
hist();fill();tab(0);
}
addEventListener('hashchange',()=>location.reload());
setInterval(tick,1000);
