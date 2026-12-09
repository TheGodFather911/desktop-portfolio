import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';

export function sqliteD1(){
  const db=new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  const migrations=new URL('../../drizzle/',import.meta.url);
  for(const name of readdirSync(migrations).filter(n=>n.endsWith('.sql')).sort()){
    db.exec(readFileSync(new URL(name,migrations),'utf8'));
  }
  const prepare=sql=>{
    function stmt(params=[]){
      const check=db.prepare(sql);
      return {
        bind:(...params)=>stmt(params),
        first:async()=>check.get(...params)??null,
        all:async()=>({results:check.all(...params)}),
        run:async()=>({meta:{changes:check.run(...params).changes}})
      };
    }
    return stmt();
  };
  return {
    prepare,
    async batch(statements){
      db.exec('BEGIN');
      try {
        const result=[];
        for(const s of statements)result.push(await s.run());
        db.exec('COMMIT');
        return result;
      }catch(err){db.exec('ROLLBACK');throw err;}
    },
    close(){db.close();}
  };
}
export function memoryBucket(records=new Map()){
  return {
    records,
    async list({prefix=""}={}){return {objects:[...records.values()].filter(x=>x.key.startsWith(prefix)),truncated:false};},
    async put(key,data,opts){
      const bytes=await new Response(data).arrayBuffer();
      records.set(key,{key,data:bytes,size:bytes.byteLength,uploaded:new Date(),httpEtag:'"'+key.split('/').at(-1)+'"',...opts});
    },
    async head(key){return records.get(key);},
    async get(key,{range}={}){const o=records.get(key);if(!o)return null;const bytes=range?o.data.slice(range.offset,range.offset+range.length):o.data;return {body:new Response(bytes).body};},
    async delete(keys){for(const key of Array.isArray(keys)?keys:[keys])records.delete(key);}
  };
}
