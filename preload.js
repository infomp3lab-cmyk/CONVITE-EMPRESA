// Esconde o preloader quando a página (e o convite, se vier do Supabase) estiver pronta
addEventListener('load',()=>{
  const p=document.getElementById('pre'),inicio=Date.now();
  const t=setInterval(()=>{
    const app=document.getElementById('app'),aCarregar=app&&app.textContent==='A carregar…';
    if((aCarregar||performance.now()<1200)&&Date.now()-inicio<8000)return;
    clearInterval(t);p.classList.add('fora');setTimeout(()=>p.remove(),500);
  },100);
});
