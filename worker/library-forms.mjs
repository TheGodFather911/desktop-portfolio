export const MAX_UPLOAD = 25*1024*1024;
const cap = (v,n) => typeof v==="string" ? v.trim().slice(0,n) : "";
export const bounded=cap;
export class FormIssue extends Error {
  constructor(message,status=400){super(message);this.status=status;}
}
async function readBounded(r,max){
  const header=r.headers.get("content-length");
  if(header!==null && (!/^\d+$/.test(header)||Number(header)>max))throw new FormIssue("Request is too large.",413);
  const reader=r.body?.getReader();
  if(!reader)throw new FormIssue("Missing form.");
  const chunks=[];let total=0;
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      total+=value.byteLength;
      if(total>max){await reader.cancel().catch(()=>{});throw new FormIssue("Request is too large.",413);}
      chunks.push(value);
    }
  }finally{reader.releaseLock();}
  return new Blob(chunks);
}
export async function fieldForm(r){
  if(!r.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))throw new FormIssue("Expected form fields.",415);
  return new URLSearchParams(await (await readBounded(r,65536)).text());
}
export async function uploadForm(r){
  const type=r.headers.get("content-type");
  if(!type?.startsWith("multipart/form-data;"))throw new FormIssue("Choose a file first.",415);
  const body=await readBounded(r,MAX_UPLOAD+16384);
  let form;
  try{form=await new Response(body,{headers:{"content-type":type}}).formData();}
  catch{throw new FormIssue("Could not read the upload.");}
  const file=form.get("file");
  if(!(file instanceof File)||!file.size)throw new FormIssue("Choose a non-empty file.");
  if(file.size>MAX_UPLOAD)throw new FormIssue("Choose a file no larger than 25 MB.",413);
  const name=Array.from(file.name.toWellFormed().normalize("NFC").replace(/[\u0000-\u001F\u007F/\\]/g,"_").trim()).slice(0,150).join("")||"download";
  return {form,file,name};
}
export function versionOf(form){
  const raw=form.get("version");
  if(typeof raw!=="string"||!/^\d{1,12}$/.test(raw)||Number(raw)<1)throw new FormIssue("Reload the resource before trying again.");
  return Number(raw);
}
