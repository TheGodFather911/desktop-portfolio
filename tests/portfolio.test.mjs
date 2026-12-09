import {adminSettings,adminSession} from "./helpers/admin-auth.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolio } from '../worker/portfolio.mjs';
import { sqliteD1, memoryBucket } from './helpers/storage.mjs';

test('owner upload and removal; guest downloads; media ranges; safe rendering', async t => {
  const env = {
    ...adminSettings,
    DB: sqliteD1(),
    BUCKET: memoryBucket()
  };
  const base='https://portfolio.example.test';
  t.after(()=>env.DB.close());
  const owner=await adminSession(env.DB);
  const wrong={'oai-authenticated-user-id':'visitor','oai-authenticated-user-email':'viewer@example.test'};
  const call=(route,init={})=>portfolio(new Request(base+route,init),env);
  assert.equal((await call('/admin')).status,303);
  assert.equal((await call('/admin',{headers:wrong})).status,303);
  assert.match(await (await call('/admin',{headers:owner})).text(),/Save file/);
  assert.match(await (await call('/fr')).text(),/Présentation du professeur/);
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
  const home=await (await call('/fr')).text();
  assert.match(home,/&lt;script&gt;unsafe&lt;\/script&gt;/);
  assert.doesNotMatch(home,/<script>unsafe|demo\.mp4/);
  assert.match(await (await call('/admin',{headers:owner})).text(),/&lt;script&gt;unsafe&lt;\/script&gt;/);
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

test('existing direct document downloads and preview allowlists remain intact', async () => {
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
  const office=await req('/office-viewer?type=pptx&lang=ar&id=00000000-0000-0000-0000-000000000004');
  assert.match(office.headers.get('content-security-policy'),/sandbox allow-scripts allow-same-origin; default-src 'none'/);
  assert.match(await office.text(),/lang="ar" dir="rtl".*data-office-type="pptx"/);
  assert.equal((await req('/office-viewer?type=html')).status,404);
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
