import test from "node:test";
import assert from "node:assert/strict";
import { supabaseStorage } from "../worker/supabase-storage.mjs";
const env = {SUPABASE_STORAGE_URL:"https://testproject.supabase.co", SUPABASE_STORAGE_KEY:"test-only", SUPABASE_STORAGE_BUCKET:"law-portfolio-files"};
const key = "library/demo/first.pdf";
test("private storage uses authenticated origin, streams ranges, and never follows redirects", async () => {
  const seen = [];
  const bucket = supabaseStorage(env, async (url, init) => {
    seen.push([url, init]);
    if (init.method === "HEAD") return new Response(null, {headers:{"content-length":"5",etag:'"test"'}});
    return new Response("cd", {status:206,headers:{"content-range":"bytes 2-3/5"}});
  });
  assert.deepEqual(await bucket.head(key), {size:5,httpEtag:'"test"'});
  const file = await bucket.get(key, {range:{offset:2,length:2}});
  assert.equal(await new Response(file.body).text(), "cd");
  assert.equal(seen[1][1].headers.get("Range"),"bytes=2-3");
  for (const [url, init] of seen) {
    assert.equal(url, "https://testproject.supabase.co/storage/v1/object/authenticated/law-portfolio-files/"+key);
    assert.equal(init.headers.get("apikey"),"test-only");
    assert.equal(init.redirect,"manual");
  }
});
test("uploads are immutable; scoped listings and deletion match the storage API",async () => {
  const seen = [];
  const bucket = supabaseStorage(env, async (url, init) => {
    seen.push([url,init]);
    return url.includes("/list/") ? Response.json([{id:"file-id",name:"first.pdf",metadata:{size:5}}]) : Response.json({});
  });
  await bucket.put(key, new Blob(["12345"]));
  assert.equal(seen[0][1].headers.get("x-upsert"),"false");
  const page = await bucket.list({prefix:"library/demo/",limit:1,cursor:"4"});
  assert.equal(page.objects[0].key,key);
  assert.equal(page.cursor,"5");
  assert.deepEqual(JSON.parse(seen[1][1].body),{prefix:"library/demo",limit:1,offset:4,sortBy:{column:"name",order:"asc"}});
  await bucket.delete([key]);
  assert.deepEqual(JSON.parse(seen[2][1].body),{prefixes:[key]});
});
test("missing objects are absent, unsafe destinations and ignored byte ranges fail closed",async () => {
  assert.equal(supabaseStorage({}),undefined);
  assert.throws(() => supabaseStorage({...env,SUPABASE_STORAGE_URL:"https://testproject.supabase.co.attacker.com"}));
  const missing = supabaseStorage(env, async () => new Response(null,{status:404}));
  assert.equal(await missing.head(key),null);
  await assert.rejects(missing.get("library/../other"));
  const wrong = supabaseStorage(env, async () => new Response("abcde"));
  await assert.rejects(wrong.get(key,{range:{offset:2,length:2}}),/byte range/);
  const denied = supabaseStorage(env, async () => new Response(null,{status:403}));
  await assert.rejects(denied.head(key),/403/);
});

test("Supabase 400 legacy missing-object responses allow new uploads without masking other 400s", async () => {
  const seen=[];
  const bucket=supabaseStorage(env,async (url,init)=>{
    seen.push([url,init.method,init.headers.get("Range")]);
    if(init.method==="HEAD") return new Response(null,{status:400});
    if(init.method==="POST") return Response.json({ok:true});
    return Response.json({statusCode:"404",error:"not_found",message:"Object not found"},{status:400});
  });
  assert.equal(await bucket.head("published/draft-id"),null);
  assert.equal(seen[1][2],"bytes=0-0");
  await bucket.put(key,new Blob(["dummy"]));
  assert.equal(seen[2][1],"POST");
  const bad=supabaseStorage(env,async (_url,init)=>init.method==="HEAD"
    ? new Response(null,{status:400})
    : Response.json({statusCode:"404",error:"not_found",message:"Bucket not found"},{status:400}));
  await assert.rejects(bad.head(key),/400/);
});
