import { renderAsync as renderWord } from 'docx-preview';
import { loadPresentation, getSlides } from '@office-kit/pptx';
import { renderSlideToSvg } from '@office-kit/pptx-preview';
import { checkOfficeArchive } from './office-archive.mjs';

const ar = document.documentElement.lang === 'ar';
const t = ar
  ? {error:'تعذّرت معاينة هذا الملف. نزّل النسخة الأصلية لفتحه.', previous:'السابق',next:'التالي',slide:'الشريحة'}
  : {error:'Impossible d’afficher cet aperçu. Téléchargez le fichier original pour l’ouvrir.',previous:'Précédente',next:'Suivante',slide:'Diapositive'};
const num = new Intl.NumberFormat(ar ? 'ar' : 'fr');
const status = document.querySelector('#office-status');
const surface = document.querySelector('#office-content');
function fail(){
  status.hidden=false;
  status.textContent=t.error;
  surface.replaceChildren();
}
function button(label){
  const b=document.createElement('button');
  b.type='button';
  b.textContent=label;
  return b;
}
async function present(bytes){
  const deck=await loadPresentation(new Uint8Array(bytes));
  const slides=getSlides(deck);
  if(!slides.length || slides.length>300) throw new Error('Unsupported slide count');
  const nav=document.createElement('nav');
  nav.setAttribute('aria-label',t.slide);
  const prev=button(t.previous), next=button(t.next), counter=document.createElement('span'), image=new Image();
  let i=0;
  let currentUrl;
  image.className='office-slide';
  counter.setAttribute('aria-live','polite');
  function show(){
    const svg=renderSlideToSvg(deck,slides[i]);
    if(typeof svg!=='string' || !svg.startsWith('<svg')) throw new Error('Unsupported slide');
    if(currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
    image.src=currentUrl;
    image.alt=t.slide+' '+num.format(i+1);
    counter.textContent=t.slide+' '+num.format(i+1)+' / '+num.format(slides.length);
    prev.disabled=i===0;
    next.disabled=i===slides.length-1;
  }
  prev.addEventListener('click',()=>{if(i>0){i--;try{show();}catch{fail();}}});
  next.addEventListener('click',()=>{if(i+1<slides.length){i++;try{show();}catch{fail();}}});
  image.addEventListener('error',fail);
  nav.append(prev,counter,next);
  surface.append(nav,image);
  show();
}
async function load(){
  try{
    const {officeType:kind,officeId:id}=document.body.dataset;
    const r=await fetch('/files/'+id,{credentials:'same-origin',signal:AbortSignal.timeout(12000)});
    if(!r.ok) throw new Error('Unavailable');
    const bytes=await r.arrayBuffer();
    checkOfficeArchive(bytes);
    if(kind==='docx'){
      surface.className='office-word';
      await renderWord(bytes,surface,undefined,{ignoreWidth:false,ignoreHeight:true,ignoreFonts:true,renderAltChunks:false,renderComments:false,renderChanges:false,renderFootnotes:true,renderEndnotes:true,useBase64URL:true});
      for(const anchor of surface.querySelectorAll('a[href]')) anchor.removeAttribute('href');
    }else if(kind==='pptx'){
      await present(bytes);
    }else throw new Error('Unsupported format');
    status.hidden=true;
  }catch{fail();}
}
void load();
