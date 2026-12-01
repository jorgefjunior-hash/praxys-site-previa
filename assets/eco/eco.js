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
  if(reduz)root.classList.add('rm');
  // rolagem: um só laço por quadro para palco e pilha
  var palcos=[].slice.call(d.querySelectorAll('.palco .tela')),folhas=[].slice.call(d.querySelectorAll('.folha'));
  // folha mais alta que a tela não gruda (senão o fim dela fica escondido sob a próxima)
  var mede=function(){folhas.forEach(function(f){var topo=parseFloat(getComputedStyle(f).top)||0;f.classList.remove('solta');if(f.offsetHeight>window.innerHeight-topo-8)f.classList.add('solta')})};
  mede();window.addEventListener('resize',mede);
  if(!reduz&&(palcos.length||folhas.length)){
    var pend=false,quadro=function(){
      var h=window.innerHeight;
      palcos.forEach(function(el){var r=el.getBoundingClientRect();var t=Math.min(1,Math.max(0,(h-r.top)/(h*0.75)));el.style.setProperty('--t',t.toFixed(3))});
      folhas.forEach(function(f,i){var prox=folhas[i+1];if(!prox||prox.parentNode!==f.parentNode||f.classList.contains('solta')){f.style.setProperty('--s','1');return}
        var a=f.getBoundingClientRect().top,b=prox.getBoundingClientRect().top;var dist=Math.max(0,b-a);var k=1-Math.min(1,dist/(h*0.8));f.style.setProperty('--s',(1-k*0.06).toFixed(4))});
      pend=false};
    window.addEventListener('scroll',function(){if(!pend){pend=true;requestAnimationFrame(quadro)}},{passive:true});
    window.addEventListener('resize',quadro);quadro();
  }
  // história do Gerente: a tela troca conforme o passo que está no meio da tela
  var hs=d.querySelector('.historia');
  if(hs&&!reduz&&'IntersectionObserver' in window){
    var ims=hs.querySelectorAll('.hist-imgs img'),pts=hs.querySelectorAll('.hist-pontos span'),hps=hs.querySelectorAll('.hp');
    ims.forEach(function(im){im.loading='eager'});
    var ativa=function(i){[ims,pts,hps].forEach(function(l){l.forEach(function(el,j){el.classList.toggle('on',j===i)})})};
    var ho=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)ativa(+e.target.dataset.i)})},{rootMargin:'-45% 0px -45% 0px'});
    hps.forEach(function(el){ho.observe(el)});
  }
  // imersão: tela do topo endireita ao rolar; jornada acende passo a passo
  var tl=d.querySelector('.im-tela'),ps=d.querySelector('.im-passos');
  if(tl&&!reduz){var tk=false,ut=function(){tl.style.setProperty('--t',Math.max(0,1-window.scrollY/420).toFixed(3));tk=false};window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(ut)}},{passive:true});ut()}
  if(ps&&!reduz&&'IntersectionObserver' in window){
    var pp=[].slice.call(ps.querySelectorAll('.im-passo')),pk=false,up=function(){var r=ps.getBoundingClientRect(),h=window.innerHeight;ps.style.setProperty('--p',Math.min(1,Math.max(0,(h*0.6-r.top)/r.height)).toFixed(3));pk=false};
    window.addEventListener('scroll',function(){if(!pk){pk=true;requestAnimationFrame(up)}},{passive:true});up();
    var po=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('on')})},{rootMargin:'0px 0px -35% 0px'});
    pp.forEach(function(el){po.observe(el)});
  }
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
