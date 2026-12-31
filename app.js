(() => {
  "use strict";
  const dict={
    es:{
      skip:"Saltar al contenido",navGames:"Juegos",navDownloads:"Descargas",navAbout:"Sobre mí",
      eyebrow:"Desarrollo independiente",heroTitle:"Juegos con<br>alma clásica<span class='accent'>.</span>",
      heroDescription:"Derrapa bajo la lluvia de Londres y corre entre las luces de Singapur. Prueba gratis la demo de Línea Sol 2 para Windows.",
      explore:"Descubrir juegos <span aria-hidden='true'>↗</span>",downloadsButton:"Descargas",trailerButton:"Ver tráiler",trailerLabel:"Distrito Financiero",trailerTitle:"Tráiler oficial",watchYouTube:"Ver en YouTube ↗",
      catalogueLabel:"El catálogo",gamesTitle:"Mis videojuegos",all:"Todos",racing:"Carreras",
      dfTrailer:"Tráiler de Distrito Financiero",demo:"Demo gratis",demoButton:"Descargar demo en itch.io",demoSub:"Demo gratis · Windows · 160 MB",available:"Disponible",soon:"Próximamente",dev:"En desarrollo",jrpg:"JRPG",
      downloadLabel:"Centro de descargas",downloadTitle:"Juega a tu manera.",
      downloadDescription:"Prueba la demo de Línea Sol 2 para Windows o juega gratis a Distrito Financiero.",
      itchLabel:"Jugar en itch.io",itchSub:"Edición pública · Navegador",directPending:"Descargas directas: pendientes de publicación.", direct:"Descargar gratis", checksum:"SHA-256", saveNote:"Si cambias de versión o carpeta, exporta una copia de tu partida antes de abrir el archivo.",
      aboutLabel:"Sobre mí",aboutTitle:"Soy ÁlvaroRPG.",aboutText:"Creo videojuegos independientes inspirados en la esencia de los clásicos: sistemas de combate por turnos, exploración, mundos con personalidad y conducción arcade. Cada proyecto es una oportunidad para seguir aprendiendo, pulir los detalles y compartir lo que me gusta jugar.",
      footer:"© 2026 ÁlvaroRPG · Desarrollo independiente",backTop:"Volver arriba ↑",close:"Cerrar",more:"Ver detalles",
      devNote:"Aún no hay edición pública descargable.",gallery:"Galería del proyecto",view:"Ver"
    },
    en:{
      skip:"Skip to content",navGames:"Games",navDownloads:"Downloads",navAbout:"About",
      eyebrow:"Independent game development",heroTitle:"Games with<br>a classic soul<span class='accent'>.</span>",
      heroDescription:"Drift through rainy London and race under the lights of Singapore. Try the free Windows demo of Línea Sol 2.",
      explore:"Explore games <span aria-hidden='true'>↗</span>",downloadsButton:"Downloads",trailerButton:"Watch trailer",trailerLabel:"Distrito Financiero",trailerTitle:"Official trailer",watchYouTube:"Watch on YouTube ↗",
      catalogueLabel:"The catalogue",gamesTitle:"My games",all:"All",racing:"Racing",
      dfTrailer:"Distrito Financiero trailer",demo:"Free demo",demoButton:"Download demo on itch.io",demoSub:"Free demo · Windows · 160 MB",available:"Available",soon:"Coming soon",dev:"In development",jrpg:"JRPG",
      downloadLabel:"Download centre",downloadTitle:"Play your way.",
      downloadDescription:"Try the Windows demo of Línea Sol 2 or play Distrito Financiero for free.",
      itchLabel:"Play on itch.io",itchSub:"Public edition · Browser",directPending:"Direct downloads: awaiting publication.",direct:"Free download",checksum:"SHA-256",saveNote:"If you change versions or folders, export a copy of your save before opening the file.",
      aboutLabel:"About",aboutTitle:"I'm ÁlvaroRPG.",aboutText:"I make independent games inspired by the spirit of the classics: turn-based combat, exploration, worlds with personality and arcade driving. Every project is a chance to keep learning, refine the details and share what I love to play.",
      footer:"© 2026 ÁlvaroRPG · Independent game development",backTop:"Back to top ↑",close:"Close",more:"View details",
      devNote:"No public downloadable edition yet.",gallery:"Project gallery",view:"View"
    }
  };
  const games=window.PORTFOLIO;
  const $=(q, scope=document)=>scope.querySelector(q);
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
  const htmlText=new Set(["heroTitle","explore"]);
  const safeURL=url=>{try{const u=new URL(url);return u.protocol==="https:"?u.href:"";}catch{return "";}};
  let lang="es",filter="all",activeGame=null,activeImage=0,previousFocus=null;
  try {const saved=localStorage.getItem("alvarorpg-language");if(saved==="en")lang="en";else if(saved==="es")lang="es";} catch {}
  const t=key=>dict[lang][key]??key;
  const tr=v=>v[lang];
  function status(g){return '<span class="status '+esc(g.status)+'">'+esc(t(g.status))+'</span>'}
  function renderGames(){
    $("#game-grid").innerHTML=games.filter(g=>filter==="all"||g.genre===filter).map(g=>
      '<button class="game-card '+(g.featured?"featured":"")+'" type="button" data-project="'+g.id+'" aria-label="'+esc(t("more")+" — "+g.title)+'">'+
      '<img class="game-art" src="'+esc(g.image)+'" alt="'+esc(tr(g.images[0]))+'" loading="lazy">'+
      '<div class="card-body"><div class="card-top"><span class="genre">'+esc(t(g.genre))+'</span>'+status(g)+'</div><h3>'+esc(g.title)+'</h3><p>'+esc(tr(g.short))+'</p>'+
      '<div class="card-bottom"><span>'+esc(tr(g.platform))+'</span><span class="arrow" aria-hidden="true">↗</span></div></div></button>'
    ).join("");
  }
  function releaseHref(r){
    if(typeof r.url==="string" && /^downloads\/[a-zA-Z0-9._-]+\.html$/.test(r.url))return r.url;
    return safeURL(r.url);
  }
  function releaseBtn(r){
    const href=releaseHref(r);
    const filename=r.filename?' download="'+esc(r.filename)+'"':"";
    return href?'<a class="btn primary" href="'+esc(href)+'"'+filename+'>'+esc(t("direct"))+' '+esc(r.version)+' <span aria-hidden="true">↓</span></a>':"";
  }
  function renderDownloads(){
    const items=[];
    let direct=0;
    for(const g of games){
      for(const r of g.releases||[]){
        if(!releaseHref(r))continue;direct++;
        const size=r.sizeBytes?" · "+(r.sizeBytes/1000000).toLocaleString(lang,{minimumFractionDigits:1,maximumFractionDigits:1})+" MB":"";
        items.push('<div class="download-item"><div><div class="download-title">'+esc(g.title)+'</div><div class="download-sub">'+esc(r.platform+" · "+r.version+size)+'</div>'+(r.sha256?'<details class="download-sub"><summary>'+esc(t("checksum"))+'</summary><code style="overflow-wrap:anywhere">'+esc(r.sha256)+'</code></details>':"")+'</div>'+releaseBtn(r)+'</div>');
      }
      if(g.itch){items.push('<div class="download-item"><div><div class="download-title">'+esc(g.title)+'</div><div class="download-sub">'+esc(t(g.status==="demo"?"demoSub":"itchSub"))+'</div></div><a class="btn secondary" href="'+esc(safeURL(g.itch))+'" target="_blank" rel="noopener noreferrer">'+esc(t(g.status==="demo"?"demoButton":"itchLabel"))+' <span aria-hidden="true">↗</span></a></div>');}
    }
    items.push('<div class="download-note">'+esc(t(direct?"saveNote":"directPending"))+'</div>');
    $("#download-list").innerHTML=items.join("");
  }
  function renderModal(){
    const g=activeGame;if(!g)return;
    const im=g.images[activeImage];
    $("#modal-content").innerHTML='<img class="modal-image" id="modal-image" src="'+esc(im.src)+'" alt="'+esc(tr(im))+'">'+
      '<div class="modal-body"><div class="modal-head"><span class="genre">'+esc(t(g.genre))+'</span>'+status(g)+'</div>'+
      '<h2 id="modal-title">'+esc(g.title)+'</h2><p class="muted">'+esc(tr(g.long))+'</p>'+
      '<div class="gallery" aria-label="'+esc(t("gallery"))+'">'+g.images.map((item,i)=>'<button type="button" data-gallery="'+i+'" aria-pressed="'+(i===activeImage)+'" aria-label="'+esc(t("view")+" "+tr(item))+'"><img src="'+esc(item.src)+'" alt="'+esc(tr(item))+'"></button>').join("")+'</div>'+
      '<p class="notice">'+esc(tr(g.note))+'</p><div class="detail-points">'+tr(g.details).map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>'+
      '<div class="modal-actions">'+(g.releases||[]).map(releaseBtn).join("")+
      (g.trailer?'<a class="btn secondary" href="'+esc(safeURL(g.trailer))+'" target="_blank" rel="noopener noreferrer">'+esc(t("trailerButton"))+' ↗</a>':"")+
      (g.itch?'<a class="btn secondary" href="'+esc(safeURL(g.itch))+'" target="_blank" rel="noopener noreferrer">'+esc(t(g.status==="demo"?"demoButton":"itchLabel"))+' ↗</a>':"")+
      (!g.itch&&!g.releases.some(r=>releaseHref(r))?'<span class="notice">'+esc(t("devNote"))+'</span>':"")+'</div></div>';
    $(".close").setAttribute("aria-label",t("close"));
  }
  function setLang(newLang){
    lang=newLang;document.documentElement.lang=lang;
    document.title=lang==="es"?"ÁlvaroRPG — Videojuegos independientes":"ÁlvaroRPG — Independent games";
    document.querySelectorAll("[data-t]").forEach(el=>{const key=el.dataset.t;if(htmlText.has(key))el.innerHTML=t(key);else el.textContent=t(key);});
    document.querySelectorAll("[data-lang]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.lang===lang)));
    $(".hero-art").setAttribute("aria-label",t("view")+" Línea Sol 2");
    $(".hero-art img").alt=tr(games.find(g=>g.id==="linea2").images[0]);
    $("nav").setAttribute("aria-label",lang==="es"?"Navegación principal":"Main navigation");
    $(".trailer-frame iframe").title=lang==="es"?"Tráiler oficial de Distrito Financiero":"Official Distrito Financiero trailer";
    try{localStorage.setItem("alvarorpg-language",lang)}catch{}
    renderGames();renderDownloads();renderModal();
  }
  function openProject(id){
    const g=games.find(x=>x.id===id);if(!g)return;
    activeGame=g;activeImage=0;previousFocus=document.activeElement;renderModal();
    const modal=$("#project-modal");modal.showModal();document.body.style.overflow="hidden";$(".close").focus();
  }
  document.addEventListener("click",event=>{
    const button=event.target.closest("button");if(!button)return;
    if(button.dataset.lang){setLang(button.dataset.lang);return;}
    if(button.dataset.filter){filter=button.dataset.filter;document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===filter)));renderGames();return;}
    if(button.dataset.project){openProject(button.dataset.project);return;}
    if(button.dataset.gallery!==undefined&&activeGame){
      activeImage=Number(button.dataset.gallery);const item=activeGame.images[activeImage];
      $("#modal-image").src=item.src;$("#modal-image").alt=tr(item);
      document.querySelectorAll("[data-gallery]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.gallery)===activeImage)));
    }
  });
  const modal=$("#project-modal");
  modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
  modal.addEventListener("close",()=>{document.body.style.overflow="";activeGame=null;if(previousFocus?.isConnected)previousFocus.focus();});
  setLang(lang);
})();
