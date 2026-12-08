import test from 'node:test';
import assert from 'node:assert/strict';
import {portfolio} from '../worker/portfolio.mjs';
import {sqliteD1,memoryBucket} from './helpers/storage.mjs';

const base='https://portfolio.example.test';
const owner={'oai-authenticated-user-id':'owner','oai-authenticated-user-email':'owner@example.test'};
const viewer={'oai-authenticated-user-id':'viewer','oai-authenticated-user-email':'other@example.test'};
const id='10000000-0000-0000-0000-000000000001';
const original='10000000-0000-0000-0000-000000000002';
const announcement='10000000-0000-0000-0000-000000000003';
function fixture(t){
  const DB=sqliteD1(), BUCKET=memoryBucket(), env={DB,BUCKET,PORTFOLIO_OWNER_EMAIL:'owner@example.test'};
  t.after(()=>DB.close());
  const call=(route,init={})=>portfolio(new Request(base+route,init),env);
  const post=(route,fields={},headers=owner)=>call(route,{method:'POST',headers:{origin:base,...headers},body:new URLSearchParams(fields)});
  const upload=(route,fields,filename,bytes,headers=owner)=>{
    const form=new FormData();
    form.set('file',new File([bytes],filename));
    for(const [k,v] of Object.entries(fields))form.set(k,v);
    return call(route,{method:'POST',headers:{origin:base,...headers},body:form});
  };
  return {DB,BUCKET,call,post,upload};
}
test('idempotent publishing, editable metadata, immutable replacements and reversible visibility',async t=>{
  const {DB,BUCKET,call,post,upload}=fixture(t);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Cours 1'},'TD.pdf','original',viewer)).status,403);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Cours 1'},'TD.pdf','original')).status,201);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Cours 1'},'TD.pdf','original')).status,200);
  assert.equal(BUCKET.records.size,1);
  assert.equal((await post('/api/files/'+id+'/edit',{title:'Contrats',course:'Semestre 2',version:1},{...owner,origin:'https://another.example.test'})).status,403);
  assert.equal((await post('/api/files/'+id+'/edit',{title:'Contrats',course:'Semestre 2',version:1})).status,200);
  assert.match(await (await call('/admin/files/'+id,{headers:owner})).text(),/Contrats/);
  assert.doesNotMatch(await (await call('/?q=semestre')).text(),/Contrats/);
  assert.equal((await upload('/api/files/'+id+'/replace',{version:1},'new-name.pdf','updated')).status,409);
  assert.equal((await upload('/api/files/'+id+'/replace',{version:2},'new-name.pdf','updated')).status,200);
  const file=await call('/files/'+id);
  assert.equal(await file.text(),'updated');
  assert.match(file.headers.get('content-disposition'),/filename="new-name.pdf"/);
  const history='/admin/files/'+id+'/revisions/1';
  assert.equal((await call(history,{headers:viewer})).status,403);
  assert.equal(await (await call(history,{headers:owner})).text(),'original');
  assert.equal((await DB.prepare('SELECT COUNT(*) AS count FROM library_revisions').bind().first()).count,2);
  const adminDetails=await (await call('/admin/files/'+id,{headers:owner})).text();
  assert.match(adminDetails,/Version 1:.*TD.pdf/);
  assert.match(adminDetails,/data-copy-link="\/files\/10000000-0000-0000-0000-000000000001"/);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:3,status:'unpublished'})).status,200);
  const hidden=await call('/files/'+id+'?preview=1');
  assert.equal(hidden.status,404);
  assert.doesNotMatch(await (await call('/admin/files/'+id,{headers:owner})).text(),/data-copy-link/);
  assert.doesNotMatch(await (await call('/')).text(),/new-name.pdf/);
  assert.equal(BUCKET.records.size,2);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:4,status:'published'})).status,200);
  assert.equal(await (await call('/files/'+id)).text(),'updated');
});

test('legacy imports preserve bytes, avoid duplication and respect unpublishing',async t=>{
  const {BUCKET,post,call}=fixture(t);
  const key='published/'+original;
  await BUCKET.put(key,'legacy content',{customMetadata:{name:'ancienne.pdf',title:'Ancien document'}});
  assert.doesNotMatch(await (await call('/')).text(),/Ancien document/);
  assert.equal(await (await call('/files/'+original)).text(),'legacy content');
  assert.equal((await post('/api/library/import',{},viewer)).status,403);
  assert.deepEqual(await (await post('/api/library/import')).json(),{ok:true,imported:1});
  assert.deepEqual(await (await post('/api/library/import')).json(),{ok:true,imported:0});
  assert.equal((await post('/api/files/'+original+'/visibility',{version:1,status:'unpublished'})).status,200);
  assert.equal((await call('/files/'+original)).status,404);
  assert.doesNotMatch(await (await call('/')).text(),/Ancien document/);
  assert.equal(BUCKET.records.size,1);
  assert.equal(await (await call('/admin/files/'+original+'/revisions/1',{headers:owner})).text(),'legacy content');
  assert.equal((await post('/api/library/import')).status,200);
  assert.equal((await call('/files/'+original)).status,404);
});

test('bilingual announcements are escaped, editable and hideable',async t=>{
  const {post,call}=fixture(t);
  const route='/api/announcements/'+announcement;
  const data={titleFr:'Examens',bodyFr:'<script>texte littéral</script>',titleAr:'الامتحانات',bodyAr:'موعد الامتحان الجديد',status:'published'};
  assert.equal((await post(route,data,viewer)).status,403);
  assert.equal((await post(route,{...data,titleAr:''})).status,400);
  assert.equal((await post(route,data)).status,200);
  assert.match(await (await call('/admin',{headers:owner})).text(),/&lt;script&gt;texte littéral/);
  assert.doesNotMatch(await (await call('/')).text(),/texte littéral/);
  assert.doesNotMatch(await (await call('/?lang=ar')).text(),/موعد الامتحان الجديد/);
  assert.equal((await post(route,{...data,titleFr:'Examens décalés'})).status,200);
  assert.match(await (await call('/admin',{headers:owner})).text(),/Examens décalés/);
  assert.equal((await post(route,{...data,status:'unpublished'})).status,200);
  assert.doesNotMatch(await (await call('/?lang=ar')).text(),/موعد الامتحان الجديد/);
});
