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
 const head='<header class="top"><div class="top-inner"><a class="brand" href="'+fragment('home')+'" aria-label="'+t.title+'"><span class="brand-mark" aria-hidden="true">§</span><span class="brand-name">'+(lang==='fr'?'Campus juridique':'الفضاء القانوني')+'<small>'+(lang==='fr'?'ENSEIGNEMENT DU DROIT':'التعليم القانوني')+'</small></span></a><nav class="site-nav" aria-label="'+t.nav+'"><span class="nav-indicator" aria-hidden="true"></span>'+nav+'</nav>'+languages+'</div></header>';
 const foot='<footer class="foot"><div class="foot-inner"><p class="foot-brand"><span aria-hidden="true">§</span>'+t.title+'</p><nav class="foot-links" aria-label="'+t.labels.home+'">'+link('home')+'</nav></div></footer>';
 const home='<div class="academic-home"><section class="panel home-professor" data-reveal aria-labelledby="professor-title"><span class="panel-glow" aria-hidden="true"></span><span class="hero-spot" aria-hidden="true"></span><span class="professor-watermark" aria-hidden="true">§</span><p class="eyebrow">'+t.role+'</p><h1 id="professor-title">'+t.homePage.professor+'</h1><p class="profile-copy">'+t.homePage.profile+'</p><p class="home-links">'+link('courses','<span>'+t.labels.courses+'</span><svg class="chev" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.5 8h10m-4-4 4 4-4 4"/></svg>','home-link')+link('practice',t.labels.practice,'home-link ghost')+'</p></section><section class="panel home-law" data-reveal aria-labelledby="law-title"><span class="seal" aria-hidden="true"><span>§</span></span><h2 id="law-title">'+t.homePage.law+'</h2><p>'+t.homePage.definition+'</p><p>'+t.homePage.purpose+'</p></section></div>';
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
 return '<!doctype html><html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#070e17"><title>'+v.title+'</title><link rel="stylesheet" href="/desktop.css"><script src="/desktop.js" defer></script></head><body class="academic-desktop">'+v.skip+'<div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>'+v.head+'<main id="main" tabindex="-1" class="home-main" data-active-section="home">'+v.panels+'</main>'+v.foot+'<template data-language="'+other+'">'+alt.skip+alt.head+'<div data-panels>'+alt.panels+'</div>'+alt.foot+'</template></body></html>';
}
const css = `
*{box-sizing:border-box}
:root{
  --bg:#070e17;--ink:#eef4fb;--muted:#a8bacb;--subtle:#7f93a7;
  --brass:#e0c08a;--brass-2:#f4e2bd;--brass-deep:#b8914f;
  --glass:rgba(255,255,255,.055);--glass-2:rgba(255,255,255,.085);
  --hair:rgba(255,255,255,.14);--hair-soft:rgba(255,255,255,.075);
  --radius:28px;--focus:#9ec8ff;
  --serif:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;
  --sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  --ease:cubic-bezier(.22,.82,.22,1);
  font-family:var(--sans);color:var(--ink);color-scheme:dark;font-synthesis:none;
  background-color:var(--bg)
}
html[dir=rtl]{font-family:"Noto Naskh Arabic","Amiri",Tahoma,Arial,serif}
html{scroll-padding-block-start:var(--header-offset,6rem);-webkit-text-size-adjust:100%}
body{
  margin:0;min-inline-size:0;min-block-size:100vh;display:flex;flex-direction:column;
  background:
    radial-gradient(1100px 620px at 8% -12%,#16324f 0%,transparent 62%),
    radial-gradient(900px 560px at 96% -6%,#2b2340 0%,transparent 58%),
    radial-gradient(820px 640px at 74% 112%,#0c3542 0%,transparent 62%),
    var(--bg);
  background-attachment:fixed
}
h1,h2,h3{font-family:var(--serif);font-weight:600;letter-spacing:-.014em}
a{color:inherit}
:focus-visible{outline:2px solid var(--focus);outline-offset:3px;border-radius:6px}
.skip{position:fixed;z-index:20;inset-block-start:10px;inset-inline-start:10px;transform:translateY(-160%);padding:12px 16px;border-radius:12px;background:#e9d7b4;color:#12202e;font-weight:700;text-decoration:none}
.skip:focus{transform:none}

/* Aurora light behind everything */
.aurora{position:fixed;inset:-24px;z-index:0;overflow:hidden;pointer-events:none;translate:calc(var(--px,0)*-18px) calc(var(--py,0)*-18px);transition:translate .5s var(--ease)}
.aurora span{position:absolute;display:block;border-radius:50%;filter:blur(70px);opacity:.34}
.aurora span:nth-child(1){inline-size:46vmax;block-size:46vmax;inset-block-start:-14vmax;inset-inline-start:-8vmax;background:#2f6d8f}
.aurora span:nth-child(2){inline-size:38vmax;block-size:38vmax;inset-block-start:18vmax;inset-inline-end:-10vmax;background:#5a4374;opacity:.3}
.aurora span:nth-child(3){inline-size:32vmax;block-size:32vmax;inset-block-end:-12vmax;inset-inline-start:38%;background:#1d6b6a;opacity:.26}
.top,.foot,main{position:relative;z-index:1}

/* Glass masthead */
.top{position:sticky;z-index:6;inset-block-start:0;padding-block:12px}
.top::before{content:"";position:absolute;inset:0;background:rgba(7,14,23,.42);border-block-end:1px solid var(--hair-soft);backdrop-filter:blur(18px) saturate(150%);opacity:1;transition:background-color .35s var(--ease)}
.top.is-stuck::before{background:rgba(7,14,23,.72);box-shadow:0 18px 40px -30px #000}
.top-inner{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;width:min(1180px,calc(100% - 44px));margin-inline:auto}
.brand{display:inline-flex;align-items:center;gap:11px;text-decoration:none;min-inline-size:0}
.brand-mark{display:grid;place-items:center;inline-size:40px;block-size:40px;border-radius:13px;background:linear-gradient(150deg,#f5e3be,#c9a263);color:#101c29;font:600 1.35rem/1 var(--serif);flex:none;box-shadow:0 10px 26px -12px #e3c49399,inset 0 1px 0 #fff8e6}
.brand-name{font-family:var(--serif);font-size:.9375rem;font-weight:600;white-space:nowrap;color:#e8f0f8}
.site-nav{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;gap:2px;min-inline-size:0;max-inline-size:100%;padding:4px;border-radius:999px;border:1px solid var(--hair-soft);background:var(--glass);backdrop-filter:blur(14px)}
.site-nav a{position:relative;display:grid;place-items:center;min-block-size:36px;padding-inline:clamp(8px,1.1vw,14px);border-radius:999px;font-size:.8438rem;font-weight:600;color:var(--muted);text-decoration:none;white-space:nowrap;transition:color .25s var(--ease),background-color .25s var(--ease),box-shadow .25s var(--ease)}
.site-nav a:hover{color:var(--ink);background:rgba(255,255,255,.08)}
.site-nav a[aria-current]{color:#101c29;background:linear-gradient(140deg,#f7e8c8,#d9b784);box-shadow:0 8px 20px -12px #f0d9a8}
.nav-indicator{position:absolute;z-index:-1;inset:0 auto auto 0;inline-size:var(--pill-w,0px);block-size:var(--pill-h,0px);border-radius:999px;pointer-events:none;opacity:0;transform:translate3d(var(--pill-x,0px),var(--pill-y,0px),0);background:linear-gradient(140deg,#f7e8c8,#d9b784)}
.site-nav[data-indicator] .nav-indicator{opacity:1;transition:transform .42s var(--ease)}
.site-nav[data-indicator] a[aria-current]{background:none;box-shadow:none}
.site-nav a:focus-visible{z-index:1}
.academic-desktop a{touch-action:manipulation}

.language-switch{display:flex;width:max-content;gap:2px;padding:4px;border:1px solid var(--hair-soft);border-radius:999px;background:var(--glass);backdrop-filter:blur(14px)}
.language-switch a{display:grid;place-items:center;min-inline-size:40px;min-block-size:36px;padding-inline:9px;border-radius:999px;font-size:.7813rem;font-weight:700;text-decoration:none;color:var(--muted);transition:color .25s var(--ease),background-color .25s var(--ease)}
.language-switch a[aria-current]{color:#101c29;background:linear-gradient(140deg,#f7e8c8,#d9b784)}
.language-switch a:not([aria-current]):hover{color:var(--ink);background:rgba(255,255,255,.08)}

main{flex:1 0 auto;width:min(1180px,calc(100% - 44px));margin-inline:auto;padding-block:44px 72px}
main.home-main{display:flex;flex-direction:column;justify-content:center;padding-block:clamp(40px,7vh,76px) 72px}

/* Glass cards */
.panel,.page-intro,.page-block,.academic-empty{
  position:relative;border-radius:var(--radius);border:1px solid var(--hair);
  background:linear-gradient(155deg,rgba(255,255,255,.1),rgba(255,255,255,.032));
  box-shadow:0 30px 70px -38px #000000cc,inset 0 1px 0 rgba(255,255,255,.16);
  backdrop-filter:blur(22px) saturate(140%);
  overflow:hidden
}
.page-block,.academic-empty,.category-list li,.page-intro{transition:transform .45s var(--ease),border-color .45s var(--ease),box-shadow .45s var(--ease)}
.panel-glow{position:absolute;z-index:0;inset-block-start:-55%;inset-inline-end:-25%;inline-size:70%;block-size:150%;border-radius:50%;background:radial-gradient(circle,#f0d5a826,transparent 68%);pointer-events:none}
/* Pointer light that follows the mouse inside hero panels */
.hero-spot{position:absolute;z-index:0;inset:-1px;border-radius:inherit;background:radial-gradient(340px circle at var(--mx,60%) var(--my,30%),rgba(244,226,189,.17),transparent 66%);opacity:0;transition:opacity .55s var(--ease);pointer-events:none}
.panel:hover .hero-spot,.page-intro:hover .hero-spot{opacity:1}
/* 3D tilt: JS sets --rx/--ry, CSS keeps the reveal + lift working */
.academic-home,.detail{perspective:1500px}
.panel,.page-block,.academic-empty,.category-list li,.page-intro{transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d}
.panel.is-tilting,.page-block.is-tilting,.academic-empty.is-tilting,.category-list li.is-tilting,.page-intro.is-tilting{transition:transform .1s linear,border-color .5s var(--ease),box-shadow .5s var(--ease)}
.academic-home{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:20px;align-items:stretch}
.panel{padding:clamp(26px,3.6vw,46px);transition:transform .5s var(--ease),border-color .5s var(--ease),box-shadow .5s var(--ease)}

.home-professor{display:flex;flex-direction:column;justify-content:center;min-block-size:365px;background:linear-gradient(138deg,#192f46 0%,#112134 60%,#172339)}
.professor-watermark{position:absolute;pointer-events:none;inset-inline-end:-.06em;inset-block-end:-.24em;font:400 clamp(13rem,24vw,23rem)/1 var(--serif);color:#bed4ef0a;user-select:none}
.home-professor::after{content:"";position:absolute;inset-inline:clamp(26px,3.6vw,46px);inset-block-end:0;block-size:1px;background:linear-gradient(90deg,transparent,#b3cfee76,transparent);pointer-events:none}

.home-professor:hover,.home-law:hover{translate:0 -5px;border-color:rgba(240,217,168,.42);box-shadow:0 40px 90px -40px #000,inset 0 1px 0 rgba(255,255,255,.22)}
.eyebrow{position:relative;z-index:1;margin:0 0 14px;font-size:.8125rem;font-weight:650;letter-spacing:.16em;text-transform:uppercase;color:var(--brass)}
.eyebrow::after{content:"";display:block;inline-size:44px;block-size:1px;margin-block-start:12px;background:linear-gradient(90deg,var(--brass),transparent)}
.home-professor h1{position:relative;z-index:1;margin:0 0 16px;font-size:clamp(2.05rem,3.9vw,3.15rem);line-height:1.06;max-inline-size:18ch;text-wrap:balance;background:linear-gradient(118deg,#ffffff,#e8f0fa 64%,#f3e2c0);-webkit-background-clip:text;background-clip:text;color:transparent}
.profile-copy{position:relative;z-index:1;margin:0;color:var(--muted);font-size:1.0625rem;line-height:1.7;max-inline-size:47ch;text-wrap:pretty}
.home-links{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 0}
.home-law{display:flex;flex-direction:column;justify-content:center;background:linear-gradient(158deg,rgba(224,192,138,.16),rgba(255,255,255,.03) 46%),linear-gradient(200deg,rgba(23,45,68,.9),rgba(10,20,32,.86))}
.seal{position:relative;z-index:1;display:grid;place-items:center;inline-size:52px;block-size:52px;margin-block-end:22px;border-radius:50%}
.seal span{display:grid;place-items:center;inline-size:52px;block-size:52px;border-radius:50%;background:rgba(7,14,23,.55);border:1px solid #e0c08a66;color:var(--brass-2);font:600 1.5rem/1 var(--serif);backdrop-filter:blur(6px)}
.seal::before{content:"";position:absolute;inset:-4px;border-radius:50%;padding:1px;background:conic-gradient(from 0deg,#f4e2bd00,#f4e2bdcc,#f4e2bd00 55%,#f4e2bd99,#f4e2bd00);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.home-law h2{position:relative;z-index:1;margin:0 0 14px;font-size:clamp(1.6rem,2.6vw,2.2rem);line-height:1.14;color:#fffdf7;text-wrap:balance}
.home-law p{position:relative;z-index:1;margin:0 0 12px;color:#c3d2df;font-size:1rem;line-height:1.68;max-inline-size:42ch}
.home-law p:last-child{margin-block-end:0}
.home-link{position:relative;display:inline-flex;align-items:center;gap:10px;min-block-size:44px;padding-inline:18px;border-radius:14px;text-decoration:none;font-size:.9375rem;font-weight:650;color:#101c29;background:linear-gradient(140deg,#f8e9c9,#d7b27c);box-shadow:0 16px 34px -18px #e6c795cc,inset 0 1px 0 #fffdf4;transition:transform .3s var(--ease),box-shadow .3s var(--ease)}
.home-link:hover{transform:translateY(-2px);box-shadow:0 22px 40px -18px #e6c795,inset 0 1px 0 #fff}
.home-link .chev{transition:translate .3s var(--ease)}
.home-link:hover .chev{translate:4px 0}
html[dir=rtl] .home-link .chev{transform:scaleX(-1)}
html[dir=rtl] .home-link:hover .chev{translate:-4px 0}
.home-link.ghost{color:#f2e6ce;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);box-shadow:none;backdrop-filter:blur(8px)}
.home-link.ghost:hover{background:rgba(255,255,255,.12);border-color:#e0c08a77}

/* Inner pages */

.detail{display:grid;gap:18px;--section-accent:#e0c08a;--section-surface:#19283b}
.detail-about{--section-accent:#e0c08a;--section-surface:#2c2833}
.detail-courses{--section-accent:#a9d4f5;--section-surface:#172f46}
.detail-practice{--section-accent:#a8dfca;--section-surface:#153933}
.detail-news{--section-accent:#f3bcca;--section-surface:#39263a}
.detail-research{--section-accent:#cdc3f4;--section-surface:#2d2949}
.detail-contact{--section-accent:#efd0a0;--section-surface:#372c32}

.page-intro{padding:clamp(24px,3.4vw,42px);background:linear-gradient(135deg,var(--section-surface),#101b2b 76%);border-inline-start:3px solid var(--section-accent)}
.breadcrumbs{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-block-end:22px;font-size:.7813rem;font-weight:650;letter-spacing:.07em;text-transform:uppercase;color:var(--subtle)}
.breadcrumbs a{color:#cddbe8;text-decoration:none;border-block-end:1px solid #7d94aa;padding-block-end:1px;transition:color .25s var(--ease),border-color .25s var(--ease)}
.breadcrumbs a:hover{color:#fff;border-color:var(--brass)}
.breadcrumbs [aria-current]{color:var(--section-accent)}
html[dir=rtl] .breadcrumbs{letter-spacing:0}
.page-heading{position:relative;z-index:1;display:flex;align-items:flex-start;gap:18px}
.stamp{display:grid;place-items:center;inline-size:48px;block-size:48px;border-radius:15px;background:rgba(255,255,255,.07);border:1px solid var(--hair);color:var(--section-accent);flex:none;backdrop-filter:blur(8px);transition:transform .45s var(--ease),border-color .45s var(--ease)}
.panel:hover .stamp,.detail:hover .stamp{transform:rotate(-6deg)}
.page-heading h1{margin:0 0 10px;font-size:clamp(1.8rem,4vw,2.85rem);line-height:1.1;color:#fffdf8;text-wrap:balance}
.page-heading p{margin:0;max-inline-size:62ch;color:#c3d2df;font-size:1.0313rem;line-height:1.64}
.page-block{padding:clamp(20px,2.8vw,32px)}
.page-block>h2{margin:0 0 18px;padding-block-end:14px;border-block-end:1px solid var(--hair-soft);font-size:1.1875rem;font-weight:600}
.category-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.category-list li{position:relative;min-inline-size:0;padding:16px 18px;padding-inline-start:29px;border-radius:18px;border:1px solid var(--hair-soft);background:rgba(255,255,255,.035);overflow:hidden;transition:transform .4s var(--ease),background-color .4s var(--ease),border-color .4s var(--ease)}
.category-list li::before{content:"";position:absolute;inset-block-start:23px;inset-inline-start:14px;inline-size:5px;block-size:5px;border-radius:50%;background:var(--section-accent)}
.category-list li::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 22%,rgba(255,255,255,.16) 46%,transparent 70%);translate:-130% 0;transition:translate .75s var(--ease);pointer-events:none}
.category-list li:hover{translate:0 -3px;background:rgba(255,255,255,.07);border-color:rgba(240,217,168,.34)}
.category-list li:hover::after{translate:130% 0}
html[dir=rtl] .category-list li::after{translate:130% 0}
html[dir=rtl] .category-list li:hover::after{translate:-130% 0}
.category-list h3{margin:0 0 6px;font-size:1.0313rem;font-weight:600;color:#f6faff}
.category-list p{margin:0;color:var(--muted);font-size:.9375rem;line-height:1.6}
.detail-research .category-list{grid-template-columns:repeat(3,minmax(0,1fr))}
.exam-block{background:linear-gradient(160deg,rgba(224,192,138,.12),rgba(255,255,255,.03))}
.data-list{margin:0}
.data-list div{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:6px 24px;padding-block:16px;border-block-end:1px solid var(--hair-soft)}
.data-list div:last-child{border-block-end:0;padding-block-end:2px}
.data-list dt{font-size:1rem;font-weight:650;color:#f2f8ff}
.data-list dd{margin:0;color:var(--muted);font-size:.9688rem;line-height:1.62}
.academic-empty{padding:18px 22px;border-inline-start:3px solid var(--section-accent);background:var(--glass)}
.academic-empty strong{font-size:.9688rem;font-weight:650;color:#fff8ea}
.academic-empty p{margin:6px 0 0;color:#c8d5e2;font-size:.9375rem;line-height:1.6}

/* Footer */
.foot{border-block-start:1px solid var(--hair-soft);background:rgba(7,14,23,.5);backdrop-filter:blur(16px)}
.foot-inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 24px;width:min(1180px,calc(100% - 44px));margin-inline:auto;padding-block:22px}
.foot-brand{display:flex;align-items:center;gap:11px;margin:0;font-family:var(--serif);font-size:.9375rem;color:#c3d2df}
.foot-brand span{color:var(--brass);font-size:1.25rem}
.foot-links a{display:inline-flex;align-items:center;min-block-size:44px;font-size:.875rem;font-weight:650;text-decoration:none;color:#dbe6f1;border-block-end:1px solid transparent;transition:color .25s var(--ease),border-color .25s var(--ease)}
.foot-links a:hover{color:var(--brass-2);border-color:var(--brass)}

/* Reveal on scroll, gated on JavaScript so content never hides */
@media(prefers-reduced-motion:no-preference){
  html.js [data-reveal]{opacity:0;translate:0 18px;transition:opacity .7s var(--ease),translate .7s var(--ease)}
  html.js [data-reveal].is-in{opacity:1;translate:0 0}
  html.js .detail>[data-reveal]:nth-of-type(1),html.js .academic-home>[data-reveal]:nth-of-type(1){transition-delay:.05s}
  html.js .detail>[data-reveal]:nth-of-type(2),html.js .academic-home>[data-reveal]:nth-of-type(2){transition-delay:.16s}
  html.js .detail>[data-reveal]:nth-of-type(3){transition-delay:.26s}
  html.js .detail>[data-reveal]:nth-of-type(4){transition-delay:.34s}
}

/* Animate only the section; the masthead and aurora stay in place. */
main:focus:not(:focus-visible){outline:none}
main:focus-visible{outline-offset:5px}
.academic-published .academic-empty{margin:0}
.published-list{border:1px solid var(--hair);border-radius:var(--radius);border-inline-start:3px solid var(--section-accent);background:var(--glass);padding:clamp(16px,3vw,30px)}
.published-list h2{margin-block:0 14px}
.published-list ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.published-list li{border:1px solid var(--hair-soft);border-radius:16px;padding:14px 16px;min-inline-size:0;overflow-wrap:anywhere}
.published-list h3{margin:0}
.published-list p{color:var(--muted);margin-block:6px}
.published-list .published-copy{white-space:pre-wrap}
.published-download{display:inline-flex;min-block-size:44px;align-items:center;color:var(--brass-2);text-underline-offset:3px}
.publication-notice{padding:16px;border:1px solid var(--hair);border-radius:16px;color:var(--muted);margin:0}
.portfolio-section[hidden]{display:none}
html:not(.js) .portfolio-section + .portfolio-section{margin-block-start:3rem}
@keyframes section-in{from{opacity:0;translate:0 12px}}
html.js main.section-enter{animation:section-in .38s var(--ease) both}
@media(prefers-reduced-motion:reduce){
  html.js main.section-enter{animation:none!important}
}

html[dir=rtl] :is(h1,h2,h3){font-family:"Noto Naskh Arabic","Amiri",Tahoma,serif;letter-spacing:0;line-height:1.42}
html[dir=rtl] .eyebrow{letter-spacing:0;text-transform:none}
html[dir=rtl] .brand-name{letter-spacing:0}

@media(max-width:1060px){
  .top-inner{grid-template-columns:minmax(0,1fr) auto;row-gap:10px}
  .site-nav{grid-column:1/-1;order:3;justify-content:center;inline-size:100%;border-radius:20px}
  .language-switch{justify-self:end}
}
@media(max-width:760px){
  html{scroll-padding-block-start:var(--header-offset,10rem)}
  .top{padding-block:8px}
  .top-inner{width:calc(100% - 24px);gap:8px}
  .brand{gap:8px}
  .brand-name{font-size:.875rem;white-space:normal;line-height:1.2;text-wrap:balance}
  .brand-mark{inline-size:36px;block-size:36px}
  .language-switch a{min-block-size:44px;min-inline-size:36px;padding-inline:7px}
  .language-switch{padding:2px}
  .site-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:3px;border-radius:18px}
  .site-nav a{text-align:center;min-block-size:44px;padding-inline:3px;white-space:normal;line-height:1.18}
  .nav-indicator{border-radius:14px}
  .academic-home{grid-template-columns:minmax(0,1fr);gap:14px}
  .home-professor,.home-law{min-block-size:0}
  main,main.home-main{width:min(calc(100% - 24px),620px);padding-block:20px 44px;justify-content:flex-start}
  .panel,.page-intro,.page-block,.academic-empty{border-radius:20px}
  .category-list,.detail-research .category-list{grid-template-columns:minmax(0,1fr)}
  .foot-inner{width:calc(100% - 24px)}
  .aurora span{filter:blur(56px)}
  body{background-attachment:scroll}
}
@media(max-width:460px){
  .page-heading{gap:12px}
  .page-heading .stamp{inline-size:40px;block-size:40px;border-radius:12px}
  .page-heading svg{inline-size:19px;block-size:19px}
  .home-links{flex-direction:column;align-items:stretch}
  .home-link{justify-content:center}
  .data-list div{grid-template-columns:minmax(0,1fr);gap:4px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .aurora,.panel,.category-list li,.page-intro,.page-block,.academic-empty,.home-link .chev{translate:none!important}
  .panel,.category-list li,.page-intro,.page-block,.academic-empty,.stamp,.home-link{transform:none!important}
}
@media(forced-colors:active){
  .nav-indicator{display:none}
  .site-nav a[aria-current],.language-switch a[aria-current]{outline:1px solid Highlight;color:SelectedItemText;background:SelectedItem;forced-color-adjust:none}
  .home-professor h1{color:CanvasText;background:none}
}
/* Glass lens and published-file controls from the Refract review.
   The live site's original navy, brass, typography and homepage stay intact. */
[hidden]{display:none!important}
.site-nav a{display:flex;justify-content:center;gap:.33rem;min-inline-size:0}
.site-nav .stamp{display:flex;flex:none;align-items:center;justify-content:center;width:16px;height:16px;border:0;background:none;color:inherit;box-shadow:none;border-radius:0}
.site-nav .stamp svg{width:15px;height:15px}
.site-nav[data-indicator] .nav-indicator{transition:none;background:none}
.nav-indicator::before{content:"";position:absolute;inset:0 calc(0px - min(10px,var(--pill-stretch,0px)));border-radius:inherit;background:radial-gradient(ellipse at 43% 3%,#fffbef,#f6e5c2 57%,#d6b279);border:1px solid #fff4ddbb;box-shadow:inset 0 2px 4px #fff9,inset 0 -2px 4px #be87423d,0 2px 10px #efd4a638}
.site-nav[data-moving] a[aria-current]{background:#f2dfbce6;color:#101c29}
.file-shelf{display:grid;gap:10px;min-inline-size:0}
.file-shelf label{display:grid;gap:.45rem;min-inline-size:0;padding:.75rem .9rem;border:1px solid var(--hair);border-radius:17px;background:rgba(255,255,255,.045);font-size:.875rem;font-weight:650;color:var(--brass-2)}
.file-shelf input{min-inline-size:0;width:100%;min-height:43px;padding:.6rem .75rem;border:1px solid #b9d5ef57;border-radius:11px;background:#071522;color:var(--ink);font:inherit;font-size:1rem}
.file-shelf input::placeholder{color:var(--muted)}
.file-shelf input:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
.file-shelf [data-no-files]{padding:.75rem .95rem;margin:0;color:var(--muted)}
.published-list li:not([lang]){display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 1rem}
.published-list li:not([lang]) :is(h3,p){grid-column:1}
.published-list .published-download{grid-column:2;grid-row:1/span 3;align-self:center;padding:.48rem .8rem;border:1px solid #ecd3a975;border-radius:14px;background:#f7e8c911;text-decoration:none;font-size:.875rem;font-weight:680}
.published-list .published-download:hover{background:#f7e8c92e}
.published-list .updated-date{font-size:.81rem;font-weight:660;color:var(--brass-2)}
@media(max-width:760px){
 .site-nav a{display:grid;justify-items:center;align-content:center;gap:2px;font-size:.68rem}
 .nav-indicator::before{inset:0 calc(0px - min(2px,var(--pill-stretch,0px)))}
}
@media(max-width:520px){
 .published-list li:not([lang]){display:block}
 .published-list .published-download{margin-block-start:6px}
}
@media(prefers-reduced-transparency:reduce){.top::before,.site-nav{background:#12273b;backdrop-filter:none}}

/* The two Refract details chosen for Heritage. */
.top{padding:14px 0 18px}
.top::before{
  background:transparent;border-block-end:0;backdrop-filter:none;
}
.top.is-stuck::before{
  background:transparent;border-block-end:0;backdrop-filter:none;box-shadow:none;
}
@media(min-width:960px){
 .top.is-compact{padding-block:9px}
 .top.is-compact .top-inner{grid-template-columns:minmax(0,1fr) max-content minmax(0,1fr);grid-template-rows:1fr;column-gap:12px}
 .top.is-compact .site-nav{grid-column:2;grid-row:1;max-inline-size:100%}
 .top.is-compact .language-switch{grid-column:3;grid-row:1}
 .top.is-compact .site-nav a{min-height:44px}
}
@media(min-width:960px) and (max-width:1050px){
 .top .site-nav a{padding-inline:7px;font-size:.64rem}
}
.top-inner{
 width:min(1160px,calc(100% - 60px));grid-template-columns:minmax(0,1fr) auto;
 gap:12px 16px;
}
.top .brand{gap:11px}
.top .brand-mark{
 inline-size:45px;block-size:45px;border-radius:14px;
 background:linear-gradient(140deg,#d5fff4,#83c9cd 55%,#79a5d9);color:#09242c;
 font:700 25px/1 Georgia,serif;box-shadow:inset 0 1px 1px #fff,0 7px 21px #05162075;
}
.top .brand-name{font-family:var(--sans);font-size:1.0625rem;letter-spacing:-.03em;font-weight:740;line-height:1.1;color:#f4fcff;text-shadow:0 1px 7px #06131b,0 2px 12px #06131b}
.top .brand-name small{display:block;font-size:.6rem;letter-spacing:.12em;font-weight:660;margin-block-start:5px;color:#aac6ce}
html[dir=rtl] .top .brand-name,html[dir=rtl] .top .brand-name small{letter-spacing:0}
.top .site-nav,.top .language-switch{
 gap:3px;border:1px solid #ddf8ff58;border-radius:35px;
 background:linear-gradient(156deg,#255165ed,#10303aed 69%,#397185b8);
 box-shadow:inset 0 1px 0 #d5ffff55,0 12px 28px #04101c60;backdrop-filter:blur(22px) saturate(155%);
}
.top .site-nav{
 grid-column:1/-1;grid-row:2;justify-self:center;order:0;inline-size:max-content;max-inline-size:100%;
 display:flex;align-items:center;justify-content:center;padding:5px;
}
.top .site-nav a{display:grid;place-items:center;align-content:center;gap:4px;min-height:54px;padding:0 11px;border-radius:24px;white-space:nowrap;font-size:.69rem;font-weight:680;line-height:1.13;color:#def2f9}
.top .site-nav a .stamp{display:grid;place-items:center;width:18px;height:18px;margin:0}
.top .site-nav a svg{width:17px;height:17px}
.top .site-nav a:hover{background:#e1fbff22}
.top .site-nav a[aria-current]{color:#052629;background:#b9fff1}
.top .site-nav[data-indicator]:not([data-moving]) a[aria-current]{background:none}
.top .site-nav[data-moving] a[aria-current]{color:#052629;background:#b9fff1e5}
.top .nav-indicator{border-radius:27px}
.top .nav-indicator::before{
 inset:0 calc(0px - min(14px,var(--pill-stretch,0px)));
 border:1px solid #e6fffba0;background:radial-gradient(ellipse at 44% 0%,#eafffa 3%,#bdf8ed 57%,#82d3cf 100%);
 box-shadow:inset 0 3px 5px #ffffffe8,inset 0 -4px 7px #4cb1c05e,0 5px 16px #002944,0 0 17px #9bfff74a;
}
.top .language-switch{grid-row:1;grid-column:2;justify-self:end;padding:4px}
.top .language-switch a{min-height:38px;min-width:40px;padding-inline:9px;color:#def2f9}
.top .language-switch a[aria-current]{color:#0a3036;background:#d3faef;border:1px solid #f0fff8}
.published-list .published-download{
 min-block-size:49px;padding:.65rem 1rem;border:1px solid #d1fff0c7;border-radius:999px;
 background:#d1fff0;color:#0b343d;font-size:.875rem;font-weight:720;
}
.published-list .published-download:hover{background:#e4fff8;color:#0b343d}
.published-list .published-download::after{content:"↓";margin-inline-start:.45rem}
@media(max-width:630px){
 .top{padding:9px 0 10px}
 .top-inner{width:calc(100% - 24px);gap:7px}
 .top .brand{gap:7px}.top .brand-mark{inline-size:35px;block-size:35px;border-radius:11px}
 .top .brand-name{font-size:.9rem}.top .brand-name small{font-size:.52rem}
 .top .language-switch a{min-height:34px;min-width:34px;padding-inline:7px}
 .top .site-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));inline-size:100%;padding:4px;border-radius:22px}
 .top .site-nav a{min-height:42px;padding:2px 3px;font-size:.64rem;gap:3px;white-space:normal;border-radius:17px}
 .top .site-nav a .stamp,.top .site-nav a svg{width:16px;height:16px}
 .top .nav-indicator{border-radius:18px}
 .top .nav-indicator::before{inset:0 calc(0px - min(4px,var(--pill-stretch,0px)))}
}
@media(prefers-reduced-transparency:reduce){
 .top .site-nav,.top .language-switch{background:#113341;backdrop-filter:none}
}
@media(forced-colors:active){
 .top .site-nav a[aria-current],.top .language-switch a[aria-current]{outline:1px solid Highlight;color:SelectedItemText;background:SelectedItem;forced-color-adjust:none}
}

`;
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
  bindTilts();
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
const compactViewport=matchMedia('(min-width: 960px)');
let navRelocation=null;
function syncBar(){
  bar.classList.toggle('is-stuck',scrollY>12);
  const was=bar.classList.contains('is-compact');
  const compact=compactViewport.matches&&(was?scrollY>12:scrollY>86);
  if(compact===was)return;
  const nav=bar.querySelector('.site-nav');
  const first=nav.getBoundingClientRect();
  navRelocation?.cancel();
  bar.classList.toggle('is-compact',compact);
  const last=nav.getBoundingClientRect();
  if(!reduce.matches&&nav.animate){
    navRelocation=nav.animate([{transform:'translateY('+(first.top-last.top)+'px)'},{transform:'none'}],
      {duration:340,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  sizeHeader();
}
compactViewport.addEventListener?.('change',syncBar);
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
const tiltBound=new WeakSet();
function bindTilts(){
  if(reduce.matches||!fine.matches)return;
  const cards=main.querySelectorAll('.panel,.page-block,.academic-empty,.category-list li,.page-intro');
  for(const card of cards){
    if(tiltBound.has(card))continue;
    tiltBound.add(card);
    card.addEventListener('pointermove',e=>{
      const box=card.getBoundingClientRect();
      const x=(e.clientX-box.left)/box.width;
      const y=(e.clientY-box.top)/box.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--ry',((x-.5)*7).toFixed(2)+'deg');
      card.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg');
      card.style.setProperty('--mx',(x*100).toFixed(1)+'%');
      card.style.setProperty('--my',(y*100).toFixed(1)+'%');
    },{passive:true});
    const flat=()=>{
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx','0deg');
      card.style.setProperty('--ry','0deg');
    };
    card.addEventListener('pointerleave',flat);
    card.addEventListener('pointercancel',flat);
    card.addEventListener('blur',flat);
  }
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
