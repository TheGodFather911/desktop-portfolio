import { content, routes, sections, details } from './academic-copy.mjs';

const navOrder=['home','about','courses','practice','news','research','contact'];
const paths={
 about:'<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 5 0 0 1 14 0v2"/>',
 courses:'<path d="M12 6v14M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 2-3-3-6-3-9-2z"/>',
 practice:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6M9 9h6M9 13h6m-6 4h4"/>',
 news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10m-10 4h5"/>',
 research:'<path d="M8 4h10v14H8zM5 7v14h10M11 8h4m-4 4h4"/>',
 contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'
};
const mark=id=>'<span class="stamp" aria-hidden="true"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg></span>';
function render(lang,page){
 const t=content[lang], links=routes[lang], d=details[lang], q=t.pages[page], alt=lang==='fr'?'ar':'fr';
 const link=(id,label=t.labels[id],cls='')=>'<a class="'+cls+'" href="'+links[id]+'">'+label+'</a>';
 const nav=navOrder.map(id=>'<a href="'+links[id]+'" '+(id===page?'aria-current="page"':'')+'>'+t.labels[id]+'</a>').join('');
 const languages='<div class="language-switch" aria-label="'+d.languages+'"><a lang="fr" dir="ltr" '+(lang==='fr'?'aria-current="true"':'')+' href="'+(lang==='fr'?links[page]:routes[alt][page])+'">FR</a><a lang="ar" dir="rtl" '+(lang==='ar'?'aria-current="true"':'')+' href="'+(lang==='ar'?links[page]:routes[alt][page])+'">العربية</a></div>';
 const home='<div class="academic-home"><section class="panel home-professor" aria-labelledby="professor-title">'+mark('about')+'<div class="home-profile-copy"><p class="eyebrow">'+t.role+'</p><h1 id="professor-title">'+t.homePage.professor+'</h1><p>'+t.homePage.profile+'</p></div></section><section class="panel home-law" aria-labelledby="law-title"><span class="stamp" aria-hidden="true">§</span><h2 id="law-title">'+t.homePage.law+'</h2><p>'+t.homePage.definition+'</p><p>'+t.homePage.purpose+'</p></section></div>';
 const categories=(groups,from=0)=>'<ul class="category-list">'+groups.map((label,i)=>'<li><h3>'+label+'</h3><p>'+d.descriptions[page][i+from]+'</p></li>').join('')+'</ul>';
 const empty=(title)=>'<aside class="academic-empty"><strong>'+title+'</strong><p>'+d.emptyDetail[page]+'</p></aside>';
 let body='';
 if(q){
  if(page==='practice'){
   body='<section class="page-block"><h2>'+d.practiceBlock+'</h2>'+categories(q.groups.slice(0,4))+'</section><section class="page-block exam-block"><h2>'+d.examBlock+'</h2>'+categories(q.groups.slice(4),4)+'</section>'+empty(t.empty);
  }else if(q.profile){
   body='<section class="page-block"><h2>'+d.profileHeads[page]+'</h2><dl class="data-list">'+q.groups.map((label,i)=>'<div><dt>'+label+'</dt><dd>'+d.descriptions[page][i]+'</dd></div>').join('')+'</dl></section>';
  }else if(page==='news'){
   body='<section class="page-block news-block"><h2>'+d.newsBlock+'</h2>'+empty(q.empty)+'</section>';
  }else{
   body='<section class="page-block"><h2>'+d.contentsHeads[page]+'</h2>'+categories(q.groups)+'</section>'+empty(t.empty);
  }
 }
 const inside=q?'<article class="detail detail-'+page+'"><header class="panel page-intro"><nav class="breadcrumbs" aria-label="'+d.breadcrumb+'">'+link('home')+' <span aria-hidden="true">/</span> <span aria-current="page">'+t.labels[page]+'</span></nav><div class="page-heading">'+mark(page)+'<div><h1>'+q.title+'</h1><p>'+q.intro+'</p></div></div></header>'+body+'</article>':home;
 return '<!doctype html><html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+(q?q.title+' · ':'')+t.title+'</title><link rel="stylesheet" href="/desktop.css"><script src="/desktop.js" defer></script></head><body class="academic-desktop"><a class="skip" href="#main">'+t.skip+'</a><header class="top"><nav aria-label="'+t.nav+'">'+nav+'</nav>'+languages+'</header><main id="main"'+(page==='home'?' class="home-main"':'')+'>'+inside+'</main></body></html>';
}
const css = `
*{box-sizing:border-box}
:root{font-family:Arial,Helvetica,sans-serif;color:#222337;background:#fcfcfd;font-synthesis:none;--ink:#222337;--muted:#54566a;--subtle:#68697a;--line:#e4e3ea;--surface:#f4f4f7;--tint:#efedf5;--accent:#49376b;--ease:cubic-bezier(.22,.82,.22,1);color-scheme:light}
html[dir=rtl]{font-family:Tahoma,Arial,sans-serif}
body{margin:0;min-inline-size:0}
a{color:inherit}
:focus-visible{outline:2px solid #65528a;outline-offset:3px}
.skip{position:fixed;z-index:9;inset-block-start:8px;inset-inline-start:8px;transform:translateY(-180%);padding:11px 15px;background:#fff;border-radius:12px}
.skip:focus{transform:none}
.top{position:sticky;z-index:4;inset-block-start:0;display:flex;justify-content:center;align-items:flex-start;gap:8px;padding:24px 16px 8px;pointer-events:none}
.top nav,.language-switch{pointer-events:auto;display:flex;justify-content:center;align-items:center;gap:3px;padding:5px;background:#fffffff4;border:1px solid var(--line);border-radius:22px;box-shadow:0 4px 15px #1a18310a;backdrop-filter:blur(12px);min-inline-size:0}
.top nav{flex-wrap:wrap;max-inline-size:100%}
.language-switch{flex:none}
.top a{font-size:.875rem;font-weight:600;line-height:1.1;text-decoration:none;white-space:nowrap;min-block-size:37px;display:grid;place-items:center;padding:8px clamp(8px,1.25vw,17px);border-radius:18px;color:var(--muted);transition:background-color .2s var(--ease),color .2s var(--ease)}
.top a:hover{background:#f6f5f8;color:var(--ink)}
.top a[aria-current]{background:#ede9f3;color:#35284b}
.language-switch a{padding-inline:9px}
main{width:min(calc(100% - 44px),1080px);margin:0 auto;padding-block:42px 55px}
main.home-main{padding-block-start:clamp(54px,10vh,112px)}
.panel{position:relative;min-inline-size:0;background:var(--surface);border:1px solid #eae9ef;border-radius:26px}
.academic-home{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:15px}
.academic-home .panel{padding:clamp(24px,4.2vw,49px);min-block-size:295px}
.academic-home .home-law{background:var(--tint);border-color:#e8e4ef}
.stamp{display:grid;place-items:center;inline-size:45px;block-size:45px;border-radius:13px;background:#e9e6f0;color:#493a63;font-size:1.5rem;flex:none}
.home-law .stamp{background:#e3ddef}
.home-profile-copy .eyebrow{margin:18px 0 6px;font-size:.875rem;font-weight:600;color:#685633}
.home-professor h1,.home-law h2{font-size:clamp(1.55rem,2.7vw,2.34rem);line-height:1.12;letter-spacing:-.045em;margin:0 0 15px}
.home-law h2{margin-block-start:18px}
.academic-home p{font-size:1.05rem;line-height:1.64;color:var(--muted);max-inline-size:49ch;margin:0 0 12px}
.academic-home p:last-child{margin-block-end:0}
.detail{display:grid;gap:17px}
.page-intro{padding:clamp(21px,3.7vw,41px)}
.detail-courses .page-intro,.detail-practice .page-intro{background:#f1eff7}
.detail-research .page-intro{background:#f2eff2}
.breadcrumbs{display:flex;align-items:center;flex-wrap:wrap;gap:9px;font-size:.875rem;color:var(--subtle);margin-block-end:19px}
.breadcrumbs a{text-underline-offset:3px}
.breadcrumbs [aria-current]{color:var(--ink)}
.page-heading{display:flex;align-items:flex-start;gap:16px}
.page-heading h1{margin:0 0 7px;font-size:clamp(1.68rem,4.3vw,3rem);letter-spacing:-.048em;line-height:1.13;text-wrap:balance}
.page-heading p{margin:0;color:var(--muted);font-size:1.05rem;line-height:1.62;max-inline-size:63ch}
.page-block{background:white;border:1px solid var(--line);border-radius:22px;padding:clamp(17px,3vw,29px)}
.page-block h2{font-size:1.12rem;margin:0 0 13px;letter-spacing:-.01em}
.category-list{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.category-list li{min-inline-size:0;border:1px solid #eae8f0;border-radius:13px;background:#f8f7fa;padding:13px 15px}
.category-list h3{font-size:1rem;margin:0 0 5px;font-weight:700}
.category-list p{font-size:.9375rem;line-height:1.55;color:var(--muted);margin:0}
.detail-research .category-list{grid-template-columns:repeat(3,minmax(0,1fr))}
.exam-block .category-list li{background:#f8f5ee;border-color:#eeeadf}
.data-list{margin:0}
.data-list div{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);align-items:start;gap:10px;padding:13px 0;border-top:1px solid var(--line)}
.data-list div:last-child{padding-block-end:2px}
.data-list dt{font-size:1rem;font-weight:700}
.data-list dd{margin:0;color:var(--muted);font-size:.9375rem;line-height:1.55}
.academic-empty{margin:0;padding:13px 17px;border:1px solid #e9e6ee;border-inline-start:3px solid #9d8ab3;border-radius:13px;background:#f6f4f8;font-size:.9375rem}
.academic-empty p{margin:4px 0 0;line-height:1.55;color:var(--muted)}
html[dir=rtl] h1,html[dir=rtl] h2,html[dir=rtl] h3{letter-spacing:normal;line-height:1.38}
@media(max-width:760px){
 .top{position:relative;padding:12px 12px 0;display:grid;justify-items:center;gap:6px}
 .top nav{order:1}
 .top a{padding:8px 9px;min-block-size:36px}
 .language-switch a{min-block-size:35px}
 main,main.home-main{width:min(calc(100% - 24px),570px);padding-block:23px 34px}
 .academic-home{grid-template-columns:minmax(0,1fr);gap:11px}
 .academic-home .panel{min-block-size:0}
 .detail{gap:11px}
 .detail-research .category-list{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:460px){
 .category-list,.detail-research .category-list,.data-list div{grid-template-columns:minmax(0,1fr)}
 .data-list div{gap:4px}
 .page-heading{gap:11px}
 .page-heading .stamp{inline-size:38px;block-size:38px}
 .page-heading svg{inline-size:20px;block-size:20px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
const js = `
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduce.matches){
 const tiles=[...document.querySelectorAll('.panel,.page-block,.detail>.academic-empty')];
 for(const [i,tile] of tiles.entries()){
   const anim=tile.animate([{opacity:.58,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:375,delay:Math.min(135,i*44),easing:'cubic-bezier(.22,.82,.22,1)',fill:'backwards'});
   reduce.addEventListener('change',()=>{if(reduce.matches)anim.cancel();},{once:true});
 }
}
`;
const views=new Map();
for(const lang of ['fr','ar'])for(const section of sections)views.set(routes[lang][section],[lang,section]);
views.set('/', ['fr','home']);
views.set('/desktop', ['fr','home']);
export function desktop(request,url){
 const path=url.pathname.replace(/\/$/,'')||'/';
 const view=views.get(path);
 const mime=path==='/desktop.css'?'text/css':path==='/desktop.js'?'text/javascript':view?'text/html':null;
 if(!mime)return null;
 const allowed=request.method==='GET'||request.method==='HEAD';
 const body=request.method==='GET'?(view?render(...view):path==='/desktop.css'?css:js):null;
 return new Response(body,{status:allowed?200:405,headers:{
   'Content-Type':mime+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Allow':'GET, HEAD',
   ...(view?{'Content-Language':view[0]}:{}),
   'Content-Security-Policy':"default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
 }});
}
