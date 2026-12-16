import { prism, refractionField } from './refract-art.mjs';
import { refractCss } from './refract-style.mjs';
import { rustLens } from './refract-lens.generated.mjs';
import { academicFragments } from "./academic-library.mjs";
import { content, routes, sections, details } from './academic-copy.mjs';

const navOrder=['home','about','courses','practice','news','research','contact'];
const anchors=Object.fromEntries(sections.map(id=>[id,id==='home'?'accueil':routes.fr[id].split('/').at(-1)]));
const fragment=id=>'#'+anchors[id];
const languagePath=(lang,id)=>'/'+lang+(id==='home'?'':fragment(id));
const paths={
 home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-6h6v6"/>',
 about:'<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 5 0 0 1 14 0v2"/>',
 courses:'<path d="M12 6v14M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 2-3-3-6-3-9-2z"/>',
 practice:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6M9 9h6M9 13h6m-6 4h4"/>',
 news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10m-10 4h5"/>',
 research:'<path d="M8 4h10v14H8zM5 7v14h10M11 8h4m-4 4h4"/>',
 contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
};
const mark=id=>'<span class="stamp" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg></span>';
function sectionView(lang,page,fragments){
 const t=content[lang], d=details[lang], q=t.pages[page];
 const link=(id,label=t.labels[id],cls='')=>'<a class="'+cls+'" href="'+fragment(id)+'">'+label+'</a>';
 const nav=navOrder.map(id=>'<a href="'+fragment(id)+'" '+(id===page?'aria-current="page"':'')+'>'+mark(id)+'<span>'+t.labels[id]+'</span></a>').join('');
 const languages='<div class="language-switch" aria-label="'+d.languages+'"><a lang="fr" dir="ltr" '+(lang==='fr'?'aria-current="true"':'')+' href="'+languagePath('fr',page)+'">FR</a><a lang="ar" dir="rtl" '+(lang==='ar'?'aria-current="true"':'')+' href="'+languagePath('ar',page)+'">العربية</a></div>';
 const head='<header class="top"><div class="top-inner"><a class="brand" href="'+fragment('home')+'" aria-label="'+t.title+'"><span class="brand-mark" aria-hidden="true">§</span><span class="brand-name">'+(lang==='fr'?'Campus juridique':'الفضاء القانوني')+'<small>'+ (lang==='fr'?'ENSEIGNEMENT DU DROIT':'التعليم القانوني') +'</small></span></a><nav class="site-nav" aria-label="'+t.nav+'"><span class="nav-indicator" aria-hidden="true"></span>'+nav+'</nav>'+languages+'</div></header>';
 const foot='<footer class="foot"><div class="foot-inner"><p class="foot-brand"><span aria-hidden="true">§</span>'+t.title+'</p><nav class="foot-links" aria-label="'+t.labels.home+'">'+link('home')+'</nav></div></footer>';
 const home='<div class="academic-home"><section class="panel home-professor" data-reveal aria-labelledby="professor-title">'+prism+'<div class="professor-text"><p class="eyebrow">'+t.homePage.professor+'</p><h1 id="professor-title">'+(lang==='fr'?'Campus<br>juridique':'الفضاء<br>القانوني')+'</h1><p class="profile-copy">'+t.homePage.profile+'</p></div></section><section class="panel home-law" data-reveal aria-labelledby="law-title"><span class="seal" aria-hidden="true">§</span><div><h2 id="law-title">'+t.homePage.law+'</h2><p>'+t.homePage.definition+'</p><p>'+t.homePage.purpose+'</p></div></section></div>';
 const categories=(groups,from=0)=>'<ul class="category-list">'+groups.map((label,i)=>'<li><h3>'+label+'</h3><p>'+d.descriptions[page][i+from]+'</p></li>').join('')+'</ul>';
 const shelf=()=>'<div class="file-shelf"><label hidden><span>'+(lang==='fr'?'Rechercher un document':'البحث عن وثيقة')+'</span><input data-file-filter type="search" autocomplete="off" placeholder="'+(lang==='fr'?'Titre, matière ou mot-clé':'العنوان أو المادة أو كلمة مفتاحية')+'"></label>'+published()+'<p data-no-files role="status" hidden>'+(lang==='fr'?'Aucun document trouvé.':'لم يتم العثور على وثائق.')+'</p></div>';
 const published=()=>'<div class="academic-published" data-reveal data-live="'+page+'">'+(fragments?.[page]||'')+'</div>';
 let body='';
 if(q){
  if(page==='practice'){
   body=shelf()+'<section class="page-block" data-reveal><h2>'+d.practiceBlock+'</h2>'+categories(q.groups.slice(0,4))+'</section><section class="page-block exam-block" data-reveal><h2>'+d.examBlock+'</h2>'+categories(q.groups.slice(4),4)+'</section>';
  }else if(q.profile){
   body='<section class="page-block" data-reveal><h2>'+d.profileHeads[page]+'</h2><dl class="data-list">'+q.groups.map((label,i)=>'<div><dt>'+label+'</dt><dd>'+d.descriptions[page][i]+'</dd></div>').join('')+'</dl></section>';
  }else if(page==='news'){
   body='<section class="page-block news-block" data-reveal><h2>'+d.newsBlock+'</h2>'+published()+'</section>';
  }else{
   body=shelf()+'<section class="page-block" data-reveal><h2>'+d.contentsHeads[page]+'</h2>'+categories(q.groups)+'</section>';
  }
 }
 const inside=q?'<article class="detail detail-'+page+'"><header class="page-intro" data-reveal><span class="panel-glow" aria-hidden="true"></span><span class="hero-spot" aria-hidden="true"></span><nav class="breadcrumbs" aria-label="'+d.breadcrumb+'">'+link('home')+' <span aria-hidden="true">/</span> <span aria-current="page">'+t.labels[page]+'</span></nav><div class="page-heading">'+mark(page)+'<div><h1>'+q.title+'</h1><p>'+q.intro+'</p></div></div></header>'+body+'</article>':home;
 return {title:(q?q.title+' · ':'')+t.title,head,inside,foot,skip:t.skip};
}
function documentView(lang,fragments){
 const home=sectionView(lang,'home');
 const panels=navOrder.map(id=>{
  const view=id==='home'?home:sectionView(lang,id,fragments);
  return '<div class="portfolio-section" id="'+anchors[id]+'" data-section="'+id+'" data-title="'+view.title+'">'+view.inside+'</div>';
 }).join('');
 const skip='<a class="skip" href="#main">'+home.skip+'</a>';
 return {...home,panels,skip};
}
function render(lang,library){
 const fragments=academicFragments(library);
 const other=lang==='fr'?'ar':'fr', v=documentView(lang,fragments[lang]), alt=documentView(other,fragments[other]);
 return '<!doctype html><html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#091d2a"><title>'+v.title+'</title><link rel="stylesheet" href="/desktop.css"><script src="/desktop.js" defer></script></head><body class="academic-desktop">'+v.skip+refractionField+v.head+'<main id="main" tabindex="-1" class="home-main" data-active-section="home">'+v.panels+'</main>'+v.foot+'<template data-language="'+other+'">'+alt.skip+alt.head+'<div data-panels>'+alt.panels+'</div>'+alt.foot+'</template></body></html>';
}
const css = refractCss;
const js = `
const root=document.documentElement;
root.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const main=document.querySelector('#main');
const supported=new Set(['/fr','/ar']);
const sections=()=>Array.from(main.children);
const hashSection=hash=>sections().find(node=>node.id===hash.slice(1))?.dataset.section;
const currentPath=()=>'/'+root.lang;
const searchKey=value=>value.normalize('NFKD').toLowerCase().replace(/[\\u0300-\\u036f\\u0640\\u064b-\\u065f\\u0670]/g,'').replace(/ى/g,'ي').replace(/\\s+/g,' ').trim();
function filterFiles(zone){
  const input=zone.parentElement.querySelector('[data-file-filter]');
  if(!input)return;
  const rows=[...zone.querySelectorAll('.published-list li')];
  input.closest('label').hidden=!rows.length;
  const q=searchKey(input.value);
  let count=0;
  for(const row of rows){row.hidden=!!q&&!searchKey(row.textContent).includes(q);if(!row.hidden)count++;}
  const no=zone.parentElement.querySelector('[data-no-files]');
  no.hidden=!rows.length||count>0;
}
document.addEventListener('input',event=>{
  if(event.target.matches('[data-file-filter]'))filterFiles(event.target.closest('.file-shelf').querySelector('[data-live]'));
});
const reveal='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.add('is-in');
    reveal.unobserve(entry.target);
  }
},{rootMargin:'0px 0px -6% 0px',threshold:.06}):null;
const showPanels=()=>{
  reveal?.disconnect();
  for(const el of main.querySelectorAll('.portfolio-section:not([hidden]) [data-reveal]')){
    if(reduce.matches||!reveal)el.classList.add('is-in');
    else reveal.observe(el);
  }
};
function swapLanguage(lang){
  const template=document.querySelector('template[data-language="'+lang+'"]');
  const next=template.content.cloneNode(true);
  // Save the former language in the same inert template before changing the visible shell.
  const saved=document.createDocumentFragment();
  for(const selector of ['.skip','.top','.foot'])saved.append(document.querySelector(selector).cloneNode(true));
  const panels=document.createElement('div');
  panels.dataset.panels='';
  panels.append(...sections());
  saved.append(panels);
  template.content.replaceChildren(saved);
  template.dataset.language=root.lang;
  root.lang=lang;
  root.dir=lang==='ar'?'rtl':'ltr';
  for(const selector of ['.top-inner','.foot-inner','.skip']){
    document.querySelector(selector).replaceWith(next.querySelector(selector));
  }
  main.replaceChildren(...next.querySelector('[data-panels]').childNodes);
}
function switchSection(path,section,{push=false,focus=false,animate=true}={}){
  if(path!==currentPath())swapLanguage(path.slice(1));
  const panel=sections().find(node=>node.dataset.section===section)||sections()[0];
  const key=panel.dataset.section, anchor='#'+panel.id;
  if(push)history.pushState({portfolioSection:key},'',path);
  for(const item of sections()) item.hidden=item!==panel;
  for(const link of document.querySelectorAll('.site-nav a')){
    if(link.getAttribute('href')===anchor)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  for(const link of document.querySelectorAll('.language-switch a')){
    link.setAttribute('href','/'+link.lang+(key==='home'?'':anchor));
    if(link.lang===root.lang)link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  document.title=panel.dataset.title;
  main.dataset.activeSection=key;
  main.classList.toggle('home-main',key==='home');
  main.classList.remove('section-enter');
  for(const el of panel.querySelectorAll('[data-reveal]'))el.classList.remove('is-in');
  if(animate&&!reduce.matches){
    void main.offsetWidth;
    main.classList.add('section-enter');
  }
  panel.querySelectorAll('.file-shelf [data-live]').forEach(filterFiles);
  showPanels();
  window.scrollTo(0,0);
  syncBar();
  syncNav();
  if(focus)main.focus({preventScroll:true});
}
document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest?.('a[href]');
  if(!link||(link.target&&link.target!=='_self')||link.hasAttribute('download'))return;
  if(link.classList.contains('skip')){
    event.preventDefault();
    main.focus();
    main.scrollIntoView({block:'start'});
    return;
  }
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.search||!supported.has(url.pathname))return;
  const section=url.hash?hashSection(url.hash):'home';
  if(!section)return;
  event.preventDefault();
  if(url.pathname===currentPath()&&section===main.dataset.activeSection)return;
  switchSection(url.pathname,section,{push:true,focus:true});
});
addEventListener('popstate',event=>{
  const path=location.pathname;
  if(supported.has(path)){
    const section=hashSection(location.hash)||event.state?.portfolioSection||'home';
    if(location.hash&&location.hash!=='#main')history.replaceState({portfolioSection:section},'',path);
    if(path!==currentPath()||section!==main.dataset.activeSection){
      switchSection(path,section);
    }
  }
});
const bar=document.querySelector('.top');
const syncBar=()=>bar?.classList.toggle('is-stuck',scrollY>12);
const lensBytes=${JSON.stringify(rustLens)};
let springTick=(x,v,to,dt)=>v+((to-x)*315-v*25)*dt;
let stretch=(v)=>Math.min(21,Math.abs(v)*.027);
if(lensBytes&&typeof WebAssembly==='object'){
  WebAssembly.instantiate(Uint8Array.from(atob(lensBytes),c=>c.charCodeAt(0))).then(({instance})=>{
    springTick=instance.exports.velocity;
    stretch=instance.exports.stretch;
    root.dataset.lensEngine='rust';
  }).catch(()=>{});
}
let lens=null, lensFrame=0;
function paintLens(nav,p,bend=0){
  for(const [i,k] of ['--pill-x','--pill-y','--pill-w','--pill-h'].entries())nav.style.setProperty(k,p[i]+'px');
  nav.style.setProperty('--pill-stretch',bend+'px');
}
function flowLens(time){
  lensFrame=0;
  if(!lens?.nav.isConnected)return;
  const dt=Math.min(.035,Math.max(.001,(time-lens.time)/1000||.016));
  lens.time=time;
  let moving=false;
  const count=Math.max(1,Math.ceil(dt/.008));
  const step=dt/count;
  for(let round=0;round<count;round++)for(let i=0;i<4;i++){
    lens.speed[i]=springTick(lens.pos[i],lens.speed[i],lens.target[i],step);
    lens.pos[i]+=lens.speed[i]*step;
  }
  for(let i=0;i<4;i++)if(Math.abs(lens.pos[i]-lens.target[i])>.12||Math.abs(lens.speed[i])>1)moving=true;
  paintLens(lens.nav,moving?lens.pos:lens.target,moving?stretch(lens.speed[0]):0);
  lens.nav.toggleAttribute('data-moving',moving);
  if(moving)lensFrame=requestAnimationFrame(flowLens);
  else {lens.pos=lens.target.slice();lens.speed.fill(0);}
}
function syncNav(){
  const nav=bar.querySelector('.site-nav'), active=nav.querySelector('a[aria-current]');
  if(!active)return;
  const b=active.getBoundingClientRect(), n=nav.getBoundingClientRect();
  const target=[b.left-n.left-nav.clientLeft,b.top-n.top-nav.clientTop,b.width,b.height];
  const same=lens?.nav===nav;
  if(!same||reduce.matches){
    cancelAnimationFrame(lensFrame);lensFrame=0;
    lens={nav,pos:target.slice(),target,speed:[0,0,0,0],time:performance.now()};
    paintLens(nav,target);nav.removeAttribute('data-moving');
  }else{
    lens.target=target;
    if(!lensFrame && target.some((x,i)=>Math.abs(x-lens.pos[i])>.1)){
      lens.time=performance.now();lensFrame=requestAnimationFrame(flowLens);
    }
  }
  nav.setAttribute('data-indicator','');
}
reduce.addEventListener?.('change',syncNav);
function sizeHeader(){
  root.style.setProperty('--header-offset',Math.ceil(bar.getBoundingClientRect().height)+12+'px');
  syncNav();
}
if('ResizeObserver' in window)new ResizeObserver(sizeHeader).observe(bar);
addEventListener('resize',sizeHeader,{passive:true});
syncBar();
addEventListener('scroll',syncBar,{passive:true});
const fine=matchMedia('(hover: hover) and (pointer: fine)');
if(!reduce.matches&&fine.matches){
  let queued=0,nx=0,ny=0;
  addEventListener('pointermove',e=>{
    nx=(e.clientX/innerWidth)*2-1;
    ny=(e.clientY/innerHeight)*2-1;
    if(queued)return;
    queued=requestAnimationFrame(()=>{
      queued=0;
      root.style.setProperty('--px',nx.toFixed(3));
      root.style.setProperty('--py',ny.toFixed(3));
    });
  },{passive:true});
}
const initial=hashSection(location.hash)||history.state?.portfolioSection||'home';
if(location.hash!=='#main')history.replaceState({portfolioSection:initial},'',currentPath());
switchSection(currentPath(),initial,{animate:false});
sizeHeader();

// A successful admin save refreshes open site tabs. Focus and the visible-tab
// timer cover changes made from another browser or device.
let refreshing=false, refreshAgain=false;
const renderedFragments=new WeakMap();
async function refreshAcademicContent(){
  if(document.hidden)return;
  if(refreshing){refreshAgain=true;return;}
  refreshing=true;
  try{
    const response=await fetch('/academic-content.json',{cache:'no-store'});
    if(!response.ok)return;
    const data=await response.json();
    const update=(scope,lang)=>{
      for(const target of scope.querySelectorAll('[data-live]')){
        const html=data[lang]?.[target.dataset.live];
        if(typeof html!=='string'||renderedFragments.get(target)===html)return;
        const focused=target.contains(document.activeElement)?document.activeElement:null;
        const href=focused?.getAttribute('href');
        target.innerHTML=html;
        renderedFragments.set(target,html);
        filterFiles(target);
        if(focused){
          const same=[...target.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===href&&!a.closest('[hidden]'));
          const input=target.parentElement.querySelector('[data-file-filter]');
          (same||(input&&!input.closest('[hidden]')?input:main)).focus({preventScroll:true});
        }
      }
    };
    update(main,root.lang);
    const alternate=document.querySelector('template[data-language]');
    if(alternate)update(alternate.content,alternate.dataset.language);
  }catch{}finally{
    refreshing=false;
    if(refreshAgain){refreshAgain=false;queueMicrotask(refreshAcademicContent);}
  }
}
if('BroadcastChannel' in window){
  const channel=new BroadcastChannel('portfolio-content');
  channel.onmessage=()=>refreshAcademicContent();
}
addEventListener('focus',refreshAcademicContent);
document.addEventListener('visibilitychange',refreshAcademicContent);
setInterval(refreshAcademicContent,30000);
`;
const legacyRoutes=new Map(Object.keys(routes).flatMap(lang=>sections.filter(id=>id!=='home').map(id=>[
 routes[lang][id],languagePath(lang,id)
])));
export function desktop(request,url,loadLibrary){
 const path=url.pathname.replace(/\/$/,'')||'/';
 const lang=path==='/fr'?'fr':path==='/ar'?'ar':null;
 const redirect=path==='/'||path==='/desktop'?'/fr':legacyRoutes.get(path);
 if(redirect){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  return new Response(null,{status:308,headers:{Location:redirect,'Cache-Control':'no-store'}});
 }
 const mime=path==='/desktop.css'?'text/css':path==='/desktop.js'?'text/javascript':lang?'text/html':null;
 if(!mime)return null;
 const allowed=request.method==='GET'||request.method==='HEAD';
 const response=body=>new Response(body,{status:allowed?200:405,headers:{
   'Content-Type':mime+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Allow':'GET, HEAD',
   ...(lang?{'Content-Language':lang}:{}),
   'Content-Security-Policy':"default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
 }});
 if(request.method!=='GET')return response(null);
 if(lang&&loadLibrary)return loadLibrary().then(library=>response(render(lang,library)));
 return response(lang?render(lang):path==='/desktop.css'?css:js);
}
