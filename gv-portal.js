/* gv-portal.js — geteilte Logik, Renderer und Verhalten fuer den Reiseziele-Bereich.
   Haengt an gv-data.js. Karten werden datengetrieben erzeugt, alles ueber Region verknuepft. */
(function(){
  var GV = window.GV || {regions:[],stays:[],experiences:[],articles:[]};
  var GVP = window.GVP = {region:'cote-dazur'};
  var STAR='M12 2.7L14.53 8.52L20.84 9.13L16.09 13.33L17.47 19.52L12 16.3L6.53 19.52L7.91 13.33L3.16 9.13L9.47 8.52Z';
  var PAGE = {stay:'grand-voyage-residenz-detail_2.html', article:'grand-voyage-journal-artikel.html',
              exp:'grand-voyage-erlebnis.html', region:'grand-voyage-region.html',
              residenzen:'grand-voyage-residenzen_6-scharf.html', reiseziele:'grand-voyage-reiseziele.html',
              journal:'grand-voyage-journal.html', erlebnisse:'grand-voyage-erlebnisse.html'};

  function img(id,w){return 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w='+w+'&q=70';}
  function eur(n){return Number(n).toLocaleString('de-DE');}
  function qp(k){try{return new URLSearchParams(location.search).get(k);}catch(e){return null;}}
  function esc(s){return String(s==null?'':s);}
  function region(slug){for(var i=0;i<GV.regions.length;i++){if(GV.regions[i].slug===slug)return GV.regions[i];}return GV.regions[0];}
  function rname(slug){var r=region(slug);return r?r.name:'';}
  function el(html){var d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild;}

  /* ---------- Karten ---------- */
  function stayCard(s){
    return '<a class="res reveal" href="'+PAGE.stay+'">'+
      '<div class="ph"><img src="'+img(s.img,800)+'" alt="'+esc(s.name)+'" loading="lazy">'+
      '<button class="fav" aria-label="Merken"><svg viewBox="0 0 24 24"><path d="'+STAR+'"/></svg></button>'+
      '<span class="mrate"><svg viewBox="0 0 24 24" fill="#C6A66A"><path d="'+STAR+'"/></svg>'+s.rating+'</span>'+
      '<div class="rev"><div class="gv"><span class="gl">GVS</span><b>'+s.gvs+'</b></div></div></div>'+
      '<div class="body"><div class="reg">'+rname(s.region)+'</div><div class="nm">'+esc(s.name)+'</div>'+
      '<div class="meta"><span>'+s.guests+' Gäste</span><span>'+s.beds+' Schlafz.</span><span>'+s.baths+' Bäder</span><span>'+esc(s.feat)+'</span></div>'+
      '<div class="cfoot"><span class="cprice"><b>'+eur(s.price)+' €</b> <span class="pn">/ Nacht</span></span>'+
      '<span class="crate"><svg viewBox="0 0 24 24" fill="#C6A66A"><path d="'+STAR+'"/></svg>'+s.rating+'</span></div></div></a>';
  }
  function expCard(e){
    return '<a class="exp reveal" href="'+PAGE.exp+'?e='+e.slug+'">'+
      '<div class="ph"><img src="'+img(e.img,800)+'" alt="'+esc(e.title)+'" loading="lazy"></div>'+
      '<div class="ebody"><div class="ereg">'+rname(e.region)+'</div><h3>'+esc(e.title)+'</h3><p>'+esc(e.teaser)+'</p></div></a>';
  }
  function artCard(a){
    return '<a class="art reveal" data-region="'+a.region+'" data-theme="'+a.theme+'" href="'+PAGE.article+'?a='+a.slug+'">'+
      '<div class="ph"><img src="'+img(a.img,800)+'" alt="'+esc(a.title)+'" loading="lazy"></div>'+
      '<div class="m">'+esc(a.meta)+'</div><h3>'+esc(a.title)+'</h3><p>'+esc(a.teaser)+'</p></a>';
  }
  function zzRow(r,i){
    var link=PAGE.region+'?r='+r.slug;
    var txt='<div class="zz-txt"><span class="eyebrow">'+esc(r.eyebrow)+'</span><h2>'+esc(r.name)+'</h2>'+
      '<p>'+esc(r.teaser)+'</p><div class="zz-meta">'+r.count+' Residenzen</div>'+
      '<a class="btn-line" href="'+link+'">Unterkünfte dort ansehen</a></div>';
    var im='<a class="zz-img" href="'+link+'" aria-label="'+esc(r.name)+'"><img src="'+img(r.card,1100)+'" alt="'+esc(r.name)+'" loading="lazy"></a>';
    return '<div class="zz reveal'+(i%2?' alt':'')+'">'+txt+im+'</div>';
  }

  /* ---------- Renderer in Container ---------- */
  function resolveRegion(elx){var reg=elx.getAttribute('data-region');return (!reg||reg==='auto')?GVP.region:reg;}
  function fillStays(elx){var reg=resolveRegion(elx);var list=GV.stays.filter(function(s){return s.region===reg;});if(!list.length)list=GV.stays.slice(0,4);elx.innerHTML=list.map(stayCard).join('');}
  function fillExps(elx){var reg=elx.getAttribute('data-region');var list=GV.experiences;if(reg&&reg!=='all'){var r=reg==='auto'?GVP.region:reg;list=GV.experiences.filter(function(e){return e.region===r;});}elx.innerHTML=list.map(expCard).join('');}
  function fillArts(elx){var reg=elx.getAttribute('data-region');var ex=elx.getAttribute('data-exclude');var list=GV.articles;if(reg&&reg!=='all'){var r=reg==='auto'?GVP.region:reg;list=GV.articles.filter(function(a){return a.region===r;});}if(ex)list=list.filter(function(a){return a.slug!==ex;});if(!list.length)list=GV.articles.slice(0,3);elx.innerHTML=list.map(artCard).join('');}
  function fillZigzag(elx){elx.innerHTML='<div class="zz-wrap">'+GV.regions.map(zzRow).join('')+'</div>';}

  function fillJournal(elx){
    var chipsBox=elx.querySelector('.jchips'), grid=elx.querySelector('.jgrid');
    if(!grid)return;
    grid.innerHTML=GV.articles.map(artCard).join('');
    if(chipsBox){
      var themes=[]; GV.articles.forEach(function(a){if(themes.indexOf(a.theme)<0)themes.push(a.theme);});
      var chips=[{t:'all',v:'',l:'Alle'}];
      themes.forEach(function(t){chips.push({t:'theme',v:t,l:t});});
      GV.regions.forEach(function(r){chips.push({t:'region',v:r.slug,l:r.name});});
      chipsBox.innerHTML=chips.map(function(c,i){return '<button class="jchip'+(i===0?' on':'')+'" data-type="'+c.t+'" data-val="'+c.v+'">'+c.l+'</button>';}).join('');
      chipsBox.addEventListener('click',function(e){
        var b=e.target.closest('.jchip'); if(!b)return;
        chipsBox.querySelectorAll('.jchip').forEach(function(x){x.classList.remove('on');}); b.classList.add('on');
        var type=b.getAttribute('data-type'), val=b.getAttribute('data-val');
        grid.querySelectorAll('.art').forEach(function(card){
          var show = type==='all' || (type==='theme'&&card.getAttribute('data-theme')===val) || (type==='region'&&card.getAttribute('data-region')===val);
          card.classList.toggle('hide',!show);
        });
      });
    }
  }

  /* ---------- Detailseiten-Templates ---------- */
  function setText(id,v){var n=document.getElementById(id); if(n)n.textContent=v;}
  function setHTML(id,v){var n=document.getElementById(id); if(n)n.innerHTML=v;}
  function setSrc(id,v){var n=document.getElementById(id); if(n)n.setAttribute('src',v);}

  function fillRegionPage(){
    var r=region(qp('r')||'cote-dazur'); GVP.region=r.slug;
    document.title=r.name+' — Reiseziele — Grand Voyage';
    setText('r-eyebrow',r.eyebrow); setText('r-name',r.name); setText('r-tagline',r.tagline);
    setSrc('r-hero-img',img(r.hero,1800));
    setHTML('r-intro', r.intro.map(function(p){return '<p>'+esc(p)+'</p>';}).join(''));
    setText('r-count', r.count+' Residenzen kuratiert');
    document.querySelectorAll('[data-rname]').forEach(function(n){n.textContent=r.name;});
    var rl=document.getElementById('r-residenzen-link'); if(rl)rl.setAttribute('href',PAGE.residenzen);
  }
  function fillArticlePage(){
    var slug=qp('a'); var a=null;
    for(var i=0;i<GV.articles.length;i++){if(GV.articles[i].slug===slug){a=GV.articles[i];break;}}
    if(!a)a=GV.articles[0];
    GVP.region=a.region; var r=region(a.region);
    document.title=a.title+' — Journal — Grand Voyage';
    setText('a-title',a.title); setText('a-meta',a.meta); setSrc('a-hero-img',img(a.img,1800));
    setHTML('a-crumb','<a href="'+PAGE.journal+'">Journal</a> / '+a.title);
    var body=''; if(a.leadp)body+='<p class="lead-p">'+esc(a.leadp)+'</p>';
    a.body.forEach(function(b){
      if(b.h2)body+='<h2>'+esc(b.h2)+'</h2>';
      else if(b.p)body+='<p>'+esc(b.p)+'</p>';
      else if(b.pull)body+='<blockquote class="pull">'+esc(b.pull)+'</blockquote>';
      else if(b.fig)body+='<figure><img src="'+img(b.fig,1400)+'" alt=""><figcaption>'+esc(b.cap||'')+'</figcaption></figure>';
    });
    setHTML('a-body',body);
    var rl=document.getElementById('a-region-link');
    if(rl){rl.setAttribute('href',PAGE.region+'?r='+r.slug); var t=rl.querySelector('.rl-t'); if(t)t.textContent=r.name; var s=rl.querySelector('.rl-s'); if(s)s.textContent=r.tagline;}
  }
  function fillExperiencePage(){
    var slug=qp('e'); var e=null;
    for(var i=0;i<GV.experiences.length;i++){if(GV.experiences[i].slug===slug){e=GV.experiences[i];break;}}
    if(!e)e=GV.experiences[0];
    GVP.region=e.region; var r=region(e.region);
    document.title=e.title+' — Erlebnisse — Grand Voyage';
    setText('e-title',e.title); setText('e-sub',e.sub); setText('e-eyebrow',r.name);
    setSrc('e-hero-img',img(e.img,1800));
    setHTML('e-crumb','<a href="'+PAGE.erlebnisse+'">Erlebnisse</a> / '+e.title);
    setHTML('e-desc', e.desc.map(function(p){return '<p>'+esc(p)+'</p>';}).join(''));
    if(e.info){setHTML('e-info', e.info.map(function(it){return '<div class="einfo-it"><span class="k">'+esc(it.k)+'</span><span class="v">'+esc(it.v)+'</span></div>';}).join(''));}
    document.querySelectorAll('[data-rname]').forEach(function(n){n.textContent=r.name;});
    var rl=document.getElementById('e-region-link');
    if(rl){rl.setAttribute('href',PAGE.region+'?r='+r.slug); var t=rl.querySelector('.rl-t'); if(t)t.textContent=r.name; var s=rl.querySelector('.rl-s'); if(s)s.textContent=r.tagline;}
  }

  /* ---------- Verhalten ---------- */
  function initHeader(){
    var hdr=document.getElementById('hdr'); if(!hdr)return;
    var darkHero=document.querySelector('.dhero,.phero');
    if(darkHero){
      var onScroll=function(){hdr.classList.toggle('scrolled', window.scrollY>=darkHero.offsetHeight-70);};
      window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
    } else { hdr.classList.add('scrolled'); }
  }
  function initMenu(){
    var ov=document.getElementById('ov'), burger=document.getElementById('burger');
    if(!ov||!burger)return;
    function close(){ov.classList.remove('open');document.body.classList.remove('noscroll');}
    burger.addEventListener('click',function(){ov.classList.add('open');document.body.classList.add('noscroll');});
    var oc=document.getElementById('ovClose'); if(oc)oc.addEventListener('click',close);
    ov.querySelectorAll('a,.m-login').forEach(function(x){x.addEventListener('click',close);});
    var mt=document.getElementById('moreTrig'), mdp=document.getElementById('moreDrop');
    if(mt&&mdp){mt.addEventListener('click',function(ev){ev.stopPropagation();mt.classList.toggle('open');mdp.classList.toggle('open');});
      document.addEventListener('click',function(){mt.classList.remove('open');mdp.classList.remove('open');});
      mdp.addEventListener('click',function(ev){ev.stopPropagation();});}
  }
  function initReveal(){
    if(!('IntersectionObserver' in window)){document.querySelectorAll('.reveal').forEach(function(n){n.classList.add('in');});return;}
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(n){io.observe(n);});
  }
  function initFav(){
    document.querySelectorAll('.fav').forEach(function(f){f.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();f.classList.toggle('active');});});
  }
  function initSliders(){
    document.querySelectorAll('.scroll-wrap').forEach(function(w){
      var t=w.querySelector('[data-scroll]'); if(!t)return;
      var down=false,sx=0,sl=0,moved=false;
      t.addEventListener('pointerdown',function(e){down=true;moved=false;sx=e.clientX;sl=t.scrollLeft;t.classList.add('drag');});
      window.addEventListener('pointermove',function(e){if(!down)return;var d=e.clientX-sx;if(Math.abs(d)>5)moved=true;t.scrollLeft=sl-d;});
      window.addEventListener('pointerup',function(){down=false;t.classList.remove('drag');});
      t.addEventListener('click',function(e){if(moved)e.preventDefault();},true);
      function step(){var c=t.querySelector('a,.res,.art,.exp,.dest');var g=parseFloat(getComputedStyle(t).gap)||24;return c?c.getBoundingClientRect().width+g:300;}
      var pv=w.querySelector('.snav.prev'), nx=w.querySelector('.snav.next');
      if(pv)pv.addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'});});
      if(nx)nx.addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'});});
      function place(){var ph=w.querySelector('.ph');if(!ph)return;var h=ph.getBoundingClientRect().height;if(h)w.querySelectorAll('.snav').forEach(function(a){a.style.top=(h/2-19)+'px';});}
      place();window.addEventListener('resize',place);window.addEventListener('load',place);
    });
  }
  function initTotop(){
    var totop=document.getElementById('totop'); if(!totop)return;
    function onScroll(){var y=window.scrollY,dh=document.documentElement.scrollHeight-window.innerHeight;var p=dh>0?Math.max(0,Math.min(100,Math.round(y/dh*100))):0;totop.style.setProperty('--p',p);totop.classList.toggle('show',y>window.innerHeight*0.5);}
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
    totop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
    var fo=document.querySelector('footer');
    if(fo&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){totop.classList.toggle('atfooter',en.isIntersecting);});},{threshold:0}).observe(fo);}
  }
  function initCursor(){
    if(matchMedia('(hover:none)').matches)return;
    var cards=document.querySelectorAll('.res'); if(!cards.length)return;
    var pill=document.createElement('div');pill.className='cursor-pill';
    pill.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Unterkunft erleben';
    document.body.appendChild(pill);
    cards.forEach(function(c){c.addEventListener('mouseenter',function(){pill.classList.add('show');});c.addEventListener('mousemove',function(e){pill.style.left=e.clientX+'px';pill.style.top=e.clientY+'px';});c.addEventListener('mouseleave',function(){pill.classList.remove('show');});});
  }

  function boot(){
    var page=document.body.getAttribute('data-page');
    if(page==='region')fillRegionPage();
    else if(page==='article')fillArticlePage();
    else if(page==='experience')fillExperiencePage();
    document.querySelectorAll('[data-render]').forEach(function(elx){
      var t=elx.getAttribute('data-render');
      if(t==='stays')fillStays(elx);
      else if(t==='experiences')fillExps(elx);
      else if(t==='articles')fillArts(elx);
      else if(t==='zigzag')fillZigzag(elx);
      else if(t==='journal')fillJournal(elx);
    });
    initHeader();initMenu();initReveal();initFav();initSliders();initCursor();initTotop();
  }
  if(document.readyState!=='loading')boot(); else document.addEventListener('DOMContentLoaded',boot);
})();
