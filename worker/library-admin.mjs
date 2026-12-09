import {placements,languages,esc as escape} from "./academic-library.mjs";
const input=(name,label,value="",max=100,required=false)=>'<label>'+label+'<input name="'+name+'" maxlength="'+max+'" value="'+escape(value)+'"'+(required?' required':'')+'></label>';
const area=(name,label,value="",max=400,required=false)=>'<label>'+label+'<textarea name="'+name+'" maxlength="'+max+'" rows="3"'+(required?' required':'')+'>'+escape(value)+'</textarea></label>';
const select=(name,label,options,current)=>'<label>'+label+'<select name="'+name+'">'+Object.entries(options).map(([key,title])=>'<option value="'+key+'"'+(current===key?' selected':'')+'>'+title+'</option>').join("")+'</select></label>';
const destination=(f={})=>select("section","Website section",Object.fromEntries(Object.entries(placements).map(([key,value])=>[key,value.admin])),f.section||"courses")+select("audienceLanguage","Show on",languages,f.audience_language||"both");
const siteLinks=(section,lang="both")=>{
  const anchor=placements[section]?.anchor??"actualites";
  return '<span class="admin-site-links">'+["fr","ar"].filter(code=>lang==="both"||code===lang).map(code=>'<a href="/'+code+'#'+anchor+'" target="_blank" rel="noopener noreferrer">'+(code==="fr"?"View French section":"View Arabic section")+'</a>').join(" ")+'</span>';
};
const hidden=(name,v)=>'<input type="hidden" name="'+name+'" value="'+escape(v)+'">';
const status='<p class="admin-status" role="status"></p>';
const submit=(title,emphasis="primary")=>'<button type="submit" class="button '+emphasis+'">'+title+'</button>';
const permanentForm=(path,next,what,note,extra="",pending=false)=>
  '<form class="admin-delete-form" data-admin-action="'+path+'" data-next="'+next+'" data-confirm="'+escape(note)+'">'
  +'<p>'+note+'</p>'+extra+hidden("confirm","permanent")+submit(pending?"Retry permanent deletion":"Delete "+what+" permanently","danger")+status+'</form>';
const deleteAnnouncementForm=a=>permanentForm("/api/announcements/"+escape(a.id)+"/delete","/admin#announcements","announcement",
  "This removes the announcement from the admin and both language views. It can’t be undone.");
const workspace=(items,body)=>'<div class="admin-layout"><nav aria-label="Workspace sections" class="admin-side">'+items.map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join("")+'</nav><div class="admin-content">'+body+'</div></div>';
const overview=(rows,ann)=>'<dl class="admin-overview" aria-label="Workspace overview">'+[
  ["Published resources",rows.filter(r=>r.updated_at&&r.status==="published").length],
  ["Hidden resources",rows.filter(r=>!r.updated_at||r.status!=="published").length],
  ["Published announcements",ann.filter(a=>a.status==="published").length]
].map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join("")+'</dl>';
function details(f){
  const id=escape(f.id), state=!f.updated_at?"Not in website catalog":f.status==="published"?"Published":f.status==="deleting"?"Deletion pending":"Unpublished";
  return '<article class="file"><div><p class="eyebrow status-label" data-state="'+(f.updated_at?f.status:'unpublished')+'">'+state+'</p><h3><bdi>'+escape(f.title)+'</bdi></h3><p><bdi>'+escape(f.name)+'</bdi></p>'+(f.course?'<p>'+escape(f.course)+'</p>':'')+'<p>'+placements[f.section].admin+' · '+languages[f.audience_language]+'</p>'+'</div><div class="actions"><a class="button" href="/admin/files/'+id+'">Manage resource</a>'+(f.updated_at&&f.status==="published"?'<a href="/files/'+id+'" download>Download</a>':'')+'</div></article>';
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
  const sortNotes=ann.map(a=>'<details class="admin-announcement"><summary><bdi>'+escape(a.title_fr)+'</bdi> ('+(a.status==="published"?"published":"hidden")+')</summary>'+annForm(a)+deleteAnnouncementForm(a)+'</details>').join("");
  const intro='<section class="section intro-admin"><p class="eyebrow">Owner workspace</p><h1>Manage resources</h1><p>Publish teaching materials and announcements to the French and Arabic website. Hidden items stay in this workspace.</p></section>';
  const body=
    '<section class="panel" id="publish" aria-labelledby="publish-heading"><h2 id="publish-heading">Publish a file</h2><p>Choose where students will see this file. Up to 25 MB per file.</p><form data-admin-action="/api/files" data-multipart data-next="/admin#resources">'+hidden("uploadId",crypto.randomUUID())+'<label>Original file<input name="file" type="file" required></label>'
    +input("title","Display title (optional)")+input("course","Course or group (optional)")+area("description","Description (optional)")+destination()+select("status","Visibility",{published:"Publish now",unpublished:"Keep hidden"},"published")+submit("Save file")+status+'</form></section>'
    +'<section class="catalog-panel" id="resources"><h2>Resources</h2>'+list+'<form data-admin-action="/api/library/import" data-next="/admin#resources"><p>Restore older uploads to Courses and make them visible in both languages.</p>'+submit("Restore older uploads","secondary")+status+'</form></section>'
    +'<section class="panel" id="announcements"><h2>Announcements</h2><p>Published announcements appear in Actualités. Add Arabic text for the Arabic version; otherwise that page shows the French original.</p>'+siteLinks("news")+'<details class="admin-announcement"><summary>New announcement</summary>'+annForm()+'</details>'+sortNotes+'</section>';
  return intro+overview(rows,ann)+workspace([['publish','Upload a file'],['resources','Resources'],['announcements','Announcements']],body);
}
export function adminResource(f,versions){
  const id=escape(f.id), current=Boolean(f.updated_at&&f.status==="published"), deleting=f.status==="deleting";
  const deletePanel='<section class="panel admin-danger" id="delete"><h2>Permanent deletion</h2>'+
    permanentForm("/api/files/"+id+"/delete","/admin#resources","resource",
      "This removes the resource from both language views and deletes the file and all previous versions. It can’t be undone.",
      hidden("version",f.version),deleting)+'</section>';
  if(deleting)return '<section class="section intro-admin"><p class="eyebrow">Deletion pending</p><h1><bdi>'+escape(f.title)+'</bdi></h1><p>The file is hidden and its download links are disabled. Retry below to finish deleting it.</p><a class="page-back" href="/admin#resources">Back to resources</a></section>'+deletePanel;
  const forms='<form data-admin-action="/api/files/'+id+'/edit" data-next="/admin/files/'+id+'">'+hidden("version",f.version)+input("title","Display title",f.title,100,true)+input("course","Course or group",f.course)+area("description","Description",f.description)+destination(f)+submit("Save details")+status+'</form>';
  const replacement='<form data-admin-action="/api/files/'+id+'/replace" data-multipart data-next="/admin/files/'+id+'">'+hidden("version",f.version)+'<label>Replacement file<input name="file" type="file" required></label>'+submit("Replace file")+status+'</form>';
  const visibility='<form data-admin-action="/api/files/'+id+'/visibility" data-next="/admin/files/'+id+'">'+hidden("version",f.version)+hidden("status",current?"unpublished":"published")+submit(current?"Unpublish resource":"Publish resource",current?"warn":"primary")+status+'</form>';
  const history=versions.length?'<ul>'+versions.map(v=>'<li><a href="/admin/files/'+id+'/revisions/'+v.revision+'" download>Version '+v.revision+': <bdi>'+escape(v.name)+'</bdi></a>'+(v.revision===f.revision?' (current)':'')+'</li>').join("")+'</ul>':'<p>The original will appear here after the first change.</p>';
  const intro='<section class="section intro-admin"><p class="eyebrow">Resource settings</p><h1><bdi>'+escape(f.title)+'</bdi></h1><p>'+(current?"Published":f.updated_at?"Unpublished":"Not in website catalog")+' · <bdi>'+escape(f.name)+'</bdi> · '+placements[f.section].admin+' · '+languages[f.audience_language]+'</p>'+(current?'<div class="admin-link-tools"><a href="/files/'+id+'">Download current file</a><button type="button" class="button copy-link" data-copy-link="/files/'+id+'" hidden>Copy link</button><span role="status"></span></div>'+siteLinks(f.section,f.audience_language):'')+'<a class="page-back" href="/admin#resources">Back to resources</a></section>';
  const body='<section class="panel" id="edit"><h2>Edit details</h2>'+forms+'</section><section class="panel" id="replace"><h2>Replace the original</h2><p>The current link stays the same. Previous files stay in version history.</p>'+replacement+'</section><section class="panel" id="visibility"><h2>Visibility</h2><p>Unpublishing hides the resource and disables its student download link without deleting the file.</p>'+visibility+'</section><section class="panel" id="versions"><h2>Version history</h2>'+history+'</section>'+deletePanel;
  return intro+workspace([['edit','Edit details'],['replace','Replace file'],['visibility','Visibility'],['versions','Version history'],['delete','Permanent deletion']],body);
}