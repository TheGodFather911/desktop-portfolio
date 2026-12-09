# Admin sign-in setup

The portfolio uses Cloudflare D1 for records and sessions, and R2 for uploads. Supabase Auth checks the admin password; only the configured Supabase account can sign in. The Worker uses its own revocable, eight-hour session and never treats a Supabase token as a portfolio admin session. No email codes or outgoing email setup are needed for login.

Before publishing:

1. In Supabase Authentication → Users, provision the approved admin account after confirming ownership of the address through an agreed channel. Keep public signups disabled. Have the admin set a fresh, unique password securely. Never reuse a password shared in chat.
2. Configure the hosted Worker environment: **SUPABASE_URL**, **SUPABASE_PUBLISHABLE_KEY**, **PORTFOLIO_ADMIN_EMAIL**, and **PORTFOLIO_ADMIN_USER_ID** (the UID from Authentication → Users). Never put passwords or service-role keys in the repository. The app blocks admin operations without a valid local session.
3. Apply the schema migrations via the normal Sites deployment workflow. If the site stays private, the administrator also needs platform-level access. Do not change sharing without approval.
4. On approval, have the administrator test their password in **/admin/login** and sign out. Local tests mock the provider. Email-based account recovery through Supabase is separate from this login and would require configuring delivery if needed; it is not enabled in the portfolio.

If the admin account is not provisioned or the variables are missing, do not publish the new login yet.

## Managed local preview
If the local Worker cannot resolve Supabase, development mode can let the browser send the password directly to the configured Supabase project. The Worker still verifies Supabase’s signature, issuer, audience, account, expiry, and recent password authentication before issuing its own cookie. To opt in, put the project's public JWKS (JSON) in **PORTFOLIO_PREVIEW_JWKS** in the ignored local runtime settings; refresh it if the project rotates signing keys. This mode requires an ES256 key and its endpoints are disabled in production. Never paste a private key or Supabase secret there.
