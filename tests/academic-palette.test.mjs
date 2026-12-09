import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sectionColors} from '../worker/academic-palette.mjs';
import {sections} from '../worker/academic-copy.mjs';
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
const luminance=hex=>rgb(hex).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
test('page accents are distinct and contrast with their backgrounds',()=>{
 assert.equal(new Set(Object.values(sectionColors).map(c=>c.surface)).size,sections.length);
 for(const id of sections){
  const c=sectionColors[id];
  for(const back of [c.surface,c.soft,c.badge,'#ffffff'])assert.ok(contrast(c.ink,back)>=4.5,id);

 }
 assert.ok(contrast('#e7dfed','#29243e')>=4.5);
});
