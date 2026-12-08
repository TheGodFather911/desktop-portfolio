// UI UX Pro Max direction: institutional navy, Swiss grid, academic display type.
export const editorialStyle = `
:root{
  color-scheme:light;--page:#f6f5f2;--paper:#fff;--ink:#12243b;--secondary:#4c5d70;--navy:#112840;
  --primary:#1e3a5f;--primary-hover:#294f79;--on-primary:#fff;--muted:#eaf0f7;--line:#cbd5e2;
  --control:#8191a6;--gold:#e8c690;--gold-dark:#78511e;--light:#e1eaf4;--danger:#872b2b;
  --radius:16px;--focus:#1c5f9c;--measure:1200px;--sans:system-ui,-apple-system,"Segoe UI",sans-serif;
  --display:Garamond,"Palatino Linotype",Georgia,serif;
}
*{box-sizing:border-box}
html{scroll-padding-block-start:1.2rem}
body{margin:0;background:var(--page);color:var(--ink);font:1rem/1.58 var(--sans)}
h1,h2,h3,p,figure{margin:0}
h1,h2,h3{line-height:1.12;overflow-wrap:anywhere}
a{color:var(--primary);text-underline-offset:.22em}
a:hover{color:var(--primary-hover)}
:where(a,button,summary,input,select,textarea):focus-visible{outline:3px solid var(--focus);outline-offset:4px}
[hidden]{display:none!important}
.shell{width:min(var(--measure),calc(100% - 2.5rem));margin-inline:auto}
.skip{position:absolute;inset-block-start:0;inset-inline-start:1rem;z-index:5;transform:translateY(-120%);background:var(--paper);padding:.8rem 1rem;border-radius:8px;font-weight:750}
.skip:focus{transform:none}
.bar,.footer{display:flex;align-items:center;justify-content:space-between;gap:.85rem 1.3rem;flex-wrap:wrap}
.bar{min-height:76px;padding-block:.7rem;border-block-end:1px solid var(--line)}
.bar nav,.foot-links{display:flex;align-items:center;gap:.5rem 1.25rem;flex-wrap:wrap}
.bar nav a,.footer a:not(.brand){display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:650}
.bar nav a:hover,.footer a:hover{text-decoration:underline}
.brand{display:inline-flex;gap:.75rem;align-items:center;line-height:1.14;text-decoration:none;font-weight:770;color:var(--ink);min-height:44px}
.mark{flex:none;color:var(--gold-dark);font:600 1.5rem/1 Georgia,serif}
.languages{display:flex;gap:.25rem;padding:.18rem;border:1px solid var(--line);border-radius:11px;background:var(--paper)}
.languages a{display:grid;place-items:center;inline-size:44px;block-size:44px;text-decoration:none;border-radius:8px;font-weight:780}
.languages a[aria-current]{background:var(--navy);color:var(--on-primary)}
.languages a:not([aria-current]):hover{background:var(--muted)}
.eyebrow{font-size:.86rem;font-weight:730;color:var(--gold-dark);line-height:1.35;margin-block-end:.55rem}
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);align-items:center;gap:clamp(1.5rem,4vw,3rem);margin-block:1.5rem 3rem;padding:clamp(1.5rem,5vw,4rem);background:var(--navy);color:var(--on-primary);border-radius:16px;overflow:hidden}
.hero-copy{min-width:0}
.hero .eyebrow{color:var(--gold);margin-block-end:1rem;font-weight:600}
.portfolio-credit{font-family:var(--display);font-size:clamp(3rem,6.35vw,6rem);font-weight:800;letter-spacing:-.047em;line-height:.98;max-inline-size:13ch;text-wrap:balance}
.portfolio-affiliation{color:var(--light);font-size:clamp(1rem,1.55vw,1.14rem);margin-block-start:1.15rem;max-inline-size:43ch}
.hero .button.primary{margin-block-start:1.5rem;background:var(--gold);color:var(--navy);border-color:var(--gold)}
.hero .button.primary:hover{background:#f5d9ac;color:var(--navy)}
.hero .button:focus-visible{outline-color:var(--gold)}
.law-visual{min-inline-size:0;margin:0;position:relative}
.law-art{display:block;inline-size:100%;block-size:auto;aspect-ratio:640/460}
.button,.quiet,.resource-download,.resource-apply{display:inline-flex;min-height:44px;justify-content:center;align-items:center;gap:.48rem;padding:.55rem .9rem;border:1px solid var(--control);border-radius:9px;background:var(--paper);color:var(--primary);font:inherit;font-weight:710;line-height:1.25;text-decoration:none;cursor:pointer}
.button:hover,.quiet:hover{background:var(--muted);color:var(--primary)}
.button.primary,.resource-download,.resource-apply{background:var(--primary);border-color:var(--primary);color:var(--on-primary)}
.button.primary:hover,.resource-download:hover,.resource-apply:hover{background:var(--primary-hover);color:var(--on-primary)}
button:disabled{opacity:.64;cursor:default}
.resource-icon{flex:none;vertical-align:middle;width:18px;height:18px}
h2{font-family:var(--display);font-size:clamp(2.05rem,4.4vw,3.45rem);letter-spacing:-.03em;font-weight:700}
h3{font-size:1.13rem}
.section{margin-block-end:2.8rem}
.library{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:clamp(1.05rem,3.8vw,2.7rem);min-width:0}
.resource-heading{display:flex;justify-content:space-between;align-items:end;gap:1rem;flex-wrap:wrap}
.resource-heading h2{margin-block-end:.5rem}
.resource-intro p:not(.eyebrow){color:var(--secondary);max-inline-size:56ch}
.format-tabs{display:flex;gap:0 .75rem;flex-wrap:wrap;margin-block:.5rem 0;border-block-end:1px solid var(--line)}
.format-tabs a{display:inline-flex;align-items:center;gap:.5rem;min-height:44px;padding:.5rem .75rem;border-block-end:2px solid transparent;color:var(--secondary);text-decoration:none;font-weight:600;font-size:.875rem}
.format-tabs a:hover{background:var(--muted);color:var(--ink)}
.format-tabs a[aria-current]{color:var(--ink);border-color:var(--gold-dark)}
.format-tabs a span{color:var(--secondary);font-size:.8125rem;font-variant-numeric:tabular-nums}
.resource-controls{display:grid;grid-template-columns:minmax(0,2fr) minmax(10rem,1fr) auto;align-items:end;gap:.75rem;margin-block-start:1.5rem}
.resource-controls label{gap:.35rem}.resource-input{position:relative;display:block;min-width:0}.resource-input input{padding-inline-start:2.45rem}
.resource-input>.resource-icon{position:absolute;inset-inline-start:.7rem;inset-block-start:50%;transform:translateY(-50%);color:var(--secondary);pointer-events:none}
label{display:grid;gap:.4rem;color:var(--ink);font-weight:650;min-width:0}
input,select,textarea{width:100%;min-width:0;min-height:44px;border:1px solid var(--control);background:var(--paper);color:var(--ink);border-radius:8px;font:inherit;font-weight:400;padding:.51rem .68rem}
input::placeholder,textarea::placeholder{color:var(--secondary);opacity:1}
textarea{resize:vertical}
.resource-results{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;margin-block:1rem .4rem;color:var(--secondary);font-weight:650}
.resource-results a{display:inline-flex;align-items:center;min-height:44px;font-weight:650}
.resource-list{display:grid;gap:0;border-block-start:1px solid var(--line)}
.resource-card{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.45rem 1rem;padding:1rem .45rem;border-block-end:1px solid var(--line)}
.resource-card:focus-within,.resource-card:hover{background:var(--page)}
.resource-info{display:flex;align-items:flex-start;gap:.7rem;min-width:0}
.resource-name,.resource-copy{min-width:0;overflow-wrap:anywhere}
.resource-symbol,.resource-empty>.resource-icon,.topic-icon{display:grid;place-items:center;inline-size:44px;block-size:44px;border-radius:10px;background:var(--muted);color:var(--primary);flex:none}
.resource-meta{display:flex;align-items:center;gap:.25rem .65rem;flex-wrap:wrap;color:var(--secondary);font-size:.86rem}
.resource-type{color:var(--primary);font-weight:650}
.resource-copy h3{margin-block:.3rem .15rem}
.resource-copy p{color:var(--secondary);margin-block:.15rem}
.resource-filename{font-size:.88rem}
.resource-player{grid-column:1/-1}
.resource-player summary{display:inline-flex;align-items:center;gap:.45rem;min-height:44px;padding:.42rem .68rem;color:var(--primary);border:1px solid var(--line);border-radius:8px;cursor:pointer;font-weight:670;list-style:none;background:var(--paper)}
.resource-player summary::-webkit-details-marker{display:none}
.resource-player summary:hover,.resource-player[open] summary{background:var(--muted);border-color:var(--control)}
.resource-player audio,.resource-player video{display:block;width:100%;margin-block:.7rem;max-height:32rem}
.resource-player video{background:var(--navy);border-radius:10px}
.preview-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.preview-panel{display:grid;gap:.55rem;padding-block:.65rem .25rem}
.preview-panel iframe{display:block;inline-size:100%;block-size:clamp(320px,64vh,765px);border:1px solid var(--line);border-radius:10px;background:var(--paper)}
.preview-format-note,.preview-external{color:var(--secondary);font-size:.875rem}
.preview-external{justify-self:start;display:inline-flex;align-items:center;min-height:44px;color:var(--primary)}
.resource-empty{display:flex;align-items:center;gap:.75rem;background:var(--page);padding:1rem;border:1px dashed var(--control);border-radius:10px}
.resource-empty>.resource-icon{padding:.56rem}
.resource-empty p{color:var(--secondary)}
.academic-announcements h2{margin-block-end:.85rem}
.academic-announcements article{padding-block:.55rem;border-block-end:1px solid var(--line)}
.academic-announcements article:last-child{border:0}
.academic-announcements article p{margin-top:.3rem;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--secondary)}
.teaching{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1fr);gap:clamp(1.2rem,6vw,5rem);padding-block:1.2rem}
.teaching header p:last-child{color:var(--secondary);margin-block-start:.8rem;max-inline-size:44ch}
.topics{list-style:none;padding:0;margin:0;border-block-start:1px solid var(--line)}
.topics li{display:flex;align-items:center;gap:.65rem;padding:.9rem 0;border-block-end:1px solid var(--line)}
.topics li p{color:var(--secondary);font-size:.92rem;margin-block-start:.25rem}
.footer{border-block-start:1px solid var(--line);padding-block:1rem 1.5rem;margin-block-start:2rem}
[dir=rtl] body{font-family:Tahoma,Arial,sans-serif;line-height:1.7}
[dir=rtl] h2{font-family:"Noto Naskh Arabic","Times New Roman",serif;letter-spacing:0;line-height:1.35}
@media(max-width:680px){.resource-controls{grid-template-columns:minmax(0,1fr) auto}.resource-search{grid-column:1/-1}}
@media(max-width:700px){.shell{width:min(var(--measure),calc(100% - 1.75rem))}.sitebar nav{order:3;inline-size:100%}.hero{grid-template-columns:1fr;gap:1rem;margin-block:1rem 2rem;padding:1.5rem;border-radius:12px}.portfolio-credit{font-size:clamp(2.7rem,11vw,4.5rem);max-inline-size:none;text-wrap:initial}.law-art{max-block-size:295px}.library{border-radius:13px}.teaching{grid-template-columns:1fr}.resource-card{grid-template-columns:minmax(0,1fr)}.resource-actions .resource-download{width:100%}.resource-player summary{width:100%;justify-content:center}.resource-heading{align-items:start}.resource-results{gap:0 .65rem}}
@media(max-width:410px){.format-tabs{gap:.35rem}.format-tabs a{padding-inline:.55rem}.hero .button{width:100%}.resource-symbol{inline-size:36px;block-size:36px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.001ms!important;transition-duration:.001ms!important}}
/* Owner workspace */
.admin-page .shell{width:min(var(--measure),calc(100% - 2.5rem))}
.admin-page main{min-block-size:60vh}
.intro-admin{padding:clamp(1.2rem,4vw,2.5rem);margin-block:1.4rem 1.6rem;background:var(--navy);color:var(--on-primary);border-radius:var(--radius)}
.intro-admin .eyebrow{color:var(--gold)}
.intro-admin h1,.admin-page .panel h1{font-family:var(--display);font-size:clamp(2.3rem,6vw,4.6rem);letter-spacing:-.025em}
.intro-admin p:not(.eyebrow){color:var(--light);margin-block-start:.55rem;max-inline-size:62ch}
.intro-admin a{color:var(--gold);display:inline-flex;align-items:center;min-height:44px}
.intro-admin a:focus-visible{outline-color:var(--gold)}
.admin-overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem;margin-block-end:1.4rem}
.admin-overview>div{min-width:0;overflow-wrap:anywhere;background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:.75rem .9rem;display:grid;gap:.2rem}
.admin-overview dt{color:var(--secondary);font-size:.85rem;font-weight:670}
.admin-overview dd{margin:0;font-size:1.4rem;font-weight:790;font-variant-numeric:tabular-nums}
.admin-layout{display:grid;grid-template-columns:minmax(9rem,.27fr) minmax(0,1fr);gap:1rem;align-items:start}
.admin-layout>.admin-content{display:grid;min-width:0;gap:1rem}
.admin-side{display:grid;gap:.35rem;border:1px solid var(--line);background:var(--paper);padding:.55rem;border-radius:12px}
.admin-side a{display:flex;align-items:center;min-height:44px;padding:.44rem .65rem;text-decoration:none;border-radius:7px;font-weight:680}
.admin-side a:hover{background:var(--muted)}
.admin-page .panel,.admin-page .catalog-panel{background:var(--paper);border:1px solid var(--line);padding:clamp(1rem,3vw,1.7rem);border-radius:var(--radius);margin:0;min-width:0}
.admin-page .panel>p,.admin-page .catalog-panel>p{color:var(--secondary);margin-block:.45rem .85rem}
.admin-page form{display:grid;gap:.85rem;margin-block-start:.75rem;max-inline-size:40rem}
.admin-page form .button{justify-self:start}
.admin-page input[type=file]{padding:.55rem;background:var(--page)}
.admin-page input::file-selector-button{font:inherit;font-weight:680;color:var(--primary);border:1px solid var(--control);border-radius:6px;padding:.4rem;background:var(--paper);margin-inline-end:.6rem;cursor:pointer}
.admin-page .files{display:grid;gap:.55rem;margin-block:1rem}
.admin-page .file{display:flex;justify-content:space-between;align-items:center;gap:.65rem;flex-wrap:wrap;background:var(--page);padding:.75rem;border:1px solid var(--line);border-radius:9px}
.admin-page .file :is(h3,p){overflow-wrap:anywhere}
.admin-page .file p:not(.eyebrow){color:var(--secondary)}
.admin-page .file .eyebrow{margin-block-end:.32rem}
.admin-page .actions{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}
.admin-page .actions a:not(.button){display:inline-flex;min-height:44px;align-items:center}
.admin-announcement{margin-block-start:.75rem;border:1px solid var(--line);border-radius:9px;padding:.35rem .65rem}
.admin-announcement summary{min-height:44px;display:list-item;cursor:pointer;font-weight:700;padding-block:.55rem}
.admin-announcement[open]{padding-block-end:.85rem}
.admin-status{color:var(--primary);min-height:1.2rem}
.admin-status:empty{display:none}
.admin-status[data-error]{color:var(--danger)}
.admin-page .page-back{margin-block-start:.75rem}
@media(max-width:710px){.admin-page .shell{width:calc(100% - 1.75rem)}.admin-layout{grid-template-columns:minmax(0,1fr)}.admin-side{display:flex;flex-wrap:wrap}.admin-side a{padding-inline:.45rem}.admin-overview>div{padding:.5rem}.admin-page form .button{justify-self:stretch}}
.status-label{display:inline-flex;padding:.18rem .48rem;border-radius:6px;background:#e5f2e9;color:#255239}
.status-label[data-state=unpublished]{background:#eceff4;color:#38475a}
.admin-page .button.warn{color:var(--danger);border-color:var(--danger)}
.admin-page .button.warn:hover{background:#fff1f1;color:var(--danger)}

/* Fast feedback stays separate from decorative motion. The scales never animate. */
:root{--motion-response:145ms;--motion-reveal:260ms;--motion-ease:cubic-bezier(.2,.7,.25,1);--gold-rule:#dcb977}
.hero-copy .portfolio-affiliation{margin-block-start:.95rem}


.library-feedback{margin-block:.55rem 0;color:var(--secondary);font-size:.9rem}
.resource-content[aria-busy=true]{cursor:progress}
.admin-link-tools{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap;margin-block-start:.75rem}
.admin-link-tools [role=status]{color:var(--light);font-size:.9rem}
.copy-link{background:var(--gold);border-color:var(--gold);color:var(--navy)}
.copy-link:hover{background:#f5d9ac;color:var(--navy)}
.copy-link:focus-visible{outline-color:var(--gold)}
@keyframes campus-appear{from{opacity:.55;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@keyframes campus-feedback{from{transform:translateX(-110%)}to{transform:translateX(360%)}}
@keyframes campus-feedback-rtl{from{transform:translateX(110%)}to{transform:translateX(-360%)}}
@media(prefers-reduced-motion:no-preference){
  :is(.button,.format-tabs a,.resource-player summary,.resource-download,.resource-apply,.admin-side a){transition:color var(--motion-response),background-color var(--motion-response),border-color var(--motion-response)}
  .resource-content[data-updated]>*,.resource-player[open] .preview-panel,.admin-announcement[open] form{animation:campus-appear var(--motion-reveal) var(--motion-ease) both}
  .hero-copy{animation:campus-appear 350ms var(--motion-ease) both}
  form[data-saving] [type=submit]{position:relative;overflow:hidden}
  form[data-saving] [type=submit]::after{content:"";position:absolute;inset-block-end:0;inset-inline-start:0;width:29%;height:3px;background:var(--gold);animation:campus-feedback 1s linear 4}
  [dir=rtl] form[data-saving] [type=submit]::after{animation-name:campus-feedback-rtl}
}
`;
