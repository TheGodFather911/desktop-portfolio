// Functional interface layer: scoped to the cinematic public portfolio.
export const modernStyle = `
.portfolio-page{scroll-padding-block-start:6rem}
.portfolio-page .sitebar{
  position:sticky;inset-block-start:0;z-index:4;
  background:rgba(16,19,15,.98);min-height:68px
}
.portfolio-page .sitebar nav a{
  padding-inline:.875rem;min-height:40px;border-radius:6px;text-decoration:none
}
.portfolio-page .sitebar nav a:hover,
.portfolio-page:has(#downloads:target) .sitebar nav a[href="#downloads"],
.portfolio-page:has(#work:target) .sitebar nav a[href="#work"]{
  color:var(--ink);background:var(--muted);text-decoration:none
}
.portfolio-page .sitebar nav{gap:.25rem}
.portfolio-page .hero .button.primary{gap:.625rem;border-radius:7px}
.portfolio-page .library{border-radius:14px;border:1px solid var(--line);padding:clamp(1rem,3vw,2.5rem)}
.portfolio-page .resource-heading h2,.portfolio-page .teaching h2{
  font-family:var(--sans);font-size:clamp(1.85rem,4vw,3.15rem);
  letter-spacing:-.05em;font-weight:670;line-height:1.12
}
.portfolio-page[dir=rtl] :is(.resource-heading h2,.teaching h2){font-family:Tahoma,Arial,sans-serif;letter-spacing:0;line-height:1.35}
.portfolio-page .resource-controls{
  max-inline-size:none;padding:1rem;background:var(--page);
  border:1px solid var(--line);border-radius:10px;
  grid-template-columns:minmax(0,1fr) minmax(10rem,14rem) auto;
}
.portfolio-page .resource-controls :is(input,select){
  min-height:48px;background:var(--paper);border-radius:7px
}
.portfolio-page .resource-search input{padding-inline-end:1rem}
.portfolio-page .resource-input:has(.search-key:not([hidden])) input{padding-inline-end:4.5rem}
.portfolio-page .search-key{
  display:grid;place-items:center;position:absolute;inset-inline-end:.625rem;inset-block-start:50%;
  transform:translateY(-50%);inline-size:2.75rem;block-size:1.5rem;
  border:1px solid var(--control);border-radius:4px;
  background:var(--muted);color:var(--ink);font:500 .875rem/1 monospace;pointer-events:none
}
.portfolio-page .resource-apply{min-height:48px;border-radius:7px;padding-inline:1.25rem}
.portfolio-page .format-tabs{
  gap:.375rem;flex-wrap:wrap;padding-block:.625rem 0;margin-block:.625rem 0;
  border-block-end:0;
}
.portfolio-page .format-tabs a{
  border:1px solid transparent;border-radius:7px;padding-inline:.75rem;
}
.portfolio-page .format-tabs a[aria-current]{
  background:#2a3420;border-color:#768553;color:var(--primary)
}
.portfolio-page .resource-results{margin-block:1rem .5rem;font-size:.875rem;font-weight:500}
.portfolio-page .resource-card{padding:1rem .75rem;gap:.75rem 1rem}
.portfolio-page .resource-copy h3{margin-block:0 .375rem;font-weight:650}
.portfolio-page .resource-meta{column-gap:.625rem;font-variant-numeric:tabular-nums}
.portfolio-page .resource-type{color:var(--primary);font-weight:650}
.portfolio-page .resource-filename{opacity:.9}
.portfolio-page .preview-panel{
  margin-block-start:.5rem;border-block-start:1px solid var(--line);padding-block-start:1rem;
}
.portfolio-page .resource-empty{border-color:var(--line);padding:1.25rem;border-radius:8px}
.portfolio-page :is(.resource-download,.resource-player summary){border-radius:7px}
@media(prefers-reduced-motion:no-preference){
  .portfolio-page .sitebar nav a{transition:background-color var(--motion-response),color var(--motion-response)}
}
@media(max-width:700px){
  .portfolio-page{scroll-padding-block-start:1rem}
  .portfolio-page .sitebar{position:relative}
  .portfolio-page .sitebar nav{margin-inline:0}
  .portfolio-page .sitebar nav a{padding-inline:.625rem}
  .portfolio-page .resource-controls{grid-template-columns:minmax(0,1fr) auto;padding:.75rem}
  .portfolio-page .resource-search{grid-column:1/-1}
  .portfolio-page .resource-card{padding-inline:0}
  .portfolio-page .format-tabs{gap:.25rem}
  .portfolio-page .format-tabs a{padding-inline:.625rem}
}
`;
