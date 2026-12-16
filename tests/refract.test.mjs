import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rustLens} from '../worker/refract-lens.generated.mjs';
import {academicFragments} from '../worker/academic-library.mjs';
test('compiled Rust lens caps its stretch and settles after a change of direction',async()=>{
 const {instance}=await WebAssembly.instantiate(Buffer.from(rustLens,'base64'));
 const phys=instance.exports;
 let p=0,v=0;
 assert.equal(phys.velocity(0,0,100,.005),157.5);
 assert.equal(phys.stretch(10000),21);
 for(let i=0;i<50;i++){v=phys.velocity(p,v,220,1/144);p+=v/144;}
 assert.ok(p>180);
 for(let i=0;i<150;i++){v=phys.velocity(p,v,20,1/144);p+=v/144;}
 assert.ok(Math.abs(p-20)<.1);
});
test('announcements label last updated in both locales',()=>{
 const f=academicFragments({ready:true,resources:[],notes:[{title_fr:'Examen',body_fr:'Examen le 22 décembre.',title_ar:'الامتحان',body_ar:'موعد الامتحان 22 دجنبر.',updated_at:'2026-12-18T12:30:00.000Z'}]});
 assert.match(f.fr.news,/Mis à jour · <time datetime="2026-12-18T12:30:00.000Z">18 décembre 2026<\/time>/);
 assert.match(f.ar.news,/آخر تحديث · <time datetime="2026-12-18T12:30:00.000Z">/);
 assert.match(f.fr.news,/Examen le 22 décembre/);
});
