export const refractCss = `
*{box-sizing:border-box}
:root{--ink:#f4fcff;--muted:#c1d5de;--soft:#a6c4cf;--aqua:#a8fff0;--focus:#c2fff3;--line:#c7f7ff39;--sheet:#0a202bf2;--page:min(1160px,calc(100% - 64px));--ease:cubic-bezier(.2,.8,.2,1);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#091d2a;color:var(--ink);color-scheme:dark;scroll-padding-block-start:var(--header-offset,100px)}
html[dir=rtl]{font-family:Tahoma,"Segoe UI",Arial,sans-serif}
body{min-height:100vh;margin:0;display:flex;flex-direction:column;isolation:isolate;background:radial-gradient(ellipse at 76% 38%,#16677a 0%,#15394e 42%,#0a202f 72%);background-attachment:fixed}
a{color:inherit;text-decoration:none;touch-action:manipulation}
:focus-visible{outline:2px solid var(--focus);outline-offset:4px}
main:focus{outline:none}
[hidden]{display:none!important}
.skip{position:fixed;top:8px;inset-inline-start:10px;transform:translateY(-140%);background:#d2fff3;color:#092828;padding:12px 16px;border-radius:12px;z-index:20}
.skip:focus{transform:none}
.aurora{position:fixed;z-index:-1;pointer-events:none;inset:-25px;overflow:hidden;transform:translate(calc(var(--px,0)*-12px),calc(var(--py,0)*-10px));transition:transform .5s var(--ease)}
.aurora svg{display:block;width:100%;height:100%;opacity:.68}
.top{position:sticky;z-index:6;top:0;padding:17px 0 0}
.top-inner{display:grid;position:relative;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:20px;align-items:center;width:var(--page);margin:auto}
.brand{display:flex;align-items:center;gap:10px;width:max-content;max-width:100%;letter-spacing:-.03em;font-size:17px;font-weight:740;line-height:1.1}
.brand-mark,.seal{display:grid;place-items:center;inline-size:41px;block-size:41px;flex:none;border-radius:14px;background:linear-gradient(140deg,#d5fff4,#83c9cd 55%,#79a5d9);color:#09242c;font:700 25px/1 Georgia,serif;box-shadow:inset 0 1px 1px #fff,0 7px 21px #05162075}
.brand-name small{display:block;font-weight:650;font-size:8px;letter-spacing:.16em;color:var(--soft);margin-block-start:5px}
html[dir=rtl] .brand,html[dir=rtl] .brand-name small{letter-spacing:0}
.site-nav,.language-switch{position:relative;display:flex;gap:3px;align-items:center;isolation:isolate;border:1px solid #ddf8ff58;border-radius:35px;background:linear-gradient(156deg,#255165ed,#10303aed 69%,#397185b8);box-shadow:inset 0 1px 0 #d5ffff55,0 12px 28px #04101c60;backdrop-filter:blur(22px) saturate(155%)}
.site-nav{padding:5px}
.site-nav a{position:relative;border-radius:24px;min-block-size:49px;padding:0 10px;display:grid;place-items:center;align-content:center;gap:4px;white-space:nowrap;font-size:10px;font-weight:680;color:#def2f9;transition:color .2s,background .22s}
.site-nav a .stamp{width:19px;height:19px;display:grid;place-items:center}
.site-nav a svg{width:18px;height:18px}
.site-nav a:hover{background:#e1fbff22}
.site-nav a[aria-current]{color:#052629;background:#b9fff1}
.site-nav[data-indicator] a[aria-current]{background:#b9fff1b8}.site-nav[data-indicator][data-moving] a[aria-current]{background:#b9fff1e5}.site-nav[data-indicator]:not([data-moving]) a[aria-current]{background:none}
.nav-indicator{position:absolute;z-index:-1;inset:0 auto auto 0;width:var(--pill-w,0);height:var(--pill-h,0);border-radius:28px;transform:translate3d(var(--pill-x,0px),var(--pill-y,0px),0);pointer-events:none}
.nav-indicator::before{content:'';position:absolute;inset:0 calc(0px - var(--pill-stretch,0px));border-radius:inherit;border:1px solid #e6fffba0;background:radial-gradient(ellipse at 44% 0%,#eafffa 3%,#bdf8ed 57%,#82d3cf 100%);box-shadow:inset 0 3px 5px #ffffffe8,inset 0 -4px 7px #4cb1c05e,0 5px 16px #002944,0 0 17px #9bfff74a}
.language-switch{justify-self:end;width:max-content;padding:4px}
.language-switch a{min-inline-size:38px;min-block-size:35px;display:grid;place-items:center;padding:0 10px;border-radius:23px;font-size:12px;font-weight:750}
.language-switch a[aria-current]{color:#0a3036;background:#d3faef;border:1px solid #f0fff8}
main{flex:1 0 auto;width:var(--page);margin-inline:auto;padding:clamp(24px,5vh,56px) 0 48px}
main.home-main{display:grid;align-content:center}
.academic-home{display:grid;gap:19px}
.home-professor,.home-law,.page-intro,.page-block,.published-list,.academic-empty,.publication-notice{
 position:relative;border:1px solid var(--line);border-radius:30px;background:var(--sheet);box-shadow:inset 0 1px 1px #baf5ff29,0 24px 56px -35px #02121c;min-width:0
}
.home-professor{position:relative;min-height:clamp(360px,51vh,540px);display:grid;align-items:center;isolation:isolate;overflow:hidden;background:linear-gradient(112deg,#0b293bd9 15%,#12455382 61%,#398e9f30),linear-gradient(170deg,#94ecd31c,transparent 72%);backdrop-filter:blur(3px) saturate(137%)}
.professor-text{position:relative;z-index:2;padding:clamp(30px,5.2vw,75px);max-width:66%}
.eyebrow{display:inline-flex;align-items:center;gap:10px;color:#c1fff1;font-size:11px;font-weight:670;text-transform:uppercase;letter-spacing:.18em;margin:0 0 17px}
.eyebrow::before{content:'';width:7px;height:7px;border-radius:50%;background:#8bffe1;box-shadow:0 0 12px #29ebc5}
h1,h2,h3,p{margin:0}
.home-professor h1{font-size:clamp(58px,8.3vw,119px);line-height:.86;font-weight:640;letter-spacing:-.086em;text-shadow:0 6px 28px #07334661}
.profile-copy{max-width:38ch;margin-block-start:25px;line-height:1.62;color:#d1e7ed;font-size:clamp(14px,1.45vw,17px)}
.prism{position:absolute;isolation:isolate;width:min(45%,490px);aspect-ratio:1;inset-inline-end:4%;top:50%;translate:calc(var(--px,0)*8px) calc(-50% + var(--py,0)*8px);transition:translate .52s var(--ease);display:grid;place-items:center;pointer-events:none}
.prism-ring{position:absolute;inset:8%;border-radius:50%;border:1px solid #d6fff262;box-shadow:0 0 0 13px #bcffff14,0 0 0 32px #d9f3ff0e,0 0 0 54px #bcffff0d}
.prism-axis{position:absolute;inset:3% -10%;border:1px solid #b0ffe689;border-radius:50%;transform:rotate(-30deg) scaleY(.47);border-bottom-color:#ca89ffbb;border-left-color:#9cf6ff10;box-shadow:0 0 24px #a4d0eb55}
.prism-glass{position:relative;width:74%;aspect-ratio:1;border:1px solid #dbfffdac;border-radius:50%;display:grid;place-items:center;background:radial-gradient(ellipse at 32% 18%,#dcfffbbc,#81ddd34a 20%,transparent 40%),radial-gradient(ellipse at 77% 88%,#cd9dffa9,transparent 45%),linear-gradient(154deg,#4aafd049,#13395258 54%,#80efc269);box-shadow:inset 9px 12px 18px #d5fff791,inset -6px -5px 17px #af94f5db,inset 0 0 44px #cefef869,0 38px 80px #002c418a;backdrop-filter:blur(7px) saturate(145%)}
.prism-glass span{font:400 clamp(100px,19vw,250px)/.9 Georgia,serif;color:#effff1a6;text-shadow:1px 1px 1px white,-2px -2px 14px #84fce2,8px 13px 26px #0a3b69b0;transform:rotate(-11deg) translateY(-4%);filter:blur(.2px)}
.prism-shine{position:absolute;top:21%;left:21%;width:28%;height:14%;border-top:2px solid #fffef2c6;border-radius:50%;transform:rotate(-38deg);filter:blur(1px)}
.prism i{position:absolute;width:6px;height:6px;border-radius:50%;top:24%;right:14%;background:#e6fff5;box-shadow:0 0 12px 3px #95ffe3a5}
.prism i:last-child{top:auto;bottom:19%;right:auto;left:18%;width:4px;height:4px}
.home-law{display:grid;grid-template-columns:auto 1fr;gap:22px;padding:clamp(21px,3vw,39px);align-items:start;background:linear-gradient(125deg,#183b4ce8,#102f3ce8);backdrop-filter:blur(18px) saturate(125%)}
.home-law h2,.page-block h2,.published-list h2{font-weight:670;font-size:clamp(22px,3vw,33px);letter-spacing:-.04em;margin-block-end:10px}
.home-law p{max-width:82ch;color:var(--muted);line-height:1.55;font-size:15px}
.home-law p+p{margin-block-start:7px}
.detail{display:grid;gap:19px}
.page-intro{overflow:hidden;padding:clamp(22px,4vw,52px);background:linear-gradient(125deg,#103344eb,#1b5574a8 66%,#306b7fa6);backdrop-filter:blur(10px) saturate(120%)}
.hero-spot,.panel-glow{position:absolute;pointer-events:none;inset:0;background:radial-gradient(ellipse at 91% 45%,#8aeec326,transparent 55%)}
.breadcrumbs{position:relative;font-size:13px;display:flex;gap:9px;align-items:center;color:#c4e6ed;margin-block-end:22px}
.breadcrumbs a{text-decoration:underline;text-underline-offset:3px}
.page-heading{position:relative;display:flex;align-items:flex-start;gap:17px}
.page-heading>.stamp{display:grid;place-items:center;inline-size:54px;block-size:54px;border-radius:17px;flex:none;background:#d9fff1;color:#123846;box-shadow:inset 0 1px 0 white,0 8px 15px #0c243c70}
.page-heading h1{font-size:clamp(34px,5.4vw,76px);line-height:1;letter-spacing:-.063em;font-weight:650;text-wrap:balance}
.page-heading p{color:#d3e9f2;font-size:16px;line-height:1.55;max-width:66ch;margin-top:14px}
.page-block,.published-list,.academic-empty,.publication-notice{padding:clamp(18px,3.1vw,36px)}
.academic-empty,.publication-notice{font-size:15px;color:var(--muted);line-height:1.55}
.academic-empty strong{color:var(--ink)}
.academic-empty p{margin-block-start:7px}
.news-block .academic-empty,.news-block .published-list{padding:0;border:0;box-shadow:none;background:none;border-radius:0}
.file-shelf{display:grid;gap:10px;min-width:0}.file-shelf label{display:grid;gap:6px;padding:10px 14px;border:1px solid var(--line);background:#0d2a38e8;border-radius:16px;color:#d8eff4;font-weight:650;font-size:12px}.file-shelf input{padding:9px 11px;border-radius:10px;border:1px solid #baf2f477;background:#071c28;color:var(--ink);font:inherit;font-size:15px;min-width:0}.file-shelf [data-no-files]{color:#e4f6fc;padding:12px 14px;border-radius:12px;background:#103746}.published-list .updated-date{font-size:12px;color:#a8fff0;font-weight:650}
.category-list,.published-list ul{list-style:none;padding:0;margin:10px 0 0}
.category-list li,.published-list li,.data-list div{padding:15px 0;border-block-start:1px solid var(--line)}
.category-list li:last-child,.published-list li:last-child,.data-list div:last-child{padding-block-end:2px}
.category-list h3,.published-list h3,.data-list dt{font-weight:660;font-size:17px}
.category-list p,.published-list p,.data-list dd{margin:.35rem 0 0;color:var(--muted);font-size:15px;line-height:1.5;overflow-wrap:anywhere}
.published-list li{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:18px}
.published-list li h3,.published-list li p{grid-column:1}
.published-list li[lang]{display:block}
.published-list li .published-download{grid-column:2;grid-row:1 / span 3;align-self:center;display:flex;align-items:center;min-height:44px;padding:7px 14px;border:1px solid #d1fff0c7;border-radius:23px;background:#d1fff0;color:#0b343d;font-size:13px;font-weight:720}
.published-download::after{content:'↓';margin-inline-start:8px}
.data-list{margin:0}
.data-list div{display:grid;grid-template-columns: minmax(0,1fr) minmax(0,2fr);gap:16px}
.data-list dd{margin:0}
.foot{padding:0 0 26px;color:var(--soft);font-size:12px}.foot-inner{width:var(--page);margin:0 auto;display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:15px}.foot-brand span{margin-inline-end:8px}
.js main.section-enter>.portfolio-section:not([hidden]){animation:resolve .48s var(--ease) both}
@keyframes resolve{from{opacity:.4;transform:translateY(13px) scale(.985);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
[dir=rtl] :is(h1,h2,h3,.eyebrow){letter-spacing:0}
[dir=rtl] .home-professor h1{line-height:1.07;font-size:clamp(54px,8vw,110px)}
[dir=rtl] .page-heading h1{line-height:1.2}
@media(max-width:1050px){
 .top-inner{grid-template-columns:1fr auto;gap:10px}
 .site-nav{grid-row:2;grid-column:1 / -1;width:max-content;max-width:100%;justify-self:center}
 .top{padding-top:11px;background:linear-gradient(#0c2a39f7,#0c2a39aa 82%,transparent)}
}
@media(max-width:630px){
 :root{--page:calc(100% - 30px)}
 .brand{font-size:15px}.brand-mark{inline-size:35px;block-size:35px;border-radius:11px}.top-inner{gap:8px}
 .language-switch a{min-block-size:31px;padding:0 8px}
 .site-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%;padding:4px;gap:3px;border-radius:23px}
 .site-nav a{min-block-size:42px;padding:2px 3px;font-size:9.5px;line-height:1.13;white-space:normal;text-align:center;gap:3px;border-radius:17px}
 .site-nav a svg{width:16px;height:16px}.site-nav a .stamp{width:16px;height:16px}
 .nav-indicator{border-radius:18px}.nav-indicator::before{inset:0 calc(0px - min(4px,var(--pill-stretch,0px)))}
 main{padding-block:16px 38px}.academic-home,.detail{gap:12px}
 .home-professor{min-height:330px;align-items:end;border-radius:24px}
 .professor-text{max-width:100%;padding:23px}.eyebrow{font-size:9px;margin-block-end:12px}.profile-copy{margin-block-start:15px;max-width:34ch}
 .home-professor h1{font-size:clamp(50px,13vw,78px)}
 [dir=rtl] .home-professor h1{font-size:clamp(46px,12vw,73px)}
 .prism{width:65%;inset-inline-end:-4%;top:36%;opacity:.68}.prism-glass span{font-size:clamp(92px,29vw,170px)}
 .home-law{gap:12px;padding:17px}.seal{inline-size:32px;block-size:32px;border-radius:10px;font-size:20px}
 .home-law p,.page-heading p{font-size:14px}.page-intro{padding:18px}.breadcrumbs{margin-block-end:15px}
 .page-heading{gap:10px}.page-heading>.stamp{inline-size:37px;block-size:37px;border-radius:12px}
 .page-heading h1{font-size:clamp(28px,8.5vw,46px)}.page-heading p{margin-top:9px}
 .published-list li{display:block}.published-list li .published-download{display:inline-flex;margin-block-start:9px}
 .data-list div{grid-template-columns:1fr;gap:5px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.aurora,.prism{transform:none}}
@media(prefers-reduced-transparency:reduce){.home-professor,.home-law,.page-intro,.site-nav,.language-switch{background:#163744;backdrop-filter:none}.aurora{opacity:.28}}
@media(forced-colors:active){.prism,.aurora,.nav-indicator{display:none}.site-nav a[aria-current],.language-switch a[aria-current]{outline:1px solid Highlight;color:SelectedItemText;background:SelectedItem;forced-color-adjust:none}.home-professor h1{color:CanvasText}}
`;
