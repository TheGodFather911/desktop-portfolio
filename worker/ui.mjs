import { referenceStyle } from "./reference-style.mjs";
import { modernStyle } from "./modern-style.mjs";
import { cinematicStyle } from "./cinematic-style.mjs";
import { editorialStyle } from "./editorial-style.mjs";
import { adminGlass } from "./admin-glass.mjs";
export const style = editorialStyle + cinematicStyle + modernStyle + referenceStyle + adminGlass;
export const client = `
// Cards fade in on scroll and tilt under the pointer. Reduced motion keeps them still.
const still=matchMedia("(prefers-reduced-motion: reduce)");
const cards=Array.from(document.querySelectorAll(".panel,.catalog-panel,.file,.admin-overview>div,.intro-admin"));
if(!still.matches&&("IntersectionObserver" in window)){
  document.documentElement.classList.add("motion");
  const watch=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.classList.add("is-in");
      watch.unobserve(entry.target);
    }
  },{rootMargin:"0px 0px -6% 0px",threshold:.06});
  for(const card of cards){card.classList.add("anim");watch.observe(card);}
}
if(!still.matches&&matchMedia("(hover: hover) and (pointer: fine)").matches){
  const tilt=(card,event)=>{
    const box=card.getBoundingClientRect();
    const x=(event.clientX-box.left)/box.width, y=(event.clientY-box.top)/box.height;
    card.classList.add("is-tilting");
    card.style.setProperty("--ry",((x-.5)*6).toFixed(2)+"deg");
    card.style.setProperty("--rx",((.5-y)*5).toFixed(2)+"deg");
    card.style.setProperty("--mx",(x*100).toFixed(1)+"%");
    card.style.setProperty("--my",(y*100).toFixed(1)+"%");
  };
  const flat=card=>{
    card.classList.remove("is-tilting");
    card.style.setProperty("--rx","0deg");
    card.style.setProperty("--ry","0deg");
  };
  for(const card of cards){
    card.addEventListener("pointermove",event=>tilt(card,event),{passive:true});
    card.addEventListener("pointerleave",()=>flat(card));
    card.addEventListener("pointercancel",()=>flat(card));
  }
}
for (const form of document.querySelectorAll("form[data-admin-action]")) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if(form.dataset.confirm&&!window.confirm(form.dataset.confirm))return;
    const button=form.querySelector('button[type="submit"]'), status=form.querySelector('[role="status"]');
    const fields=new FormData(form), multipart=form.hasAttribute("data-multipart");
    if(multipart){
      const file=fields.get("file");
      if(!file?.size||file.size>25*1024*1024){
        status.setAttribute("data-error","");
        status.textContent="Choose a non-empty file up to 25 MB.";
        return;
      }
    }
    button.disabled=true;
    form.setAttribute("data-saving","");
    status.removeAttribute("data-error");
    status.textContent=multipart?"Uploading…":"Saving…";
    try{
      const body=multipart?fields:new URLSearchParams(fields);
      const res=await fetch(form.dataset.adminAction,{method:"POST",body,credentials:"same-origin"});
      const result=await res.json().catch(()=>({}));
      if(!res.ok)throw new Error(result.error||"Could not save. Try again.");
      status.textContent="Saved.";
      try{if("BroadcastChannel" in window){
        const channel=new BroadcastChannel("portfolio-content");
        channel.postMessage("updated");
        channel.close();
      }}catch{}
      const next=new URL(form.dataset.next,location.href);
      if(next.pathname===location.pathname){
        if(location.hash!==next.hash)location.hash=next.hash;
        location.reload();
      }else location.assign(next.href);
    }catch(error){
      status.setAttribute("data-error","");
      status.textContent=error.message;
      button.disabled=false;
      form.removeAttribute("data-saving");
    }
  });
}
for(const button of document.querySelectorAll("[data-copy-link]")){
  if(!navigator.clipboard?.writeText)continue;
  button.hidden=false;
  button.addEventListener("click",async()=>{
    const status=button.parentElement.querySelector("[role=status]");
    try{await navigator.clipboard.writeText(new URL(button.dataset.copyLink,location.origin).href);status.textContent="Link copied. Site access is unchanged.";}
    catch{status.textContent="Could not copy. You can copy the download address from its context menu.";}
  });
}
`;
export const previewClient = `
// A delegated listener keeps previews working after a result refresh.
function mountPreview(panel){
  const content=panel.querySelector(".preview-panel");
  const template=content.querySelector("template");
  const frame=content.querySelector("iframe");
  if(panel.open&&!frame&&template)content.append(template.content.cloneNode(true));
  if(!panel.open&&frame)frame.remove();
}
document.addEventListener("toggle",event=>{
  if(event.target.matches?.(".resource-preview"))mountPreview(event.target);
},true);
document.querySelectorAll(".resource-preview[open]").forEach(mountPreview);
const library=document.querySelector("#downloads");
if(library&&window.fetch&&window.AbortController&&window.history?.pushState){
  const form=library.querySelector(".resource-controls");
  const query=form.elements.namedItem("q"), type=form.elements.namedItem("type"), sort=form.elements.namedItem("sort");
  const formats=Array.from(library.querySelectorAll("[data-format]"));
  const key=library.querySelector(".search-key");
  if(key&&window.matchMedia?.("(pointer:fine)").matches){
    key.hidden=false;
    query.setAttribute("aria-keyshortcuts","Alt+/");
  }
  document.addEventListener("keydown",ev=>{
    if(key?.hidden!==false||ev.defaultPrevented||ev.isComposing||(ev.key!=="/"&&ev.code!=="Slash")||ev.metaKey||ev.ctrlKey||!ev.altKey)return;
    if(ev.target.closest?.("input,textarea,select,summary,button,a,[contenteditable],[role=textbox]"))return;
    ev.preventDefault();
    query.focus();
  });
  const clear=library.querySelector("[data-clear-filters]");
  const count=library.querySelector(".resource-results [role=status]");
  const feedback=library.querySelector(".library-feedback");
  const content=library.querySelector(".resource-content");
  let request, debounce, composition=false;
  let signature=new URL(location.href).searchParams.toString();
  function target(){
    const url=new URL("/",location.origin);
    url.searchParams.set("lang",form.elements.namedItem("lang").value);
    if(query.value.trim())url.searchParams.set("q",query.value.trim());
    if(type.value!=="all")url.searchParams.set("type",type.value);
    if(sort.value!=="newest")url.searchParams.set("sort",sort.value);
    url.hash="downloads";
    return url;
  }
  function stop(){
    clearTimeout(debounce);
    request?.abort();
    content.setAttribute("aria-busy","false");
    feedback.hidden=true;
  }
  function syncForm(url){
    query.value=(url.searchParams.get("q")||"").slice(0,120);
    const candidate=url.searchParams.get("type");
    type.value=formats.some(link=>link.dataset.format===candidate)?candidate:"all";
    sort.value=url.searchParams.get("sort")==="title"?"title":"newest";
  }
  async function refresh(url,mode){
    stop();
    const token=new AbortController();
    request=token;
    content.setAttribute("aria-busy","true");
    const slow=setTimeout(()=>{
      if(!token.signal.aborted){feedback.textContent=library.dataset.loading;feedback.hidden=false;}
    },450);
    const deadline=setTimeout(()=>token.abort("timeout"),10000);
    try{
      const fragment=new URL(url);
      fragment.searchParams.set("view","library");
      fragment.hash="";
      const res=await fetch(fragment,{credentials:"same-origin",signal:token.signal,redirect:"error"});
      if(!res.ok)throw Error("Unable to refresh");
      const page=new DOMParser().parseFromString(await res.text(),"text/html");
      const next=page.querySelector("#downloads");
      if(token.signal.aborted||request!==token)return;
      if(!next)throw Error("Missing library response");
      const fresh=next.querySelector(".resource-content");
      const active=document.activeElement;
      if(active&&content.contains(active))query.focus({preventScroll:true});
      content.replaceChildren(...Array.from(fresh.childNodes,n=>document.importNode(n,true)));
      content.setAttribute("data-updated","");
      count.textContent=next.querySelector(".resource-results [role=status]").textContent;
      clear.hidden=next.querySelector("[data-clear-filters]").hidden;
      for(const freshLink of next.querySelectorAll("[data-format]")){
        const link=formats.find(a=>a.dataset.format===freshLink.dataset.format);
        if(!link)continue;
        link.href=freshLink.getAttribute("href");
        const current=freshLink.getAttribute("aria-current");
        if(current)link.setAttribute("aria-current",current);
        else link.removeAttribute("aria-current");
        link.querySelector("span").textContent=freshLink.querySelector("span").textContent;
      }
      if(active===clear&&clear.hidden)query.focus({preventScroll:true});
      signature=url.searchParams.toString();
      if(mode==="push"&&url.href!==location.href)history.pushState(null,"",url);
      if(mode==="replace"&&url.href!==location.href)history.replaceState(null,"",url);
      feedback.hidden=true;
      updateNavigation();
    }catch{
      if(request!==token||(token.signal.aborted&&token.signal.reason!=="timeout"))return;
      if(mode==="push"||mode==="pop"){location.assign(url.href);return;}
      feedback.textContent=library.dataset.loadError;
      feedback.hidden=false;
    }finally{
      clearTimeout(slow);
      clearTimeout(deadline);
      if(request===token)content.setAttribute("aria-busy","false");
    }
  }
  function live(){
    stop();
    if(!composition)debounce=setTimeout(()=>refresh(target(),"replace"),280);
  }
  query.addEventListener("compositionstart",()=>{composition=true;stop();});
  query.addEventListener("compositionend",()=>{composition=false;live();});
  query.addEventListener("input",live);
  form.addEventListener("submit",ev=>{ev.preventDefault();refresh(target(),"push");});
  form.addEventListener("change",ev=>{if(ev.target===sort)refresh(target(),"push");});
  library.addEventListener("click",ev=>{
    if(ev.defaultPrevented||ev.button!==0||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    const link=ev.target.closest?.("[data-format],[data-clear-filters]");
    if(!link)return;
    ev.preventDefault();
    if(link===clear)syncForm(new URL(link.href));
    else type.value=link.dataset.format;
    refresh(target(),"push");
  });
  const workspace=document.querySelector(".workspace-dock");
  workspace?.addEventListener("click",ev=>{
    if(ev.defaultPrevented||ev.button!==0||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    const link=ev.target.closest?.("[data-dock-type]");
    if(!link)return;
    ev.preventDefault();
    syncForm(new URL(link.href));
    refresh(target(),"push");
    const heading=library.querySelector("h2");
    if(heading){
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    library.scrollIntoView({block:"start"});
  });
  const nav=Array.from(document.querySelectorAll(".portfolio-nav a"));
  function updateNavigation(){
    const hash=location.hash==="#downloads"||location.hash==="#work"?location.hash:"#content";
    for(const item of nav){
      if(item.getAttribute("href")===hash)item.setAttribute("aria-current","location");
      else item.removeAttribute("aria-current");
    }
  }
  updateNavigation();
  window.addEventListener("hashchange",updateNavigation);
  window.addEventListener("popstate",()=>{
    const url=new URL(location.href);
    if(url.searchParams.toString()===signature)return;
    syncForm(url);
    refresh(url,"pop");
  });
}
`;
