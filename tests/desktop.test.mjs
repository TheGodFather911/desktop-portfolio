import { test } from 'node:test';
import assert from 'node:assert/strict';
import { portfolio } from '../worker/portfolio.mjs';
import { Script } from 'node:vm';
import { routes } from '../worker/academic-copy.mjs';
const request = (path, method='GET') => portfolio(new Request('https://portfolio.test'+path,{method}),{});
test('the learning desktop serves French and Arabic academic pages and excludes old page content', async () => {
  const page=request('/');
  assert.equal(page.status,200);
  assert.equal(page.headers.get('content-language'),'fr');
  assert.match(page.headers.get('content-security-policy'),/script-src 'self'/);
  const html=await page.text();
  assert.match(html,/<title>Portfolio universitaire de droit<\/title>/);
  assert.equal((html.match(/<section class="panel home-/g)||[]).length,2);
  assert.match(html,/Présentation du professeur/);
  assert.match(html,/Comprendre le droit/);
  assert.doesNotMatch(html,/class="dock"|Ressources récentes|Aucune ressource publiée|class="phone"/);
  for(const id of ['home','courses','practice','news','about','research','contact']){
    const fr=await request(routes.fr[id]).text(), ar=await request(routes.ar[id]).text();
    assert.match(fr,/<html lang="fr" dir="ltr">/);
    assert.match(ar,/<html lang="ar" dir="rtl">/);
    assert.ok(fr.includes('href="'+routes.ar[id]+'">العربية</a>'));
    assert.ok(ar.includes('href="'+routes.fr[id]+'">FR</a>'));
  }
  assert.doesNotMatch(html,/scales-cinematic|Campus juridique|\/files\/|Jaafar Mohammed|Learning log/i);
  for(const path of ['/desktop','/?lang=ar','/?lang=fr&view=library','/?type=docs'])assert.equal(await request(path).text(),html);
  assert.equal(request('/','POST').status,405);
  assert.equal(await request('/','HEAD').text(),'');
  const css=request('/desktop.css');
  assert.match(css.headers.get('content-type'),/text\/css/);
  assert.match(await css.text(),/prefers-reduced-motion/);
  const js=request('/desktop.js');
  assert.match(js.headers.get('content-type'),/text\/javascript/);
  const client=await js.text();
  assert.doesNotThrow(()=>new Script(client));
});
