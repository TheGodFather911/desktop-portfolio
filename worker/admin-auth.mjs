import {fieldForm,FormIssue} from "./library-forms.mjs";
import {browserSignInScript,previewSigningKeys,verifyPreviewToken} from "./admin-preview-auth.mjs";

const SESSION="__Host-portfolio-admin";
const SESSION_SECONDS=8*60*60;
const RATE_SECONDS=15*60;
const OPAQUE=/^[0-9a-f]{64}$/;
const UUID=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
const time=()=>Math.floor(Date.now()/1000);
const hex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,"0")).join("");
const makeToken=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
async function digest(value){
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value))));
}
const normalizeEmail=value=>typeof value==="string"?value.trim().toLowerCase():"";
const statement=(db,sql,...params)=>db.prepare(sql).bind(...params);
const run=(db,sql,...params)=>statement(db,sql,...params).run();
const first=(db,sql,...params)=>statement(db,sql,...params).first();
function config(env){
  const url=env.SUPABASE_URL?.trim(), key=env.SUPABASE_PUBLISHABLE_KEY?.trim();
  const email=normalizeEmail(env.PORTFOLIO_ADMIN_EMAIL);
  const user=env.PORTFOLIO_ADMIN_USER_ID?.trim().toLowerCase();
  if(!env.DB||!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url??"")||
     !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key??"")||!email.includes("@")||!UUID.test(user??""))return null;
  return {url:url.replace(/\/$/,""),key,email,user,db:env.DB};
}
function token(request,name){
  const cookies=(request.headers.get("cookie")??"").split(";").map(value=>value.trim());
  const matches=cookies.filter(value=>value.startsWith(name+"="));
  if(matches.length!==1)return null;
  const value=matches[0].slice(name.length+1);
  return OPAQUE.test(value)?value:null;
}
const cookie=(name,value="",age=0)=>name+"="+value+"; Path=/; Max-Age="+age+"; HttpOnly; Secure; SameSite=Strict";
const redirect=(location,...cookies)=>{
  const headers=new Headers({Location:location,"Cache-Control":"no-store","Referrer-Policy":"no-referrer"});
  for(const value of cookies)headers.append("Set-Cookie",value);
  return new Response(null,{status:303,headers});
};
export async function hasAdminSession(request,env){
  const c=config(env), value=token(request,SESSION);
  if(!c||!value)return false;
  return Boolean(await first(c.db,"SELECT 1 FROM portfolio_admin_sessions WHERE token_hash=? AND user_id=? AND email=? AND expires_at>?",await digest(value),c.user,c.email,time()));
}
async function verifyPassword(c,email,password){
  try{
    const response=await fetch(c.url+"/auth/v1/token?grant_type=password",{
      method:"POST",headers:{apikey:c.key,"content-type":"application/json"},
      body:JSON.stringify({email,password}),redirect:"manual",signal:AbortSignal.timeout(8000)
    });
    // Workers support manual redirects, not "error". Never resend credentials to a redirect target.
    if(response.status>=300&&response.status<400)return {ok:false,status:503};
    if(!response.ok)return {ok:false,status:response.status};
    return {ok:true,status:response.status,data:await response.json()};
  }catch{return {ok:false,status:503};}
}
const matchesAdmin=(result,c)=>result.ok&&typeof result.data?.access_token==="string"&&
  result.data.user?.id?.toLowerCase()===c.user&&normalizeEmail(result.data.user?.email)===c.email;
async function rate(db,key,limit,now){
  const entry=await first(db,"INSERT INTO portfolio_admin_rate (rate_key, window_until, attempts) VALUES (?,?,1) ON CONFLICT(rate_key) DO UPDATE SET attempts=CASE WHEN window_until<=? THEN 1 ELSE attempts+1 END, window_until=CASE WHEN window_until<=? THEN excluded.window_until ELSE window_until END WHERE window_until<=? OR attempts<? RETURNING attempts",key,now+RATE_SECONDS,now,now,now,limit);
  return Boolean(entry);
}
function view(title,text,form="",error=false){
  return '<section class="panel admin-auth" aria-labelledby="auth-heading"><p class="eyebrow">Private workspace</p><h1 id="auth-heading">'+title+'</h1><p'+(error?' role="alert"':'')+'>'+text+'</p>'+form+'</section>';
}
const passwordForm='<form method="post" action="/admin/login"><label>University email<input type="email" name="email" autocomplete="username" maxlength="254" required></label><label>Password<input type="password" name="password" autocomplete="current-password" maxlength="1024" required></label><button class="button primary" type="submit">Sign in</button></form>';
function passwordPage(html,message="Sign in with your university email and password.",status=200){
  return html("Admin sign-in",view("Admin sign-in",message,passwordForm,status>=400),false,status);
}
async function createSession(request,c,now,age=SESSION_SECONDS){
  const session=makeToken(), old=token(request,SESSION);
  await c.db.batch([
    statement(c.db,"DELETE FROM portfolio_admin_sessions WHERE expires_at<=? OR token_hash=?",now,old?await digest(old):""),
    statement(c.db,"DELETE FROM portfolio_admin_rate WHERE window_until<=?",now),
    statement(c.db,"INSERT INTO portfolio_admin_sessions (token_hash,user_id,email,expires_at) VALUES (?,?,?,?)",await digest(session),c.user,c.email,now+age)
  ]);
  return cookie(SESSION,session,age);
}
export async function adminAuth(request,url,env,render,previewEnabled=false){
  const method=request.method, path=url.pathname, c=config(env), now=time();
  const keys=previewSigningKeys(env,previewEnabled);
  const localOnly=path==="/admin/preview-auth.js"||path==="/admin/preview-session";
  if(localOnly&&(!c||!keys.length))return new Response("Not found.",{status:404});
  if(path==="/admin/preview-auth.js"){
    if(method!=="GET")return new Response(null,{status:405,headers:{Allow:"GET"}});
    return new Response(browserSignInScript(c.url,c.key),{headers:{"Content-Type":"text/javascript; charset=utf-8","X-Content-Type-Options":"nosniff","Cache-Control":"no-store"}});
  }
  if(!["GET","POST"].includes(method)||(path==="/admin/logout"||path==="/admin/preview-session")&&method!=="POST")
    return new Response(null,{status:405,headers:{Allow:path==="/admin/login"?"GET, POST":"POST","Cache-Control":"no-store"}});
  if(method==="POST"&&(request.headers.get("origin")!==url.origin||
      (request.headers.has("sec-fetch-site")&&request.headers.get("sec-fetch-site")!=="same-origin")))
    return new Response("This request must come from the admin sign-in page.",{status:403,headers:{"Cache-Control":"no-store"}});
  if(path==="/admin/logout"){
    const raw=token(request,SESSION);
    if(c&&raw)await run(c.db,"DELETE FROM portfolio_admin_sessions WHERE token_hash=?",await digest(raw));
    return redirect("/admin/login",cookie(SESSION));
  }
  if(method==="GET"){
    if(await hasAdminSession(request,env))return redirect("/admin");
    if(c&&keys.length){
      const browserForm=passwordForm.replace('<form ','<form data-preview-signin ')+
        '<p role="status" aria-live="polite" data-preview-auth-status></p><script src="/admin/preview-auth.js" defer></script>';
      return render("Admin sign-in",view("Admin sign-in","Sign in with your university email and password.",browserForm),false,200,{connectOrigin:c.url});
    }
    return c?passwordPage(render):passwordPage(render,"The sign-in page is ready for preview. The authorized admin account hasn’t been connected yet.");
  }
  if(!c)return passwordPage(render,"Admin sign-in isn't configured yet.",503);
  let input;
  try{input=await fieldForm(request);}
  catch(error){if(error instanceof FormIssue)return passwordPage(render,"Could not read the sign-in form. Start again.",error.status);throw error;}
  if(path==="/admin/preview-session"){
    const verified=await verifyPreviewToken(input.get("token"),c,keys,now);
    if(!verified)return new Response(null,{status:403,headers:{"Cache-Control":"no-store"}});
    const age=Math.min(SESSION_SECONDS,verified.exp-now);
    return new Response(null,{status:204,headers:{"Cache-Control":"no-store","Set-Cookie":await createSession(request,c,now,age)}});
  }
  const email=normalizeEmail(input.get("email")), password=input.get("password");
  if(!password||password.length>1024||email!==c.email)return passwordPage(render,"That email or password didn’t work.",401);
  if(!await rate(c.db,"password:"+c.user,20,now))return passwordPage(render,"Too many attempts. Try again in a few minutes.",429);
  const result=await verifyPassword(c,email,password);
  if(!matchesAdmin(result,c)){
    if(result.status>=500)return passwordPage(render,"Sign-in is temporarily unavailable. Try again later.",503);
    if(result.status===429)return passwordPage(render,"Too many attempts. Try again in a few minutes.",429);
    return passwordPage(render,"That email or password didn’t work.",401);
  }
  return redirect("/admin",await createSession(request,c,time()));
}
