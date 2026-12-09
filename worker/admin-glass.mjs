// Owner workspace styling: the dark glass look of the public pages.
// Everything is scoped to .admin-page, so public pages keep their current CSS.
export const adminGlass = `
.admin-page{
  color-scheme:dark;
  --page:#070e17;--paper:rgba(255,255,255,.055);--ink:#eef4fb;--secondary:#a8bacb;
  --line:rgba(255,255,255,.14);--control:rgba(255,255,255,.2);--muted:rgba(255,255,255,.08);
  --primary:#f4e2bd;--primary-hover:#fff3d6;--on-primary:#101c29;--focus:#9ec8ff;
  --danger:#ffa7a7;--gold:#e0c08a;--gold-dark:#e8cfa2;--navy:rgba(12,24,38,.72);--light:#dfe9f4;
  --radius:24px;--ease:cubic-bezier(.22,.82,.22,1);
  --display:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;
}
.admin-page body{
  background-color:#070e17;color:var(--ink);
  background-image:
    radial-gradient(900px 520px at 6% -10%,#16324f 0%,transparent 62%),
    radial-gradient(760px 480px at 98% -4%,#2b2340 0%,transparent 58%),
    radial-gradient(900px 620px at 50% 108%,#123b3a 0%,transparent 60%);
  background-attachment:fixed;
}
.admin-page body::before{
  content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:
    radial-gradient(closest-side,#2f6d8f66,transparent) 8% 12%/46vmax 46vmax no-repeat,
    radial-gradient(closest-side,#5a437466,transparent) 88% 28%/40vmax 40vmax no-repeat;
  filter:blur(40px);
}
.admin-page .shell{width:min(1200px,calc(100% - 2.5rem))}
.admin-page main.shell{padding-block:clamp(1rem,3vw,1.75rem) 2rem;perspective:1500px}

/* Header and footer */
.admin-page .bar{
  position:sticky;inset-block-start:.7rem;z-index:6;margin-block-start:.7rem;
  padding:.55rem clamp(.85rem,2vw,1.15rem);border:1px solid var(--line);border-radius:18px;
  background:rgba(7,14,23,.5);backdrop-filter:blur(18px) saturate(150%);
  box-shadow:0 22px 44px -34px #000
}
.admin-page .brand{color:#e9f1f9;font-family:var(--display);font-size:1.0625rem;letter-spacing:.01em}
.admin-page .mark{
  display:grid;place-items:center;inline-size:36px;block-size:36px;border-radius:12px;
  background:linear-gradient(150deg,#f5e3be,#c9a263);color:#101c29;font:600 1.15rem/1 var(--display);
  box-shadow:0 10px 24px -12px #e3c49399,inset 0 1px 0 #fff8e6
}
.admin-page .bar nav{gap:2px;padding:4px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.045)}
.admin-page .bar nav a{
  min-height:38px;padding-inline:.85rem;border-radius:999px;color:var(--secondary);
  font-size:.875rem;font-weight:650;text-decoration:none;
  transition:color .25s var(--ease),background-color .25s var(--ease)
}
.admin-page .bar nav a:hover{color:var(--ink);background:rgba(255,255,255,.09);text-decoration:none}
.admin-page .bar nav a[aria-current]{color:#101c29;background:linear-gradient(140deg,#f7e8c8,#d9b784);box-shadow:0 8px 20px -12px #f0d9a8}
.admin-page .footer{border-block-start:1px solid var(--line);color:var(--secondary);font-size:.9rem}
.admin-page .footer a{color:#e8cfa2;text-decoration:none}
.admin-page .footer a:hover{color:#fff3d6}

/* Intro banner */
.admin-page .intro-admin{
  position:relative;overflow:hidden;
  background:linear-gradient(150deg,rgba(224,192,138,.18),rgba(255,255,255,.04) 46%),linear-gradient(210deg,rgba(24,48,72,.78),rgba(9,18,30,.8));
  border:1px solid var(--line);border-radius:var(--radius);color:var(--ink);
  box-shadow:0 34px 80px -46px #000,inset 0 1px 0 rgba(255,255,255,.18);
  backdrop-filter:blur(22px) saturate(140%)
}
.admin-page .intro-admin>*{position:relative;z-index:1}
.admin-page .intro-admin::after{
  content:"";position:absolute;z-index:0;inset:0;pointer-events:none;opacity:0;transition:opacity .55s var(--ease);
  background:radial-gradient(340px circle at var(--mx,70%) var(--my,20%),rgba(244,226,189,.2),transparent 68%)
}
.admin-page .intro-admin:hover::after{opacity:1}
.admin-page .intro-admin h1,.admin-page .panel h1{color:#fff;font-family:var(--display);letter-spacing:-.02em}
.admin-page .intro-admin p:not(.eyebrow){color:#c3d2df}
.admin-page .intro-admin a{color:#f4e2bd}
.admin-page .eyebrow{color:var(--gold);font-size:.78rem;font-weight:680;letter-spacing:.16em;text-transform:uppercase}

/* Overview tiles */
.admin-page .admin-overview{gap:.7rem}
.admin-page .admin-overview>div{
  background:linear-gradient(155deg,rgba(255,255,255,.1),rgba(255,255,255,.032));
  border:1px solid var(--line);border-radius:18px;
  box-shadow:0 24px 50px -40px #000,inset 0 1px 0 rgba(255,255,255,.16);
  backdrop-filter:blur(18px) saturate(140%)
}
.admin-page .admin-overview dt{color:var(--secondary)}
.admin-page .admin-overview dd{color:#f7ecd6;font-family:var(--display);font-size:1.7rem}

/* Side navigation and cards */
.admin-page .admin-side{
  position:sticky;inset-block-start:5.2rem;gap:.25rem;padding:.5rem;border-radius:18px;
  border:1px solid var(--line);
  background:linear-gradient(155deg,rgba(255,255,255,.09),rgba(255,255,255,.028));
  box-shadow:0 24px 50px -40px #000,inset 0 1px 0 rgba(255,255,255,.14);
  backdrop-filter:blur(18px) saturate(140%)
}
.admin-page .admin-side a{color:var(--secondary);font-weight:650;transition:color .25s var(--ease),background-color .25s var(--ease)}
.admin-page .admin-side a:hover{color:var(--ink);background:rgba(255,255,255,.09)}
.admin-page .panel,.admin-page .catalog-panel{
  border:1px solid var(--line);border-radius:var(--radius);
  background:linear-gradient(155deg,rgba(255,255,255,.1),rgba(255,255,255,.032));
  box-shadow:0 30px 70px -44px #000,inset 0 1px 0 rgba(255,255,255,.16);
  backdrop-filter:blur(22px) saturate(140%)
}
.admin-page .panel h2,.admin-page .catalog-panel h2{font-family:var(--display);color:#fdfaf3;letter-spacing:-.01em}
.admin-page .panel>p,.admin-page .catalog-panel>p{color:var(--secondary)}
.admin-page .file{
  background:rgba(255,255,255,.04);border:1px solid var(--line-soft,rgba(255,255,255,.1));border-radius:16px;
  transition:translate .35s var(--ease),border-color .35s var(--ease),background-color .35s var(--ease)
}
.admin-page .file:hover{background:rgba(255,255,255,.075);border-color:rgba(240,217,168,.34);translate:0 -3px}
.admin-page .file h3{color:#fdfaf3}
.admin-page .file p:not(.eyebrow){color:var(--secondary)}
.admin-page .status-label{background:rgba(118,214,158,.16);color:#9fe7bd;border:1px solid rgba(118,214,158,.28)}
.admin-page .status-label[data-state=unpublished]{background:rgba(255,255,255,.08);color:#c3d2df;border-color:var(--line)}

/* Forms */
.admin-page label{color:#e6eef7;font-weight:620}
.admin-page input,.admin-page select,.admin-page textarea{
  background:rgba(0,0,0,.26);border:1px solid var(--control);color:var(--ink);border-radius:12px;
  transition:border-color .25s var(--ease),box-shadow .25s var(--ease),background-color .25s var(--ease)
}
.admin-page input::placeholder,.admin-page textarea::placeholder{color:#7f93a7}
.admin-page input:focus,.admin-page select:focus,.admin-page textarea:focus{
  border-color:#e0c08a;box-shadow:0 0 0 3px rgba(224,192,138,.22),0 0 24px -6px rgba(224,192,138,.5);
  background:rgba(0,0,0,.34);outline:none
}
.admin-page label:focus-within{color:#fff3d6}
.admin-page label:focus-within>input,.admin-page label:focus-within>textarea,.admin-page label:focus-within>select{border-color:#e8cfa2}
.admin-page select option{background:#0c1725;color:var(--ink)}
.admin-page input[type=file]{background:rgba(0,0,0,.26)}
.admin-page input::file-selector-button{
  background:rgba(255,255,255,.08);border:1px solid var(--control);color:#f2e6ce;border-radius:9px;font-weight:650
}
.admin-page input::file-selector-button:hover{background:rgba(255,255,255,.14)}
.admin-page .admin-announcement{border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.035)}
.admin-page .admin-announcement summary{color:#f6faff;font-weight:650}

/* Buttons */
.admin-page .button{
  border:1px solid var(--control);border-radius:13px;background:rgba(255,255,255,.07);color:#eef4fb;
  padding-inline:1rem;font-weight:650;
  transition:background-color .25s var(--ease),color .25s var(--ease),translate .25s var(--ease),box-shadow .25s var(--ease)
}
.admin-page .button:hover{background:rgba(255,255,255,.13);color:#fff;translate:0 -1px}
.admin-page .button.primary,.admin-page .copy-link{
  background:linear-gradient(140deg,#f8e9c9,#d7b27c);border-color:transparent;color:#101c29;
  box-shadow:0 16px 34px -20px #e6c795cc,inset 0 1px 0 #fffdf4
}
.admin-page .button.primary:hover,.admin-page .copy-link:hover{background:linear-gradient(140deg,#fff2d4,#e2bf8b);color:#101c29}
.admin-page .button.warn{color:var(--danger);border-color:rgba(255,167,167,.55);background:rgba(255,120,120,.08)}
.admin-page .button.warn:hover{background:rgba(255,120,120,.16);color:#ffd0d0}
.admin-page .actions a:not(.button){color:#f2e6ce;text-decoration:none;font-weight:650}
.admin-page .actions a:not(.button):hover{color:#fff3d6;text-decoration:underline}
.admin-page .admin-status{color:#9fe7bd}
.admin-page .admin-status[data-error]{color:var(--danger)}
.admin-page .admin-link-tools [role=status]{color:#c9d8e6}
.admin-page .page-back{color:#f2e6ce;text-decoration:none}
.admin-page .page-back:hover{color:#fff3d6;text-decoration:underline}
.admin-page a{color:#f4e2bd}
.admin-page a.button{color:#eef4fb}
.admin-page a.button.primary,.admin-page a.copy-link{color:#101c29}
.admin-page :is(a,button,summary,input,select,textarea):focus-visible{outline:3px solid var(--focus);outline-offset:3px}
.admin-page .skip{background:#0c1725;color:#eef4fb;border:1px solid var(--line)}

/* Motion: cards tilt under the pointer and fade in on scroll */
.admin-page .panel,.admin-page .catalog-panel,.admin-page .file,.admin-page .admin-overview>div,.admin-page .intro-admin{
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;
  transition:transform .45s var(--ease),border-color .35s var(--ease),box-shadow .45s var(--ease)
}
.admin-page :is(.panel,.catalog-panel,.file,.admin-overview>div,.intro-admin).is-tilting{transition:transform .1s linear,border-color .35s var(--ease),box-shadow .45s var(--ease)}
@media(prefers-reduced-motion:no-preference){
  .admin-page.motion .anim{opacity:0;translate:0 18px;transition:opacity .6s var(--ease),translate .6s var(--ease)}
  .admin-page.motion .anim.is-in{opacity:1;translate:0 0}
  .admin-page body::before{animation:admin-drift 30s ease-in-out infinite alternate}
}
@keyframes admin-drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(3vmax,2vmax,0) scale(1.1)}}
/* Soft glow on the field that has the cursor */
@keyframes field-glow{
  0%,100%{box-shadow:0 0 0 3px rgba(224,192,138,.2),0 0 18px -8px rgba(224,192,138,.4)}
  50%{box-shadow:0 0 0 3px rgba(224,192,138,.32),0 0 30px -2px rgba(224,192,138,.6)}
}
@media(prefers-reduced-motion:no-preference){
  .admin-page :is(input,select,textarea):focus{animation:field-glow 2.8s ease-in-out infinite}
}
/* Fields glow in brass, not blue */
.admin-page :is(input,select,textarea):focus-visible{outline-color:rgba(224,192,138,.85)}
@media(prefers-reduced-motion:reduce){
  .admin-page :is(.panel,.catalog-panel,.file,.admin-overview>div,.intro-admin){transform:none!important}
  .admin-page body::before{animation:none}
}
@media(max-width:710px){
  .admin-page .admin-overview{grid-template-columns:repeat(auto-fit,minmax(8rem,1fr))}
  .admin-page .shell{width:calc(100% - 1.5rem)}
  .admin-page .bar{inset-block-start:.5rem;border-radius:14px}
  .admin-page .bar nav a{padding-inline:.6rem;font-size:.82rem}
  .admin-page .admin-side{position:static;inset-block-start:auto}
  .admin-page .intro-admin,.admin-page .panel,.admin-page .catalog-panel{border-radius:20px}
}
@media(max-width:520px){
  .admin-page .admin-overview{grid-template-columns:minmax(0,1fr)}
  .admin-page .admin-overview>div{display:flex;align-items:baseline;justify-content:space-between;gap:.6rem}
  .admin-page .admin-overview dd{font-size:1.4rem}
}
.admin-page .admin-site-links{display:flex;flex-wrap:wrap;gap:12px;margin-block:12px}
.admin-page .admin-site-links a{color:var(--gold);text-underline-offset:3px}
.admin-page .admin-auth{max-width:34rem;margin:clamp(30px,8vh,80px) auto}
.admin-page .admin-auth form{display:grid;gap:16px;margin-block:18px}
.admin-page .admin-auth [role="alert"]{color:var(--danger)}
.admin-page .admin-danger,.admin-page .admin-announcement>.admin-delete-form{border-color:color-mix(in srgb,var(--danger) 42%,transparent)}
.admin-page .admin-announcement>.admin-delete-form{border-block-start:1px solid;padding-block-start:1rem;margin-block-start:1rem}
.admin-page .button.danger{border:1px solid var(--danger);color:var(--danger);background:transparent}
.admin-page .button.danger:hover{background:color-mix(in srgb,var(--danger) 16%,transparent)}
`;
