export const orbitStyle=String.raw`
*,*::before,*::after{box-sizing:border-box}
:root{--canvas:#eceef9;--paper:#fafbff;--ink:#22263c;--muted:#535974;--line:#d9dcec;--deep:#292e4b;--focus:#4649bb;--width:1160px;--gutter:clamp(16px,4vw,66px);--ui:system-ui,-apple-system,"Segoe UI",sans-serif;--spring:cubic-bezier(.2,.76,.28,1.12);--out:cubic-bezier(.18,.74,.26,1);font-family:var(--ui);color:var(--ink);background:var(--canvas);color-scheme:light;scroll-padding-block-start:86px;scroll-padding-block-end:128px}
[dir=rtl]{--ui:Tahoma,"Segoe UI",Arial,sans-serif}
body{margin:0;min-block-size:100svh;background:radial-gradient(ellipsis at 12% 84%,#dbe1f8,transparent 62%),radial-gradient(ellipse at 89% 75%,#dfe2f6,transparent 56%),var(--canvas)}
a{color:#4043a1;text-underline-offset:.2em}
a,button,input{touch-action:manipulation}
[hidden]{display:none!important}
:focus-visible{outline:2px solid var(--focus);outline-offset:4px}
:is(a,button,input){-webkit-tap-highlight-color:transparent}
h1,h2,h3,p{margin:0}
h1,h2,h3{text-wrap:balance}
h1{font-size:clamp(2.4rem,5vw,5.35rem);line-height:.985;font-weight:770;letter-spacing:-.073em}
h2{font-size:clamp(1.42rem,2.5vw,2.7rem);line-height:1.08;font-weight:750;letter-spacing:-.057em}
h3{font-size:clamp(1.05rem,1.55vw,1.35rem);line-height:1.26;font-weight:720;letter-spacing:-.025em}
[dir=rtl] :is(h1,h2,h3){letter-spacing:0;line-height:1.35}
[dir=rtl] h1{font-size:clamp(2.18rem,4.4vw,4.3rem)}
.skip{position:fixed;z-index:12;inset-block-start:10px;inset-inline-start:12px;transform:translateY(-160%);background:var(--paper);color:var(--focus);padding:12px 17px;border:1px solid var(--focus);border-radius:8px}
.skip:focus{transform:none}
.shell,.mast-inner{width:min(100% - var(--gutter)*2,var(--width));margin-inline:auto}
.mast{position:relative;z-index:3}
.mast-inner{display:flex;justify-content:space-between;align-items:center;gap:12px;min-block-size:clamp(74px,9vw,105px);border-block-end:1px solid #cbd0e4}
.wordmark{display:inline-flex;gap:10px;align-items:center;color:var(--ink);font-size:clamp(.9rem,1.7vw,1.22rem);line-height:1.13;font-weight:760;letter-spacing:-.047em;text-decoration:none}
[dir=rtl] .wordmark{letter-spacing:0}
.brand-mark{display:grid;place-items:center;inline-size:36px;block-size:36px;border-radius:10px;background:var(--deep);color:white;font:700 23px/1 Georgia,serif;flex:none}
.wordmark:hover .brand-mark{background:#4c518d}
.lang{display:flex;gap:2px;align-items:center;border:1px solid #cacfe5;border-radius:99px;background:#e4e7f5;padding:3px;font-size:.86rem;font-weight:650;flex:none}
.lang a{display:grid;place-items:center;min-inline-size:43px;min-block-size:42px;padding-inline:8px;color:var(--muted);text-decoration:none;border-radius:99px}
.lang a:hover,.lang a[aria-current]{color:var(--deep)}
.lang a[aria-current]{background:var(--paper);box-shadow:0 2px 4px #1f27431a}
.canvas{display:grid;min-block-size:calc(100svh - 179px);align-items:center;padding-block:clamp(30px,5.5vw,77px) 145px}
main{min-inline-size:0;max-inline-size:100%}
main:focus-visible{outline-offset:8px;border-radius:8px}
.desk{display:grid;grid-template-columns:minmax(0,1.31fr) minmax(0,1fr);align-items:center;gap:clamp(14px,3vw,42px)}
.card,.window{position:relative;min-inline-size:0;border-radius:clamp(16px,2.15vw,27px)}
.profile{isolation:isolate;overflow:hidden;display:flex;flex-direction:column;justify-content:center;min-block-size:clamp(305px,36vw,436px);background:var(--paper);padding:clamp(25px,4.4vw,61px);border:1px solid #d7dbed;box-shadow:0 20px 62px #353d7130,inset 0 1px #fff}
.profile::before{position:absolute;inset-block-start:0;inset-inline:0;block-size:6px;background:#a9b2f5;content:""}
.role{margin-block-end:16px!important;color:#474c80!important;font-size:.81rem!important;font-weight:725;line-height:1.35!important;letter-spacing:.018em}
.profile h1{max-inline-size:13ch}
.profile p:not(.role){margin-block-start:20px;color:var(--muted);max-inline-size:43ch;font-size:clamp(1rem,1.45vw,1.23rem);line-height:1.58;text-wrap:pretty}
.law{position:relative;isolation:isolate;display:grid;align-content:center;min-block-size:clamp(310px,30vw,394px);padding:clamp(25px,3.9vw,52px);color:#f5f6ff;background:linear-gradient(138deg,#343b61,#272c47);border:1px solid #51577c;box-shadow:0 24px 58px #28305a4a;transform:perspective(900px) rotateX(1.5deg) rotateY(-3.7deg) rotateZ(1.4deg);transition:transform .47s var(--spring),box-shadow .32s var(--out);transform-origin:center}
[dir=rtl] .law{transform:perspective(900px) rotateX(1.5deg) rotateY(3.7deg) rotateZ(-1.4deg)}
.law::after{position:absolute;content:"";z-index:-2;inset:9px -6px -9px 7px;border-radius:inherit;background:#b9c0f16b;border:1px solid #c4c9ee;transform:translate(5px,4px);pointer-events:none}
.law::before{position:absolute;content:"";z-index:-1;inset:0;border-radius:inherit;background:linear-gradient(138deg,#353c61,#252a46);pointer-events:none}
@media(hover:hover) and (pointer:fine){.law:hover{transform:perspective(900px) rotateX(0) rotateY(0) rotateZ(0) translateY(-4px);box-shadow:0 32px 67px #28305a52}}
.law-icon{display:grid;place-items:center;width:43px;height:43px;border:1px solid #aeb7ff66;border-radius:12px;background:#c4caff18;color:#e4e7ff;font:700 26px/1 Georgia,serif;margin-block-end:18px}
.law-watermark{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none}
.law-watermark::after{content:"§";position:absolute;inset-inline-end:-.03em;inset-block-end:-.34em;font:400 clamp(11rem,20vw,21rem)/1 Georgia,serif;color:transparent;-webkit-text-stroke:1px #c1c9ff30}
.law strong,.law h2{position:relative}
.law p{position:relative;max-inline-size:43ch;font-size:clamp(.95rem,1.3vw,1.12rem);line-height:1.64;color:#e2e6fb}
.law h2{margin-block-end:13px}
.law p+p{margin-block-start:10px}
.dock-wrap{position:fixed;z-index:7;inset-inline:0;inset-block-end:calc(max(16px,env(safe-area-inset-bottom)) + clamp(0px,2.3vw,33px));display:flex;justify-content:center;pointer-events:none;padding-inline:12px}
.dock{position:relative;isolation:isolate;pointer-events:auto;border:1px solid #cdd2e8;background:#f6f7fff2;backdrop-filter:blur(18px);border-radius:25px;padding:10px 12px;box-shadow:0 16px 42px #27305931}
.dock ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(7,minmax(clamp(70px,6.8vw,100px),1fr));gap:5px;align-items:stretch}
.dock li{min-inline-size:0}
.dock a{position:relative;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:start;text-align:center;gap:5px;padding:5px 4px 7px;min-block-size:70px;border-radius:12px;color:#424967;font-size:.72rem;font-weight:715;line-height:1.1;white-space:normal}
.dock a:hover,.dock a[aria-current]{color:#262c58;background:#e9ecfb}
.dock[data-marker] a[aria-current]{background:transparent}
.dock-marker{opacity:0;pointer-events:none;position:absolute;inset:0 auto auto 0;z-index:-1;inline-size:var(--marker-w,0px);block-size:var(--marker-h,0px);border-radius:12px;background:#e2e6fb;transform:translate3d(var(--marker-x,0px),var(--marker-y,0px),0)}
.dock[data-marker] .dock-marker{opacity:1;transition:transform .36s var(--spring)}

.dock .glyph,.window-glyph{display:grid;place-items:center;inline-size:35px;block-size:35px;border-radius:10px;color:#333f6d;background:var(--tint,#e1e5ff);box-shadow:inset 0 1px #fff8;transition:transform .32s var(--spring)}
.dock a[aria-current]::after{position:absolute;content:"";inset-inline-start:calc(50% - 2px);inset-block-end:3px;inline-size:4px;block-size:4px;background:#555f9e;border-radius:50%}
.dock .glyph svg,.window-glyph svg{inline-size:20px;block-size:20px}
.dock a[data-magnet=near] .glyph{transform:translateY(-4px) scale(1.07)}
.dock a[data-magnet=on] .glyph{transform:translateY(-8px) scale(1.23)}
[data-id=home],[data-page=home]{--tint:#dee4ff}
[data-id=about],[data-page=about]{--tint:#e8dff8}
[data-id=courses],[data-page=courses]{--tint:#dce9fd}
[data-id=practice],[data-page=practice]{--tint:#dcedea}
[data-id=news],[data-page=news]{--tint:#f9e8d9}
[data-id=research],[data-page=research]{--tint:#e4e1fc}
[data-id=contact],[data-page=contact]{--tint:#f4e2ed}
.preview-fly{display:none}
@media (min-width:761px) and (hover:hover) and (pointer:fine){
 .preview-fly:not([hidden]){position:absolute;display:block;left:var(--fly-x,50%);inset-block-end:calc(100% + 13px);translate:-50% 0;width:min(320px,70vw);padding:14px 16px;border:1px solid #c6cce5;border-radius:14px;background:var(--paper);box-shadow:0 11px 32px #25316926;pointer-events:none}
 .preview-fly strong{font-size:.97rem;display:block}
 .preview-fly p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.8rem;color:var(--muted);line-height:1.45;margin-block-start:4px}
}
.window{width:min(100%,1015px);margin-inline:auto;background:var(--paper);border:1px solid #cdd3ea;box-shadow:0 24px 72px #2d386038;overflow:hidden}
.window-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:7px 12px 7px 16px;background:var(--tint);border-block-end:1px solid #d0d6ee;font-size:.86rem;font-weight:720}
.window-ident{display:flex;align-items:center;gap:8px}
.window-glyph{inline-size:31px;block-size:31px;background:#ffffff94}
.window-close{display:grid;place-items:center;inline-size:44px;block-size:44px;border-radius:10px;color:var(--ink);background:transparent}
.window-close:hover{background:#ffffffd1}
.window-close svg{inline-size:21px;block-size:21px}
.window-body{display:grid;gap:clamp(23px,4vw,43px);padding:clamp(20px,4.2vw,49px)}
.window .section-header h1{font-size:clamp(2.12rem,4.9vw,4.1rem)}
.window .section-header p{margin-block-start:12px;max-inline-size:65ch;color:var(--muted);line-height:1.57;font-size:1.02rem}
.window.ghost{position:fixed;z-index:6;margin:0;pointer-events:none;overflow:hidden;max-inline-size:none}
.ledger,.news-log{border-block-start:1px solid var(--line);padding-block-start:17px}
.ledger h2,.news-log h2{margin-block-end:12px}
.ledger ul,.ledger dl,.entries{list-style:none;margin:0;padding:0}
.line,.ledger dl div{display:grid;grid-template-columns:minmax(0,.76fr) minmax(0,1.24fr);gap:7px 18px;padding-block:12px;border-block-end:1px solid var(--line)}
.line p,.ledger dd{color:var(--muted);overflow-wrap:anywhere;line-height:1.51}
.ledger dt{font-size:1.01rem;font-weight:730}
.ledger dd{margin:0}
.search{display:grid;gap:6px;width:min(100%,640px)}
.search label{font-size:.84rem;color:var(--muted);font-weight:700}
.search div{display:flex;align-items:center;background:#f0f3fa;border:1px solid #9ba3c3;border-radius:11px;color:#424b83;padding-inline-end:15px}
.search div:focus-within{outline:2px solid var(--focus);outline-offset:2px}
.search input{font:inherit;color:var(--ink);background:transparent;border:0;width:100%;padding:11px 15px;min-block-size:46px;outline:none}
.search input:focus-visible{outline:none}
.catalog{display:grid;gap:15px}
.entries li{display:flex;justify-content:space-between;align-items:center;gap:11px 15px;flex-wrap:wrap;background:#f3f5fd;border:1px solid var(--line);border-radius:13px;padding:clamp(12px,2vw,22px)}
.meta{display:flex;gap:8px;flex-wrap:wrap;margin-block-start:6px;color:var(--muted);font-size:.82rem}
.meta span+span{border-inline-start:1px solid var(--line);padding-inline-start:8px}
.entries a{display:inline-flex;align-items:center;gap:7px;min-block-size:44px;background:#e0e6fc;color:#333d79;border-radius:9px;padding-inline:12px;font-size:.9rem;font-weight:730;text-decoration:none}
.entries a:hover{background:#364177;color:white}
.empty{border-inline-start:3px solid #6773b1;padding:12px 14px;background:#f2f4fc;color:var(--muted);line-height:1.55}
.empty strong{color:var(--ink)}
.sheet-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(18px,3vw,38px)}
.sheet-columns .line{grid-template-columns:1fr;gap:5px}
@media(max-width:750px){
 .desk{grid-template-columns:1fr;gap:19px;max-inline-size:560px;margin-inline:auto}
 .profile,.law{min-block-size:0;padding:clamp(22px,5vw,40px)}
 .law,[dir=rtl] .law{transform:none}
 .canvas{align-items:start;padding-block:20px 140px}
}
@media(max-width:560px){
 :root{scroll-padding-block-start:30px;scroll-padding-block-end:155px}
 .mast-inner{min-block-size:65px}
 .lang a{min-block-size:38px}
 .canvas{padding-block-end:calc(165px + env(safe-area-inset-bottom))}
 .dock-wrap{inset-block-end:calc(8px + env(safe-area-inset-bottom))}
 .dock{width:min(100%,390px);border-radius:19px;padding:5px}
 .dock ul{grid-template-columns:repeat(4,minmax(0,1fr));gap:2px}
 .dock a{min-block-size:48px;padding:3px 2px 5px;gap:2px;font-size:.65rem}
 .dock .glyph{width:27px;height:27px;border-radius:7px}
 .dock .glyph svg{width:17px;height:17px}
 .dock a[aria-current]::after{display:none}
 .line,.ledger dl div,.sheet-columns{grid-template-columns:1fr}
 .law-watermark::after{font-size:13rem}
}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
 .law,[dir=rtl] .law,.law:hover,.dock a[data-magnet] .glyph{transform:none!important}
}

/* Orbit 2: a quiet desktop surface and a real foreground window. */
:root{--canvas:#e9ebf8;--paper:#fbfbff;--deep:#282d4c;--focus:#4545aa}
body{background:radial-gradient(circle at 50% 32%,#f8f8ff 0%,#eeeff9 35%,#e0e4f5 82%);background-attachment:fixed}
body::before{content:"";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(circle,#5664a138 .8px,transparent 1px);background-size:17px 17px;mask-image:linear-gradient(black 24%,#0008 100%);z-index:0}
.mast-inner{min-block-size:clamp(72px,8vw,96px);border-color:#c7cce4}
.mast-actions{display:flex;align-items:center;gap:12px}
.quick-open{display:flex;align-items:center;gap:8px;min-block-size:46px;padding:0 11px;border:1px solid #c5cbe4;border-radius:12px;background:#f6f7ffb8;color:#323959;font:650 .8rem var(--ui);cursor:pointer}
.quick-open:hover{background:white;border-color:#a2add5}
.quick-open svg{width:17px;height:17px;flex:none}
.quick-open kbd{font:600 .7rem var(--ui);letter-spacing:.02em;padding:4px 5px;border-radius:5px;color:#4c5371;border:1px solid #d6daeb;direction:ltr}
main{position:relative}
.card-index{position:absolute;inset-inline:clamp(25px,4vw,55px);inset-block-start:clamp(19px,2.5vw,35px);display:flex;align-items:center;gap:7px;font-size:.72rem;font-weight:720;letter-spacing:.026em;color:#555d86}
[dir=rtl] .card-index{letter-spacing:0}
.card-index span:first-child{display:grid;place-items:center;border:1px solid #cdd2ea;border-radius:6px;padding:3px 5px;min-inline-size:24px;line-height:1.1;font-size:.65rem;font-variant-numeric:tabular-nums}
.profile{justify-content:center;padding-block:clamp(66px,7.1vw,96px) clamp(49px,5vw,70px);box-shadow:0 14px 18px #262c4e0d,0 27px 70px #323c7630,inset 0 1px #fff}
.profile::before{block-size:4px;background:linear-gradient(90deg,#abaaf0,#a7c3ff 70%,#dde9ff)}
.profile h1{text-wrap:pretty;font-weight:785}
.profile-rule{position:absolute;inset-inline:clamp(25px,4vw,55px);inset-block-end:clamp(17px,2.25vw,31px);block-size:3px;background:radial-gradient(circle,#9ca9d8 1.25px,transparent 1.45px) 0 0/11px 3px repeat-x;max-inline-size:72px}
.law{padding-block:clamp(68px,6vw,91px) clamp(25px,4vw,49px)}
.law::before{background:radial-gradient(ellipse at 95% 7%,#6870bb66,transparent 56%),linear-gradient(136deg,#393e6c,#252943 80%)}
.law .card-index{color:#dce2ff}
.law .card-index span:first-child{border-color:#aab6ff66}
.law-icon{inline-size:40px;block-size:40px;margin-block-end:14px}
.law-watermark{background:repeating-radial-gradient(ellipse at 89% 111%,transparent 0 37px,#b3beff1b 38px 39px,transparent 40px 61px)}
[dir=rtl] .law-watermark{background:repeating-radial-gradient(ellipse at 10% 111%,transparent 0 37px,#b3beff1b 38px 39px,transparent 40px 61px)}
.law-watermark::after{inset-block-end:-.23em;color:#bfc9ff0b;-webkit-text-stroke:1px #c1c9ff36}
.dock{border-color:#c7cee9;box-shadow:0 5px 10px #27305912,0 17px 45px #27305933,inset 0 1px #fff}
.dock .glyph{border:1px solid #fff9;box-shadow:inset 0 1px #fff9,0 3px 5px #2a355717}
.dock a[data-magnet=on] .glyph{transform:translateY(-9px) scale(1.28)}
.dock a[data-magnet=near] .glyph{transform:translateY(-3.5px) scale(1.09)}
.dock-marker{background:#dfe4f9;border:1px solid #d3daf2}
@media (min-width:761px) and (hover:hover) and (pointer:fine){
 .preview-fly:not([hidden]){display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:11px;align-items:start;padding:13px 12px;background:#fafbfff7}
 .preview-fly .fly-glyph{margin-top:2px;background:var(--tint);width:34px;height:34px}
 .fly-detail{min-inline-size:0}
 .fly-enter{display:grid;place-items:center;border-radius:5px;border:1px solid #d3daeb;padding:0 5px;font-size:.76rem;color:#555d7d}
}
.window-actions{display:flex;gap:3px;align-items:center}
.window-max,.window-close{border:1px solid transparent;padding:0;background:none;cursor:pointer}
.window-max{display:none;place-items:center;inline-size:44px;block-size:44px;border-radius:10px;color:var(--ink)}
.window-max:hover,.window-close:hover{background:#ffffffd1;border-color:#fff}
.window-max span{display:grid;place-items:center}
.window-max[aria-pressed=false] span:last-child,.window-max[aria-pressed=true] span:first-child{display:none}
.window-bar{padding-inline:16px 9px}
.window-body{min-block-size:0;overscroll-behavior:contain}
.window [data-match]:focus-within{border-color:#838ed0}
@media(min-width:761px){
 main.app-open [data-page=home]{filter:blur(1.2px) saturate(.8);opacity:.59;pointer-events:none}
 [data-page=home]{transition:opacity .28s ease-out,filter .28s ease-out}
 main.app-open .window:not([hidden]){position:absolute;z-index:5;inset-block-start:clamp(-36px,-3vw,-17px);inset-inline:0;width:min(82%,915px);max-block-size:var(--window-room,calc(100svh - 290px));min-block-size:0;display:flex;flex-direction:column;translate:var(--drag-x,0px) var(--drag-y,0px);box-shadow:0 14px 36px #252e5845,0 42px 85px #22294b3a;border-color:#b8c1e0}
 main.app-open .window.is-max{width:min(100%,1160px)}
 main .window .window-body{overflow:auto;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:#adb9e1 transparent}
 main .window .window-bar{cursor:grab;user-select:none;touch-action:none;flex:none}
 main .window.is-max .window-bar{cursor:default}
 main .window.dragging .window-bar{cursor:grabbing}
 .window-max{display:grid}
 .window.ghost{display:flex;flex-direction:column}
 .window.ghost .window-body{overflow:hidden}
}
@media(min-width:761px) and (max-height:690px){
 .canvas{padding-block-start:44px;align-items:start}
 main.app-open .window:not([hidden]){max-block-size:var(--window-room,calc(100svh - 210px))}
}
@media(min-width:761px) and (max-height:420px){
 main.app-open .window:not([hidden]){position:relative;inset:auto;min-block-size:220px;max-block-size:none}
 main.app-open [data-page=home]{display:none}
}
.spotlight{color:var(--ink);background:#f7f8fff9;border:1px solid #bac3e4;border-radius:23px;box-shadow:0 34px 105px #19234562;width:min(92%,560px);max-block-size:min(80dvh,660px);padding:0;overflow:auto;margin-block-start:clamp(38px,13svh,150px)}
.spotlight[open]{animation:spot-in .27s var(--out) both}
@keyframes spot-in{from{opacity:0;transform:translateY(-9px) scale(.98)}to{opacity:1;transform:none}}
.spotlight::backdrop{background:#252d56aa;backdrop-filter:blur(4px)}
.spot-head{display:grid;grid-template-columns:25px minmax(0,1fr) 44px;align-items:center;gap:10px;padding:11px 13px 11px 16px;border-block-end:1px solid #d6dced}
.spot-head>span{color:#45518a}
.spot-head label{display:block;font-weight:740;font-size:.73rem;color:#4c557a}
.spot-head input{width:100%;min-block-size:40px;padding:3px 0;color:var(--ink);font:630 clamp(.85rem,2vw,1rem) var(--ui);background:none;border:0;outline:none}
.spot-head:focus-within{box-shadow:inset 0 -2px #737fbb}
.spot-close{display:grid;place-items:center;min-block-size:44px;border:0;border-radius:8px;background:transparent;color:#353d6a;cursor:pointer}
.spot-close:hover{background:#e7ebfc}
.spot-results{list-style:none;margin:0;padding:8px;max-block-size:min(53dvh,440px);overflow:auto;overscroll-behavior:contain}
.spot-results:empty{display:none}
.spot-results a{display:grid;grid-template-columns:35px minmax(0,1fr) 20px;align-items:center;gap:10px;color:var(--ink);text-decoration:none;padding:7px 8px;border-radius:9px;min-block-size:47px}
.spot-results a:is([data-hot],:hover,:focus-visible){background:#e1e7fb}
.spot-results strong,.spot-results small{display:block}
.spot-results strong{font-size:.9rem}
.spot-results small{font-size:.72rem;color:#535b78;margin-block-start:2px}
.spot-icon{display:grid;place-items:center;border-radius:8px;inline-size:32px;block-size:32px;background:#eef1ff;color:#495583}
.spot-enter{opacity:0;color:#414c7e}
.spot-results a:is([data-hot],:hover,:focus-visible) .spot-enter{opacity:1}
.spot-empty{padding:8px 15px 24px;color:var(--muted)}
@media(max-width:760px){
 .quick-open kbd{display:none}
 .profile h1{font-size:clamp(2.2rem,8vw,3.6rem)}
 .profile-rule{inset-block-end:19px}
}
@media(max-width:560px){
 .quick-open span{display:none}
 .quick-open{inline-size:44px;block-size:44px;justify-content:center;padding:0}
 .mast-actions{gap:6px}
 .mast-inner{min-block-size:68px;gap:8px}
 .lang a{min-block-size:36px;min-inline-size:36px;padding-inline:5px}
 .profile{padding-block-end:40px}
}
@media(prefers-reduced-motion:reduce){
 .dock a[data-magnet=on] .glyph,.dock a[data-magnet=near] .glyph{transform:none}
}

/* Purple Jazz — blackberry shell, orchid vinyl, and warm stage lights. */
:root{
 --canvas:#190c24;--paper:#2c173e;--ink:#fff1f7;--muted:#e2cbe9;
 --line:#5e3c6d;--deep:#f5dfff;--focus:#ffd28d;
 color-scheme:dark;
}
body{
 background-color:var(--canvas);
 background-image:radial-gradient(ellipse at 9% 67%,#4c1d57 0%,transparent 48%),radial-gradient(ellipse at 90% 28%,#3e1a56 0%,transparent 43%),linear-gradient(157deg,#241130 0%,#170b22 72%);
}
body::before{background-image:radial-gradient(circle,#e8b4ff5c .7px,transparent 1px);mask-image:linear-gradient(#000a,#0004)}
::selection{background:#f8be7c;color:#2e1435}
a{color:#fcd19a}
.mast-inner{border-color:#b98bc240}
.wordmark{color:#fff0f6}
.brand-mark,.wordmark:hover .brand-mark{
 background:#e2bcff;color:#311147;box-shadow:0 1px 0 #f5dcff inset,0 0 22px #cc8ffa44;
}
.wordmark:hover .brand-mark{background:#ffd08d}
.quick-open,.lang{border-color:#704784;background:#2d173c;color:#f4e1f7}
.quick-open kbd{color:#f7cd9c;border-color:#7b5889;background:#4c2860}
.quick-open:hover{color:#fff7fc;background:#4c2860;border-color:#bd85df}
.lang a{color:#e4c9ed}
.lang a:hover{color:#fff4fb;background:#ffffff13}
.lang a[aria-current]{color:#2d153b;background:#f4d3fb;box-shadow:0 0 16px #d48cf44d}
.profile{
 color:#fff1ee;
 background:radial-gradient(ellipse at 2% 100%,#5a2255,transparent 60%),linear-gradient(131deg,#4a235d 0%,#371944 57%,#2e183e 100%);
 border-color:#9d64ad;
 box-shadow:0 25px 64px #11061ca8,inset 0 1px #f4bafb50;
}
.profile::before{background:linear-gradient(90deg,#ffbd77 4%,#f49ecb 49%,#c19aff)}
.profile h1{color:#fff1ee;text-shadow:0 4px 22px #1d09275e}
.profile p:not(.role){color:#f2d6ee}
.profile .role{color:#ffd29e!important}
.card-index{color:#f3d4f8}
.card-index span:first-child{border-color:#d6a1eb69}
.profile-rule{background:radial-gradient(circle,#efacd5 1.25px,transparent 1.45px) 0 0/11px 3px repeat-x}
.law{
 isolation:isolate;color:#281039;
 background:#d7abff;border-color:#efc9ff;
 box-shadow:0 25px 60px #14051dbf,0 0 48px #a348f033;
}
.law::before{
 background:radial-gradient(ellipse at 100% 0%,#f5d9ff 0%,transparent 59%),linear-gradient(142deg,#dfacff 2%,#c88af3 48%,#b581eb 100%);
}
.law::after{background:#7937a5;border-color:#c485f396;box-shadow:0 11px 20px #16071b91}
.law:hover{box-shadow:0 28px 72px #100216c9,0 0 66px #a348f044}
.law .card-index{color:#35104e}
.law .card-index span:first-child{border-color:#5f2b7970}
.law h2{color:#29103c}
.law p{color:#261032}
.law-icon{background:#3e1b55;border-color:#683385;color:#ffe2a9;box-shadow:0 4px 14px #541d6c52}
.law-watermark{background:repeating-radial-gradient(ellipse at 90% 110%,transparent 0 35px,#3d13531c 36px 37px,transparent 38px 59px)}
[dir=rtl] .law-watermark{background:repeating-radial-gradient(ellipse at 10% 110%,transparent 0 35px,#3d13531c 36px 37px,transparent 38px 59px)}
.law-watermark::after{color:#f4caff25;-webkit-text-stroke:1px #53236f55;inset-inline-end:.015em}

.dock{background:#2e163ded;border-color:#9359a8;box-shadow:0 12px 46px #0b0315c9,inset 0 1px #eca5fc31}
.dock-marker{background:#5a2d71;border-color:#c186e0;box-shadow:0 0 18px #c470fd33}
.dock a{color:#f2dcf6}
.dock a:hover,.dock a[aria-current]{color:#fff6fb;background:#49245e}
.dock[data-marker] a[aria-current]{background:transparent}
.dock a[aria-current]::after{background:#ffcd91;box-shadow:0 0 5px #ffcf91}
.dock .glyph,.window-glyph{background:var(--tint);color:#301645;box-shadow:inset 0 1px #fff9,0 4px 8px #14091b40}
[data-id=home],[data-page=home]{--tint:#cfb0ff}
[data-id=about],[data-page=about]{--tint:#ffc69f}
[data-id=courses],[data-page=courses]{--tint:#daa7ff}
[data-id=practice],[data-page=practice]{--tint:#a8ecd5}
[data-id=news],[data-page=news]{--tint:#ffadcf}
[data-id=research],[data-page=research]{--tint:#c1bfff}
[data-id=contact],[data-page=contact]{--tint:#f8d888}
@media(min-width:761px) and (hover:hover) and (pointer:fine){
 .preview-fly:not([hidden]){background:#351a49f7;border-color:#a974c1;box-shadow:0 12px 30px #0e051bc2}
 .fly-enter{border-color:#9f71b2;color:#ffd39b}
}
.window{background:linear-gradient(145deg,#391d4d,#2b153d 82%);border-color:#af7bc5}
@media(min-width:761px){
 main.app-open .window:not([hidden]){border-color:#b47acb;box-shadow:0 15px 45px #0f061bc9,0 40px 100px #160521af}
}
.window-bar{background:#3b1c50;border-color:color-mix(in srgb,var(--tint) 56%,#432153);color:#f7e2fb}
.window-bar::before{position:absolute;content:"";inset-inline:0;inset-block-start:0;block-size:2px;background:var(--tint);pointer-events:none}
.window-close,.window-max{color:#f7e4fd}
.window-close:hover,.window-max:hover{background:#5a2f71;border-color:#aa71c3}
.window .section-header p,.line p,.ledger dd,.meta,.search label{color:#e9d0ed}
main .window .window-body{scrollbar-color:#aa74c9 transparent}
.ledger h2,.news-log h2{color:#ffce99}
.search div{background:#2a153c;color:#eac6ff;border-color:#a272b2}
.search input::placeholder{color:#d1b3df}
.entries li,.empty{background:#4c245f;border-color:#875b9b}
.empty{border-inline-start-color:#f6c38c}
.entries a{background:#efc6ff;color:#311442}
.entries a:hover{background:#ffd08e;color:#34133b}
.spotlight{background:#2d173e;border-color:#b47acd;box-shadow:0 30px 85px #100318ce}
.spotlight::backdrop{background:#1b0625b5}
.spot-head{border-bottom-color:#78508b}
.spot-head>span,.spot-head label,.spot-close{color:#f0caff}
.spot-head input::placeholder{color:#d2b0dc}
.spot-head:focus-within{box-shadow:inset 0 -2px #e5b9ff}
.spot-close:hover,.spot-results a:is([data-hot],:hover,:focus-visible){background:#5b3072}
.spot-results small{color:#f1d2f5}
.spot-icon{background:#eed0fc;color:#371346}
.spot-enter{color:#ffd08a}

/* Dedicated section fullscreen, including browsers that deny the native API. */
html.orbit-fullscreen, html.orbit-fullscreen body{overflow:hidden;overscroll-behavior:none}
.orbit-fullscreen .mast,.orbit-fullscreen .dock-wrap,.orbit-fullscreen .skip{visibility:hidden}
.window-max{display:grid}
main.app-open .window.is-fullscreen:not([hidden]), main.app-open .window:fullscreen{
 position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;
 width:100%;height:100%;height:100dvh;max-height:none;max-width:none;min-height:0;min-width:0;
 margin:0;border:0;border-radius:0;translate:none;transform:none;box-shadow:none;
}
main.app-open .window.is-fullscreen .window-bar{
 cursor:default;padding-block-start:max(7px,env(safe-area-inset-top));flex:none;
 padding-inline:max(16px,env(safe-area-inset-left)) max(12px,env(safe-area-inset-right));
}
main.app-open .window.is-fullscreen .window-body{
 flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;
 align-content:start;align-items:start;
 padding-inline:max(clamp(20px,5vw,62px),calc((100vw - 1110px)/2));
 padding-block-end:max(30px,env(safe-area-inset-bottom));
 animation:full-content-in .27s var(--out) both;
}
main.app-open .window.is-fullscreen .window-bar::before{z-index:1}
@keyframes full-content-in{from{opacity:.63;transform:translateY(5px)}to{opacity:1;transform:none}}

/* Purple Jazz app tiles: colored enamel with simple, readable silhouettes. */
[data-app=home]{--app-top:#8955ba;--app-deep:#4c2277;--app-light:#f9e5ff;--app-soft:#ca9dec;--app-accent:#58327e}
[data-app=about]{--app-top:#ae5b51;--app-deep:#75302d;--app-light:#fff0cf;--app-soft:#f8bf91;--app-accent:#763638}
[data-app=courses]{--app-top:#9755ce;--app-deep:#56258b;--app-light:#faf0ff;--app-soft:#dca4ff;--app-accent:#633393}
[data-app=practice]{--app-top:#348b76;--app-deep:#1a534d;--app-light:#dbffee;--app-soft:#a1e8c7;--app-accent:#22665b}
[data-app=news]{--app-top:#a94b7d;--app-deep:#6f2856;--app-light:#ffe5f3;--app-soft:#f6a5ce;--app-accent:#7e305d}
[data-app=research]{--app-top:#645fae;--app-deep:#363373;--app-light:#f0ebff;--app-soft:#a9a3ee;--app-accent:#484486}
[data-app=contact]{--app-top:#a77534;--app-deep:#644023;--app-light:#ffefbd;--app-soft:#f6cd78;--app-accent:#774923}
:is(.dock .glyph,.window-glyph,.spot-icon).app-tile{
 background:linear-gradient(157deg,var(--app-top) 4%,var(--app-deep) 84%);
 border:1px solid color-mix(in srgb,var(--app-soft) 65%,transparent);
 box-shadow:inset 0 1px #fff5,inset 0 -1px 0 #1f0a3645,0 4px 9px #11041a80;
}
.app-illustration .app-light{fill:var(--app-light)}
.app-illustration .app-shadow{fill:var(--app-soft);opacity:.78}
.app-illustration .app-punch{fill:var(--app-accent)}
.app-illustration .app-ink,.app-illustration .app-signal{fill:none;stroke:var(--app-accent);stroke-width:1.34px;stroke-linecap:round;stroke-linejoin:round}
.app-illustration .app-signal{stroke:var(--app-light);stroke-width:1.65px}
.dock .glyph.app-tile{inline-size:42px;block-size:42px;border-radius:12px}
.dock .glyph .app-illustration,.window-glyph .app-illustration,.spot-icon .app-illustration{inline-size:31px;block-size:31px;filter:drop-shadow(0 1px 1px #2108294d)}
.window-glyph .app-illustration,.spot-icon .app-illustration,.dock .fly-glyph .app-illustration{inline-size:26px;block-size:26px}
.dock a[data-magnet=on] .app-tile{box-shadow:inset 0 1px #fffa,0 5px 12px #15071f8a,0 0 17px color-mix(in srgb,var(--app-soft) 58%,transparent)}
.dock a[aria-current]::after{inset-block-end:2px}
@media(min-width:561px){
 .dock a{min-block-size:74px;padding-block-end:8px}
}
@media(max-width:560px){
 .dock .glyph.app-tile{inline-size:29px;block-size:29px;border-radius:8px}
 .dock .glyph .app-illustration{inline-size:23px;block-size:23px}
}

/* Live Worker content and a usable hash-link fallback without JavaScript. */
html:not(.orbit-ready) .quick-open,html:not(.orbit-ready) .window-max,html:not(.orbit-ready) .catalog .search{display:none}
html:not(.orbit-ready) main .window:not(:target){display:none}
html:not(.orbit-ready) main:has(.window:target) [data-page=home]{display:none}
.academic-published:empty{display:none}
.academic-empty,.publication-notice{background:#4c245f;border-inline-start:3px solid #f6c38c;padding:14px 16px;color:var(--muted);line-height:1.55}
.academic-empty strong{color:var(--ink)}
.academic-empty p{margin-block-start:5px}
.published-list{display:grid;gap:12px}
.published-list h2{font-size:clamp(1.27rem,2.4vw,1.7rem);color:#ffce99}
.published-list ul{display:grid;gap:9px;list-style:none;margin:0;padding:0}
.published-list li{min-inline-size:0;display:grid;gap:6px;background:#4c245f;border:1px solid #875b9b;border-radius:13px;padding:clamp(12px,2vw,22px);overflow-wrap:anywhere}
.published-list li p{color:var(--muted);line-height:1.55}
.published-list li .published-copy{white-space:pre-wrap}
.published-list .published-download{justify-self:start;display:inline-flex;align-items:center;min-block-size:44px;background:#efc6ff;color:#311442;border-radius:9px;padding-inline:12px;font-size:.9rem;font-weight:730;text-decoration:none}
.published-list .published-download:hover{background:#ffd08e;color:#34133b}
`;
