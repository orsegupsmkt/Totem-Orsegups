// Trava de toque do totem: bloqueia zoom (pinça, duplo toque, Ctrl+roda), rolagem,
// arrastar, seleção e menu de toque longo. Com dois ou mais dedos na tela, nenhum
// toque vale; só conta o toque de um dedo que começa e termina no mesmo botão.
(function(){
  var css=document.createElement('style');
  css.textContent='html,body,*{touch-action:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent}'+
    'html,body{overscroll-behavior:none!important;overflow:hidden!important}img,video{-webkit-user-drag:none;user-drag:none}';
  (document.head||document.documentElement).appendChild(css);

  var opt={passive:false,capture:true};
  function stop(e){ e.preventDefault(); }

  // zoom por pinça e gestos
  ['gesturestart','gesturechange','gestureend','dblclick','contextmenu','dragstart','selectstart'].forEach(function(t){ document.addEventListener(t, stop, opt); });
  document.addEventListener('touchmove', stop, opt);
  document.addEventListener('wheel', function(e){ e.preventDefault(); }, opt);
  document.addEventListener('keydown', function(e){
    if((e.ctrlKey||e.metaKey) && /^(\+|-|=|0|_)$/.test(e.key)) e.preventDefault();
  }, true);

  // mais de um dedo: anula o toque até todos saírem da tela
  var dedos={}, multi=false, ini=null;
  function n(){ return Object.keys(dedos).length; }
  document.addEventListener('touchstart', function(e){ if(e.touches.length>1){ multi=true; e.preventDefault(); } }, opt);
  document.addEventListener('pointerdown', function(e){
    dedos[e.pointerId]=1;
    if(n()>1) multi=true;
    ini = n()===1 ? {el:e.target, t:Date.now()} : null;
  }, true);
  function solta(e){ delete dedos[e.pointerId]; if(!n()) setTimeout(function(){ if(!n()) multi=false; }, 250); }
  document.addEventListener('pointerup', solta, true);
  document.addEventListener('pointercancel', solta, true);

  // só vale o clique de um dedo, começado e terminado no mesmo botão
  document.addEventListener('click', function(e){
    if(!e.isTrusted) return;
    var ok = !multi && ini && (Date.now()-ini.t) < 2500;
    if(ok){
      var alvo = e.target.closest ? e.target.closest('button,a,[data-i],.hid,.card,.opt,.spot') : null;
      var comeco = ini.el && ini.el.closest ? ini.el.closest('button,a,[data-i],.hid,.card,.opt,.spot') : null;
      if(alvo && comeco && alvo!==comeco) ok=false;
    }
    if(!ok){ e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
})();
