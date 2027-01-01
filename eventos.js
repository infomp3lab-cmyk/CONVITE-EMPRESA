const EV=new URLSearchParams(location.search).get('e');
const abs=p=>new URL(p,location.href).href;
const keys=()=>{try{return JSON.parse(localStorage.adm)||{}}catch{return{}}};
if(EV)guest();else if($('#f')&&$('#gen'))admin();

async function guest(){
  const app=$('#app');app.style.cssText='display:block;padding:0;max-width:480px';app.textContent='A carregar…';
  let ev;
  const open_=()=>{draw(app);document.body.style.background=$('.inv').style.getPropertyValue('--bg')};
  const saved=()=>{try{return JSON.parse(localStorage['passe:'+EV])}catch{return null}};
  const full=()=>!ev.ativo||ev.ocupados>=ev.lotacao;
  const sold='<div class="box"><b>Convites Esgotados</b>\nA lotação máxima para este evento já foi atingida.</div>';
  function invitePage(){
    open_();const s=$('.s-r');if(!s)return;
    const h=s.querySelector('h2')?.outerHTML||'';
    if(saved()){s.innerHTML=h+'<button type="button" id="ver">Ver o meu passe</button>';$('#ver').onclick=()=>pass(saved());return}
    if(full()){s.innerHTML=h+sold;return}
    const left=ev.lotacao-ev.ocupados,max=Math.min(ev.maxa,left-1);
    s.innerHTML=h+`<p>Restam ${left} lugares</p><form data-conf><label>Nome completo<input name="n" required maxlength="120"></label><label>Telefone<input name="t" type="tel" required></label>${max>0?`<label>Acompanhantes<select name="a">${Array.from({length:max+1},(_,i)=>`<option>${i}</option>`).join('')}</select></label>`:''}<label>Empresa / restrições / notas<input name="o" maxlength="500"></label><button>Confirmar presença</button></form>`;
    $('[data-conf]').onsubmit=async e=>{
      e.preventDefault();const f=new FormData(e.target),b=e.target.querySelector('button');b.disabled=true;
      try{
        const c=await rpc('confirmar_presenca_segura',{p_evento:EV,p_nome:f.get('n'),p_tel:f.get('t'),p_acomp:+(f.get('a')||0),p_notas:f.get('o')});
        try{localStorage['passe:'+EV]=JSON.stringify(c)}catch{}
        pass(c);
      }catch(x){
        const m=x.message;
        alert(m=='LOTACAO_ESGOTADA'?'Já não há lugares suficientes.':'Não foi possível confirmar: '+m);
        if(m=='LOTACAO_ESGOTADA'||m=='EVENTO_ENCERRADO')load();else b.disabled=false;
      }
    };
  }
  // o passe substitui a página (o html2canvas não lê color-mix dos layouts)
  function pass(c){
    const txt=`${D.titulo}\nPasse: ${c.codigo_convite}\n${c.nome_convidado} (${c.total_pessoas} pessoa(s))\n${location.href}`;
    app.innerHTML=fundo()+`<div id="passe"><h2>${esc(D.titulo)}</h2><div id="qr"></div><b class="cod">${esc(c.codigo_convite)}</b><h3>${esc(c.nome_convidado)}</h3><p>Válido para ${+c.total_pessoas} pessoa(s)</p></div><div class="acoes"><button id="png">Descarregar Convite / Passe (PNG)</button><button id="zap">Enviar Cópia no WhatsApp</button><button id="inv">Ver convite</button></div>`;
    scrollTo(0,0);
    if(window.QRCode)new QRCode($('#qr'),{text:c.codigo_convite,width:200,height:200});
    $('#zap').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
    $('#inv').onclick=invitePage;
    $('#png').onclick=async()=>{const cv=await html2canvas($('#passe'),{scale:2});const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=c.codigo_convite+'.png';a.click()};
  }
  async function load(){
    try{
      ev=await rpc('obter_evento',{p_id:EV});if(!ev)throw Error('Evento não encontrado');
      D=norm(ev.config);document.title=D.titulo;
      if(saved()){open_();pass(saved())}else invitePage();
    }catch(x){app.textContent=x.message}
  }
  load();
}

function admin(){
  const f=$('#f');
  f.insertAdjacentHTML('beforeend',`<fieldset hidden><legend>Registo do evento</legend>
<label>Lotação máxima (lugares)<input id="lot" type="number" min="1" value="${+D.lot||150}"></label>
<label>Máx. acompanhantes por convite<input id="maxa" type="number" min="0" max="20" value="${+D.maxa||0}"></label>
<label>PIN da portaria (4 a 6 dígitos)<input id="pin" inputmode="numeric" maxlength="6" placeholder="Vazio mantém o atual"></label>
<label class="c"><input type="checkbox" id="ativo" checked>Aceitar confirmações</label>
<button type="button" id="reg"></button><div id="links"></div><div id="live"></div>
<button type="button" id="rec">Recuperar evento com chave</button></fieldset>`);
  for(const i of ['#gen','#out','#test'])$(i).hidden=true;
  let data;
  const label=()=>$('#reg').textContent=D.evId?'Atualizar Evento':'Registar e Gerar Link do Evento';
  async function live(){
    label();const key=keys()[D.evId];
    if(!key){$('#links').innerHTML=$('#live').innerHTML='';return}
    const c=abs('convite.html?e='+D.evId),p=abs('portaria.html?e='+D.evId);
    $('#links').innerHTML=`<label>Link do convite<input readonly value="${esc(c)}"></label><label>Link da portaria<input readonly value="${esc(p)}"></label><label>Chave de administração (guarde em segredo)<input readonly value="${esc(D.evId+':'+key)}"></label>`;
    try{data=await rpc('lista_admin',{p_id:D.evId,p_key:key})}catch(x){$('#live').textContent=x.message;return}
    $('#live').innerHTML=`<p><b>${data.ocupados} / ${data.lotacao} lugares</b></p><progress max="${data.lotacao}" value="${data.ocupados}"></progress><ul>${data.lista.map(g=>`<li>${esc(g.nome_convidado)} (${+g.total_pessoas}) · ${esc(g.codigo_convite)}${g.status_checkin?' ✅':''}</li>`).join('')}</ul><button type="button" id="csv">Exportar CSV (Excel)</button><button type="button" id="ed">Reabrir no editor a versão publicada</button>`;
  }
  f.addEventListener('click',async e=>{
    const id=e.target.id;
    if(e.target.dataset.tab)return;
    if(id=='reg'){
      const lot=+$('#lot').value,maxa=+$('#maxa').value,pin=$('#pin').value.trim(),key=keys()[D.evId];
      if(!(lot>0)||((!key||pin)&&!/^\d{4,6}$/.test(pin)))return alert('Indique a lotação e um PIN de 4 a 6 dígitos.');
      D.lot=lot;D.maxa=maxa;e.target.disabled=true;
      try{
        const {evId,lot:_,maxa:__,...cfg}=D;
        const r=await rpc('guardar_evento',{p_id:key?evId:null,p_key:key||null,p_config:cfg,p_lotacao:lot,p_maxa:maxa,p_pin:pin,p_ativo:$('#ativo').checked});
        D.evId=r.id;localStorage.adm=JSON.stringify({...keys(),[r.id]:r.key});localStorage.rascunho=JSON.stringify(D);
        put([D,...get().filter(c=>c.id!=D.id)]);await live();alert('Evento guardado.');
      }catch(x){alert(x.message)}
      e.target.disabled=false;
    }
    if(id=='rec'){
      const [i,k]=(prompt('Cole a chave de administração:')||'').trim().split(':');if(!k)return;
      try{const r=await rpc('lista_admin',{p_id:i,p_key:k});localStorage.adm=JSON.stringify({...keys(),[i]:k});D=norm({...r.config,evId:i,lot:r.lotacao,maxa:r.maxa});location.reload()}catch(x){alert(x.message)}
    }
    if(id=='ed'){D=norm({...data.config,evId:D.evId,lot:data.lotacao,maxa:data.maxa});location.reload()}
    if(id=='csv'){
      const q=v=>'"'+String(v??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
      down('convidados.csv','\ufeff'+[['Código','Nome','Telefone','Pessoas','Notas','Entrou','Hora'],...data.lista.map(g=>[g.codigo_convite,g.nome_convidado,g.telefone,g.total_pessoas,g.restricoes_notas,g.status_checkin?'Sim':'Não',g.hora_checkin?hora(g.hora_checkin):''])].map(r=>r.map(q).join(';')).join('\r\n'),'text/csv');
    }
  });
  $('#hist').addEventListener('change',()=>setTimeout(()=>{$('#lot').value=D.lot||150;$('#maxa').value=D.maxa||0;live()}));
  live().then(()=>{if(data)$('#ativo').checked=data.ativo});
  setInterval(()=>{if(!document.hidden&&D.evId)live()},15000);
}
