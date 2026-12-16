// Refract design tokens for the authenticated workspace. Routes and forms
// keep their existing behavior; the public renderer uses its own stylesheet.
export const adminGlass = `
.admin-page{
  color-scheme:dark;
  --page:#091d2a;--paper:#112d3cf2;--ink:#f4fcff;--secondary:#bed5de;
  --line:#bdefff47;--control:#bdefff53;--muted:#d6fbff15;
  --primary:#b9fff1;--primary-hover:#e1fff8;--on-primary:#092f36;--focus:#b9fff1;
  --danger:#ffb4ac;--gold:#a6f0e3;--gold-dark:#b8eadf;--navy:#0a2839;--light:#e0f2fa;
  --radius:25px;--ease:cubic-bezier(.2,.8,.2,1);
  --display:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;
  scroll-padding-top:7rem;
}
.admin-page body{
  color:var(--ink);font-family:var(--display);isolation:isolate;background:#091d2a radial-gradient(ellipse at 82% 28%,#16677a 0%,#15394e 40%,#091d2a 76%) fixed no-repeat;
}
.admin-page .aurora{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.admin-page .aurora svg{width:100%;height:100%;display:block;opacity:.54}
.admin-page .shell{width:min(1160px,calc(100% - 3.5rem))}
.admin-page main.shell{padding-block:clamp(1rem,3vw,1.75rem) 2rem}
.admin-page .bar{
  position:sticky;inset-block-start:.7rem;z-index:6;margin-block-start:.7rem;
  padding:.65rem clamp(.8rem,2.2vw,1.4rem);min-height:65px;border:1px solid var(--line);border-radius:35px;
  background:linear-gradient(151deg,#255165ed,#10303aed 72%,#397185cc);
  backdrop-filter:blur(20px) saturate(155%);box-shadow:inset 0 1px 0 #d5ffff55,0 12px 28px #04101c60;
}
.admin-page .brand{color:var(--ink);font-family:var(--display);font-size:1.0625rem;font-weight:760;letter-spacing:-.035em}
.admin-page .mark{
  display:grid;place-items:center;inline-size:37px;block-size:37px;flex:none;border-radius:13px;
  background:linear-gradient(140deg,#d5fff4,#83c9cd 55%,#79a5d9);color:#09242c;font:700 1.35rem/1 Georgia,serif;
  box-shadow:inset 0 1px 1px white,0 7px 21px #05162075;
}
.admin-page .bar nav{gap:3px;padding:4px;border:1px solid var(--line);border-radius:999px;background:#10303a70}
.admin-page .bar nav a{min-height:38px;padding-inline:.8rem;border-radius:999px;color:#d3ecf5;font-size:.83rem;font-weight:700;text-decoration:none;transition:background .2s var(--ease)}
.admin-page .bar nav a:hover{color:#f4fcff;background:#e1fbff22}
.admin-page .bar nav a[aria-current]{color:#052629;background:radial-gradient(ellipse at 44% 0%,#eafffa 3%,#bdf8ed 58%,#82d3cf);box-shadow:inset 0 3px 5px #ffffffe0,0 0 16px #9bfff74a}
.admin-page .footer{border-block-start:1px solid var(--line);color:var(--secondary);font-size:.85rem}
.admin-page .footer form{margin:0}
.admin-page a{color:var(--gold);text-underline-offset:3px}
.admin-page .footer a:hover,.admin-page .page-back:hover{color:#fff}

.admin-page .intro-admin{
  position:relative;isolation:isolate;overflow:hidden;min-height:184px;padding:clamp(1.6rem,4vw,3rem);
  border:1px solid var(--line);border-radius:30px;background:linear-gradient(112deg,#0b293bea 15%,#124553c7 65%,#398e9f55);
  box-shadow:inset 0 1px 1px #baf5ff36,0 24px 56px -36px #02121c;
}
.admin-page .intro-admin::before{
  content:"§";display:grid;place-items:center;position:absolute;z-index:-1;pointer-events:none;right:6%;top:50%;width:clamp(110px,18vw,220px);aspect-ratio:1;transform:translateY(-50%) rotate(-13deg);
  font:400 clamp(4rem,10vw,8rem)/1 Georgia,serif;border-radius:50%;color:#e6fff6bc;text-shadow:0 0 18px #87ffde;
  border:1px solid #cafff985;background:radial-gradient(ellipse at 30% 15%,#d0fff7af,transparent 30%),radial-gradient(ellipse at 80% 81%,#aa92f9ab,transparent 55%),linear-gradient(155deg,#348ba44f,#08303a85);
  box-shadow:inset 4px 7px 18px #cafff582,inset -5px -5px 17px #bca5f6b5,0 0 0 15px #c4ffff18,0 0 0 30px #c4ffff0f,0 20px 50px #022d4688;
}
.admin-page .intro-admin>*{position:relative;max-width:70%}
.admin-page :is(.intro-admin,.panel) h1{font-family:var(--display);color:var(--ink);font-weight:670;font-size:clamp(2.15rem,5vw,4.4rem);letter-spacing:-.065em;line-height:1.05;overflow-wrap:anywhere}
.admin-page .intro-admin p:not(.eyebrow){color:#d4e9ef;margin-block-start:.8rem;line-height:1.55}
.admin-page .eyebrow{color:#b5fdef;font-size:.75rem;font-weight:730;letter-spacing:.13em;text-transform:uppercase}
.admin-page .admin-overview{gap:.65rem}
.admin-page .admin-overview>div{padding:.9rem 1.05rem;background:linear-gradient(145deg,#1e4c60d9,#0d2838ef);border:1px solid var(--line);border-radius:18px;box-shadow:inset 0 1px 1px #c7f7ff30}
.admin-page .admin-overview dt{color:var(--secondary);font-size:.85rem}
.admin-page .admin-overview dd{color:#d4fff3;font-size:1.7rem;font-weight:680}

.admin-page .admin-layout{grid-template-columns:minmax(11rem,.25fr) minmax(0,1fr);gap:1.1rem}
.admin-page .admin-side{
  position:sticky;inset-block-start:6.2rem;gap:.25rem;padding:.48rem;border:1px solid var(--line);border-radius:21px;
  background:linear-gradient(145deg,#214b5dd9,#0c2b3dea);backdrop-filter:blur(14px) saturate(135%);box-shadow:inset 0 1px 1px #c7f7ff38;
}
.admin-page .admin-side a{color:#def3f9;border-radius:14px;font-size:.9rem;font-weight:670;transition:background .2s var(--ease),color .2s var(--ease)}
.admin-page .admin-side a:hover,.admin-page .admin-side a:focus-visible{color:#fff;background:#adffff21}
.admin-page .admin-side a[aria-current]{color:#092a31;background:#bff9ed;box-shadow:inset 0 1px 1px #fff}
.admin-page .panel,.admin-page .catalog-panel{
  border:1px solid var(--line);border-radius:var(--radius);background:linear-gradient(155deg,#17394aee,#0d2736f4);
  box-shadow:0 26px 49px -38px #02131c,inset 0 1px 1px #baf5ff30;
}
.admin-page .panel h2,.admin-page .catalog-panel h2{font-family:var(--display);font-size:clamp(1.35rem,3vw,2rem);font-weight:690;color:var(--ink);letter-spacing:-.042em}
.admin-page .panel>p,.admin-page .catalog-panel>p{color:var(--secondary);line-height:1.55}
.admin-page .file{background:#092331b8;border:1px solid var(--line);border-radius:16px;padding:.85rem 1rem;transition:border-color .2s}
.admin-page .file:hover{border-color:#ade9e990}
.admin-page .file h3{color:var(--ink);font-family:var(--display);font-size:1.06rem}
.admin-page .file p:not(.eyebrow){color:var(--secondary)}
.admin-page .status-label{background:#21604fa0;color:#baffdf;border:1px solid #82f8be75;border-radius:99px;font-size:.69rem}
.admin-page .status-label[data-state=unpublished]{background:#59462688;color:#ffe1a8;border-color:#ffc7736b}
.admin-page .status-label[data-state=deleting]{background:#5b302f;color:var(--danger);border-color:#fb9e986b}

.admin-page label{color:#e5f4fa;font-size:.9rem;font-weight:640}
.admin-page :is(input,select,textarea){background:#082332;border:1px solid var(--control);color:var(--ink);border-radius:12px;font-size:1rem;min-width:0;width:100%;transition:border-color .2s,box-shadow .2s}
.admin-page :is(input,textarea)::placeholder{color:#9bbbc8}
.admin-page :is(input,select,textarea):focus{border-color:#a0fff0;box-shadow:0 0 0 3px #99fff135,0 0 16px #71e8d830;outline:none}
.admin-page select option{background:#143649;color:var(--ink)}
.admin-page input[type=file]{background:#092533;border-style:dashed;min-height:48px}
.admin-page input::file-selector-button{background:#245168;border:1px solid #bdefff68;color:#e8fff9;border-radius:8px;font-weight:650}
.admin-page #publish form{max-width:none;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.admin-page #publish form>label:has(:is(input[type=file],textarea,[name=status])),.admin-page #publish form>[role=status]{grid-column:1/-1}
.admin-page .admin-announcement{border:1px solid var(--line);border-radius:14px;background:#0d2733ae}
.admin-page .admin-announcement summary{color:var(--ink);font-weight:690}
.admin-page .button{border:1px solid var(--control);border-radius:22px;min-height:42px;background:#ffffff10;color:var(--ink);padding-inline:1rem;font-weight:690;transition:background .2s,color .2s,box-shadow .2s}
.admin-page .button:hover{background:#aeffff28;color:#fff}
.admin-page .button.primary,.admin-page .copy-link,.admin-page a.button.primary{color:#092f36;background:linear-gradient(150deg,#e2fff7,#a6eee1);border-color:#e7fff4ac;box-shadow:0 12px 26px -14px #7cffe7aa,inset 0 1px 0 white}
.admin-page :is(.button.primary,.copy-link):hover{color:#092f36;background:#e3fff7}
.admin-page .button.warn{color:#ffe1a8;border-color:#ffc77382;background:#dc8f2117}
.admin-page .button.warn:hover{color:#fff0cf;background:#dc8f2135}
.admin-page .button.danger{border:1px solid #ffb4acb3;color:var(--danger);background:#ff766b14}
.admin-page .button.danger:hover{background:#ff766b38;color:#ffd7d2}
.admin-page .admin-danger,.admin-page .admin-announcement>.admin-delete-form{border-color:#ffb4ac6e}
.admin-page .admin-announcement>.admin-delete-form{border-block-start:1px solid;padding-block-start:1rem;margin-block-start:1rem}
.admin-page .admin-status{color:#a8ffdf}
.admin-page .admin-status[data-error],.admin-page .admin-auth [role=alert]{color:var(--danger)}
.admin-page .admin-site-links{display:flex;flex-wrap:wrap;gap:12px;margin-block:12px}
.admin-page .admin-auth{max-width:35rem;margin:clamp(2rem,8vh,5rem) auto}
.admin-page .admin-auth form{display:grid;gap:1rem;margin-block:1rem}
.admin-page .admin-auth h1{font-size:clamp(2.1rem,5vw,3.5rem)}
.admin-page :is(a,button,summary,input,select,textarea):focus-visible{outline:2px solid var(--focus);outline-offset:3px}
.admin-page .skip{background:#d2fff3;color:#092828;border:1px solid var(--line)}

@media(prefers-reduced-motion:no-preference){
 .admin-page.motion .anim{opacity:0;translate:0 9px;transition:opacity .44s var(--ease),translate .44s var(--ease)}
 .admin-page.motion .anim.is-in{opacity:1;translate:0 0}
}
@media(prefers-reduced-motion:reduce){
 .admin-page *, .admin-page *::before,.admin-page *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
@media(prefers-reduced-transparency:reduce){.admin-page :is(.bar,.admin-side,.panel,.catalog-panel,.intro-admin){background:#123746;backdrop-filter:none}.admin-page .aurora{opacity:.26}}
@media(max-width:710px){
 .admin-page .shell{width:calc(100% - 1.5rem)}
 .admin-page .bar{inset-block-start:.45rem;border-radius:21px}
 .admin-page .admin-layout{grid-template-columns:minmax(0,1fr);gap:.8rem}
 .admin-page .admin-side{position:static;display:flex;flex-wrap:wrap}
 .admin-page .admin-side a{padding-inline:.55rem}
 .admin-page .intro-admin{min-height:150px}
 .admin-page .intro-admin::before{opacity:.62;right:4%}
 .admin-page .intro-admin>*{max-width:84%}
}
@media(max-width:520px){
 .admin-page .bar{display:flex;justify-content:space-between;row-gap:.45rem;column-gap:.25rem;flex-wrap:wrap}
 .admin-page .bar nav{padding:3px;max-width:100%}
 .admin-page .bar nav a{min-height:34px;padding-inline:.5rem;font-size:.75rem}
 .admin-page .brand{font-size:.94rem}
 .admin-page .mark{width:28px;height:28px;border-radius:8px}
 .admin-page .admin-overview{grid-template-columns:minmax(0,1fr)}
 .admin-page .admin-overview>div{display:flex;align-items:baseline;justify-content:space-between;gap:.6rem;padding:.65rem .9rem}
 .admin-page .admin-overview dd{font-size:1.35rem}
 .admin-page #publish form{grid-template-columns:minmax(0,1fr)}
 .admin-page .intro-admin::before{opacity:.4}
}
`;
