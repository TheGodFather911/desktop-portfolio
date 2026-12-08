// A gallery-like folio: framed personal introduction and useful, browseable tiles.
export const referenceStyle = `
.portfolio-page{
  --page:#131412;--paper:#1c1e19;--muted:#292d24;--line:#3d4137;
  --ink:#f2f2eb;--secondary:#c1c4b8;--measure:1264px;
}
.portfolio-page .sitebar{
  background:rgba(19,20,18,.98);border:0;min-height:80px
}
.portfolio-page .portfolio-nav{
  padding:.25rem;border:1px solid var(--line);border-radius:2rem;background:#1e211a;
}
.portfolio-page .portfolio-nav a{
  border-radius:1.5rem;min-height:38px;white-space:nowrap
}
.portfolio-page .portfolio-nav a[aria-current]{background:#353d2a;color:var(--primary)}
.portfolio-page .portfolio-window{
  display:block;min-height:0;padding:0;margin-block:1.75rem 3rem;
  border:1px solid #515549;border-radius:22px;overflow:hidden;
  background:#181a15;box-shadow:0 0 0 5px #1b1d17,0 24px 70px #080a0655;
}
.portfolio-page .window-bar{
  display:flex;justify-content:space-between;align-items:center;gap:.75rem;
  padding:.625rem 1.25rem;min-height:44px;border-block-end:1px solid #515549;
  background:linear-gradient(100deg,#292d24,#373b31 48%,#292d24);
  color:var(--secondary);font-size:.8125rem
}
.window-label{display:flex;align-items:center;gap:.625rem;color:var(--ink);font-weight:600}
.window-label span{color:var(--primary);font:600 1.25rem/1 Georgia,serif}
.portfolio-page .window-stage{
  isolation:isolate;position:relative;display:flex;align-items:center;
  min-height:clamp(380px,42vw,500px);padding:clamp(1.5rem,5vw,4.5rem)
}
.portfolio-page .hero-copy{inline-size:59%;max-inline-size:unset}
.portfolio-page .portfolio-credit{
  font-family:var(--sans);font-size:clamp(3.25rem,7.35vw,7rem);font-weight:650;
  letter-spacing:-.075em;line-height:.92;max-inline-size:12ch
}
.portfolio-page .hero .eyebrow{margin-block-end:1.25rem}
.portfolio-page .hero .portfolio-affiliation{
  font-size:clamp(1rem,1.5vw,1.125rem);max-inline-size:38ch;margin-block-start:1.25rem
}
.portfolio-page .hero .button.primary{margin-block-start:1.5rem}
.portfolio-page .law-visual{inline-size:66%;max-inline-size:none}
.portfolio-page .law-plate{mask-image:linear-gradient(var(--art-direction),transparent 4%,#000 42%)}
.portfolio-page .law-plate::after{background:linear-gradient(to bottom,#181a15 0%,transparent 12%,transparent 77%,#181a15 100%)}
.workspace-dock{margin-block-end:3.5rem}
.workspace-heading h2{
  font:650 clamp(1.5rem,2.5vw,2.125rem)/1.2 var(--sans);
  letter-spacing:-.045em;margin-block-end:.875rem
}
[dir=rtl] .workspace-heading h2{font-family:Tahoma,Arial,sans-serif;letter-spacing:0}
.workspace-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);grid-template-rows:auto auto;gap:.75rem}
.workspace-tile{
  position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;
  min-inline-size:0;gap:.5rem;padding:1.125rem 1.5rem;
  text-decoration:none;color:var(--ink);background:#1e211a;border:1px solid #444a3b;border-radius:16px;
}
a.workspace-tile:hover,.workspace-tile:focus-within{border-color:#89966b;color:var(--ink)}
.workspace-doc{grid-row:span 2;isolation:isolate;overflow:hidden;min-height:260px;background:#262e1d}
.workspace-doc:focus-visible{outline-offset:3px}
.workspace-meta{display:grid;gap:.5rem;max-inline-size:60%;position:relative;z-index:1}
.workspace-tile-title,.workspace-tile h3{font-size:1.125rem;font-weight:650;line-height:1.2}
.workspace-doc .workspace-tile-title{font-size:clamp(1.4rem,3vw,2.5rem);letter-spacing:-.045em}
[dir=rtl] .workspace-doc .workspace-tile-title{letter-spacing:0}
.workspace-count{font-size:.8125rem;letter-spacing:0;color:var(--primary);vertical-align:middle;margin-inline-start:.25rem;font-variant-numeric:tabular-nums}
.workspace-description{color:var(--secondary);font-size:.9375rem}
.workspace-action,.workspace-actions a{
  display:inline-flex;align-items:center;justify-content:center;min-height:44px;
  font-size:.875rem;font-weight:620;color:var(--primary);
}
.workspace-action{justify-self:start;text-decoration:underline;text-underline-offset:.2em}
.workspace-actions{display:flex;flex-wrap:wrap;gap:.5rem}
.workspace-actions a{
  padding:.375rem .75rem;border:1px solid #64704e;border-radius:6px;text-decoration:none;background:#272e20
}
.workspace-actions a:hover{background:#3a442a;color:var(--primary)}
.workspace-icon{
  display:grid;place-items:center;inline-size:32px;block-size:32px;border-radius:8px;
  background:#313a25;color:var(--primary)
}
.workspace-teaching .workspace-icon{font:600 1.125rem/1 Georgia,serif}
.stack-folio{
  position:absolute;z-index:-1;inset-inline-end:10%;inset-block-start:16%;inline-size:31%;
  block-size:75%;direction:ltr;transform:rotate(-8deg)
}
[dir=rtl] .stack-folio{transform:rotate(8deg)}
.stack-folio::before,.stack-folio::after,.stack-folio>span{
  position:absolute;inset:0;border-radius:10px;border:1px solid #798257
}
.stack-folio::after,.stack-folio::before{content:"";background:#3c482a}
.stack-folio::before{transform:rotate(17deg);background:#42512a}
.stack-folio::after{transform:rotate(9deg);background:#526039}
.stack-folio>span{
  z-index:1;display:flex;flex-wrap:wrap;align-content:flex-start;gap:.375rem;
  padding:14% 10%;background:#dce5aa;color:#282e1c;box-shadow:0 12px 24px #0b130a55
}
.stack-folio b{font:650 clamp(.5rem,1vw,.75rem)/1.3 monospace;border:1px solid #788452;padding:.2rem;border-radius:3px}
.stack-folio i{display:block;width:90%;height:3px;background:#8c9860;margin-block-start:.55rem}
.stack-folio i:last-child{width:64%}
.portfolio-page .library{
  background:#1c1e19;box-shadow:0 0 0 4px #1b1e17;border-radius:16px
}
@media(prefers-reduced-motion:no-preference){
  .workspace-tile{transition:border-color var(--motion-response),background-color var(--motion-response)}
  .stack-folio{transition:transform var(--motion-reveal) var(--motion-ease)}
  .workspace-doc:is(:hover,:focus-visible) .stack-folio{transform:translateY(-4px) rotate(-5deg)}
  [dir=rtl] .workspace-doc:is(:hover,:focus-visible) .stack-folio{transform:translateY(-4px) rotate(5deg)}
}
@media(max-width:700px){
  .portfolio-page .sitebar{position:relative;flex-wrap:wrap;justify-content:space-between}
  .portfolio-page .portfolio-nav{order:3;inline-size:max-content;max-inline-size:100%;margin:0 auto}
  .portfolio-page .portfolio-nav a{padding-inline:.625rem;min-height:36px}
  .portfolio-page .portfolio-window{margin-block:1rem 1.75rem;border-radius:14px}
  .portfolio-page .window-bar{padding-inline:.875rem}
  .portfolio-page .window-stage{display:grid;min-height:0;gap:.25rem;padding:1.5rem 1rem 0}
  .portfolio-page .hero-copy{inline-size:100%}
  .portfolio-page .portfolio-credit{font-size:clamp(2.55rem,10vw,4.4rem)}
  .portfolio-page .hero .portfolio-affiliation{margin-block-start:.875rem}
  .portfolio-page .hero .button.primary{margin-block-start:1rem}
  .portfolio-page .law-visual{inline-size:100%;min-height:0;aspect-ratio:1.7}
  .portfolio-page .law-plate{mask-image:linear-gradient(to right,transparent,#000 13%,#000 87%,transparent)}
  .workspace-dock{margin-block-end:2.25rem}
  .workspace-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto}
  .workspace-doc{grid-column:1/-1;grid-row:auto;min-height:190px}
  .workspace-tile{padding:.875rem;min-inline-size:0}
  .workspace-meta{max-inline-size:69%}
  .workspace-tile-title,.workspace-tile h3{font-size:1rem}
  .workspace-description{font-size:.875rem}
  .stack-folio{inline-size:27%;inset-inline-end:8%}
}
@media(max-width:350px){.workspace-grid{grid-template-columns:1fr}}
`;
