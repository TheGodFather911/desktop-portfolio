import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import {portfolio} from '../worker/portfolio.mjs';
import {routes,sections} from '../worker/academic-copy.mjs';
const request=(path,method='GET')=>portfolio(new Request('https://portfolio.test'+path,{method}),{});
const anchor=id=>id==='home'?'accueil':routes.fr[id].split('/').at(-1);
test('French and Arabic each contain all portfolio sections in a single document',async()=>{
 for(const lang of ['fr','ar']){
  const path='/'+lang, response=request(path);
  assert.equal(response.status,200);
  assert.equal(response.headers.get('content-language'),lang);
  assert.match(response.headers.get('content-security-policy'),/script-src 'self'/);
  const html=await response.text(), [page,other]=html.split('<template data-language=');
  assert.ok(page.includes('<html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'">'));
  const ids=[...page.matchAll(/<div class="portfolio-section" id="([^"]+)" data-section="([^"]+)"/g)];
  assert.deepEqual(new Set(ids.map(m=>m[2])),new Set(sections));
  assert.equal(ids.length,sections.length);
  for(const [_,fragment,id] of ids){
   assert.equal(fragment,anchor(id));
   assert.ok(page.includes('href="#'+fragment+'"'));
  }
  assert.doesNotMatch(html, /<footer\b/);
  assert.ok(other.startsWith('"'+(lang==='fr'?'ar':'fr')+'"'));
  assert.equal((page.match(/<section class="panel home-/g)||[]).length,2);
  assert.doesNotMatch(page,/href="\/(?:fr|ar)\/|class="dock"|Ressources récentes|class="phone"|Jaafar Mohammed|Learning log/i);
 }
 const fr=await request('/fr').text();
 assert.match(fr,/Présentation du professeur/);
 assert.match(fr,/Comprendre le droit/);
 assert.equal(request('/fr','POST').status,405);
 assert.equal(await request('/ar','HEAD').text(),'');
});
test('old section URLs redirect to their language document and preserve the section',()=>{
 for(const path of ['/','/desktop','/?lang=ar','/?lang=fr&view=library','/?type=docs']){
  const response=request(path);
  assert.equal(response.status,308);
  assert.equal(response.headers.get('location'),'/fr');
 }
 for(const lang of ['fr','ar'])for(const id of sections.filter(id=>id!=='home')){
  const response=request(routes[lang][id]);
  assert.equal(response.status,308);
  assert.equal(response.headers.get('location'),'/'+lang+'#'+anchor(id));
 }
});
test('section animations are included with a reduced-motion alternative',async()=>{
 const css=await request('/desktop.css').text();
 assert.match(css,/main\.section-enter\{animation:section-in/);
 assert.match(css,/prefers-reduced-motion/);
 const js=await request('/desktop.js').text();
 assert.doesNotThrow(()=>new Script(js));
 assert.match(js,/history\.pushState\(\{portfolioSection:key\},'',path\)/);
 assert.match(js,/addEventListener\('popstate'/);
});
test('publication slots lead the resource sections without duplicating main navigation',async()=>{
 for(const lang of ['fr','ar']){
  const html=(await request('/'+lang).text()).split('<template data-language=')[0];
  assert.equal((html.match(/class="nav-indicator" aria-hidden="true"/g)||[]).length,1);
  assert.equal((html.match(/class="site-nav"/g)||[]).length,1);
  for(const id of ['courses','practice','research']){
   const panel=html.split('data-section="'+id+'"')[1].split('class="portfolio-section"')[0];
   assert.ok(panel.indexOf('data-live="'+id+'"')<panel.indexOf('class="category-list"'));
   assert.match(panel,/<ul class="category-list">/);
  }
 }
});
