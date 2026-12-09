import { academicFragments } from "./academic-library.mjs";
import { content, routes, sections, details } from './academic-copy.mjs';

const navOrder=['home','about','courses','practice','news','research','contact'];
const anchors=Object.fromEntries(sections.map(id=>[id,id==='home'?'accueil':routes.fr[id].split('/').at(-1)]));
const fragment=id=>'#'+anchors[id];
const languagePath=(lang,id)=>'/'+lang+(id==='home'?'':fragment(id));
const paths={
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
 const nav=navOrder.map(id=>'<a href="'+fragment(id)+'" '+(id===page?'aria-current="page"':'')+'>'+t.labels[id]+'</a>').join('');
 const languages='<div class="language-switch" aria-label="'+d.languages+'"><a lang="fr" dir="ltr" '+(lang==='fr'?'aria-current="true"':'')+' href="'+languagePath('fr',page)+'">FR</a><a lang="ar" dir="rtl" '+(lang==='ar'?'aria-current="true"':'')+' href="'+languagePath('ar',page)+'">العربية</a></div>';
 const head='<header class="top"><div class="top-inner"><a class="brand" href="'+fragment('home')+'" aria-label="'+t.title+'"><span class="brand-mark" aria-hidden="true">§</span><span class="brand-name">'+t.title+'</span></a><nav class="site-nav" aria-label="'+t.nav+'">'+nav+'</nav>'+languages+'</div></header>';
 const foot='<footer class="foot"><div class="foot-inner"><p class="foot-brand"><span aria-hidden="true">§</span>'+t.title+'</p><nav class="foot-links" aria-label="'+t.labels.home+'">'+link('home')+'</nav></div></footer>';
 const home='<div class="academic-home"><section class="panel home-professor" data-reveal aria-labelledby="professor-title"><span class="panel-glow" aria-hidden="true"></span><span class="hero-spot" aria-hidden="true"></span><p class="eyebrow">'+t.role+'</p><h1 id="professor-title">'+t.homePage.professor+'</h1><p class="profile-copy">'+t.homePage.profile+'</p><p class="home-links">'+link('courses','<span>'+t.labels.courses+'</span> <span class="chev" aria-hidden="true">→</span>','home-link')+link('practice',t.labels.practice,'home-link ghost')+'</p></section><section class="panel home-law" data-reveal aria-labelledby="law-title"><span class="seal" aria-hidden="true"><span>§</span></span><h2 id="law-title">'+t.homePage.law+'</h2><p>'+t.homePage.definition+'</p><p>'+t.homePage.purpose+'</p></section></div>';
 const categories=(groups,from=0)=>'<ol class="category-list">'+groups.map((label,i)=>'<li><h3>'+label+'</h3><p>'+d.descriptions[page][i+from]+'</p></li>').join('')+'</ol>';
 const published=()=>'<div class="academic-published" data-reveal data-live="'+page+'">'+(fragments?.[page]||'')+'</div>';
 let body='';
 if(q){
  if(page==='practice'){
   body='<section class="page-block" data-reveal><h2>'+d.practiceBlock+'</h2>'+categories(q.groups.slice(0,4))+'</section><section class="page-block exam-block" data-reveal><h2>'+d.examBlock+'</h2>'+categories(q.groups.slice(4),4)+'</section>'+published();
  }else if(q.profile){
   body='<section class="page-block" data-reveal><h2>'+d.profileHeads[page]+'</h2><dl class="data-list">'+q.groups.map((label,i)=>'<div><dt>'+label+'</dt><dd>'+d.descriptions[page][i]+'</dd></div>').join('')+'</dl></section>';
  }else if(page==='news'){
   body='<section class="page-block news-block" data-reveal><h2>'+d.newsBlock+'</h2>'+published()+'</section>';
  }else{
   body='<section class="page-block" data-reveal><h2>'+d.contentsHeads[page]+'</h2>'+categories(q.groups)+'</section>'+published();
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
html{scroll-padding-block-start:6rem;-webkit-text-size-adjust:100%}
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
.aurora{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;translate:calc(var(--px,0)*-18px) calc(var(--py,0)*-18px);transition:translate .5s var(--ease)}
.aurora span{position:absolute;display:block;border-radius:50%;filter:blur(70px);opacity:.34}
.aurora span:nth-child(1){inline-size:46vmax;block-size:46vmax;inset-block-start:-14vmax;inset-inline-start:-8vmax;background:#2f6d8f}
.aurora span:nth-child(2){inline-size:38vmax;block-size:38vmax;inset-block-start:18vmax;inset-inline-end:-10vmax;background:#5a4374;opacity:.3}
.aurora span:nth-child(3){inline-size:32vmax;block-size:32vmax;inset-block-end:-12vmax;inset-inline-start:38%;background:#1d6b6a;opacity:.26}
.top,.foot,main{position:relative;z-index:1}

/* Glass masthead */
.top{position:sticky;z-index:6;inset-block-start:0;padding-block:12px;transition:padding .35s var(--ease),background-color .35s var(--ease),box-shadow .35s var(--ease)}
.top::before{content:"";position:absolute;inset:0;background:rgba(7,14,23,.42);border-block-end:1px solid var(--hair-soft);backdrop-filter:blur(18px) saturate(150%);opacity:1;transition:background-color .35s var(--ease)}
.top.is-stuck{padding-block:7px}
.top.is-stuck::before{background:rgba(7,14,23,.72);box-shadow:0 18px 40px -30px #000}
.top-inner{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;width:min(1180px,calc(100% - 44px));margin-inline:auto}
.brand{display:inline-flex;align-items:center;gap:11px;text-decoration:none;min-inline-size:0}
.brand-mark{display:grid;place-items:center;inline-size:40px;block-size:40px;border-radius:13px;background:linear-gradient(150deg,#f5e3be,#c9a263);color:#101c29;font:600 1.35rem/1 var(--serif);flex:none;box-shadow:0 10px 26px -12px #e3c49399,inset 0 1px 0 #fff8e6}
.brand-name{font-family:var(--serif);font-size:.9375rem;font-weight:600;white-space:nowrap;color:#e8f0f8}
.site-nav{display:flex;align-items:center;justify-content:center;gap:2px;min-inline-size:0;max-inline-size:100%;padding:4px;border-radius:999px;border:1px solid var(--hair-soft);background:var(--glass);backdrop-filter:blur(14px)}
.site-nav a{display:grid;place-items:center;min-block-size:36px;padding-inline:clamp(8px,1.1vw,14px);border-radius:999px;font-size:.8438rem;font-weight:600;color:var(--muted);text-decoration:none;white-space:nowrap;transition:color .25s var(--ease),background-color .25s var(--ease),box-shadow .25s var(--ease)}
.site-nav a:hover{color:var(--ink);background:rgba(255,255,255,.08)}
.site-nav a[aria-current]{color:#101c29;background:linear-gradient(140deg,#f7e8c8,#d9b784);box-shadow:0 8px 20px -12px #f0d9a8}
.language-switch{display:flex;gap:2px;padding:4px;border:1px solid var(--hair-soft);border-radius:999px;background:var(--glass);backdrop-filter:blur(14px)}
.language-switch a{display:grid;place-items:center;min-inline-size:40px;min-block-size:30px;padding-inline:9px;border-radius:999px;font-size:.7813rem;font-weight:700;text-decoration:none;color:var(--muted);transition:color .25s var(--ease),background-color .25s var(--ease)}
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
.home-professor{display:flex;flex-direction:column;justify-content:center;min-block-size:340px}
.home-professor:hover,.home-law:hover{translate:0 -5px;border-color:rgba(240,217,168,.42);box-shadow:0 40px 90px -40px #000,inset 0 1px 0 rgba(255,255,255,.22)}
.eyebrow{position:relative;z-index:1;margin:0 0 14px;font-size:.8125rem;font-weight:650;letter-spacing:.16em;text-transform:uppercase;color:var(--brass)}
.eyebrow::after{content:"";display:block;inline-size:44px;block-size:1px;margin-block-start:12px;background:linear-gradient(90deg,var(--brass),transparent)}
.home-professor h1{position:relative;z-index:1;margin:0 0 16px;font-size:clamp(2.05rem,3.9vw,3.15rem);line-height:1.06;max-inline-size:18ch;background:linear-gradient(118deg,#ffffff,#e8f0fa 64%,#f3e2c0);-webkit-background-clip:text;background-clip:text;color:transparent;translate:calc(var(--px,0)*-7px) calc(var(--py,0)*-7px);transition:translate .3s var(--ease)}
.profile-copy{position:relative;z-index:1;margin:0;color:var(--muted);font-size:1.0625rem;line-height:1.7;max-inline-size:47ch}
.home-links{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 0}
.home-law{display:flex;flex-direction:column;justify-content:center;background:linear-gradient(158deg,rgba(224,192,138,.16),rgba(255,255,255,.03) 46%),linear-gradient(200deg,rgba(23,45,68,.9),rgba(10,20,32,.86))}
.seal{position:relative;z-index:1;display:grid;place-items:center;inline-size:52px;block-size:52px;margin-block-end:22px;border-radius:50%}
.seal span{display:grid;place-items:center;inline-size:52px;block-size:52px;border-radius:50%;background:rgba(7,14,23,.55);border:1px solid #e0c08a66;color:var(--brass-2);font:600 1.5rem/1 var(--serif);backdrop-filter:blur(6px)}
.seal::before{content:"";position:absolute;inset:-4px;border-radius:50%;padding:1px;background:conic-gradient(from 0deg,#f4e2bd00,#f4e2bdcc,#f4e2bd00 55%,#f4e2bd99,#f4e2bd00);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.home-law h2{position:relative;z-index:1;margin:0 0 14px;font-size:clamp(1.6rem,2.6vw,2.2rem);line-height:1.14;color:#fffdf7}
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
.detail{display:grid;gap:18px}
.page-intro{padding:clamp(24px,3.4vw,42px);background:linear-gradient(150deg,rgba(255,255,255,.11),rgba(255,255,255,.028) 55%),linear-gradient(210deg,rgba(24,48,72,.72),rgba(9,18,30,.72))}
.breadcrumbs{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-block-end:22px;font-size:.7813rem;font-weight:650;letter-spacing:.07em;text-transform:uppercase;color:var(--subtle)}
.breadcrumbs a{color:#cddbe8;text-decoration:none;border-block-end:1px solid #7d94aa;padding-block-end:1px;transition:color .25s var(--ease),border-color .25s var(--ease)}
.breadcrumbs a:hover{color:#fff;border-color:var(--brass)}
.breadcrumbs [aria-current]{color:var(--brass-2)}
html[dir=rtl] .breadcrumbs{letter-spacing:0}
.page-heading{position:relative;z-index:1;display:flex;align-items:flex-start;gap:18px}
.stamp{display:grid;place-items:center;inline-size:48px;block-size:48px;border-radius:15px;background:rgba(255,255,255,.07);border:1px solid var(--hair);color:var(--brass-2);flex:none;backdrop-filter:blur(8px);transition:transform .45s var(--ease),border-color .45s var(--ease)}
.panel:hover .stamp,.detail:hover .stamp{transform:rotate(-6deg)}
.page-heading h1{margin:0 0 10px;font-size:clamp(1.8rem,4vw,2.85rem);line-height:1.1;color:#fffdf8;text-wrap:balance}
.page-heading p{margin:0;max-inline-size:62ch;color:#c3d2df;font-size:1.0313rem;line-height:1.64}
.page-block{padding:clamp(20px,2.8vw,32px)}
.page-block>h2{margin:0 0 18px;padding-block-end:14px;border-block-end:1px solid var(--hair-soft);font-size:1.1875rem;font-weight:600}
.category-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;counter-reset:item}
.category-list li{position:relative;counter-increment:item;min-inline-size:0;padding:18px 20px 18px 52px;border-radius:18px;border:1px solid var(--hair-soft);background:rgba(255,255,255,.035);overflow:hidden;transition:transform .4s var(--ease),background-color .4s var(--ease),border-color .4s var(--ease)}
html[dir=rtl] .category-list li{padding:18px 52px 18px 20px}
.category-list li::before{content:counter(item,decimal-leading-zero);position:absolute;inset-block-start:19px;inset-inline-start:18px;font:650 .72rem/1 var(--sans);letter-spacing:.08em;color:var(--brass)}
html[dir=rtl] .category-list li::before{inset-inline-start:auto;inset-inline-end:18px}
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
.academic-empty{padding:18px 22px;border-inline-start:3px solid var(--brass);background:linear-gradient(120deg,rgba(224,192,138,.13),rgba(255,255,255,.03))}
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
  .aurora span{animation:drift 26s ease-in-out infinite alternate}
  .aurora span:nth-child(2){animation-duration:32s;animation-delay:-6s}
  .aurora span:nth-child(3){animation-duration:38s;animation-delay:-14s}
  .top::before{transition:background-color .35s var(--ease)}
}
@keyframes drift{
  from{transform:translate3d(0,0,0) scale(1)}
  to{transform:translate3d(4vmax,3vmax,0) scale(1.12)}
}

/* Animate only the section; the masthead and aurora stay in place. */
main:focus{outline:none}
.academic-published .academic-empty{margin:0}
.published-list{border:1px solid var(--hair);border-radius:var(--radius);background:var(--glass);padding:clamp(16px,3vw,30px)}
.published-list h2{margin-block:0 14px}
.published-list ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.published-list li{border:1px solid var(--hair-soft);border-radius:16px;padding:14px 16px;min-inline-size:0;overflow-wrap:anywhere}
.published-list h3{margin:0}
.published-list p{color:var(--muted);margin-block:6px}
.published-list .published-copy{white-space:pre-wrap}
.published-download{display:inline-flex;min-block-size:44px;align-items:center;color:var(--brass-2);text-underline-offset:3px}
.publication-notice{padding:16px;border:1px solid var(--hair);border-radius:16px;color:var(--muted)}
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

@media(max-width:1000px){
  .top-inner{grid-template-columns:auto minmax(0,1fr);row-gap:10px}
  .site-nav{grid-column:1/-1;order:3;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;padding-block-end:2px;inline-size:100%;border-radius:16px}
  .site-nav::-webkit-scrollbar{display:none}
  .brand-name{display:none}
  .language-switch{justify-self:end}
  .academic-home{grid-template-columns:minmax(0,1fr)}
  .home-professor,.home-law{min-block-size:0}
}
@media(max-width:760px){
  .top{position:sticky;padding-block:8px}
  .top-inner{width:calc(100% - 24px);gap:10px}
  main,main.home-main{width:min(calc(100% - 24px),620px);padding-block:19px 44px}
  .panel,.page-intro,.page-block,.academic-empty{border-radius:20px}
  .category-list,.detail-research .category-list{grid-template-columns:minmax(0,1fr)}
  .foot-inner{width:calc(100% - 24px)}
  .aurora span{filter:blur(56px)}
}
@media(max-width:460px){
  .page-heading{gap:12px}
  .page-heading .stamp{inline-size:40px;block-size:40px;border-radius:12px}
  .page-heading svg{inline-size:19px;block-size:19px}
  .home-links{flex-direction:column;align-items:stretch}
  .home-link{justify-content:center}
  .data-list div{grid-template-columns:minmax(0,1fr);gap:4px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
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
  showPanels();
  bindTilts();
  window.scrollTo(0,0);
  syncBar();
  if(focus)main.focus({preventScroll:true});
}
document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest?.('a[href]');
  if(!link||(link.target&&link.target!=='_self')||link.hasAttribute('download'))return;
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

// A successful admin save refreshes open site tabs. Focus and the visible-tab
// timer cover changes made from another browser or device.
let refreshing=false, refreshAgain=false;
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
        if(typeof html==='string'&&target.innerHTML!==html)target.innerHTML=html;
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
   'Content-Security-Policy':"default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
 }});
 if(request.method!=='GET')return response(null);
 if(lang&&loadLibrary)return loadLibrary().then(library=>response(render(lang,library)));
 return response(lang?render(lang):path==='/desktop.css'?css:js);
}
