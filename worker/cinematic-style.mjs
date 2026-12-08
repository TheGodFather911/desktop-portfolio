// Public portfolio only: the owner workspace and document canvas keep their light themes.
export const cinematicStyle = `
html.portfolio-page{
  color-scheme:dark;
  --page:#10130f;--paper:#171b16;--ink:#f3f2e9;--secondary:#bfc5b6;
  --navy:#10130f;--primary:#e3f2a0;--primary-hover:#f1fac2;--on-primary:#161a10;
  --muted:#232b22;--line:#394137;--control:#7a8576;
  --gold:#e3f2a0;--gold-dark:#e3f2a0;--focus:#ecf3a9;
  --light:#e1e6d6;--measure:1352px;
}
.portfolio-page body{background:var(--page)}
.portfolio-page .shell{width:min(var(--measure),calc(100% - 5rem))}
.portfolio-page .sitebar{min-height:80px;gap:0 2rem}
.portfolio-page .sitebar nav{gap:1.5rem;margin-inline:auto}
.portfolio-page .sitebar nav a,.portfolio-page .foot-links a{color:var(--secondary);font-weight:550}
.portfolio-page .sitebar nav a:hover,.portfolio-page .foot-links a:hover{color:var(--primary)}
.portfolio-page .brand{font-weight:650}
.portfolio-page .mark{border:1px solid #687258;inline-size:34px;block-size:34px;display:grid;place-items:center;border-radius:50%}
.portfolio-page .languages{background:transparent;border:0;gap:.25rem;padding:0}
.portfolio-page .languages a{color:var(--secondary);font-weight:580}
.portfolio-page .languages a[aria-current]{background:var(--muted);color:var(--ink)}
.portfolio-page .hero{
  position:relative;isolation:isolate;grid-template-columns:minmax(0,1fr);min-height:clamp(480px,48vw,670px);
  padding:4rem 0;margin-block:0 1.5rem;border-radius:0;background:var(--page);
  color:var(--ink);
}
.portfolio-page .hero-copy{position:relative;z-index:2;inline-size:55%;max-inline-size:710px}
.portfolio-page .hero .eyebrow{
  display:flex;align-items:center;gap:.75rem;color:var(--primary);font-size:.875rem;
  font-weight:600;margin-block-end:1.25rem
}
.portfolio-page .hero .eyebrow::before{content:"";inline-size:24px;block-size:1px;background:currentColor}
.portfolio-page .portfolio-credit{
  font-family:Georgia,serif;font-style:normal;font-weight:700;
  font-size:clamp(3.5rem,7.9vw,8.4rem);letter-spacing:-.077em;
  line-height:.9;max-inline-size:10ch;text-wrap:initial;overflow-wrap:normal;
}
.portfolio-page .portfolio-affiliation{
  max-inline-size:38ch;font-size:clamp(1rem,1.45vw,1.25rem);
  color:var(--secondary);margin-block-start:1.5rem
}
.portfolio-page .hero .button.primary{
  background:var(--primary);border-color:var(--primary);color:var(--on-primary);
  font-weight:650;padding-inline:1.25rem;min-height:48px;border-radius:4px;margin-block-start:1.75rem
}
.portfolio-page .hero .button.primary:hover{background:var(--primary-hover)}
.portfolio-page .law-visual{
  --art-direction:to right;position:absolute;inset-block:0;inset-inline-end:0;
  inline-size:72%;display:grid;place-items:center;z-index:0;pointer-events:none
}
.portfolio-page[dir=rtl] .law-visual{--art-direction:to left}
.portfolio-page[dir=rtl] .law-art{transform:scaleX(-1)}
.portfolio-page .law-plate{
  position:absolute;inset:0;
  mask-image:linear-gradient(var(--art-direction),transparent 3%,#000 35%,#000 89%,transparent 100%);
}
.portfolio-page .law-plate .law-art{inline-size:100%;block-size:100%;object-fit:cover;object-position:center 53%}
.portfolio-page .law-plate::after{
  content:"";position:absolute;inset:0;
  background:linear-gradient(to bottom,var(--page) 0%,transparent 18%,transparent 78%,var(--page) 100%)
}
.portfolio-page .library{
  padding:clamp(1.25rem,4vw,3rem);border-radius:6px;
  border-block-start:2px solid var(--primary);margin-block-end:4rem
}
.portfolio-page .resource-heading h2,.portfolio-page .teaching h2{
  font-size:clamp(2.1rem,4.25vw,4.2rem);font-weight:600;line-height:1.04
}
.portfolio-page[dir=rtl] :is(.resource-heading h2,.teaching h2){line-height:1.3}
.portfolio-page .resource-controls{max-inline-size:70rem}
.portfolio-page :is(.resource-controls input,.resource-controls select){background:var(--page);border-radius:5px}
.portfolio-page .resource-apply,.portfolio-page .resource-download,.portfolio-page .resource-player summary{
  background:var(--muted);color:var(--ink);border-color:var(--control);border-radius:5px;font-weight:600
}
.portfolio-page :is(.resource-apply,.resource-download,.resource-player summary):hover{
  background:var(--primary);color:var(--on-primary);border-color:var(--primary)
}
.portfolio-page .format-tabs a[aria-current]{color:var(--primary);border-color:var(--primary)}
.portfolio-page .resource-empty{background:var(--page);border-style:solid}
.portfolio-page .resource-card{padding-inline:.5rem}
.portfolio-page .teaching{padding-block:0 2rem}
.portfolio-page .footer .brand{color:var(--ink)}
.portfolio-page .academic-announcements{border-block-start:1px solid var(--line);padding-block-start:1.5rem}
@media(max-width:1000px){
  .portfolio-page .shell{width:calc(100% - 3rem)}
  .portfolio-page .hero{min-height:510px}
}
@media(max-width:700px){
  .portfolio-page .shell{width:calc(100% - 2rem)}
  .portfolio-page .sitebar{padding-block:.5rem;gap:.25rem 1rem}
  .portfolio-page .sitebar nav{justify-content:start;gap:1.25rem}
  .portfolio-page .hero{min-height:0;gap:.5rem;padding-block:2.5rem 0;margin-block:0 1.25rem}
  .portfolio-page .hero-copy{inline-size:100%}
  .portfolio-page .portfolio-credit{font-size:clamp(2.75rem,11vw,4.85rem);letter-spacing:-.065em}
  .portfolio-page .hero .eyebrow{margin-block-end:1rem}
  .portfolio-page .hero .button.primary{width:auto;margin-block-start:1.25rem}
  .portfolio-page .law-visual{position:relative;inset:auto;inline-size:100%;min-height:225px;aspect-ratio:1.55;margin-block-start:.25rem}
  .portfolio-page .law-plate{mask-image:linear-gradient(to right,transparent 0%,#000 15%,#000 85%,transparent 100%)}
  .portfolio-page .law-plate::after{background:linear-gradient(to bottom,var(--page) 0%,transparent 14%,transparent 78%,var(--page) 100%)}
  .portfolio-page .library{margin-block-end:2.5rem}
}
`;
