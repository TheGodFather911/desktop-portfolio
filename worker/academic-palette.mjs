// Use saturated ink for small accents and reserve pale colors for large surfaces.
export const sectionColors = {
  home:     { surface:'#f1edfb', soft:'#faf8fe', badge:'#e3d8f8', border:'#ddd3ef', ink:'#4e397a' },
  about:    { surface:'#e9f7ef', soft:'#f5fbf7', badge:'#cfeede', border:'#cce7d7', ink:'#245841' },
  courses:  { surface:'#eaf2ff', soft:'#f5f8ff', badge:'#d6e5ff', border:'#d0dff6', ink:'#2b4f85' },
  practice: { surface:'#fff0e3', soft:'#fff8f2', badge:'#ffe1c5', border:'#efd5bd', ink:'#79451f' },
  news:     { surface:'#fcecf0', soft:'#fff7f9', badge:'#f6d8e2', border:'#f0d4de', ink:'#813c56' },
  research: { surface:'#f1ecfc', soft:'#faf8fe', badge:'#e6dbfa', border:'#e4d8f6', ink:'#5b3d83' },
  contact:  { surface:'#faf2e0', soft:'#fffbf3', badge:'#f4e5bd', border:'#eee0bd', ink:'#6a501e' }
};
export const paletteCss=Object.entries(sectionColors).map(([key,c])=>
  '.tone-'+key+'{--page-surface:'+c.surface+';--page-soft:'+c.soft+';--page-badge:'+c.badge+';--page-border:'+c.border+';--page-ink:'+c.ink+';}'
).join('\n');
