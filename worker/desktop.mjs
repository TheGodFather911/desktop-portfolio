import {academicFragments, esc} from './academic-library.mjs';
import {content, routes, sections, details} from './academic-copy.mjs';
import {appIcon} from './orbit-icons.mjs';
import {orbitStyle as css} from './orbit-style.mjs';
import {orbitBrowser as js} from './orbit-browser.mjs';

const order=['home','about','courses','practice','news','research','contact'];
const key=id=>id==='home'?'accueil':routes.fr[id].split('/').at(-1);
const icon=(path)=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
const icons={
 close:icon('M6 6l12 12M18 6 6 18'),
 search:icon('M16 16l5 5m-3-10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z'),
 expand:icon('M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4'),
 restore:icon('M5 9h4V5m10 4h-4V5M5 15h4v4m10-4h-4v4'),
};
const extras={
 fr:{quick:'Recherche rapide',prompt:'Rechercher une section ou un document',noResults:'Aucun résultat',fileType:'Document publié',sectionType:'Section',expand:'Afficher la section en plein écran',restore:'Quitter le plein écran',intro:'Repères pour les étudiants'},
 ar:{quick:'بحث سريع',prompt:'ابحث عن قسم أو وثيقة',noResults:'لا توجد نتائج',fileType:'وثيقة منشورة',sectionType:'قسم',expand:'عرض القسم بملء الشاشة',restore:'الخروج من وضع ملء الشاشة',intro:'دليل الطالب'}
};
const cfg={
 fr:{brand:'Campus juridique',dock:'Navigation du portfolio',close:'Fermer et revenir à l’accueil',find:'Rechercher un document',hint:'Titre ou mot-clé',noMatch:'Aucun document ne correspond à votre recherche.'},
 ar:{brand:'الفضاء القانوني',dock:'التنقل في الموقع',close:'إغلاق والعودة إلى الرئيسية',find:'البحث عن وثيقة',hint:'العنوان أو كلمة مفتاحية',noMatch:'لا توجد وثيقة تطابق بحثك.'},
};
const page=id=>'#'+key(id);
const languagePath=(l,id)=>'/'+l+(id==='home'?'':page(id));
const list=(q,d,p,i=0,offset=0)=>'<ul>'+q.groups.slice(offset,i||undefined).map((x,j)=>'<li class="line"><h3>'+esc(x)+'</h3><p>'+esc(d.descriptions[p][j+offset])+'</p></li>').join('')+'</ul>';
const block=(heading,body,klass='ledger')=>'<section class="'+klass+'"><h2>'+esc(heading)+'</h2>'+body+'</section>';
function view(l,id,t,d,c,fragments){
 const q=t.pages[id], x=extras[l];
 if(id==='home'){
  return '<div class="desk"><section class="card profile"><div class="card-index"><span aria-hidden="true">01</span><span>'+esc(t.labels.about)+'</span></div><p class="role">'+esc(t.role)+'</p><h1>'+esc(t.homePage.professor)+'</h1><p>'+esc(t.homePage.profile)+'</p><span class="profile-rule" aria-hidden="true"></span></section>'
   +'<section class="card law"><span class="law-watermark" aria-hidden="true"></span><div class="card-index"><span aria-hidden="true">02</span><span>'+esc(x.intro)+'</span></div><span class="law-icon" aria-hidden="true">§</span><h2>'+esc(t.homePage.law)+'</h2><div class="prose"><p>'+esc(t.homePage.definition)+'</p><p>'+esc(t.homePage.purpose)+'</p></div></section></div>';
 }
 const published='<div class="academic-published" data-live="'+id+'">'+(fragments[id]||'')+'</div>';
 const catalog='<section class="catalog" aria-label="'+esc(c.find)+'"><div class="search"><label for="find-'+l+'">'+esc(c.find)+'</label><div><input type="search" id="find-'+l+'" placeholder="'+esc(c.hint)+'" autocomplete="off">'+icons.search+'</div></div>'+published+'<p class="empty no-match" role="status" hidden>'+esc(c.noMatch)+'</p></section>';
 const head='<header class="section-header"><h1>'+esc(q.title)+'</h1><p>'+esc(q.intro)+'</p></header>';
 let body;
 if(id==='courses'){
   body=catalog+block(d.contentsHeads.courses,list(q,d,id));
 }else if(id==='practice'){
  body=catalog+'<div class="sheet-columns">'+block(d.practiceBlock,list(q,d,id,4))+block(d.examBlock,list(q,d,id,0,4))+'</div>';
 }else if(id==='research'){
  body=catalog+block(d.contentsHeads.research,list(q,d,id));
 }else if(id==='news'){
  body=block(d.newsBlock,published,'news-log');
 }else{
  body=block(d.profileHeads[id],'<dl>'+q.groups.map((term,i)=>'<div><dt>'+esc(term)+'</dt><dd>'+esc(d.descriptions[id][i])+'</dd></div>').join('')+'</dl>');
 }
 return '<div class="window-bar"><span class="window-ident"><span class="window-glyph app-tile" data-app="'+id+'" aria-hidden="true">'+appIcon(id)+'</span>'+esc(t.labels[id])+'</span><div class="window-actions"><button class="window-max" type="button" aria-label="'+esc(x.expand)+'" aria-pressed="false" title="'+esc(x.expand)+'" data-expand="'+esc(x.expand)+'" data-restore="'+esc(x.restore)+'"><span>'+icons.expand+'</span><span>'+icons.restore+'</span></button><a class="window-close" data-close href="'+page('home')+'" aria-label="'+esc(c.close)+'">'+icons.close+'</a></div></div><div class="window-body">'+head+body+'</div>';
}
function shell(l,fragments){
 const t=content[l],d=details[l],c=cfg[l],x=extras[l];
 const nav=order.map(id=>{
  const section=t.pages[id], title=section?.title??t.homePage.professor, desc=section?.intro??t.homePage.profile;
  return '<li><a href="'+page(id)+'" data-id="'+id+'" data-preview-title="'+esc(title)+'" data-preview-copy="'+esc(desc)+'"><span class="glyph app-tile" data-app="'+id+'" aria-hidden="true">'+appIcon(id)+'</span><span>'+esc(t.labels[id])+'</span></a></li>';
 }).join('');
 const dock='<div class="dock-wrap"><nav class="dock" aria-label="'+esc(c.dock)+'"><span class="dock-marker" aria-hidden="true"></span><div class="preview-fly" aria-hidden="true" hidden><span class="fly-glyph glyph app-tile"></span><div class="fly-detail"><strong></strong><p></p></div><span class="fly-enter">↵</span></div><ul>'+nav+'</ul></nav></div>';
 const palette='<dialog class="spotlight" data-file-type="'+esc(x.fileType)+'" aria-labelledby="spot-title-'+l+'"><div class="spot-head"><span>'+icons.search+'</span><div><label id="spot-title-'+l+'" for="spot-input-'+l+'">'+esc(x.quick)+'</label><input id="spot-input-'+l+'" class="spot-input" autocomplete="off" spellcheck="false" placeholder="'+esc(x.prompt)+'"></div><button type="button" class="spot-close" aria-label="'+esc(c.close)+'">'+icons.close+'</button></div><ul class="spot-results">'+order.map(id=>'<li data-sp-match="'+esc(t.labels[id]+' '+(t.pages[id]?.title??c.brand))+'"><a data-spot="'+id+'" href="'+page(id)+'"><span class="spot-icon app-tile" data-app="'+id+'" aria-hidden="true">'+appIcon(id)+'</span><span><strong>'+esc(t.labels[id])+'</strong><small>'+esc(x.sectionType)+'</small></span><span class="spot-enter" aria-hidden="true">↵</span></a></li>').join('')+'</ul><p class="spot-empty" role="status" hidden>'+esc(x.noResults)+'</p></dialog>';
 return '<a class="skip" href="#content">'+esc(t.skip)+'</a><header class="mast"><div class="mast-inner"><a class="wordmark" href="'+page('home')+'"><span class="brand-mark" aria-hidden="true">§</span>'+esc(c.brand)+'</a><div class="mast-actions"><button type="button" class="quick-open" aria-label="'+esc(x.quick)+'" aria-keyshortcuts="Control+K Meta+K" aria-haspopup="dialog">'+icons.search+'<span>'+esc(x.quick)+'</span><kbd aria-hidden="true">Ctrl K</kbd></button><nav class="lang" aria-label="'+esc(d.languages)+'"><a data-lang="fr" lang="fr" dir="ltr" href="'+languagePath('fr','home')+'"'+(l==='fr'?' aria-current="true"':'')+'>FR</a><a data-lang="ar" lang="ar" dir="rtl" href="'+languagePath('ar','home')+'"'+(l==='ar'?' aria-current="true"':'')+'>العربية</a></nav></div></div></header>'
 +'<div class="shell"><div class="canvas"><main id="content" tabindex="-1">'+order.map((id)=>'<article'+(id==='home'?'':' class="window"')+' id="'+key(id)+'" data-page="'+id+'" data-title="'+esc(id==='home'?t.title:t.pages[id].title+' · '+t.title)+'">'+view(l,id,t,d,c,fragments)+'</article>').join('')+'</main></div></div>'+dock+palette;
}
function render(lang,library){
 const fragments=academicFragments(library);
 const other=lang==='fr'?'ar':'fr';
 return '<!doctype html><html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#190c24"><title>'+esc(content[lang].title)+'</title><link rel="stylesheet" href="/desktop.css"><script src="/desktop.js" defer></script></head><body><div id="concept">'+shell(lang,fragments[lang])+'</div><template data-language="'+other+'">'+shell(other,fragments[other])+'</template></body></html>';
}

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
