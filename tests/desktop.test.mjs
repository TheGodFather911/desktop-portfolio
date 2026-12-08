import { test } from 'node:test';
import assert from 'node:assert/strict';
import { portfolio } from '../worker/portfolio.mjs';
import { Script } from 'node:vm';

const request = (path, method='GET') => portfolio(new Request('https://portfolio.test'+path,{method}),{});
test('the learning desktop is canonical and old homepage URLs no longer expose old content', async () => {
  const page = request('/');
  assert.equal(page.status,200);
  assert.match(page.headers.get('content-security-policy'),/script-src 'self'/);
  const html=await page.text();
  assert.match(html,/<title>Learning Portfolio<\/title>/);
  for(const id of ['start','learn','notes','projects','reflections','prompts','palettes','info']){
    assert.ok(html.includes('data-app="'+id+'"'));
    assert.ok(html.includes('data-deck="'+id+'"'));
  }
  for(const part of ['href="#work"','href="#about"','href="#prompts"','id="entry-form"','id="window-new"','No entries yet.']){
    assert.ok(html.includes(part));
  }
  assert.doesNotMatch(html,/scales-cinematic|Campus juridique|\/files\/|\?lang=/i);
  for(const path of ['/desktop','/?lang=ar','/?lang=fr&view=library','/?type=docs']){
    assert.equal(await request(path).text(),html);
  }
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
