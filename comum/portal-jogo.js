// Liga um jogo ao portal do totem: botões Voltar/Início, "Sair" volta para Jogos
// e, sem toque por 2 minutos, retorna à tela inicial do portal.
(function(){
  var JOGOS='../../index.html#228-10', INICIO='../../index.html', IDLE=120000, t=null;
  function go(u){ location.href=u; }
  function reset(){ clearTimeout(t); t=setTimeout(function(){ go(INICIO); }, IDLE); }
  ['pointerdown','keydown'].forEach(function(e){ document.addEventListener(e, reset, true); });
  reset();

  var css=document.createElement('style');
  css.textContent='.portal-nav{display:flex;gap:clamp(10px,2vh,28px);justify-content:center;width:min(100%,900px);margin-top:clamp(4px,1vh,16px)}'+
  '.portal-nav button{all:unset;cursor:pointer;flex:1;display:flex;align-items:center;justify-content:center;gap:.6em;border:3px solid #f7c600;border-radius:999px;padding:clamp(10px,1.4vh,24px) 1em;font:700 clamp(16px,2.2vh,40px)/1 Poppins,"Segoe UI",sans-serif;color:#fff;background:rgba(10,26,58,.4)}'+
  '.portal-nav button:active{transform:scale(.97)}.portal-nav svg{width:1.3em;height:1.3em;flex:none}.portal-nav i{width:3px;height:1.2em;background:#f7c600;border-radius:2px}';
  document.head.appendChild(css);

  var seta='<svg viewBox="0 0 24 24" fill="none" stroke="#f7c600" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>';
  var casa='<svg viewBox="0 0 24 24" fill="none" stroke="#f7c600" stroke-width="2.2" stroke-linejoin="round"><path d="M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5"/></svg>';
  function nav(){
    var d=document.createElement('div'); d.className='portal-nav';
    d.innerHTML='<button data-u="'+JOGOS+'">'+seta+'<i></i>Voltar</button><button data-u="'+INICIO+'">'+casa+'<i></i>Início</button>';
    d.addEventListener('click',function(e){ var b=e.target.closest('button'); if(b) go(b.getAttribute('data-u')); });
    return d;
  }
  var a=document.getElementById('attract'); if(a) a.appendChild(nav());
  // "Sair" no fim da partida leva de volta à tela Jogos do portal
  var sair=document.getElementById('home');
  if(sair) sair.addEventListener('click',function(e){ e.stopImmediatePropagation(); go(JOGOS); }, true);
})();
