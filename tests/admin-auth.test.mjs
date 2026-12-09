import test from "node:test";
import assert from "node:assert/strict";
import {portfolio} from "../worker/portfolio.mjs";
import {memoryBucket,sqliteD1} from "./helpers/storage.mjs";
import {adminSettings} from "./helpers/admin-auth.mjs";

const base="https://portfolio.example.test";
const adminPath="/admin/login";
const credentials={email:adminSettings.PORTFOLIO_ADMIN_EMAIL,password:"only-a-local-test-value"};
function fixture(t,settings=adminSettings){
  const DB=sqliteD1(), BUCKET=memoryBucket(), env={DB,BUCKET,...settings};
  t.after(()=>DB.close());
  const call=(path,init={})=>portfolio(new Request(base+path,init),env);
  const post=(path,fields,headers={})=>call(path,{method:"POST",headers:{origin:base,...headers},body:new URLSearchParams(fields)});
  const calls=[];
  let resultUid=adminSettings.PORTFOLIO_ADMIN_USER_ID, upstreamRedirect=false;
  t.mock.method(globalThis,"fetch",async (url,init)=>{
    const target=new URL(url), body=JSON.parse(init.body);
    assert.equal(target.origin,"https://previewproject.supabase.co");
    assert.equal(target.pathname,"/auth/v1/token");
    assert.equal(target.searchParams.get("grant_type"),"password");
    assert.equal(init.headers.apikey,adminSettings.SUPABASE_PUBLISHABLE_KEY);
    assert.equal(init.redirect,"manual");
    calls.push(target.pathname);
    if(upstreamRedirect)return new Response(null,{status:307,headers:{location:"https://outside.example.test/token"}});
    return body.password===credentials.password
      ?Response.json({access_token:"provider-token-not-a-site-session",user:{id:resultUid,email:credentials.email}})
      :Response.json({error:"Rejected"},{status:400});
  });
  const login=(headers={})=>post(adminPath,credentials,headers);
  return {DB,call,post,calls,login,changeUid:value=>{resultUid=value;},setRedirect:()=>{upstreamRedirect=true;}};
}
function getCookie(response){
  const matches=response.headers.getSetCookie();
  assert.equal(matches.length,1);
  const [value]=matches;
  assert.match(value,/^__Host-portfolio-admin=[a-f0-9]{64};/);
  assert.match(value,/HttpOnly; Secure; SameSite=Strict/);
  assert.doesNotMatch(value,/provider-token/);
  return value.split(";")[0];
}
test("password-only login grants the configured admin access without email delivery",async t=>{
  const {call,post,calls,login}=fixture(t);
  assert.equal((await call("/admin")).headers.get("location"),adminPath);
  const page=await call(adminPath);
  assert.equal(page.headers.get("referrer-policy"),"same-origin");
  const form=await page.text();
  assert.match(form,/autocomplete="current-password"/);
  assert.doesNotMatch(form,/verify|one-time-code/i);
  assert.equal(call("/admin/verify"),null);
  assert.equal((await post(adminPath,{...credentials,password:"wrong"})).status,401);
  const result=await login();
  assert.equal(result.headers.get("location"),"/admin");
  const session=getCookie(result);
  const dashboard=await call("/admin",{headers:{cookie:session}});
  assert.equal(dashboard.headers.get("referrer-policy"),"same-origin");
  assert.match(await dashboard.text(),/Manage resources/);
  assert.equal((await post("/api/library/import",{},{cookie:session})).status,200);
  assert.deepEqual(calls,["/auth/v1/token","/auth/v1/token"]);
  assert.equal((await call("/admin/logout",{headers:{cookie:session}})).status,405);
  assert.equal((await post("/admin/logout",{},{cookie:session})).headers.get("location"),adminPath);
  assert.equal((await call("/admin",{headers:{cookie:session}})).headers.get("location"),adminPath);
});
test("an unapproved identity, forged platform headers or cross-origin post cannot log in",async t=>{
  const {call,post,calls,login,changeUid}=fixture(t);
  assert.equal((await post(adminPath,credentials,{origin:"https://outside.example.test"})).status,403);
  assert.equal((await post(adminPath,credentials,{origin:"null"})).status,403);
  assert.equal((await post(adminPath,credentials,{"sec-fetch-site":"cross-site"})).status,403);
  assert.equal((await post(adminPath,{...credentials,email:"different@example.test"})).status,401);
  const fake={"oai-authenticated-user-id":"owner","oai-authenticated-user-email":credentials.email};
  assert.equal((await call("/admin",{headers:fake})).headers.get("location"),adminPath);
  assert.deepEqual(calls,[]);
  changeUid("bdace7ee-4bd1-4cd3-a882-b63b299c94f3");
  assert.equal((await login()).status,401);
});
test("password checks are rate limited",async t=>{
  const {calls,post,login}=fixture(t);
  for(let i=0;i<20;i++)assert.equal((await post(adminPath,{...credentials,password:"wrong"})).status,401);
  assert.equal((await login()).status,429);
  assert.equal(calls.length,20);
});
test("an expired session cannot read admin content or write to the library",async t=>{
  const {DB,call,post,login}=fixture(t);
  const session=getCookie(await login());
  await DB.prepare("UPDATE portfolio_admin_sessions SET expires_at=1").bind().run();
  assert.equal((await call("/admin",{headers:{cookie:session}})).headers.get("location"),adminPath);
  assert.equal((await post("/api/library/import",{},{cookie:session})).status,403);
});
test("the preview is usable without configuration but sign-in fails closed",async t=>{
  const {call,calls,login}=fixture(t,{});
  assert.match(await (await call(adminPath)).text(),/hasn’t been connected yet/);
  assert.equal((await login()).status,503);
  assert.deepEqual(calls,[]);
});
test("a new login replaces the session cookie and revokes the old session",async t=>{
  const {call,login}=fixture(t);
  const old=getCookie(await login()), current=getCookie(await login({cookie:old}));
  assert.notEqual(old,current);
  assert.equal((await call("/admin",{headers:{cookie:old}})).headers.get("location"),adminPath);
  assert.equal((await call("/admin",{headers:{cookie:current}})).status,200);
});

test("an upstream redirect fails safely without forwarding the password",async t=>{
  const {login,calls,setRedirect}=fixture(t);
  setRedirect();
  const response=await login();
  assert.equal(response.status,503);
  assert.equal(response.headers.get("set-cookie"),null);
  assert.deepEqual(calls,["/auth/v1/token"]);
});
