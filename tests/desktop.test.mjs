import { test } from 'node:test';
import assert from 'node:assert/strict';
import { portfolio } from '../worker/portfolio.mjs';
import { Script } from 'node:vm';

const request = (path, method='GET') => portfolio(new Request('https://portfolio.test'+path,{method}),{});
test('the desktop routes are served without altering the bilingual homepage and library', async () => {
  const page = request('/desktop');
  assert.equal(page.status,200);
  assert.match(page.headers.get('content-security-policy'),/script-src 'self'/);
  const html=await page.text();
  for(const id of ['campus','files','research','arabic']){
    assert.ok(html.includes('data-app="'+id+'"'));
    assert.ok(html.includes('id="window-'+id+'"'));
  }
  for(const href of ['#work','#about','#contact','/?lang=fr#downloads','/?lang=ar']){
    assert.ok(html.includes('href="'+href+'"'));
  }
  assert.match(await (await request('/?lang=ar')).text(),/dir="rtl"/);
  assert.match(await (await request('/')).text(),/lang="fr"/);
  assert.equal(request('/desktop','POST').status,405);
  assert.equal(await request('/desktop','HEAD').text(),'');
  const css=request('/desktop.css');
  assert.match(css.headers.get('content-type'),/text\/css/);
  assert.match(await css.text(),/prefers-reduced-motion/);
  const js = request('/desktop.js');
  assert.match(js.headers.get('content-type'),/text\/javascript/);
  const client = await js.text();
  assert.doesNotThrow(()=>new Script(client));
});
