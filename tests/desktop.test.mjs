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
  const ids=[...page.matchAll(/<article (?:class="window" )?id="([^"]+)" data-page="([^"]+)"/g)];
  assert.deepEqual(new Set(ids.map(m=>m[2])),new Set(sections));
  assert.equal(ids.length,sections.length);
  for(const [_,fragment,id] of ids){
   assert.equal(fragment,anchor(id));
   assert.ok(page.includes('href="#'+fragment+'"'));
  }
  assert.equal((page.match(/class="glyph app-tile" data-app="/g)||[]).length,7);
  assert.equal((page.match(/data-live="/g)||[]).length,4);
  assert.match(page,/class="spotlight"/);
  assert.match(page,/class="window-max"/);
  assert.ok(other.startsWith('"'+(lang==='fr'?'ar':'fr')+'"'));
  assert.equal((page.match(/<section class="card (?:profile|law)"/g)||[]).length,2);
  assert.doesNotMatch(page,/href="\/(?:fr|ar)\/|Ressources récentes|class="phone"|Jaafar Mohammed|Learning log/i);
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
 assert.match(css,/main\.app-open .window\.is-fullscreen/);
 assert.match(css,/prefers-reduced-motion/);
 const js=await request('/desktop.js').text();
 assert.doesNotThrow(()=>new Script(js));
 assert.match(js,/history\.pushState\(\{portfolioSection:id\},'',path\)/);
 assert.match(js,/a\.dataset\.id===current\.id&&a\.closest\('\.dock'\)/);
 assert.match(js,/requestFullscreen/);
 assert.match(js,/fetch\('\/academic-content\.json'/);
 assert.match(js,/addEventListener\('popstate'/);
});
