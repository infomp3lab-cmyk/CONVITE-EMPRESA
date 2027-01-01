// Supabase > Project Settings > API (Data API / API Keys)
window.CFG={
  SUPABASE_URL:'',      // ex.: https://https://qyxcbhsakcssboqjcgvl.supabase.co/rest/v1/
  SUPABASE_ANON_KEY:''  // sb_publishable_INR3TmEOb2cBNW7-RqR_Nw_R8K9T43D
};
async function rpc(fn,args){
  const {SUPABASE_URL:u,SUPABASE_ANON_KEY:k}=CFG;
  if(!u||!k)throw Error('Preencha o ficheiro config.js');
  const r=await fetch(u.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:k,'Content-Type':'application/json',...(k.startsWith('eyJ')?{Authorization:'Bearer '+k}:{})},body:JSON.stringify(args)});
  const j=await r.json().catch(()=>null);
  if(!r.ok)throw Error(j?.message||'Erro de ligação');
  return j;
}
const hora=t=>new Date(t).toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Luanda'}).replace(':','h');
