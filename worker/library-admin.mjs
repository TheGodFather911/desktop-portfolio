const escape=(v="")=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const input=(name,label,value="",max=100,required=false)=>'<label>'+label+'<input name="'+name+'" maxlength="'+max+'" value="'+escape(value)+'"'+(required?' required':'')+'></label>';
const area=(name,label,value="",max=400,required=false)=>'<label>'+label+'<textarea name="'+name+'" maxlength="'+max+'" rows="3"'+(required?' required':'')+'>'+escape(value)+'</textarea></label>';
const hidden=(name,v)=>'<input type="hidden" name="'+name+'" value="'+escape(v)+'">';
const status='<p class="admin-status" role="status"></p>';
const submit=(title,emphasis="primary")=>'<button type="submit" class="button '+emphasis+'">'+title+'</button>';
const workspace=(items,body)=>'<div class="admin-layout"><nav aria-label="Workspace sections" class="admin-side">'+items.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join("")+'</nav><div class="admin-content">'+body+'</div></div>';
const overview=(rows,ann)=>'<dl class="admin-overview" aria-label="Workspace overview">'+[
  ["Published resources",rows.filter(r=>r.status==="published").length],
  ["Hidden resources",rows.filter(r=>r.status!=="published").length],
  ["Published announcements",ann.filter(a=>a.status==="published").length]
].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join("")+'</dl>';
function details(f){
  const id=escape(f.id), state=f.status==="published"?"Published":"Unpublished";
  return '<article class="file"><div><p class="eyebrow status-label" data-state="'+f.status+'">'+state+'</p><h3><bdi>'+escape(f.title)+'</bdi></h3><p><bdi>'+escape(f.name)+'</bdi></p>'+(f.course?'<p>'+escape(f.course)+'</p>':'')+'</div><div class="actions"><a class="button" href="/admin/files/'+id+'">Manage resource</a>'+(f.status==="published"?'<a href="/files/'+id+'" download>Download</a>':'')+'</div></article>';
}
function annForm(a={}){
  const id=a.id||crypto.randomUUID(), published=a.status!=="unpublished";
  return '<form data-admin-action="/api/announcements/'+escape(id)+'" data-next="/admin#announcements">'
    +input("titleFr","French title",a.title_fr||"",140,true)+area("bodyFr","French announcement",a.body_fr||"",2500,true)
    +input("titleAr","Arabic title (optional)",a.title_ar||"",140)+area("bodyAr","Arabic announcement (optional)",a.body_ar||"",2500)
    +'<label>Visibility<select name="status"><option value="published"'+(published?' selected':'')+'>Published</option><option value="unpublished"'+(!published?' selected':'')+'>Hidden</option></select></label>'+submit("Save announcement")+status+'</form>';
}
export function adminHome(rows,ann,ready){
  if(!ready)return '<section class="panel"><h1>Manage resources</h1><p>Storage is unavailable. Nothing was changed.</p></section>';
  const list=rows.length?'<div class="files">'+rows.map(details).join("")+'</div>':'<p>No files yet.</p>';
  const sortNotes=ann.map(a=>'<details class="admin-announcement"><summary><bdi>'+escape(a.title_fr)+'</bdi> ('+(a.status==="published"?"published":"hidden")+')</summary>'+annForm(a)+'</details>').join("");
  const intro='<section class="section intro-admin"><p class="eyebrow">Owner workspace</p><h1>Manage resources</h1><p>Upload course material, manage access, and publish announcements.</p></section>';
  const body=
    '<section class="panel" id="publish" aria-labelledby="publish-heading"><h2 id="publish-heading">Publish a file</h2><p>Up to 25 MB per file.</p><form data-admin-action="/api/files" data-multipart data-next="/admin#resources">'+hidden("uploadId",crypto.randomUUID())+'<label>Original file<input name="file" type="file" required></label>'
    +input("title","Display title (optional)")+input("course","Course or group (optional)")+area("description","Description (optional)")+submit("Upload and publish")+status+'</form></section>'
    +'<section class="catalog-panel" id="resources"><h2>Resources</h2>'+list+'<form data-admin-action="/api/library/import" data-next="/admin#resources"><p>Bring older uploads into the catalog without moving their files.</p>'+submit("Sync older uploads","secondary")+status+'</form></section>'
    +'<section class="panel" id="announcements"><h2>Announcements</h2><p>French is required. Add Arabic text to show that version on the Arabic homepage.</p><details class="admin-announcement"><summary>New announcement</summary>'+annForm()+'</details>'+sortNotes+'</section>';
  return intro+overview(rows,ann)+workspace([['publish','Upload a file'],['resources','Resources'],['announcements','Announcements']],body);
}
export function adminResource(f,versions){
  const id=escape(f.id), current=f.status==="published";
  const forms='<form data-admin-action="/api/files/'+id+'/edit" data-next="/admin/files/'+id+'">'+hidden("version",f.version)+input("title","Display title",f.title,100,true)+input("course","Course or group",f.course)+area("description","Description",f.description)+submit("Save details")+status+'</form>';
  const replacement='<form data-admin-action="/api/files/'+id+'/replace" data-multipart data-next="/admin/files/'+id+'">'+hidden("version",f.version)+'<label>Replacement file<input name="file" type="file" required></label>'+submit("Replace file")+status+'</form>';
  const visibility='<form data-admin-action="/api/files/'+id+'/visibility" data-next="/admin/files/'+id+'">'+hidden("version",f.version)+hidden("status",current?"unpublished":"published")+submit(current?"Unpublish resource":"Publish resource",current?"warn":"primary")+status+'</form>';
  const history=versions.length?'<ul>'+versions.map(v=>'<li><a href="/admin/files/'+id+'/revisions/'+v.revision+'" download>Version '+v.revision+': <bdi>'+escape(v.name)+'</bdi></a>'+(v.revision===f.revision?' (current)':'')+'</li>').join("")+'</ul>':'<p>The original will appear here after the first change.</p>';
  const intro='<section class="section intro-admin"><p class="eyebrow">Resource settings</p><h1><bdi>'+escape(f.title)+'</bdi></h1><p>'+(current?"Published":"Unpublished")+' · <bdi>'+escape(f.name)+'</bdi></p>'+(current?'<div class="admin-link-tools"><a href="/files/'+id+'">Download current file</a><button type="button" class="button copy-link" data-copy-link="/files/'+id+'" hidden>Copy link</button><span role="status"></span></div>':'')+'<a class="page-back" href="/admin#resources">Back to resources</a></section>';
  const body='<section class="panel" id="edit"><h2>Edit details</h2>'+forms+'</section><section class="panel" id="replace"><h2>Replace the original</h2><p>The current link stays the same. Previous files stay in version history.</p>'+replacement+'</section><section class="panel" id="visibility"><h2>Visibility</h2><p>Unpublishing hides the resource and disables its student download link without deleting the file.</p>'+visibility+'</section><section class="panel" id="versions"><h2>Version history</h2>'+history+'</section>';
  return intro+workspace([['edit','Edit details'],['replace','Replace file'],['visibility','Visibility'],['versions','Version history']],body);
}
export function publicAnnouncements(rows,lang){
  if(!rows.length)return "";
  const ar=lang==="ar", title=ar?"إعلانات":"Annonces";
  return '<section class="section library academic-announcements" aria-label="'+title+'"><h2>'+title+'</h2>'+rows.map(a=>{
    const rtl=ar&&a.title_ar&&a.body_ar;
    return '<article lang="'+(rtl?"ar":"fr")+'" dir="'+(rtl?"rtl":"ltr")+'"><h3>'+escape(rtl?a.title_ar:a.title_fr)+'</h3><p>'+escape(rtl?a.body_ar:a.body_fr)+'</p></article>';
  }).join("")+'</section>';
}
