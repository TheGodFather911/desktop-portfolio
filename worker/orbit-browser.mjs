export const orbitBrowser=String.raw`
(() => {
  const root=document.documentElement, concept=document.querySelector('#concept');
  const alternate=document.querySelector('template[data-language]');
  const langTemplates={fr:document.createDocumentFragment(),ar:document.createDocumentFragment()};
  langTemplates[alternate.dataset.language]=alternate.content;
  const supported=new Set(['/fr','/ar']);
  const ids={accueil:'home','a-propos':'about',cours:'courses','exercices-examens':'practice',actualites:'news',publications:'research',contact:'contact'};
  const hashes=Object.fromEntries(Object.entries(ids).map(([k,v])=>[v,k]));
  const desktop=matchMedia('(min-width: 761px)');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let current={lang:root.lang,id:'home'}, anim, ghost, inspecting=null, flyAnim, drag=null, spotIndex=-1, fullView=null, fullGuard=0, pendingFull=null;
  function fromLocation(){
    const lang=location.pathname.startsWith('/ar')?'ar':'fr';
    const key=location.hash.slice(1);
    const id=Object.hasOwn(ids,key)?ids[key]:history.state?.portfolioSection;
    return {lang,id:Object.hasOwn(hashes,id)?id:'home'};
  }
  function remember({lang,id},mode){
    const path='/'+lang;
    if(mode==='push')history.pushState({portfolioSection:id},'',path);
    else history.replaceState({portfolioSection:id},'',path);
  }
  const dockLink=id=>concept.querySelector('.dock [data-id="'+id+'"]');
  const aboveFold=()=>({block:'nearest',inline:'nearest'});
  function clearMotion(){
    anim?.cancel();anim=null;
    ghost?.remove();ghost=null;
  }
  reduce.addEventListener('change',()=>{if(reduce.matches){clearMotion();flyAnim?.cancel();}});
  function syncMarker(){
    const dock=concept.querySelector('.dock'),a=dockLink(current.id);
    if(!a||!dock)return;
    const row=a.getBoundingClientRect(), parent=dock.getBoundingClientRect();
    const set=(name,n)=>dock.style.setProperty('--marker-'+name,n+'px');
    set('x',row.left-parent.left-dock.clientLeft);
    set('y',row.top-parent.top-dock.clientTop);
    set('w',row.width);
    set('h',row.height);
    dock.setAttribute('data-marker','');
  }
  const app=()=>concept.querySelector('main .window:not([hidden])');
  const deskState=()=>{
    const main=concept.querySelector('main'), home=main.querySelector('[data-page=home]');
    home.hidden=current.id!=='home'&&!desktop.matches;
    home.inert=current.id!=='home';
    if(current.id!=='home')home.setAttribute('aria-hidden','true');
    else home.removeAttribute('aria-hidden');
  };
  const resetPosition=w=>{if(!w)return;w.style.removeProperty('--drag-x');w.style.removeProperty('--drag-y');};
  function fitWindow(){
    const w=app(), wrap=concept.querySelector('.dock-wrap');
    if(!w||!desktop.matches||!wrap||fullView===w)return;
    if(!w.offsetParent)return;
    const top=w.offsetTop+w.offsetParent.getBoundingClientRect().top;
    const room=wrap.getBoundingClientRect().top-top-16;
    w.style.setProperty('--window-room',Math.max(180,Math.floor(room))+'px');
  }
  addEventListener('resize',()=>{syncMarker();if(!fullView&&performance.now()>fullGuard)resetPosition(app());fitWindow();},{passive:true});
  desktop.addEventListener('change',deskState);
  function dockPreview(link){
    if(inspecting===link)return;
    inspecting=link;
    const pane=concept.querySelector('.preview-fly');
    if(!pane)return;
    const links=[...concept.querySelectorAll('.dock a')], i=links.indexOf(link);
    for(const [j,a] of links.entries()){
      if(i>=0&&Math.abs(i-j)<=1)a.dataset.magnet=i===j?'on':'near';
      else delete a.dataset.magnet;
    }
    flyAnim?.cancel();
    pane.hidden=!link;
    if(link){
      const dock=link.closest('.dock'), r=link.getBoundingClientRect(), p=dock.getBoundingClientRect();
      const half=Math.min(160,innerWidth*.35);
      const x=Math.max(12+half,Math.min(innerWidth-half-12,r.left+r.width/2));
      dock.style.setProperty('--fly-x',x-p.left-dock.clientLeft+'px');
      pane.style.setProperty('--tint',getComputedStyle(link).getPropertyValue('--tint'));
      pane.querySelector('.fly-glyph').dataset.app=link.dataset.id;
      pane.querySelector('.fly-glyph').replaceChildren(...[...link.querySelector('.glyph').children].map(el=>el.cloneNode(true)));
      pane.querySelector('strong').textContent=link.dataset.previewTitle;
      pane.querySelector('p').textContent=link.dataset.previewCopy;
      if(!reduce.matches&&pane.getClientRects().length)flyAnim=pane.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:205,easing:'ease-out'});
    }
  }
  function portalTransform(from,to,minX=.05,minY=.07){
    return 'translate3d('+(to.left-from.left)+'px,'+(to.top-from.top)+'px,0) scale('+Math.max(minX,to.width/from.width)+','+Math.max(minY,to.height/from.height)+')';
  }
  function show({lang,id},{focus=false,animate=true}={}){
    const previous=current, changing=lang!==previous.lang||id!==previous.id;
    if(!changing&&animate)return;
    const old=app(), wasFull=!!fullView;
    if(wasFull)leaveFullscreen(false);
    const palette=concept.querySelector('.spotlight');
    if(palette.open)closeSpot(false);
    const oldDock=dockLink(previous.id);
    const motion=changing&&animate&&!reduce.matches&&Element.prototype.animate;
    const outgoing=motion&&!wasFull&&id==='home'&&previous.id!=='home'&&old?.isConnected;
    const oldRect=outgoing?old.getBoundingClientRect():null;
    clearMotion();
    dockPreview(null);
    if(outgoing&&oldRect.height&&oldRect.width){
      ghost=old.cloneNode(true);
      ghost.classList.add('ghost');
      ghost.setAttribute('aria-hidden','true');
      ghost.inert=true;
      for(const x of ghost.querySelectorAll('[id]'))x.removeAttribute('id');
      Object.assign(ghost.style,{translate:'none',left:oldRect.left+'px',top:oldRect.top+'px',width:oldRect.width+'px',height:oldRect.height+'px',transformOrigin:'top left'});
      document.body.append(ghost);
    }
    if(lang!==previous.lang){
      langTemplates[previous.lang].append(...concept.childNodes);
      concept.append(...langTemplates[lang].childNodes);
      root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
    }
    current={lang,id};
    const main=concept.querySelector('main'), active=main.querySelector('[data-page="'+id+'"]');
    main.classList.toggle('app-open',id!=='home');
    for(const view of main.children){
      view.hidden=view!==active;
      if(view.classList.contains('window')){
        resetPosition(view);
        syncFullButton(view,false);
        view.querySelector('.window-body').scrollTop=0;
      }
    }
    deskState();
    for(const a of concept.querySelectorAll('[data-id]')){
      if(a.dataset.id!=='home')a.setAttribute('aria-expanded',String(a.dataset.id===id));
      if(a.dataset.id===id)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    for(const a of concept.querySelectorAll('[data-lang]'))a.href='/'+a.dataset.lang+(id==='home'?'':'#'+hashes[id]);
    document.title=active.dataset.title;
    syncMarker();
    scrollTo(0,0);
    fitWindow();
    if(focus){
      if(id==='home'&&previous.id!=='home')dockLink(previous.id)?.focus({preventScroll:true});
      else main.focus({preventScroll:true});
      dockPreview(null);
    }
    if(ghost){
      const visual=ghost,to=(oldDock?.isConnected?oldDock:dockLink(previous.id))?.querySelector('.glyph')?.getBoundingClientRect();
      if(to){
        anim=visual.animate([{opacity:1,transform:'none'},{opacity:.75,offset:.55},{opacity:0,transform:portalTransform(oldRect,to)}],{duration:350,easing:'cubic-bezier(.42,0,.55,.95)'});
        anim.finished.then(()=>{visual.remove();if(ghost===visual)ghost=null;}).catch(()=>{});
      }else{visual.remove();ghost=null;}
    }else if(motion&&id!=='home'){
      const from=active.getBoundingClientRect(), to=dockLink(id)?.querySelector('.glyph')?.getBoundingClientRect();
      if(from.width&&from.height&&to){
        const sameDesk=previous.id==='home'||lang!==previous.lang;
        active.style.transformOrigin='top left';
        anim=active.animate(sameDesk?
          [{opacity:.22,transform:portalTransform(from,to,.13,.11)},{opacity:1,transform:'none'}]:
          [{opacity:.2,transform:'translateY(19px) scale(.972)'},{opacity:1,transform:'none'}],
          {duration:sameDesk?570:365,easing:'cubic-bezier(.15,.83,.24,1)'});
      }
    }
  }
  function go(lang,id){
    if(lang===current.lang&&id===current.id)return;
    const next={lang,id};remember(next,'push');show(next,{focus:true});
  }
  const spot=()=>concept.querySelector('.spotlight');
  const spotInput=()=>spot().querySelector('.spot-input');
  const spotLinks=()=>[...spot().querySelectorAll('.spot-results li:not([hidden]) a')];
  function markHot(index){
    const links=spotLinks();
    spotIndex=links.length?((index%links.length)+links.length)%links.length:-1;
    for(const item of spot().querySelectorAll('.spot-results a'))item.removeAttribute('data-hot');
    links[spotIndex]?.setAttribute('data-hot','');
    const hot=links[spotIndex];
    if(hot){
      const area=spot().querySelector('.spot-results');
      const a=area.getBoundingClientRect(), b=hot.getBoundingClientRect();
      if(a.height&&b.bottom>a.bottom)area.scrollTop+=b.bottom-a.bottom;
      else if(a.height&&b.top<a.top)area.scrollTop-=a.top-b.top;
    }
  }
  function rebuildSpot(){
    const dialog=spot(), results=dialog.querySelector('.spot-results');
    for(const node of results.querySelectorAll('[data-dynamic]'))node.remove();
    for(const section of concept.querySelectorAll('article[data-page]')){
      const id=section.dataset.page;
      if(!['courses','practice','research'].includes(id))continue;
      for(const row of section.querySelectorAll('.published-list li')){
        const title=row.querySelector('h3')?.textContent?.trim();
        if(!title)continue;
        const li=document.createElement('li'), a=document.createElement('a');
        li.dataset.spMatch=row.textContent;li.dataset.dynamic='';
        a.dataset.spot=id;a.dataset.spotFile=title;a.href='#'+hashes[id];
        const tile=dockLink(id)?.querySelector('.app-tile')?.cloneNode(true);
        if(tile){tile.classList.remove('glyph');tile.classList.add('spot-icon');a.append(tile);}
        const text=document.createElement('span'), strong=document.createElement('strong'), small=document.createElement('small');
        strong.dir='auto';strong.textContent=title;small.textContent=dialog.dataset.fileType;
        text.append(strong,small);a.append(text);
        const enter=document.createElement('span');enter.className='spot-enter';enter.setAttribute('aria-hidden','true');enter.textContent='↵';a.append(enter);
        li.append(a);results.append(li);
      }
    }
  }
  function filterSpot(){
    const words=normalize(spotInput().value).split(/\s+/);
    for(const li of spot().querySelectorAll('[data-sp-match]'))li.hidden=!words.every(word=>normalize(li.dataset.spMatch).includes(word));
    spot().querySelector('.spot-empty').hidden=spotLinks().length!==0;
    markHot(0);
  }
  function openSpot(){
    if(spot().open){spotInput().focus();return;}
    dockPreview(null);
    spotInput().value='';
    rebuildSpot();
    spot().showModal();
    filterSpot();
    spotInput().focus();
  }
  function closeSpot(restore=true){
    spot().close();
    if(restore)concept.querySelector('.quick-open').focus({preventScroll:true});
  }
  function spotlightPick(link){
    const {spot:target,spotFile:file}=link.dataset;
    closeSpot(false);
    if(target!==current.id)go(current.lang,target);
    if(file!==undefined){
      const field=app()?.querySelector('.catalog input');
      if(field){
        field.value=file;
        filterCatalog(field);
        app()?.querySelector('.published-list li:not([hidden]) a')?.focus({preventScroll:true});
      }
    }else concept.querySelector('main').focus({preventScroll:true});
  }
  function syncFullButton(w,on){
    const button=w.querySelector('.window-max');
    const label=button.dataset[on?'restore':'expand'];
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',label);
    button.title=label;
  }
  function setFullscreenView(w,on,{focus=false}={}){
    fullView=on?w:null;
    if(!on)delete w.dataset.nativeFull;
    fullGuard=performance.now()+350;
    w.classList.toggle('is-fullscreen',on);
    root.classList.toggle('orbit-fullscreen',on);
    for(const item of concept.querySelectorAll('.mast,.dock-wrap,.skip'))item.inert=on;
    syncFullButton(w,on);
    if(!on)fitWindow();
    if(focus&&w===app())w.querySelector('.window-max').focus({preventScroll:true});
  }
  function leaveFullscreen(focus=true){
    const w=fullView;
    if(!w)return;
    const isNative=document.fullscreenElement===w;
    setFullscreenView(w,false,{focus});
    if(isNative)document.exitFullscreen().catch(()=>{});
  }
  function maximize(button){
    const w=button.closest('.window');
    if(w===fullView){leaveFullscreen();return;}
    if(w!==app())return;
    clearMotion();
    dockPreview(null);
    setFullscreenView(w,true,{focus:true});
    // Use real browser fullscreen when available. Preview embeds and
    // unsupported browsers still get the same edge-to-edge section view.
    if(document.fullscreenEnabled&&w.requestFullscreen){
      const request={w};
      pendingFull=request;
      try{
        w.requestFullscreen().then(()=>{
          if(fullView!==w&&document.fullscreenElement===w)document.exitFullscreen().catch(()=>{});
        }).catch(()=>{}).finally(()=>{if(pendingFull===request)pendingFull=null;});
      }catch{if(pendingFull===request)pendingFull=null;}
    }
  }
  document.addEventListener('fullscreenchange',()=>{
    const native=document.fullscreenElement;
    if(native&&native===pendingFull?.w&&native!==fullView){
      document.exitFullscreen().catch(()=>{});
    }else if(!native&&fullView?.dataset.nativeFull){
      const w=fullView;
      delete w.dataset.nativeFull;
      setFullscreenView(w,false,{focus:true});
    }else if(native&&native===fullView){
      native.dataset.nativeFull='true';
    }else if(!native){fitWindow();}
  });
  document.addEventListener('pointerdown',e=>{
    const w=e.target.closest('.window-bar')?.closest('main .window');
    if(!w||!desktop.matches||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a')||w===fullView)return;
    clearMotion();
    const box=w.getBoundingClientRect(), bar=e.target.closest('.window-bar');
    drag={w,bar,box,id:e.pointerId,x:e.clientX,y:e.clientY,dx:parseFloat(w.style.getPropertyValue('--drag-x'))||0,dy:parseFloat(w.style.getPropertyValue('--drag-y'))||0};
    bar.setPointerCapture(e.pointerId);w.classList.add('dragging');e.preventDefault();
  });
  document.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const d=drag;
    const x=Math.min(innerWidth-18-d.box.right,Math.max(18-d.box.left,e.clientX-d.x));
    const y=Math.min(Math.max(0,concept.querySelector('.dock-wrap').getBoundingClientRect().top-d.box.bottom-12),Math.max(68-d.box.top,e.clientY-d.y));
    d.w.style.setProperty('--drag-x',d.dx+x+'px');d.w.style.setProperty('--drag-y',d.dy+y+'px');
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,e=>{
    if(drag?.id===e.pointerId){drag.w.classList.remove('dragging');drag=null;}
  });
  document.addEventListener('dblclick',e=>{
    if(desktop.matches&&!e.target.closest('a,button')){
      const btn=e.target.closest('.window-bar')?.querySelector('.window-max');
      if(btn)maximize(btn);
    }
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('.quick-open')){openSpot();return;}
    if(e.target.closest('.spot-close')||e.target===spot()){closeSpot();return;}
    const pick=e.target.closest('[data-spot]');
    if(pick&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();spotlightPick(pick);return;}
    const max=e.target.closest('.window-max');
    if(max){maximize(max);return;}
    if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    const a=e.target.closest('a[href]');
    if(!a)return;
    if(a.classList.contains('skip')){
      e.preventDefault();const main=concept.querySelector('main');main.focus();main.scrollIntoView(aboveFold());return;
    }
    if(a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;
    const url=new URL(a.href,location.href);
    if(url.origin!==location.origin||!supported.has(url.pathname)||url.search)return;
    const key=url.hash.slice(1);
    if(key&&!Object.hasOwn(ids,key))return;
    e.preventDefault();
    if(current.id!=='home'&&a.dataset.id===current.id&&a.closest('.dock')){
      go(current.lang,'home');
      return;
    }
    go(url.pathname.slice(1),key?ids[key]:'home');
  });
  function followHistory(){
    const next=fromLocation();
    if(location.hash&&location.hash!=='#content')remember(next,'replace');
    if(next.lang!==current.lang||next.id!==current.id)show(next,{focus:true});
  }
  addEventListener('popstate',followHistory);
  addEventListener('hashchange',followHistory);
  document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const a=e.target.closest('.dock a');if(a)dockPreview(a);});
  document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;const a=e.target.closest('.dock a');if(a&&!a.contains(e.relatedTarget)&&!e.relatedTarget?.closest?.('.dock a'))dockPreview(null);});
  document.addEventListener('focusin',e=>{const a=e.target.closest('.dock a');if(a)dockPreview(a);});
  document.addEventListener('focusout',e=>{if(e.target.closest('.dock a')&&!e.relatedTarget?.closest?.('.dock a'))dockPreview(null);});
  document.addEventListener('keydown',e=>{
    if(fullView){
      if(e.key==='Escape'){e.preventDefault();leaveFullscreen();}
      return;
    }
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSpot();return;}
    if(spot().open){
      if(e.key==='Escape'){e.preventDefault();closeSpot();return;}
      if(e.target===spotInput()&&(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Enter')){
        e.preventDefault();
        if(e.key==='Enter'){const choice=spotLinks()[spotIndex];if(choice)spotlightPick(choice);}
        else markHot(spotIndex+(e.key==='ArrowDown'?1:-1));
      }
      return;
    }
    if(e.key!=='Escape'||performance.now()<fullGuard)return;
    if(inspecting)dockPreview(null);
    if(current.id==='home')return;
    e.preventDefault();go(current.lang,'home');
  });
  const normalize=text=>text.normalize('NFD').replace(/\p{M}/gu,'').replace(/ـ/g,'').replace(/ى/g,'ي').toLocaleLowerCase().trim();
  function filterCatalog(field){
    const catalog=field.closest('.catalog'), terms=normalize(field.value).split(/\s+/).filter(Boolean);
    if(!catalog)return;
    const rows=[...catalog.querySelectorAll('.published-list li')];
    let count=0;
    for(const row of rows){
      row.hidden=!terms.every(term=>normalize(row.textContent).includes(term));
      if(!row.hidden)count++;
    }
    const list=catalog.querySelector('.published-list');
    if(list)list.hidden=!!terms.length&&!count;
    catalog.querySelector('.no-match').hidden=!terms.length||count>0;
  }
  document.addEventListener('input',e=>{
    if(e.target.matches('.spot-input'))filterSpot();
    else if(e.target.matches('.catalog input[type="search"]'))filterCatalog(e.target);
  });
  const initial=fromLocation();
  if(location.hash!=='#content')remember(initial,'replace');
  root.classList.add('orbit-ready');
  show(initial,{animate:false});

  // Use the same official HTML fragments as the initial Worker render. The
  // endpoint already applies resource visibility, language, and escaping.
  let refreshing=false, refreshAgain=false;
  const rendered=new WeakMap();
  async function refreshAcademicContent(){
    if(document.hidden)return;
    if(refreshing){refreshAgain=true;return;}
    refreshing=true;
    try{
      const response=await fetch('/academic-content.json',{cache:'no-store'});
      if(!response.ok)return;
      const data=await response.json();
      let changed=false;
      for(const lang of ['fr','ar']){
        const scope=lang===root.lang?concept:langTemplates[lang];
        for(const target of scope.querySelectorAll('[data-live]')){
          const fragment=data[lang]?.[target.dataset.live];
          if(typeof fragment!=='string'||rendered.get(target)===fragment)continue;
          if(target.innerHTML!==fragment){target.innerHTML=fragment;changed=true;}
          rendered.set(target,fragment);
          const field=target.closest('.catalog')?.querySelector('input');
          if(field)filterCatalog(field);
        }
      }
      if(changed&&spot().open){rebuildSpot();filterSpot();}
    }catch{}finally{
      refreshing=false;
      if(refreshAgain){refreshAgain=false;queueMicrotask(refreshAcademicContent);}
    }
  }
  if('BroadcastChannel' in window){
    const channel=new BroadcastChannel('portfolio-content');
    channel.onmessage=refreshAcademicContent;
  }
  addEventListener('focus',refreshAcademicContent);
  document.addEventListener('visibilitychange',refreshAcademicContent);
  setInterval(refreshAcademicContent,30000);
})();
`;
