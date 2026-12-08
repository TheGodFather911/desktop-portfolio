export const isOffice = ext=>ext==='docx'||ext==='pptx';

export function officePage(r,u){
  if(r.method!=="GET" && r.method!=="HEAD") return new Response(null,{status:405,headers:{allow:"GET, HEAD"}});
  const kind=u.searchParams.get('type'), id=u.searchParams.get('id')||'';
  if(!isOffice(kind)||!(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/).test(id))return new Response("Unsupported document type",{status:404});
  const ar=u.searchParams.get('lang')==='ar';
  const title=ar?'معاينة المستند':'Aperçu du document';
  const loading=ar?'جارٍ تحميل المستند…':'Chargement du document…';
  const nonce=crypto.randomUUID().replaceAll('-', '');
  const css='*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:#f0f4fa;color:#12243b;font:1rem system-ui,sans-serif}main{max-width:1060px;margin:0 auto;padding:12px}#office-status{padding:1rem}nav{display:flex;align-items:center;justify-content:center;gap:.9rem;padding:0 0 12px}nav button{font:inherit;padding:.55rem .75rem;border:1px solid #8191a6;border-radius:8px;background:white;color:#1e3a5f;cursor:pointer}nav button:disabled{opacity:.55;cursor:default}nav button:focus-visible{outline:2px solid #1c5f9c;outline-offset:2px}.office-slide{display:block;width:100%;height:auto;max-height:calc(100dvh - 76px);object-fit:contain;background:#fff;box-shadow:0 3px 12px #1128402e}.office-word{overflow:auto}.office-word .docx-wrapper{padding:12px!important;min-width:min-content;background:#e5ecf5!important}.office-word .docx-wrapper>section{margin-inline:auto!important}@media(max-width:480px){main{padding:6px}nav{gap:.35rem}nav button{font-size:.85rem}}';
  const html='<!doctype html><html lang="'+(ar?'ar':'fr')+'" dir="'+(ar?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+css+'</style><script nonce="'+nonce+'" src="/office-viewer.js" defer></script></head><body data-office-type="'+kind+'" data-office-id="'+id+'"><main><p id="office-status" role="status">'+loading+'</p><div id="office-content"></div></main></body></html>';
  return new Response(r.method==="HEAD"?null:html,{headers:{
    "content-type":"text/html; charset=utf-8",
    "cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer","x-frame-options":"SAMEORIGIN",
    "content-security-policy":"sandbox allow-scripts allow-same-origin; default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'unsafe-inline'; img-src blob: data:; connect-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'"
  }});
}
