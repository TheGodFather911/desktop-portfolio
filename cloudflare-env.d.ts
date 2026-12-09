declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    BUCKET?: R2Bucket;
    PORTFOLIO_ADMIN_EMAIL?: string;
    PORTFOLIO_ADMIN_USER_ID?: string;
    SUPABASE_URL?: string;
    SUPABASE_PUBLISHABLE_KEY?: string;
    PORTFOLIO_PREVIEW_JWKS?: string;
  }
}
