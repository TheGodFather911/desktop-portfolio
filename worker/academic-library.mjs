import {content,details} from "./academic-copy.mjs";
import {announcements,publishedResources} from "./library-store.mjs";

export const placements=Object.freeze({
  courses:{admin:"Courses",anchor:"cours",fr:"Supports publiés",ar:"المواد المنشورة"},
  practice:{admin:"Tutorials and exams",anchor:"exercices-examens",fr:"Documents publiés",ar:"الوثائق المنشورة"},
  research:{admin:"Publications",anchor:"publications",fr:"Publications disponibles",ar:"المنشورات المتاحة"}
});
export const languages=Object.freeze({both:"French and Arabic",fr:"French only",ar:"Arabic only"});
export const validPlacement=(section,lang)=>Object.hasOwn(placements,section)&&Object.hasOwn(languages,lang);
export const esc=(value="")=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export async function readAcademicLibrary(env){
  if(!env.DB||!env.BUCKET)return {ready:false};
  const [resources,notes]=await Promise.all([publishedResources(env.DB),announcements(env.DB)]);
  return {ready:true,resources,notes};
}
function resourceCard(f,lang){
  return '<li><h3><bdi>'+esc(f.title)+'</bdi></h3>'
    +(f.course?'<p><bdi>'+esc(f.course)+'</bdi></p>':'')
    +(f.description?'<p class="published-copy"><bdi>'+esc(f.description)+'</bdi></p>':'')
    +'<a class="published-download" href="/files/'+encodeURIComponent(f.id)+'" download aria-label="'
    +(lang==="ar"?"تنزيل ":"Télécharger ")+esc(f.title)+'">'+(lang==="ar"?"تنزيل الملف":"Télécharger le fichier")+'</a></li>';
}
function announcementCard(a,lang){
  const date=new Date(a.updated_at ?? NaN);
  const valid=Number.isFinite(date.getTime());
  const localized=valid?new Intl.DateTimeFormat(lang==='ar'?'ar-MA':'fr-MA',{dateStyle:'long',calendar:'gregory',timeZone:'Africa/Casablanca'}).format(date):'';
  const dateMarkup=valid?'<p class="updated-date" lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'">'+(lang==='ar'?'آخر تحديث':'Mis à jour')+' · <time datetime="'+date.toISOString()+'">'+esc(localized)+'</time></p>':'';
  const arabic=lang==="ar"&&a.title_ar&&a.body_ar;
  return '<li lang="'+(arabic?"ar":"fr")+'" dir="'+(arabic?"rtl":"ltr")+'"><h3>'+esc(arabic?a.title_ar:a.title_fr)+'</h3>'
    +(lang==="ar"&&!arabic?'<p class="published-language" lang="ar" dir="rtl">متاح بالفرنسية</p>':'')
    +dateMarkup+'<p class="published-copy">'+esc(arabic?a.body_ar:a.body_fr)+'</p></li>';
}
export function academicFragment(lang,section,library,empty){
  if(!library?.ready)return library?.ready===false
    ? '<p class="publication-notice">'+(lang==="ar"?"المحتوى غير متاح مؤقتًا.":"Contenu momentanément indisponible.")+'</p>'
    : empty;
  const isNews=section==="news";
  const heading=isNews?(lang==="ar"?"الإعلانات المنشورة":"Annonces publiées"):placements[section][lang];
  const entries=isNews?library.notes:library.resources.filter(f=>f.section===section&&(f.audience_language==="both"||f.audience_language===lang));
  if(!entries.length)return empty;
  return '<section class="published-list" aria-label="'+heading+'"><h2>'+heading+'</h2><ul>'+entries.map(entry=>isNews?announcementCard(entry,lang):resourceCard(entry,lang)).join("")+'</ul></section>';
}

export function academicFragments(library){
  return Object.fromEntries(["fr","ar"].map(lang=>[lang,Object.fromEntries([...Object.keys(placements),"news"].map(section=>{
    const t=content[lang], d=details[lang], title=section==="news"?t.pages.news.empty:t.empty;
    const empty='<aside class="academic-empty"><strong>'+esc(title)+'</strong><p>'+esc(d.emptyDetail[section])+'</p></aside>';
    return [section,academicFragment(lang,section,library,empty)];
  }))]));
}
