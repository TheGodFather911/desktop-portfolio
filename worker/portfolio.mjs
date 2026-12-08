import { desktop } from "./desktop.mjs";
import { style, client, previewClient } from "./ui.mjs";

import { officePage } from "./office-page.mjs";

import { getResource, importLegacy, listResources, listRevisions, getRevision, publishResource, updateResource, announcements, saveAnnouncement } from "./library-store.mjs";
import { adminHome, adminResource } from "./library-admin.mjs";
import { FormIssue, bounded, fieldForm, uploadForm, versionOf } from "./library-forms.mjs";
const IDENT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const media = Object.assign(Object.create(null), {mp3:"audio/mpeg", m4a:"audio/mp4", wav:"audio/wav", ogg:"audio/ogg", mp4:"video/mp4", webm:"video/webm"});
const previewMime = Object.freeze(Object.assign(Object.create(null), {pdf:"application/pdf",txt:"text/plain; charset=utf-8",md:"text/plain; charset=utf-8",csv:"text/plain; charset=utf-8"}));
const safe = (v="") => String(v).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const encode = s => encodeURIComponent(s).replace(/['()*]/g,c=>"%"+c.charCodeAt(0).toString(16).toUpperCase());
const ascii = s => s.replace(/[^a-zA-Z0-9_. -]/g,"_");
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
function doc(title,body,admin=false){
  return "<!doctype html><html class=\"admin-page\" lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"description\" content=\"Selected work and downloadable files.\"><title>"+safe(title)+"</title><link rel=\"stylesheet\" href=\"/portfolio.css\">"+(admin?"<script src=\"/admin.js\" defer></script>":"")+"</head><body><a class=\"skip\" href=\"#main\">Skip to content</a><header class=\"shell bar\"><a class=\"brand\" href=\"/\"><span class=\"mark\" aria-hidden=\"true\">§</span> Campus juridique</a><nav aria-label=\"Main navigation\"><a href=\"/#work\">Learning portfolio</a>"+(admin?"<a href=\"/admin\" aria-current=\"page\">Admin</a>":"")+"</nav></header><main class=\"shell\" id=\"main\">"+body+"</main><footer class=\"shell footer\"><span>Campus juridique · Portfolio</span><a href=\""+(admin?"/signout-with-chatgpt?return_to=%2F":"/admin")+"\">"+(admin?"Sign out":"Admin sign-in")+"</a></footer></body></html>";
}
const html = (title,body,admin=false,status=200) => respond(doc(title,body,admin),status,{"content-type":"text/html; charset=utf-8"});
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
  return respond("Not found.",404);
}
export function portfolio(r,e) {
  const u=new URL(r.url);
  const desktopResponse=desktop(r,u);
  if(desktopResponse)return desktopResponse;
  if(!(u.pathname==="/portfolio.css"||u.pathname==="/admin"||u.pathname.startsWith("/admin/files/")||u.pathname==="/admin.js"||u.pathname==="/office-viewer"||u.pathname==="/previews.js"||u.pathname==="/api/files"||u.pathname.startsWith("/api/files/")||u.pathname.startsWith("/api/announcements/")||u.pathname==="/api/library/import"||u.pathname.startsWith("/files/"))) return null;
  return handle(r,u,e).catch(err=>{
    if(err instanceof FormIssue)return json({error:err.message},err.status);
    console.error("Portfolio request failed",err?.name);
    return u.pathname.startsWith("/api/")?json({error:"Something went wrong. Try again."},500):respond("Something went wrong. Try again.",500);
  });
}
