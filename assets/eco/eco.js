/* Praxys · ecossistema: menu, cabeçalho, revelar ao rolar, galeria. Sem dependências. */
(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // menu do celular
  var b=d.querySelector('.tg'),p=d.getElementById('painel');
  if(b&&p){
    var set=function(o){b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');p.classList.toggle('open',o);d.body.style.overflow=o?'hidden':'';};
    p.hidden=false;
    b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}});
    p.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    if(window.matchMedia)matchMedia('(min-width:900px)').addEventListener('change',function(m){if(m.matches)set(false)});
  }
  // subnavegação: deixa a página atual à vista no celular
  var sa=d.querySelector('.sub a[aria-current=page]');
  if(sa){var sw=sa.parentNode;sw.scrollLeft=Math.max(0,sa.offsetLeft-sw.clientWidth/2+sa.clientWidth/2)}
  // borda do cabeçalho ao rolar
  var hd=d.querySelector('.hd');
  var onScroll=function(){if(hd)hd.classList.toggle('rolou',window.scrollY>8)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  // revelar ao rolar
  var rv=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window&&!reduz){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('on')})}
  // mídia que abre ao rolar
  var ex=d.querySelector('.expande');
  if(ex&&!reduz){
    var tick=false,upd=function(){var r=ex.getBoundingClientRect(),h=window.innerHeight;var t=Math.min(1,Math.max(0,(h-r.top)/(h*0.9)));ex.style.setProperty('--cx',(6-6*t).toFixed(2)+'%');tick=false};
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
  }else if(ex){ex.style.setProperty('--cx','0%')}
  // WhatsApp: acrescenta ao código "(site/<página>)" a origem guardada (mesma chave e regra do site.js)
  try{
    var o=JSON.parse(localStorage.getItem('praxys_origem')||'null'),orig='';
    if(o&&Date.now()-o.quando<=30*864e5){orig=['utm_source','utm_medium','utm_campaign','utm_content'].map(function(c){return(o[c]||'').toLowerCase().replace(/[^a-z0-9_.\-]/g,'').slice(0,40)}).filter(Boolean).join('/')}
    var prod=/(^|\.)praxys\.med\.br$/.test(location.hostname);
    if(orig||!prod){d.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){
      var u=new URL(a.href),t=u.searchParams.get('text')||'';
      var t2=t.replace(/\(site\/([^)]*)\)/,function(_,c){return '(site/'+c+(orig?' · '+orig:'')+(prod?'':' · previa')+')'});
      if(t2!==t){u.searchParams.set('text',t2);a.href=u.toString()}
    })}
  }catch(e){}
  // galeria acordeão
  d.querySelectorAll('.galeria').forEach(function(g){
    var bs=g.querySelectorAll('button');
    bs.forEach(function(bt){
      var abre=function(){bs.forEach(function(o){o.setAttribute('aria-expanded',o===bt?'true':'false')})};
      bt.addEventListener('click',abre);
      bt.addEventListener('mouseenter',function(){if(window.matchMedia&&matchMedia('(hover:hover) and (min-width:721px)').matches)abre()});
    });
  });
})();
