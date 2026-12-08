import { desktop } from "./desktop.mjs";
import { style, client, previewClient } from "./ui.mjs";

import { officePage, isOffice } from "./office-page.mjs";

import { getResource, importLegacy, listResources, listRevisions, getRevision, publishResource, updateResource, announcements, saveAnnouncement } from "./library-store.mjs";
import { adminHome, adminResource, publicAnnouncements } from "./library-admin.mjs";
import { FormIssue, bounded, fieldForm, uploadForm, versionOf } from "./library-forms.mjs";
const IDENT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const media = Object.assign(Object.create(null), {mp3:"audio/mpeg", m4a:"audio/mp4", wav:"audio/wav", ogg:"audio/ogg", mp4:"video/mp4", webm:"video/webm"});
const previewMime = Object.freeze(Object.assign(Object.create(null), {pdf:"application/pdf",txt:"text/plain; charset=utf-8",md:"text/plain; charset=utf-8",csv:"text/plain; charset=utf-8"}));
const safe = (v="") => String(v).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const encode = s => encodeURIComponent(s).replace(/['()*]/g,c=>"%"+c.charCodeAt(0).toString(16).toUpperCase());
const ascii = s => s.replace(/[^a-zA-Z0-9_. -]/g,"_");
const size = n => n >= 1048576 ? (n/1048576).toFixed(1)+" MB" : n >= 1024 ? (n/1024).toFixed(1)+" KB" : n+" B";
const defaults = {"x-content-type-options":"nosniff","referrer-policy":"no-referrer","x-frame-options":"DENY","cache-control":"no-store","content-security-policy":"default-src 'none'; style-src 'self'; script-src 'self'; connect-src 'self'; media-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"};
const options = (headers={}) => ({...defaults,...headers});
const respond = (body,status=200,headers={}) => new Response(body,{status,headers:options(headers)});
const json = (value,status=200) => respond(JSON.stringify(value),status,{"content-type":"application/json; charset=utf-8"});
const extension = name => name.includes(".") ? name.split(".").pop().toLowerCase() : "";
const isOwner = (r,e) => {
  const owner = e.PORTFOLIO_OWNER_EMAIL?.trim().toLowerCase();
  return Boolean(owner && r.headers.get("oai-authenticated-user-id") && r.headers.get("oai-authenticated-user-email")?.trim().toLowerCase() === owner);
};
const sameOrigin = (r,u) => r.headers.get("origin") === u.origin &&
  (!r.headers.has("sec-fetch-site") || r.headers.get("sec-fetch-site") === "same-origin");
const signIn = "/signin-with-chatgpt?return_to=%2Fadmin";
function doc(title,body,admin=false,lang="en",localizedNav=""){
  if(lang!=="en") return '<!doctype html><html class="portfolio-page" lang="'+lang+'" dir="'+(lang==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Bibliothèque universitaire de droit"><title>'+safe(title)+'</title><link rel="stylesheet" href="/portfolio.css"><script src="/previews.js" defer></script></head><body><main class="shell academic" id="main">'+localizedNav+body+'</main></body></html>';
  return "<!doctype html><html class=\"admin-page\" lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"description\" content=\"Selected work and downloadable files.\"><title>"+safe(title)+"</title><link rel=\"stylesheet\" href=\"/portfolio.css\">"+(admin?"<script src=\"/admin.js\" defer></script>":"")+"</head><body><a class=\"skip\" href=\"#main\">Skip to content</a><header class=\"shell bar\"><a class=\"brand\" href=\"/\"><span class=\"mark\" aria-hidden=\"true\">§</span> Campus juridique</a><nav aria-label=\"Main navigation\"><a href=\"/#downloads\">Student library</a>"+(admin?"<a href=\"/admin\" aria-current=\"page\">Admin</a>":"")+"</nav></header><main class=\"shell\" id=\"main\">"+body+"</main><footer class=\"shell footer\"><span>Campus juridique · Portfolio</span><a href=\""+(admin?"/signout-with-chatgpt?return_to=%2F":"/admin")+"\">"+(admin?"Sign out":"Admin sign-in")+"</a></footer></body></html>";
}
const html = (title,body,admin=false,status=200) => respond(doc(title,body,admin),status,{"content-type":"text/html; charset=utf-8"});
const translations = {
  fr:{brand:"Campus juridique",tag:"Enseignement du droit",browse:"Consulter la bibliothèque",teaching:"Enseignement",library:"Bibliothèque",section:"Matières et supports",resources:"Bibliothèque de droit",desc:"Consultez les documents, écoutez les enregistrements ou téléchargez les fichiers originaux.",courses:"Cours et chapitres",practice:"Travaux dirigés",exams:"Examens et corrigés",empty:"Aucune ressource publiée",download:"Télécharger",admin:"Administration",skip:"Aller au contenu",home:"Accueil"},
  ar:{brand:"فضاء القانون",tag:"تدريس القانون",browse:"تصفّح المكتبة",teaching:"التدريس",library:"المكتبة",section:"المواد والدروس",resources:"مكتبة القانون",desc:"تصفّح الوثائق واستمع إلى التسجيلات أو نزّل الملفات الأصلية.",courses:"المحاضرات والفصول",practice:"الأعمال الموجّهة",exams:"الامتحانات والتصحيحات",empty:"لا توجد موارد منشورة بعد",download:"تنزيل",admin:"الإدارة",skip:"الانتقال إلى المحتوى",home:"الرئيسية"}
};
const libraryText = {
  fr:{search:"Rechercher",placeholder:"Titre, nom du fichier ou mot-clé",type:"Format",all:"Tout",docs:"Documents",audio:"Audio",video:"Vidéo",other:"Autres",sort:"Trier par",newest:"Les plus récents",title:"Titre (A à Z)",apply:"Appliquer",clear:"Effacer les filtres",matches:n=>n===1?"1 ressource":n+" ressources",none:"Aucun résultat",retry:"Essayez un autre mot-clé ou effacez les filtres.",listen:"Écouter",watch:"Regarder",file:"Fichier",downloadFor:"Télécharger",playFor:"Lire"},
  ar:{search:"بحث",placeholder:"العنوان أو اسم الملف أو كلمة مفتاحية",type:"الصيغة",all:"الكل",docs:"وثائق",audio:"صوت",video:"فيديو",other:"أخرى",sort:"الترتيب",newest:"الأحدث أولًا",title:"حسب العنوان",apply:"تطبيق",clear:"مسح عوامل التصفية",matches:n=>"عدد الموارد: "+new Intl.NumberFormat("ar",{numberingSystem:"latn"}).format(n),none:"لا توجد نتائج",retry:"جرّب كلمة أخرى أو امسح عوامل التصفية.",listen:"استماع",watch:"مشاهدة",file:"ملف",downloadFor:"تنزيل",playFor:"تشغيل"}
};
const documentTypes = new Set(["pdf","doc","docx","ppt","pptx","xls","xlsx","odt","ods","odp","txt","md","rtf","csv","epub"]);
const kindFor = ext => media[ext]?.split("/")[0] || (documentTypes.has(ext) ? "docs" : "other");
const fold = value => String(value).normalize("NFKD").replace(/\p{M}/gu,"").replace(/\u0640/g,"").toLowerCase();
const icon = {
  file:'<path d="M7 3h7l4 4v14H7zM14 3v5h4M10 12h5M10 16h5"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  play:'<path d="m9 5 11 7-11 7z"/>',
  audio:'<path d="M9 18V6l10-2v12M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm10-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>'
};
const draw = key => '<svg class="resource-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon[key]+'</svg>';
function resourceCard(f,t,l,dateFormat,lang){
  const ext=extension(f.name), kind=kindFor(ext), url="/files/"+safe(f.id), title=safe(f.title), a11yTitle=safe(f.title.replace(/[\u202a-\u202e\u2066-\u2069]/g,"")), dt=new Date(f.date);
  const date=Number.isFinite(dt.valueOf())?'<time datetime="'+dt.toISOString()+'">'+dateFormat.format(dt)+'</time>':'';
  const tag=kind==="audio"||kind==="video"?kind:null;
  return '<article class="resource-card"><div class="resource-info"><span class="resource-symbol" data-kind="'+kind+'">'+draw(tag==="audio"?"audio":tag==="video"?"play":"file")+'</span><div class="resource-copy"><h3><bdi>'+title+'</bdi></h3><div class="resource-meta"><bdi class="resource-type">'+safe(ext.slice(0,12).toUpperCase()||t.file)+'</bdi><bdi>'+size(f.size)+'</bdi>'+date+(f.course?'<bdi>'+safe(f.course)+'</bdi>':'')+'</div>'+(f.description?'<p dir="auto">'+safe(f.description)+'</p>':'')+(f.name!==f.title?'<p class="resource-filename"><bdi>'+safe(f.name)+'</bdi></p>':'')+'</div></div><div class="resource-actions"><a class="resource-download" href="'+url+'" download aria-label="'+t.downloadFor+': '+a11yTitle+'">'+draw("download")+'<span>'+l.download+'</span></a></div>'+(tag?'<details class="resource-player"><summary aria-label="'+t.playFor+': '+a11yTitle+'">'+draw("play")+'<span>'+(tag==="audio"?t.listen:t.watch)+'</span></summary><'+tag+' controls preload="none" '+(tag==="video"?'playsinline ':'')+'aria-label="'+a11yTitle+'" src="'+url+'?play=1"></'+tag+'></details>':(previewMime[ext]||isOffice(ext))?documentPreview(url,a11yTitle,lang,ext):'')+'</article>';
}
const previewText = {
  fr:{open:"Aperçu",frame:"Aperçu du document",separate:"Ouvrir dans un nouvel onglet"},
  ar:{open:"معاينة",frame:"معاينة المستند",separate:"فتح في علامة تبويب جديدة"}
};
function documentPreview(url,title,lang,ext){
  const p=previewText[lang], src=url+"?preview=1";
  if(isOffice(ext)){
    const notice=lang==="ar"?"قد يختلف التنسيق عن النسخة الأصلية.":"La mise en page peut différer du fichier original.";
    return '<details class="resource-player resource-preview" name="document-preview"><summary>'+draw("file")+'<span>'+p.open+'</span><span class="preview-sr">: '+title+'</span></summary><div class="preview-panel"><p class="preview-format-note">'+notice+'</p><template><iframe sandbox="allow-scripts allow-same-origin" title="'+p.frame+': '+title+'" src="/office-viewer?type='+ext+'&amp;lang='+lang+'&amp;id='+url.slice(7)+'"></iframe></template></div></details>';
  }
  return '<details class="resource-player resource-preview" name="document-preview"><summary>'+draw("file")+'<span>'+p.open+'</span><span class="preview-sr">: '+title+'</span></summary><div class="preview-panel"><a class="preview-external" href="'+src+'" target="_blank" rel="noopener">'+p.separate+'</a><template><iframe title="'+p.frame+': '+title+'" src="'+src+'"></iframe></template></div></details>';
}
function library(items,u,lang,l){
  const t=libraryText[lang], kinds=["all","docs","audio","video","other"], sorts=["newest","title"];
  const query=(u.searchParams.get("q")||"").trim().slice(0,120), type=kinds.includes(u.searchParams.get("type"))?u.searchParams.get("type"):"all", order=sorts.includes(u.searchParams.get("sort"))?u.searchParams.get("sort"):"newest";
  const words=fold(query).split(/\s+/).filter(Boolean);
  const matches=items.filter(f=>{
    const searchable=fold([f.title,f.name,f.description,f.course].join(" "));
    return words.every(word=>searchable.includes(word));
  });
  const counts={all:matches.length,docs:0,audio:0,video:0,other:0};
  for(const file of matches)counts[kindFor(extension(file.name))]++;
  const selection=type==="all"?matches:matches.filter(file=>kindFor(extension(file.name))===type);
  if(order==="title"){
    const collator=new Intl.Collator(lang,{sensitivity:"base",numeric:true});
    selection.sort((a,b)=>collator.compare(a.title,b.title));
  }
  const filtered=Boolean(query||type!=="all"), reset="/?lang="+lang+"#downloads";
  const opt=(values,selected)=>values.map(k=>'<option value="'+k+'"'+(k===selected?' selected':'')+'>'+t[k]+'</option>').join("");
  const dateFormat=new Intl.DateTimeFormat(lang,{dateStyle:"medium",timeZone:"UTC",numberingSystem:"latn"});
  const number=new Intl.NumberFormat(lang,{numberingSystem:"latn"});
  const formatTabs='<nav class="format-tabs" aria-label="'+t.type+'">'+kinds.map(k=>{
    const params=new URLSearchParams({lang,...(query?{q:query}:{}),...(k!=="all"?{type:k}:{}),...(order!=="newest"?{sort:order}:{})});
    const amount=counts[k];
    return '<a data-format="'+k+'" href="/?'+safe(params.toString())+'#downloads"'+(k===type?' aria-current="page"':'')+'>'+t[k]+'<span aria-hidden="true">'+number.format(amount)+'</span></a>';
  }).join("")+'</nav>';
  const controls='<form class="resource-controls" method="get" action="/#downloads" role="search" aria-label="'+l.resources+'"><input name="lang" type="hidden" value="'+lang+'"><label class="resource-search"><span>'+t.search+'</span><span class="resource-input">'+draw("search")+'<input name="q" type="search" dir="auto" value="'+safe(query)+'" maxlength="120" placeholder="'+t.placeholder+'"><kbd class="search-key" dir="ltr" aria-hidden="true" hidden>Alt /</kbd></span></label><input name="type" type="hidden" value="'+type+'"><label><span>'+t.sort+'</span><select name="sort">'+opt(sorts,order)+'</select></label><button type="submit" class="resource-apply">'+t.apply+'</button></form>';
  const list=selection.length?'<div class="resource-list">'+selection.map(f=>resourceCard(f,t,l,dateFormat,lang)).join("")+'</div>':'<div class="resource-empty">'+draw(filtered?"search":"file")+'<div><strong>'+safe(filtered?t.none:l.empty)+'</strong>'+(filtered?'<p>'+safe(t.retry)+'</p>':'')+'</div></div>';
  const failure=lang==="ar"?"تعذّر تحديث النتائج. اضغط على تطبيق للمحاولة مجددًا.":"Actualisation impossible. Sélectionnez Appliquer pour réessayer.";
  const loading=lang==="ar"?"جارٍ تحديث النتائج…":"Actualisation des résultats…";
  return '<section class="section library" id="downloads" aria-labelledby="library-title" data-load-error="'+failure+'" data-loading="'+loading+'"><header class="resource-heading"><div class="resource-intro"><h2 id="library-title">'+l.resources+'</h2><p>'+l.desc+'</p></div></header>'+controls+formatTabs+'<p class="library-feedback" role="status" aria-atomic="true" hidden></p><div class="resource-results"><p role="status" aria-atomic="true">'+t.matches(selection.length)+'</p><a data-clear-filters href="'+reset+'"'+((filtered||order!=="newest")?'':' hidden')+'>'+t.clear+'</a></div><div class="resource-content" aria-busy="false">'+list+'</div></section>';
}
function parsedRange(header,n){
  const m=/^bytes=(\d*)-(\d*)$/.exec(header);
  if (!m || !(m[1] || m[2]) || n===0) return null;
  if (!m[1]) {
    const len=Number(m[2]); if(!Number.isSafeInteger(len)||len<1) return null;
    return {offset:Math.max(0,n-len),end:n-1};
  }
  const offset=Number(m[1]), end=m[2]?Number(m[2]):n-1;
  if(!Number.isSafeInteger(offset)||!Number.isSafeInteger(end)||offset>=n||end<offset) return null;
  return {offset,end:Math.min(n-1,end)};
}
async function download(r,u,bucket,entry,forceAttachment=false){
  const key=entry.object_key, info=await bucket.head(key);
  if(!info) return respond("File not found.",404);
  const name=entry.name||"download";
  const ext=extension(name), requestedPreview=!forceAttachment&&u.searchParams.get("preview")==="1";
  const preview=requestedPreview && previewMime[ext];
  if(requestedPreview && !preview) return respond("Preview not available for this file type.",415,{"content-type":"text/plain; charset=utf-8"});
  const inline=preview || (!forceAttachment && u.searchParams.get("play")==="1" && media[ext]);
  const etag=info.httpEtag;
  const heads={"content-type":inline||"application/octet-stream","content-disposition":(inline?"inline":"attachment")+'; filename="'+ascii(name)+'"; filename*=UTF-8\'\''+encode(name),"accept-ranges":"bytes","content-length":String(info.size),etag,"cache-control":"private, no-cache"};
  if(preview){
    heads["x-frame-options"]="SAMEORIGIN";
    heads["content-security-policy"]="default-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'";
  }
  const range=r.headers.get("range"), ifRange=r.headers.get("if-range");
  let partial;
  if(range && (!ifRange||ifRange===etag)){
    partial=parsedRange(range,info.size);
    if(!partial) return respond(null,416,{"content-range":"bytes */"+info.size,"accept-ranges":"bytes"});
    heads["content-range"]="bytes "+partial.offset+"-"+partial.end+"/"+info.size;
    heads["content-length"]=String(partial.end-partial.offset+1);
  }
  if(r.method==="HEAD") return respond(null,partial?206:200,heads);
  const obj=await bucket.get(key,partial?{range:{offset:partial.offset,length:partial.end-partial.offset+1}}:undefined);
  return obj?respond(obj.body,partial?206:200,heads):respond("File not found.",404);
}
async function handle(r,u,e){
  const path=u.pathname,b=e.BUCKET,db=e.DB;
  if(path==="/portfolio.css" || path==="/admin.js" || path==="/previews.js") {
    if(r.method!=="GET" && r.method!=="HEAD") return respond(null,405);
    return respond(r.method==="HEAD"?null:path.endsWith(".css")?style:path==="/previews.js"?previewClient:client,200,{"content-type":path.endsWith(".css")?"text/css; charset=utf-8":"text/javascript; charset=utf-8"});
  }
  if(path==="/office-viewer")return officePage(r,u);
  if(path==="/admin" || path.startsWith("/admin/files/")){
    if(r.method!=="GET"&&r.method!=="HEAD") return respond("Method not allowed.",405,{allow:"GET, HEAD"});
    if(!r.headers.get("oai-authenticated-user-id")) return respond(null,302,{location:signIn});
    if(!isOwner(r,e)) return html("Admin sign-in required",'<section class="panel"><h1>Owner access only</h1><p>Sign in with the ChatGPT account that owns this portfolio.</p><a class="button" href="/signout-with-chatgpt?return_to=%2Fadmin">Switch account</a></section>',false,403);
    if(!b||!db)return html("Admin | Campus juridique",adminHome([],[],false),true,503);
    if(path==="/admin"){
      const [current,notes]=await Promise.all([listResources(db,b,{admin:true}),announcements(db,true)]);
      return html("Admin | Campus juridique",adminHome(current,notes,true),true);
    }
    const [, , , id, part, num, extra]=path.split("/");
    if(!IDENT.test(id||"")||extra!==undefined)return respond("File not found.",404);
    if(part==="revisions"&&/^\d{1,12}$/.test(num||"")){
      const f=await getRevision(db,id,Number(num));
      return f?download(r,u,b,f,true):respond("Version not found.",404);
    }
    if(part!==undefined)return respond("File not found.",404);
    const f=await getResource(db,b,id);
    if(!f)return respond("File not found.",404);
    if(r.method==="HEAD")return respond(null,200);
    return html("Manage resource | Campus juridique",adminResource(f,await listRevisions(db,id)),true);
  }
  if(path.startsWith("/api/")){
    if(!isOwner(r,e)) return json({error:"Owner sign-in required."},403);
    if(!sameOrigin(r,u)) return json({error:"This request must come from the admin page."},403);
    if(!b||!db) return json({error:"Library storage is unavailable."},503);
    if(r.method!=="POST"&&r.method!=="DELETE") return json({error:"Method not allowed."},405);
    if(path==="/api/library/import"&&r.method==="POST")return json({ok:true,imported:await importLegacy(db,b)});
    if(path==="/api/files"&&r.method==="POST"){
      const {form,file,name}=await uploadForm(r), supplied=form.get("uploadId");
      if(supplied!==null && !IDENT.test(String(supplied)))return json({error:"Invalid upload reference."},400);
      const id=supplied||crypto.randomUUID();
      const result=await publishResource(db,b,id,file,{name,title:bounded(form.get("title"),100)||name,description:bounded(form.get("description"),400),course:bounded(form.get("course"),100)});
      return json({ok:true,id,url:"/files/"+id},result.created?201:200);
    }
    const [, , group, id, action, extra]=path.split("/");
    if(!IDENT.test(id||"")||extra!==undefined)return json({error:"Item not found."},404);
    if(group==="announcements"&&action===undefined&&r.method==="POST"){
      const f=await fieldForm(r);
      const data={titleFr:bounded(f.get("titleFr"),140),bodyFr:bounded(f.get("bodyFr"),2500),titleAr:bounded(f.get("titleAr"),140),bodyAr:bounded(f.get("bodyAr"),2500),status:f.get("status")};
      if(!data.titleFr||!data.bodyFr||Boolean(data.titleAr)!==Boolean(data.bodyAr)||!["published","unpublished"].includes(data.status))return json({error:"Add the French title and text. If using Arabic, fill in both Arabic fields."},400);
      await saveAnnouncement(db,id,data);
      return json({ok:true});
    }
    if(group!=="files")return json({error:"Item not found."},404);
    let change;
    if(r.method==="DELETE"&&action===undefined){
      const old=await getResource(db,b,id);
      if(!old)return json({error:"File not found."},404);
      change={version:old.version,status:"unpublished"};
    }else if(r.method==="POST"&&action==="replace"){
      const {form,file,name}=await uploadForm(r);
      change={version:versionOf(form),file,name};
    }else if(r.method==="POST"&&(action==="edit"||action==="visibility")){
      const f=await fieldForm(r), version=versionOf(f);
      if(action==="edit"){
        const title=bounded(f.get("title"),100);
        if(!title)return json({error:"Add a title."},400);
        change={version,title,description:bounded(f.get("description"),400),course:bounded(f.get("course"),100)};
      }else{
        const status=f.get("status");
        if(!["published","unpublished"].includes(status))return json({error:"Invalid visibility."},400);
        change={version,status};
      }
    }else return json({error:"Item not found."},404);
    const status=await updateResource(db,b,id,change);
    if(status===409)return json({error:"Someone changed this file. Reload before saving again."},409);
    if(status===404)return json({error:"File not found."},404);
    return json({ok:true});
  }
  if(path.startsWith("/files/")){
    if(r.method!=="GET"&&r.method!=="HEAD") return respond("Method not allowed.",405,{allow:"GET, HEAD"});
    const id=path.slice(7);
    if(!IDENT.test(id)) return respond("File not found.",404);
    if(!b) return respond("File storage is unavailable.",503);
    const entry=await getResource(db,b,id);
    return entry?.status==="published"?download(r,u,b,entry):respond("File not found.",404);
  }
  if(r.method!=="GET"&&r.method!=="HEAD") return respond("Method not allowed.",405,{allow:"GET, HEAD"});
  if(r.method==="HEAD") return respond(null,200,{"content-type":"text/html; charset=utf-8"});
  const lang=u.searchParams.get("lang")==="ar"?"ar":"fr", l=translations[lang];
  if(u.searchParams.get("view")==="library"){
    return respond(library(await listResources(db,b),u,lang,l),200,{"content-type":"text/html; charset=utf-8","content-language":lang});
  }
  const [published,notes]=await Promise.all([listResources(db,b),announcements(db)]);
  const ar=lang==="ar";
  const ui=ar?{figure:"ميزان العدالة",reviews:["محاضرات ووثائق مرجعية","تمارين وحالات تطبيقية","نماذج ومواد للمراجعة"],top:"العودة إلى الأعلى"}:{figure:"La balance de la justice",reviews:["Cours magistraux et documents de référence","Exercices et cas pratiques","Sujets et supports de révision"],top:"Retour en haut"};
  const pageNav=ar?"أقسام الموقع":"Sections du portfolio";
  const nav='<a class="skip" href="#content">'+l.skip+'</a><header class="bar sitebar"><a class="brand" href="/?lang='+lang+'"><span class="mark" aria-hidden="true">§</span><span>'+l.brand+'</span></a><nav class="portfolio-nav" aria-label="'+pageNav+'"><a href="#content">'+l.home+'</a><a href="#downloads">'+l.library+'</a><a href="#work">'+l.teaching+'</a></nav><div class="languages" aria-label="Français / العربية"><a href="/?lang=fr" lang="fr" dir="ltr" '+(lang==="fr"?'aria-current="page"':'')+'>FR</a><a href="/?lang=ar" lang="ar" dir="rtl" '+(lang==="ar"?'aria-current="page"':'')+'>ع</a></div></header>';
  const affiliation=lang==="ar"?"أستاذ باحث بكلية العلوم القانونية والاقتصادية والاجتماعية بمكناس":"Enseignant-chercheur à la Faculté des sciences juridiques, économiques et sociales de Meknès";
  const graphic='<figure class="visual law-visual"><span class="law-plate" aria-hidden="true"><img class="law-art" src="/scales-cinematic.webp" width="1440" height="960" alt="" fetchpriority="high"></span><figcaption class="preview-sr">'+ui.figure+'</figcaption></figure>';
  const teaching='<section class="section teaching" id="work" aria-labelledby="work-heading"><header><h2 id="work-heading">'+l.section+'</h2></header><ul class="topics">'+[l.courses,l.practice,l.exams].map((name,i)=>'<li><span class="topic-icon">'+draw(["file","search","download"][i])+'</span><div><h3>'+name+'</h3><p>'+ui.reviews[i]+'</p></div></li>').join("")+'</ul></section>';
  const dockText=ar?{
    heading:"استكشف موارد التدريس", documents:"وثائق", media:"مواد صوتية ومرئية",
    docsHint:"ملفات PDF وعروض تقديمية ومستندات", teachingHint:"دروس وأعمال موجّهة وامتحانات",
    audio:"الصوتيات", video:"الفيديو", all:"فتح الوثائق", place:"مكناس، المغرب"
  }:{
    heading:"Explorer les ressources", documents:"Documents", media:"Audio et vidéo",
    docsHint:"PDF, présentations et documents Word", teachingHint:"Cours, travaux dirigés et examens",
    audio:"Audio", video:"Vidéo", all:"Voir les documents", place:"Meknès, Maroc"
  };
  const docCount=new Intl.NumberFormat(lang,{numberingSystem:"latn"}).format(published.filter(file=>kindFor(extension(file.name))==="docs").length);
  const filterURL=key=>"/?lang="+lang+"&amp;type="+key+"#downloads";
  const dock='<section class="workspace-dock" aria-labelledby="workspace-title"><header class="workspace-heading"><h2 id="workspace-title">'+dockText.heading+'</h2></header><div class="workspace-grid">'+
    '<a class="workspace-doc workspace-tile" href="'+filterURL("docs")+'" data-dock-type="docs"><span class="stack-folio" aria-hidden="true"><span><b>PDF</b><b>DOCX</b><b>PPTX</b><i></i><i></i><i></i></span></span><span class="workspace-meta"><span class="workspace-tile-title">'+dockText.documents+' <bdi class="workspace-count">'+docCount+'</bdi></span><span class="workspace-description">'+dockText.docsHint+'</span><span class="workspace-action">'+dockText.all+'</span></span></a>'+
    '<article class="workspace-media workspace-tile"><span class="workspace-icon">'+draw("audio")+'</span><h3>'+dockText.media+'</h3><div class="workspace-actions"><a href="'+filterURL("audio")+'" data-dock-type="audio">'+dockText.audio+'</a><a href="'+filterURL("video")+'" data-dock-type="video">'+dockText.video+'</a></div></article>'+
    '<a class="workspace-teaching workspace-tile" href="#work"><span class="workspace-icon" aria-hidden="true">§</span><span class="workspace-tile-title">'+l.teaching+'</span><span class="workspace-description">'+dockText.teachingHint+'</span></a></div></section>';
  const body='<section class="hero portfolio-window" id="content" aria-labelledby="professor"><div class="window-bar"><span class="window-label"><span aria-hidden="true">§</span>'+l.brand+'</span><span>'+dockText.place+'</span></div><div class="window-stage"><div class="hero-copy"><p class="eyebrow">'+l.tag+'</p><h1 id="professor" class="portfolio-credit"><bdi dir="ltr">DR. Jaafar Mohammed</bdi></h1><p class="portfolio-affiliation">'+affiliation+'</p><a class="button primary" href="#downloads">'+draw("search")+l.browse+'</a></div>'+graphic+'</div></section>'+dock+publicAnnouncements(notes,lang)+library(published,u,lang,l)+teaching+'<footer class="footer"><a class="brand" href="#content">'+l.brand+'</a><div class="foot-links"><a href="#main">'+ui.top+'</a><a href="/admin">'+l.admin+'</a></div></footer>';
  return respond(doc(l.brand,body,false,lang,nav),200,{"content-type":"text/html; charset=utf-8","content-language":lang,"content-security-policy":defaults["content-security-policy"]+"; frame-src 'self'"});
}
export function portfolio(r,e) {
  const u=new URL(r.url);
  const desktopResponse=desktop(r,u);
  if(desktopResponse)return desktopResponse;
  if(!(u.pathname==="/"||u.pathname==="/portfolio.css"||u.pathname==="/admin"||u.pathname.startsWith("/admin/files/")||u.pathname==="/admin.js"||u.pathname==="/office-viewer"||u.pathname==="/previews.js"||u.pathname==="/api/files"||u.pathname.startsWith("/api/files/")||u.pathname.startsWith("/api/announcements/")||u.pathname==="/api/library/import"||u.pathname.startsWith("/files/"))) return null;
  return handle(r,u,e).catch(err=>{
    if(err instanceof FormIssue)return json({error:err.message},err.status);
    console.error("Portfolio request failed",err?.name);
    return u.pathname.startsWith("/api/")?json({error:"Something went wrong. Try again."},500):respond("Something went wrong. Try again.",500);
  });
}
