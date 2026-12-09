import test from "node:test";
import assert from "node:assert/strict";
import {portfolio} from "../worker/portfolio.mjs";
import {memoryBucket,sqliteD1} from "./helpers/storage.mjs";
import {adminSettings} from "./helpers/admin-auth.mjs";

const base="https://preview.example.test";
async function fixture(t){
  const DB=sqliteD1();
  t.after(()=>DB.close());
  const keys=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
  const jwk={...(await crypto.subtle.exportKey("jwk",keys.publicKey)),alg:"ES256",use:"sig",kid:"fixture"};
  const env={...adminSettings,DB,BUCKET:memoryBucket(),PORTFOLIO_PREVIEW_JWKS:JSON.stringify({keys:[jwk]})};
  const call=(path,init={},previewEnabled=true)=>portfolio(new Request(base+path,init),env,{previewEnabled});
  const exchange=(token,headers={},preview=true)=>call("/admin/preview-session",{method:"POST",headers:{origin:base,...headers},body:new URLSearchParams({token})},preview);
  const now=Math.floor(Date.now()/1000);
  const b64=v=>Buffer.from(JSON.stringify(v)).toString("base64url");
  const sign=async(overrides={},header={})=>{
    const claims={iss:adminSettings.SUPABASE_URL+"/auth/v1",aud:"authenticated",role:"authenticated",
      sub:adminSettings.PORTFOLIO_ADMIN_USER_ID,email:adminSettings.PORTFOLIO_ADMIN_EMAIL,iat:now,exp:now+600,
      amr:[{method:"password",timestamp:now}],...overrides};
    const input=b64({alg:"ES256",kid:"fixture",...header})+"."+b64(claims);
    const signature=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},keys.privateKey,new TextEncoder().encode(input));
    return input+"."+Buffer.from(signature).toString("base64url");
  };
  return {call,exchange,sign,now};
}
test("local preview verifies a signed Supabase password token, then serves the admin using its own cookie",async t=>{
  const {call,exchange,sign}=await fixture(t);
  const login=await call("/admin/login");
  assert.match(login.headers.get("content-security-policy"),/connect-src 'self' https:\/\/previewproject\.supabase\.co/);
  assert.match(await login.text(),/data-preview-signin/);
  const script=await call("/admin/preview-auth.js");
  assert.match(await script.text(),/\/auth\/v1\/token\?grant_type=password/);
  const res=await exchange(await sign());
  assert.equal(res.status,204);
  const [cookie]=res.headers.getSetCookie();
  assert.match(cookie,/^__Host-portfolio-admin=[0-9a-f]{64};/);
  assert.match(cookie,/HttpOnly; Secure; SameSite=Strict/);
  const panel=await call("/admin",{headers:{cookie:cookie.split(";")[0]}});
  assert.match(await panel.text(),/Manage resources/);
});
test("preview rejects tampered or stale tokens, wrong identity or project, and cross-site posts",async t=>{
  const {exchange,sign,now}=await fixture(t);
  const valid=await sign(), parts=valid.split(".");
  const tampered=parts.slice(0,2).join(".")+"."+((parts[2][0]==="A"?"B":"A")+parts[2].slice(1));
  const cases=[tampered,await sign({sub:"different"}),await sign({email:"different@example.test"}),
    await sign({iss:"https://other.supabase.co/auth/v1"}),await sign({aud:"anon"}),await sign({exp:now-1}),
    await sign({iat:now-300}),await sign({amr:[{method:"otp",timestamp:now}]}),await sign({}, {alg:"none"})];
  for(const token of cases){
    const response=await exchange(token);
    assert.equal(response.status,403);
    assert.equal(response.headers.get("set-cookie"),null);
  }
  assert.equal((await exchange(valid,{origin:"https://outside.example.test"})).status,403);
});
test("production cannot use the local browser sign-in routes even with preview keys set",async t=>{
  const {call,exchange,sign}=await fixture(t);
  assert.equal(call("/admin/preview-auth.js",{},false),null);
  assert.equal(exchange(await sign(),{},false),null);
  const login=await call("/admin/login",{},false);
  assert.doesNotMatch(await login.text(),/data-preview-signin|\/admin\/preview-auth.js/);
});
