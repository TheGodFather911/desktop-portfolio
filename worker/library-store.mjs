// D1 owns publication state and revision pointers. R2 owns immutable file bytes.
export const LEGACY_PREFIX = "published/";
const bind=(db,sql,...params)=>db.prepare(sql).bind(...params);
const iso=()=>new Date().toISOString();
const columns="id,object_key,name,title,description,course,section,audience_language,size,created_at,updated_at,status,version,revision";
const rowFrom=(row)=>({...row,date:row.created_at});
function legacy(id,o){
  return {id,object_key:o.key,name:o.customMetadata?.name||"download",title:o.customMetadata?.title||o.customMetadata?.name||"Download",description:o.customMetadata?.description||"",course:"",section:"courses",audience_language:"both",size:o.size,date:new Date(o.uploaded).toISOString(),status:"published",version:1,revision:1};
}
const wasDeleted=(db,kind,id)=>bind(db,"SELECT 1 FROM library_deleted_items WHERE kind=? AND item_id=?",kind,id).first();
const selected=(db,id)=>bind(db,"SELECT "+columns+" FROM library_resources WHERE id = ?",id).first();
export async function getResource(db,bucket,id){
  const stored=db && await selected(db,id);
  if(stored)return rowFrom(stored);
  if(db&&await wasDeleted(db,"resource",id))return null;
  const o=await bucket.head(LEGACY_PREFIX+id);
  return o?legacy(id,o):null;
}
async function legacyRows(bucket){
  const out=[];
  let cursor;
  do{
    const p=await bucket.list({prefix:LEGACY_PREFIX,include:["customMetadata"],limit:500,cursor});
    out.push(...p.objects.filter(o=>o.key.startsWith(LEGACY_PREFIX)).map(o=>legacy(o.key.slice(LEGACY_PREFIX.length),o)));
    cursor=p.truncated?p.cursor:undefined;
  }while(cursor);
  return out;
}
const insert=(db,f,now)=>bind(db,
  "INSERT OR IGNORE INTO library_resources ("+columns+") SELECT ?,?,?,?,?,?,?,?,?,?,?,?,1,1 WHERE NOT EXISTS(SELECT 1 FROM library_deleted_items WHERE kind=\'resource\' AND item_id=?)",
  f.id,f.object_key,f.name,f.title,f.description,f.course,f.section||"courses",f.audience_language||"both",f.size,f.date||now,now,f.status||"published",f.id
);
const history=(db,f,rev)=>bind(db,
  "INSERT OR IGNORE INTO library_revisions (resource_id,revision,object_key,name,size,created_at) SELECT id,revision,object_key,name,size,updated_at FROM library_resources WHERE id=? AND revision=? AND object_key=?",
  f.id,rev,f.object_key
);
async function adopt(db,f){
  const now=iso();
  await db.batch([insert(db,f,now),history(db,f,1)]);
}
export async function importLegacy(db,bucket){
  let added=0;
  const now=iso(), rows=await legacyRows(bucket);
  for(let i=0;i<rows.length;i+=24){
    const res=await db.batch(rows.slice(i,i+24).flatMap(f=>[insert(db,f,now),history(db,f,1)]));
    added+=res.filter((_,j)=>j%2===0).reduce((total,r)=>total+(r.meta?.changes||0),0);
  }
  return added;
}
export async function listResources(db,bucket,{admin=false}={}){
  const byId=new Map();
  if(db){
    const {results}=await db.prepare("SELECT "+columns+" FROM library_resources").all();
    for(const row of results)byId.set(row.id,rowFrom(row));
  }
  if(bucket){
    const deleted=new Set(db?(await db.prepare("SELECT item_id FROM library_deleted_items WHERE kind=\'resource\'").all()).results.map(row=>row.item_id):[]);
    for(const file of await legacyRows(bucket)){
      if(!byId.has(file.id)&&!deleted.has(file.id))byId.set(file.id,file);
    }
  }
  return [...byId.values()].filter(f=>admin||f.status==="published").sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
}
export async function listRevisions(db,id){
  const {results}=await bind(db,"SELECT revision,name,size,created_at FROM library_revisions WHERE resource_id=? ORDER BY revision DESC",id).all();
  return results;
}
export const getRevision=(db,id,rev)=>bind(db,"SELECT r.object_key,r.name FROM library_revisions AS r JOIN library_resources AS f ON f.id=r.resource_id WHERE r.resource_id=? AND r.revision=? AND f.status<>\'deleting\'",id,rev).first();

export async function publishResource(db,bucket,id,file,meta){
  const prior=await getResource(db,bucket,id);
  if(prior)return {created:false,id,deleting:prior.status==="deleting"};
  if(await wasDeleted(db,"resource",id))return {deleted:true,id};
  const object_key="library/"+id+"/"+crypto.randomUUID();
  await bucket.put(object_key,file,{httpMetadata:{contentType:"application/octet-stream"}});
  const f={...meta,name:meta.name,size:file.size,object_key,id};
  const now=iso();
  // A failed/uncertain DB write leaves the original object intact. A confirmed
  // duplicate may safely discard just this attempt's unreachable staged object.
  const [created]=await db.batch([insert(db,f,now),history(db,f,1)]);
  if(!created.meta?.changes)await bucket.delete(object_key).catch(()=>{});
  if(!created.meta?.changes&&await wasDeleted(db,"resource",id))return {deleted:true,id};
  return {created:Boolean(created.meta?.changes),id};
}

export async function updateResource(db,bucket,id,change){
  let old=await getResource(db,bucket,id);
  if(!old)return 404;
  if(!old.updated_at){
    // Do not restore an archived upload merely because its details were edited.
    await adopt(db,{...old,status:"unpublished"});
    const adopted=await selected(db,id);
    if(!adopted)return 404;
    old=rowFrom(adopted);
  }
  if(old.status==="deleting"||old.version!==change.version)return 409;
  const now=iso(), replacement=change.file;
  let object_key=old.object_key, name=old.name, bytes=old.size, revision=old.revision;
  if(replacement){
    object_key="library/"+id+"/"+crypto.randomUUID();
    name=change.name;bytes=replacement.size;revision++;
    await bucket.put(object_key,replacement,{httpMetadata:{contentType:"application/octet-stream"}});
  }
  const update=bind(db,"UPDATE library_resources SET object_key=?, name=?, title=?, description=?, course=?, section=?, audience_language=?, size=?, updated_at=?, status=?, version=version+1, revision=? WHERE id=? AND version=? AND status<>\'deleting\'",
    object_key,name,change.title??old.title,change.description??old.description,change.course??old.course,change.section??old.section,change.audience_language??old.audience_language,bytes,now,change.status??old.status,revision,id,change.version);
  const queries=replacement?[update,history(db,{id,object_key},revision)]:[update];
  const [result]=await db.batch(queries);
  if(!result.meta?.changes){
    if(replacement)await bucket.delete(object_key).catch(()=>{});
    return 409;
  }
  return 200;
}

// Hide and lock the record before deleting bytes. If storage fails, the
// owner can retry and the file stays unavailable meanwhile.
export async function deleteResource(db,bucket,id,version){
  let old=await getResource(db,bucket,id);
  if(!old)return await wasDeleted(db,"resource",id)?200:404;
  if(!old.updated_at){
    await adopt(db,{...old,status:"unpublished"});
    const stored=await selected(db,id);
    if(!stored)return await wasDeleted(db,"resource",id)?200:404;
    old=rowFrom(stored);
  }
  if(old.status!=="deleting"){
    const lock=await bind(db,"UPDATE library_resources SET status='deleting', version=version+1, updated_at=? WHERE id=? AND version=? AND status<>'deleting'",iso(),id,version).run();
    if(!lock.meta?.changes)return 409;
  }
  try{
    // All R2 objects for this UUID, including the legacy original and old
    // immutable versions, live in these two non-overlapping key locations.
    const prefix="library/"+id+"/";
    await bucket.delete(LEGACY_PREFIX+id);
    const keys=[];
    let cursor;
    do{
      const page=await bucket.list({prefix,limit:500,cursor});
      keys.push(...page.objects.map(object=>object.key).filter(key=>key.startsWith(prefix)));
      cursor=page.truncated?page.cursor:undefined;
    }while(cursor);
    // Finish pagination before deleting so offset-based listings cannot skip objects.
    for(let i=0;i<keys.length;i+=500)await bucket.delete(keys.slice(i,i+500));
    await db.batch([
      bind(db,"INSERT OR IGNORE INTO library_deleted_items (kind,item_id) VALUES ('resource',?)",id),
      bind(db,"DELETE FROM library_revisions WHERE resource_id=?",id),
      bind(db,"DELETE FROM library_resources WHERE id=? AND status='deleting'",id)
    ]);
    return 200;
  }catch(err){
    console.warn("Resource deletion is pending",err?.name);
    return 503;
  }
}

export async function announcements(db,admin=false){
  if(!db)return [];
  const sql=admin?"SELECT * FROM library_announcements ORDER BY updated_at DESC, id DESC":"SELECT * FROM library_announcements WHERE status='published' ORDER BY updated_at DESC, id DESC";
  const {results}=await db.prepare(sql).all();
  return results;
}
export async function saveAnnouncement(db,id,f){
  const result=await bind(db,"INSERT INTO library_announcements (id,title_fr,body_fr,title_ar,body_ar,status,updated_at) SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM library_deleted_items WHERE kind=\'announcement\' AND item_id=?) ON CONFLICT(id) DO UPDATE SET title_fr=excluded.title_fr,body_fr=excluded.body_fr,title_ar=excluded.title_ar,body_ar=excluded.body_ar,status=excluded.status,updated_at=excluded.updated_at",
    id,f.titleFr,f.bodyFr,f.titleAr,f.bodyAr,f.status,iso(),id).run();
  return Boolean(result.meta?.changes);
}

export async function deleteAnnouncement(db,id){
  const [record,removed]=await db.batch([
    bind(db,"INSERT OR IGNORE INTO library_deleted_items (kind,item_id) SELECT 'announcement',id FROM library_announcements WHERE id=?",id),
    bind(db,"DELETE FROM library_announcements WHERE id=?",id)
  ]);
  return Boolean(record.meta?.changes||removed.meta?.changes||await wasDeleted(db,"announcement",id));
}

// Only D1 catalog entries appear on the student site. Archived legacy objects
// do not reappear until the owner explicitly imports them.
export async function publishedResources(db){
  const {results}=await db.prepare("SELECT id,title,description,course,section,audience_language FROM library_resources WHERE status='published' ORDER BY created_at DESC, id DESC").all();
  return results;
}
