import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolio } from '../worker/portfolio.mjs';
import { sqliteD1, memoryBucket } from './helpers/storage.mjs';

test('owner upload and removal; guest downloads; media ranges; safe rendering', async () => {
  const env = {
    PORTFOLIO_OWNER_EMAIL: 'owner@example.test',
    DB: sqliteD1(),
    BUCKET: memoryBucket()
  };
  const base='https://portfolio.example.test';
  const owner={'oai-authenticated-user-id':'owner','oai-authenticated-user-email':'owner@example.test'};
  const wrong={'oai-authenticated-user-id':'visitor','oai-authenticated-user-email':'viewer@example.test'};
  const call=(route,init={})=>portfolio(new Request(base+route,init),env);
  assert.equal((await call('/admin')).status,302);
  assert.equal((await call('/admin',{headers:wrong})).status,403);
  assert.match(await (await call('/admin',{headers:owner})).text(),/Upload and publish/);
  assert.match(await (await call('/')).text(),/Aucune ressource publiée/);
  const upload=async (headers={})=>{
    const form=new FormData();
    form.set('file',new File(['abcdef'],'demo.mp4'));
    form.set('title','<script>unsafe</script>');
    const multipart=new Response(form);
    const body=await multipart.arrayBuffer();
    return call('/api/files',{method:'POST',body,headers:{'content-type':multipart.headers.get('content-type'),'content-length':String(body.byteLength),...headers}});
  };
  assert.equal((await upload({origin:base})).status,403);
  assert.equal((await upload({...wrong,origin:base})).status,403);
  assert.equal((await upload({...owner,origin:'https://elsewhere.example.test'})).status,403);
  const response=await upload({...owner,origin:base});
  assert.equal(response.status,201);
  const {url,id}=await response.json();
  const home=await (await call('/')).text();
  assert.match(home,/&lt;script&gt;unsafe&lt;\/script&gt;/);
  assert.match(home,/<video /);
  const file=await call(url);
  assert.equal(await file.text(),'abcdef');
  assert.match(file.headers.get('content-disposition'),/^attachment/);
  const media=await call(url+'?play=1',{headers:{range:'bytes=1-3'}});
  assert.equal(media.status,206);
  assert.equal(media.headers.get('content-range'),'bytes 1-3/6');
  assert.equal(media.headers.get('content-type'),'video/mp4');
  assert.equal(await media.text(),'bcd');
  assert.equal((await call(url,{headers:{range:'bytes=9-10'}})).status,416);
  assert.equal((await call(url,{method:'HEAD'})).headers.get('content-length'),'6');
  assert.equal((await call('/api/files/'+id,{method:'DELETE',headers:{...wrong,origin:base}})).status,403);
  assert.equal((await call('/api/files/'+id,{method:'DELETE',headers:{...owner,origin:base}})).status,200);
  assert.equal((await call(url)).status,404);
});

test('academic homepage uses French by default and Arabic right-to-left', async () => {
  const env = { BUCKET: { async list(){ return {objects:[],truncated:false}; } } };
  const fr = await portfolio(new Request('https://example.test/'), env);
  assert.equal(fr.headers.get('content-language'),'fr');
  const french = await fr.text();
  assert.match(french, /lang="fr" dir="ltr"/);
  assert.match(french, /Bibliothèque de droit/);
  assert.match(french, /class="hero portfolio-window"/);
  assert.match(french, /href="\/\?lang=fr&amp;type=docs#downloads" data-dock-type="docs"/);
  assert.doesNotMatch(french, /Un espace universitaire pour retrouver/);
  assert.match(french, /<h1 id="professor" class="portfolio-credit"><bdi dir="ltr">DR\. Jaafar Mohammed<\/bdi><\/h1>/);
  assert.match(french, /Enseignant-chercheur à la Faculté des sciences juridiques, économiques et sociales de Meknès/);
  const ar = await portfolio(new Request('https://example.test/?lang=ar'), env);
  assert.equal(ar.headers.get('content-language'),'ar');
  const arabic = await ar.text();
  assert.match(arabic, /lang="ar" dir="rtl"/);
  assert.match(arabic, /مكتبة القانون/);
  assert.match(arabic, /href="\/\?lang=ar&amp;type=audio#downloads" data-dock-type="audio"/);
  assert.doesNotMatch(arabic, /فضاء جامعي يجمع المحاضرات/);
  assert.match(arabic, /أستاذ باحث بكلية العلوم القانونية والاقتصادية والاجتماعية بمكناس/);
  assert.match(arabic, /<h1 id="professor" class="portfolio-credit"><bdi dir="ltr">DR\. Jaafar Mohammed<\/bdi><\/h1>/);
  assert.match(arabic, /class="law-art"/);
  assert.match(arabic, /src="\/scales-cinematic\.webp"/);
  assert.doesNotMatch(arabic, /data-pause=|class="orbit"|orbit\.js/);
  assert.match(await (await portfolio(new Request('https://example.test/portfolio.css'), env)).text(), /prefers-reduced-motion/);
  assert.equal(portfolio(new Request('https://example.test/orbit.js'), env),null);
});

test('library searches multilingual metadata, filters, sorts and separates download from playback', async () => {
  const rows = [
    ['Contrat vidéo','cours.webm','Responsabilité','2026-11-12'],
    ['Éléments du contrat','contrat.pdf','Fiche de révision','2026-10-10'],
    ['أُسُس العقد','notes.mp3','محاضرة صوتية','2026-11-03'],
    ['Archives','bibliotheque.zip','','2026-08-10'],
  ].map(([title,name,description,uploaded],i)=>({
    key:'published/00000000-0000-0000-0000-00000000000'+i,
    uploaded,size:2048,customMetadata:{title,name,description}
  }));
  const env={BUCKET:{async list(){return {objects:rows,truncated:false};}}};
  const page=async params=>{
    const res=await portfolio(new Request('https://example.test/?'+new URLSearchParams(params)),env);
    assert.equal(res.status,200);
    return res.text();
  };
  const fr=await page({lang:'fr'});
  const part=await page({lang:'ar',view:'library',type:'audio'});
  assert.match(part,/^<section[^>]*id="downloads"/);
  assert.doesNotMatch(part,/<main|<h1|\/admin/);
  assert.match(part,/data-format="audio"[^>]*aria-current="page"/);
  assert.match(part,/عدد الموارد: 1/);
  assert.ok(fr.indexOf('Contrat vidéo')<fr.indexOf('Éléments du contrat'));
  assert.match(fr,/name="q" type="search"/);
  assert.match(fr,/href="\/files\/00000000-0000-0000-0000-000000000000" download/);
  assert.match(fr,/<details class="resource-player"><summary.*Regarder.*<video.*src="[^"]+\?play=1"/);
  assert.match(fr,/<audio.*src="[^"]+\?play=1"/);
  const search=await page({lang:'fr',q:'elements REVISION',type:'docs'});
  assert.match(search,/1 ressource/);
  assert.match(search,/Éléments du contrat/);
  assert.doesNotMatch(search,/Contrat vidéo|notes\.mp3|bibliotheque\.zip/);
  assert.match(search,/name="type" type="hidden" value="docs"/);
  assert.match(search,/class="format-tabs".*aria-current="page">Documents/);
  assert.match(search,/data-format="docs"[^>]*>Documents<span aria-hidden="true">1<\/span>/);
  assert.match(search,/data-format="audio"[^>]*>Audio<span aria-hidden="true">0<\/span>/);
  assert.match(search,/<kbd class="search-key" dir="ltr" aria-hidden="true" hidden>Alt \/<\/kbd>/);
  const ar=await page({lang:'ar',q:'اسس العقد',type:'audio'});
  assert.match(ar,/lang="ar" dir="rtl"/);
  assert.match(ar,/أُسُس العقد/);
  assert.match(ar,/استماع/);
  assert.match(ar,/href="\/\?lang=ar#downloads"/);
  assert.doesNotMatch(ar,/Contrat vidéo/);
  const sorted=await page({lang:'fr',sort:'title'});
  assert.ok(sorted.indexOf('>Archives<')<sorted.indexOf('>Contrat vidéo<'));
  const missing=await page({lang:'fr',q:'introuvable'});
  assert.match(missing,/Aucun résultat/);
  assert.match(missing,/Effacer les filtres/);
});

test('document previews are localized, allowlisted and separate from original downloads', async () => {
  const sample = new Map([
    ['001',['contrats.pdf','Cours «Contrats»','%PDF-1.4 example']],
    ['002',['notes.txt','ملاحظات','<script>not executable</script>']],
    ['003',['cours.docx','Office document','sample']],
    ['004',['cours.pptx','Office slides','sample']]
  ].map(([n,[name,title,body]])=>{
    const key='published/00000000-0000-0000-0000-000000000'+n;
    return [key,{key,customMetadata:{name,title},uploaded:new Date(),httpEtag:'"preview"',data:new TextEncoder().encode(body),size:new TextEncoder().encode(body).length}];
  }));
  const env={BUCKET:{
    async list(){return {objects:[...sample.values()],truncated:false};},
    async head(key){return sample.get(key);},
    async get(key,{range}={}){const d=sample.get(key)?.data;return d?{body:range?d.slice(range.offset,range.offset+range.length):d}:null;}
  }};
  const req=(path,opts)=>portfolio(new Request('https://example.test'+path,opts),env);
  const pdf='/files/00000000-0000-0000-0000-000000000001';
  const page=await req('/?lang=fr');
  assert.match(page.headers.get('content-security-policy'),/frame-src 'self'/);
  const french=await page.text();
  assert.match(french,/Aperçu du document/);
  assert.ok(french.includes('href="'+pdf+'" download'));
  assert.ok(french.includes('href="'+pdf+'?preview=1" target="_blank"'));
  assert.doesNotMatch(french,/000000000003\?preview=1/);
  assert.match(french,/sandbox="allow-scripts allow-same-origin" title="Aperçu du document: Office document" src="\/office-viewer\?type=docx&amp;lang=fr&amp;id=00000000-0000-0000-0000-000000000003"/);
  assert.match(french,/type=pptx&amp;lang=fr/);
  const office=await req('/office-viewer?type=pptx&lang=ar&id=00000000-0000-0000-0000-000000000004');
  assert.match(office.headers.get('content-security-policy'),/sandbox allow-scripts allow-same-origin; default-src 'none'/);
  assert.match(await office.text(),/lang="ar" dir="rtl".*data-office-type="pptx"/);
  assert.equal((await req('/office-viewer?type=html')).status,404);
  assert.match(await (await req('/?lang=ar')).text(),/معاينة المستند: ملاحظات/);
  assert.match(await (await req('/previews.js')).text(),/addEventListener\("toggle"/);
  const inline=await req(pdf+'?preview=1',{headers:{range:'bytes=0-7'}});
  assert.equal(inline.status,206);
  assert.equal(inline.headers.get('content-type'),'application/pdf');
  assert.match(inline.headers.get('content-disposition'),/^inline/);
  assert.equal(inline.headers.get('x-frame-options'),'SAMEORIGIN');
  assert.equal(await inline.text(),'%PDF-1.4');
  const download=await req(pdf);
  assert.match(download.headers.get('content-disposition'),/^attachment; filename="contrats.pdf"/);
  assert.equal(download.headers.get('x-frame-options'),'DENY');
  assert.equal(await download.text(),'%PDF-1.4 example');
  const text=await req('/files/00000000-0000-0000-0000-000000000002?preview=1');
  assert.equal(text.headers.get('content-type'),'text/plain; charset=utf-8');
  assert.equal(text.headers.get('x-content-type-options'),'nosniff');
  assert.equal((await req('/files/00000000-0000-0000-0000-000000000003?preview=1')).status,415);
});
