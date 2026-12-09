export const adminSettings={
  SUPABASE_URL:"https://previewproject.supabase.co",
  SUPABASE_PUBLISHABLE_KEY:"sb_publishable_fixture_not_a_real_key",
  PORTFOLIO_ADMIN_EMAIL:"owner@example.test",
  PORTFOLIO_ADMIN_USER_ID:"bfc790ff-0b44-4f43-8aa8-aa0f85d0e217"
};
export async function adminSession(DB){
  const raw=Array.from(crypto.getRandomValues(new Uint8Array(32)),byte=>byte.toString(16).padStart(2,"0")).join("");
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(raw))),byte=>byte.toString(16).padStart(2,"0")).join("");
  await DB.prepare("INSERT INTO portfolio_admin_sessions (token_hash,user_id,email,expires_at) VALUES (?,?,?,?)")
    .bind(hash,adminSettings.PORTFOLIO_ADMIN_USER_ID,adminSettings.PORTFOLIO_ADMIN_EMAIL,Math.floor(Date.now()/1000)+100).run();
  return {cookie:"__Host-portfolio-admin="+raw};
}
