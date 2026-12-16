import {adminSettings,adminSession} from "./helpers/admin-auth.mjs";
import test from 'node:test';
import assert from 'node:assert/strict';
import {portfolio} from '../worker/portfolio.mjs';
import {sqliteD1,memoryBucket} from './helpers/storage.mjs';

const base='https://portfolio.example.test';
const viewer={'oai-authenticated-user-id':'viewer','oai-authenticated-user-email':'other@example.test'};
const id='10000000-0000-0000-0000-000000000001';
const original='10000000-0000-0000-0000-000000000002';
const announcement='10000000-0000-0000-0000-000000000003';
async function fixture(t){
  const DB=sqliteD1(), BUCKET=memoryBucket(), env={DB,BUCKET,...adminSettings};
  t.after(()=>DB.close());
  const owner=await adminSession(DB);
  const call=(route,init={})=>portfolio(new Request(base+route,init),env);
  const publicContent=async()=>await (await call('/academic-content.json')).json();
  const page=async lang=>(await (await call('/'+lang)).text()).split('<template data-language=')[0];
  const post=(route,fields={},headers=owner)=>call(route,{method:'POST',headers:{origin:base,...headers},body:new URLSearchParams(fields)});
  const upload=(route,fields,filename,bytes,headers=owner)=>{
    const form=new FormData();
    form.set('file',new File([bytes],filename));
    for(const [k,v] of Object.entries(fields))form.set(k,v);
    return call(route,{method:'POST',headers:{origin:base,...headers},body:form});
  };
  return {DB,BUCKET,call,post,upload,page,publicContent,owner};
}
test('idempotent publishing, editable metadata, immutable replacements and reversible visibility',async t=>{
  const {DB,BUCKET,call,post,upload,page,publicContent,owner}=await fixture(t);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Cours 1'},'TD.pdf','original',viewer)).status,403);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Cours 1'},'TD.pdf','original')).status,201);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Cours 1'},'TD.pdf','original')).status,200);
  assert.equal(BUCKET.records.size,1);
  assert.equal((await post('/api/files/'+id+'/edit',{title:'Contrats',course:'Semestre 2',version:1},{...owner,origin:'https://another.example.test'})).status,403);
  assert.equal((await post('/api/files/'+id+'/edit',{title:'Contrats',course:'Semestre 2',version:1})).status,200);
  assert.match(await (await call('/admin/files/'+id,{headers:owner})).text(),/Contrats/);
  assert.match(await page('fr'),/Contrats/);
  assert.match(await page('ar'),/Contrats/);
  assert.match((await publicContent()).fr.courses,/Semestre 2/);
  assert.equal((await upload('/api/files/'+id+'/replace',{version:1},'new-name.pdf','updated')).status,409);
  assert.equal((await upload('/api/files/'+id+'/replace',{version:2},'new-name.pdf','updated')).status,200);
  const file=await call('/files/'+id);
  assert.equal(await file.text(),'updated');
  assert.match(file.headers.get('content-disposition'),/filename="new-name.pdf"/);
  const history='/admin/files/'+id+'/revisions/1';
  assert.equal((await call(history,{headers:viewer})).status,303);
  assert.equal(await (await call(history,{headers:owner})).text(),'original');
  assert.equal((await DB.prepare('SELECT COUNT(*) AS count FROM library_revisions').bind().first()).count,2);
  const adminDetails=await (await call('/admin/files/'+id,{headers:owner})).text();
  assert.match(adminDetails,/Version 1:.*TD.pdf/);
  assert.match(adminDetails,/data-copy-link="\/files\/10000000-0000-0000-0000-000000000001"/);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:3,status:'unpublished'})).status,200);
  const hidden=await call('/files/'+id+'?preview=1');
  assert.equal(hidden.status,404);
  assert.doesNotMatch(await (await call('/admin/files/'+id,{headers:owner})).text(),/data-copy-link/);
  assert.doesNotMatch(await page('fr'),/Contrats/);
  assert.doesNotMatch(await page('ar'),/Contrats/);
  assert.equal(BUCKET.records.size,2);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:4,status:'published'})).status,200);
  assert.equal(await (await call('/files/'+id)).text(),'updated');
});

test('legacy imports preserve bytes, avoid duplication and respect unpublishing',async t=>{
  const {BUCKET,post,call,page,owner}=await fixture(t);
  const key='published/'+original;
  await BUCKET.put(key,'legacy content',{customMetadata:{name:'ancienne.pdf',title:'Ancien document'}});
  assert.doesNotMatch(await page('fr'),/Ancien document/);
  assert.equal(await (await call('/files/'+original)).text(),'legacy content');
  assert.equal((await post('/api/library/import',{},viewer)).status,403);
  assert.deepEqual(await (await post('/api/library/import')).json(),{ok:true,imported:1});
  assert.deepEqual(await (await post('/api/library/import')).json(),{ok:true,imported:0});
  assert.match(await page('fr'),/Ancien document/);
  assert.equal((await post('/api/files/'+original+'/visibility',{version:1,status:'unpublished'})).status,200);
  assert.equal((await call('/files/'+original)).status,404);
  assert.doesNotMatch(await page('fr'),/Ancien document/);
  assert.equal(BUCKET.records.size,1);
  assert.equal(await (await call('/admin/files/'+original+'/revisions/1',{headers:owner})).text(),'legacy content');
  assert.equal((await post('/api/library/import')).status,200);
  assert.equal((await call('/files/'+original)).status,404);
});

test('bilingual announcements are escaped, editable and hideable',async t=>{
  const {post,call,page,publicContent,owner}=await fixture(t);
  const route='/api/announcements/'+announcement;
  const data={titleFr:'Examens',bodyFr:'<script>texte littéral</script>',titleAr:'الامتحانات',bodyAr:'موعد الامتحان الجديد',status:'published'};
  assert.equal((await post(route,data,viewer)).status,403);
  assert.equal((await post(route,{...data,titleAr:''})).status,400);
  assert.equal((await post(route,data)).status,200);
  assert.match(await (await call('/admin',{headers:owner})).text(),/&lt;script&gt;texte littéral/);
  assert.match(await page('fr'),/&lt;script&gt;texte littéral&lt;\/script&gt;/);
  assert.match(await page('fr'),/Mis à jour · <time datetime="/);
  assert.match(await page('ar'),/آخر تحديث · <time datetime="/);
  assert.match(await page('ar'),/موعد الامتحان الجديد/);
  assert.doesNotMatch((await publicContent()).fr.news,/<script>/);
  assert.equal((await post(route,{...data,titleFr:'Examens décalés'})).status,200);
  assert.match(await (await call('/admin',{headers:owner})).text(),/Examens décalés/);
  assert.equal((await post(route,{...data,status:'unpublished'})).status,200);
  assert.doesNotMatch(await page('fr'),/Examens décalés/);
  assert.doesNotMatch((await publicContent()).ar.news,/موعد الامتحان الجديد/);
});

test('admin placement, language, and drafts all match the student site',async t=>{
  const {call,post,upload,page,publicContent,owner}=await fixture(t);
  const form=await (await call('/admin',{headers:owner})).text();
  assert.match(form,/name="section".*value="practice"/);
  assert.match(form,/name="audienceLanguage".*value="ar"/);
  const fields={uploadId:id,title:'Fiche <contrats>',section:'practice',audienceLanguage:'ar'};
  assert.equal((await upload('/api/files',{...fields,section:'bogus'},'fiche.pdf','file')).status,400);
  assert.equal((await upload('/api/files',{...fields,status:'unpublished'},'fiche.pdf','file')).status,201);
  assert.doesNotMatch(await page('ar'),/Fiche/);
  assert.doesNotMatch(JSON.stringify(await publicContent()),/Fiche/);
  assert.equal((await call('/files/'+id)).status,404);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:1,status:'published'})).status,200);
  let data=await publicContent();
  assert.match(data.ar.practice,/Fiche &lt;contrats&gt;/);
  assert.doesNotMatch(data.fr.practice,/Fiche/);
  assert.doesNotMatch(data.ar.courses,/Fiche/);
  assert.match(await page('ar'),/Fiche &lt;contrats&gt;/);
  const rendered=(await page('ar')).split('data-section="practice"')[1].split('data-section="news"')[0];
  assert.match(rendered,/data-file-filter[^>]*>/);
  assert.ok(rendered.indexOf('/files/'+id)<rendered.indexOf('class="category-list"'));

  assert.doesNotMatch(await page('fr'),/Fiche/);
  assert.equal(await (await call('/files/'+id)).text(),'file');
  assert.equal((await post('/api/files/'+id+'/edit',{version:2,title:'Article révisé',section:'research',audienceLanguage:'both'})).status,200);
  data=await publicContent();
  assert.doesNotMatch(data.ar.practice,/Fiche|Article révisé/);
  assert.match(data.ar.research,/Article révisé/);
  assert.match(data.fr.research,/Article révisé/);
  assert.match(await (await call('/admin/files/'+id,{headers:owner})).text(),/\/ar#publications/);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:3,status:'unpublished'})).status,200);
  assert.doesNotMatch(JSON.stringify(await publicContent()),/Article révisé/);
  assert.equal((await call('/files/'+id)).status,404);
});

test('permanent resource deletion removes current bytes, prior versions, and website listings',async t=>{
  const {DB,BUCKET,call,post,upload,page,publicContent,owner}=await fixture(t);
  assert.equal((await upload('/api/files',{uploadId:id,title:'To remove'},'before.pdf','first')).status,201);
  assert.equal((await upload('/api/files/'+id+'/replace',{version:1},'after.pdf','second')).status,200);
  // Leftover bytes in the same resource namespace are removed, but another upload is not.
  await BUCKET.put('library/'+id+'/staged','orphaned bytes');
  await BUCKET.put('published/'+original,'keep this',{customMetadata:{name:'keep.pdf'}});
  const path='/api/files/'+id+'/delete';
  const form={version:2,confirm:'permanent'};
  assert.match(await (await call('/admin/files/'+id,{headers:owner})).text(),/Delete resource permanently/);
  assert.equal((await post(path,form,viewer)).status,403);
  assert.equal((await post(path,form,{...owner,origin:'https://outside.example.test'})).status,403);
  assert.equal((await post(path,{version:2})).status,400);
  assert.equal((await post(path,{...form,version:1})).status,409);
  assert.match(await page('fr'),/To remove/);
  assert.equal((await post(path,form)).status,200);
  assert.doesNotMatch(await page('fr'),/To remove/);
  assert.doesNotMatch(JSON.stringify(await publicContent()),/To remove/);
  assert.equal((await call('/files/'+id)).status,404);
  assert.equal((await call('/admin/files/'+id+'/revisions/1',{headers:owner})).status,404);
  assert.equal((await call('/admin/files/'+id,{headers:owner})).status,404);
  assert.equal((await DB.prepare('SELECT COUNT(*) AS n FROM library_resources WHERE id=?').bind(id).first()).n,0);
  assert.equal((await DB.prepare('SELECT COUNT(*) AS n FROM library_revisions WHERE resource_id=?').bind(id).first()).n,0);
  assert.deepEqual([...BUCKET.records.keys()],['published/'+original]);
  assert.equal((await post(path,form)).status,200);
  assert.equal((await upload('/api/files',{uploadId:id,title:'Stale upload'},'stale.pdf','stale')).status,410);
});

test('a storage failure keeps the file hidden and owners can finish deleting it',async t=>{
  const {BUCKET,call,post,upload,owner}=await fixture(t);
  assert.equal((await upload('/api/files',{uploadId:id},'retry.pdf','contents')).status,201);
  const del=BUCKET.delete;
  BUCKET.delete=async keys=>{if(Array.isArray(keys))throw new Error('fixture storage error');return del(keys);};
  const path='/api/files/'+id+'/delete',form={version:1,confirm:'permanent'};
  assert.equal((await post(path,form)).status,503);
  assert.equal((await call('/files/'+id)).status,404);
  assert.equal((await call('/admin/files/'+id+'/revisions/1',{headers:owner})).status,404);
  assert.match(await (await call('/admin/files/'+id,{headers:owner})).text(),/Retry permanent deletion/);
  assert.equal((await post('/api/files/'+id+'/visibility',{version:2,status:'published'})).status,409);
  BUCKET.delete=del;
  assert.equal((await post(path,form)).status,200);
  assert.equal(BUCKET.records.size,0);
});

test('older archived uploads can be deleted without restoring them',async t=>{
  const {BUCKET,call,post,page}=await fixture(t), key='published/'+original;
  await BUCKET.put(key,'archive only',{customMetadata:{name:'old.pdf',title:'Uncatalogued file'}});
  assert.equal((await post('/api/files/'+original+'/delete',{version:1,confirm:'permanent'})).status,200);
  assert.equal(BUCKET.records.has(key),false);
  assert.equal((await call('/files/'+original)).status,404);
  assert.doesNotMatch(await page('fr'),/Uncatalogued file/);
  // A delayed legacy import cannot restore a permanently deleted catalog ID.
  await BUCKET.put(key,'delayed old object',{customMetadata:{name:'old.pdf',title:'Uncatalogued file'}});
  assert.deepEqual(await (await post('/api/library/import')).json(),{ok:true,imported:0});
  assert.equal((await call('/files/'+original)).status,404);
});

test('permanent announcement deletion removes both translations and rejects stale saves',async t=>{
  const {DB,call,post,page,publicContent,owner}=await fixture(t);
  const path='/api/announcements/'+announcement;
  const data={titleFr:'À supprimer',bodyFr:'Annonce de test',titleAr:'حذف الإعلان',bodyAr:'إعلان تجريبي',status:'published'};
  assert.equal((await post(path,data)).status,200);
  assert.match(await (await call('/admin',{headers:owner})).text(),/Delete announcement permanently/);
  assert.equal((await post(path+'/delete',{confirm:'permanent'},viewer)).status,403);
  assert.equal((await post(path+'/delete',{})).status,400);
  assert.equal((await post(path+'/delete',{confirm:'permanent'})).status,200);
  assert.doesNotMatch(await page('fr'),/À supprimer/);
  assert.doesNotMatch(await page('ar'),/حذف الإعلان/);
  assert.doesNotMatch(JSON.stringify(await publicContent()),/Annonce de test|إعلان تجريبي/);
  assert.doesNotMatch(await (await call('/admin',{headers:owner})).text(),/À supprimer/);
  assert.equal((await DB.prepare('SELECT COUNT(*) AS n FROM library_announcements').bind().first()).n,0);
  assert.equal((await post(path,data)).status,410);
  assert.equal((await post(path+'/delete',{confirm:'permanent'})).status,200);
});
