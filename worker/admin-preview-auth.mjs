const decode=new TextDecoder("utf-8",{fatal:true});
const encode=new TextEncoder();
const b64url=/^[A-Za-z0-9_-]+$/;
function bytes(part){
  if(!b64url.test(part))throw new Error("invalid encoding");
  return Uint8Array.from(atob(part.replaceAll("-", "+").replaceAll("_", "/")),character=>character.charCodeAt(0));
}
const decodePart=part=>JSON.parse(decode.decode(bytes(part)));

export function previewSigningKeys(env,enabled){
  if(!enabled||typeof env.PORTFOLIO_PREVIEW_JWKS!=="string"||env.PORTFOLIO_PREVIEW_JWKS.length>8192)return [];
  try{
    const all=JSON.parse(env.PORTFOLIO_PREVIEW_JWKS).keys;
    if(!Array.isArray(all)||all.length>8)return [];
    return all.filter(k=>k&&k.kty==="EC"&&k.crv==="P-256"&&k.alg==="ES256"&&k.use==="sig"&&
      typeof k.kid==="string"&&k.kid.length<128&&!k.d&&b64url.test(k.x??"")&&b64url.test(k.y??"")&&
      k.x.length===43&&k.y.length===43);
  }catch{return [];}
}

export async function verifyPreviewToken(token,c,keys,now){
  if(typeof token!=="string"||token.length>8192)return null;
  try{
    const segments=token.split(".");
    if(segments.length!==3||segments[0].length>1024)return null;
    const [headerPart,claimsPart,signaturePart]=segments;
    const header=decodePart(headerPart);
    if(header.alg!=="ES256"||typeof header.kid!=="string"||header.crit!==undefined)return null;
    const matching=keys.filter(key=>key.kid===header.kid);
    if(matching.length!==1)return null;
    const {kty,crv,x,y}=matching[0], signature=bytes(signaturePart);
    if(signature.length!==64)return null;
    const publicKey=await crypto.subtle.importKey("jwk",{kty,crv,x,y},{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
    if(!await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},publicKey,signature,encode.encode(headerPart+"."+claimsPart)))return null;
    const claims=decodePart(claimsPart);
    if(claims.iss!==c.url+"/auth/v1"||claims.aud!=="authenticated"||claims.role!=="authenticated"||
      claims.sub!==c.user||typeof claims.email!=="string"||claims.email.trim().toLowerCase()!==c.email||
      !Number.isSafeInteger(claims.exp)||claims.exp<=now||
      !Number.isSafeInteger(claims.iat)||claims.iat<now-120||claims.iat>now+15||
      (claims.nbf!==undefined&&(!Number.isSafeInteger(claims.nbf)||claims.nbf>now+15))||
      !Array.isArray(claims.amr)||!claims.amr.some(step=>step?.method==="password"&&Number.isSafeInteger(step.timestamp)&&step.timestamp>=now-120&&step.timestamp<=now+15))
      return null;
    return claims;
  }catch{return null;}
}

export function browserSignInScript(url,key){
  return "const auth="+JSON.stringify({url,key})+windowScript;
}

const windowScript = `;
const form=document.querySelector('form[data-preview-signin]');
if(form){
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const password=form.elements.namedItem('password'), button=form.querySelector('button');
    const message=document.querySelector('[data-preview-auth-status]');
    const email=form.elements.namedItem('email').value.trim();
    button.disabled=true;
    message.textContent='Signing in…';
    try{
      let response;
      try{
        response=await fetch(auth.url+'/auth/v1/token?grant_type=password',{
          method:'POST',headers:{apikey:auth.key,'content-type':'application/json'},
          body:JSON.stringify({email,password:password.value}),credentials:'omit',
          cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)
        });
      }finally{password.value='';}
      if(!response.ok){
        if(response.status===429)throw new Error('Too many attempts. Wait a few minutes and try again.');
        if(response.status>=500)throw new Error('Supabase is temporarily unavailable.');
        throw new Error('That email or password didn’t work.');
      }
      const {access_token}=await response.json();
      if(typeof access_token!=='string')throw new Error('Supabase didn’t return a sign-in token.');
      const result=await fetch('/admin/preview-session',{
        method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams({token:access_token}),credentials:'same-origin',
        cache:'no-store',redirect:'error'
      });
      if(result.status===403)throw new Error('That account isn’t authorized for this portfolio, or its sign-in token couldn’t be verified.');
      if(!result.ok)throw new Error('The preview couldn’t start an admin session.');
      location.assign('/admin');
    }catch(error){
      const isNetwork=error instanceof TypeError||error.name==='TimeoutError'||error.name==='AbortError';
      message.textContent=isNetwork?'The browser couldn’t reach the sign-in service.':error.message;
      button.disabled=false;
    }
  });
}
`;
