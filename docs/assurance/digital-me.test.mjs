import {test} from 'node:test';
import assert from 'node:assert/strict';
import '../../site/digital-me/model.js';
const {visits,fields,sections,project}=globalThis.DigitalMe;
const ids=fields.map(f=>f.id);
test('all fictional visits give 18 answer nodes grouped under five headings',()=>{
 assert.equal(sections.length,5);
 for (const v of visits) {
  const g=project(v,ids);
  assert.equal(g.edges.length,18);
  assert.equal(new Set(g.nodes.map(n=>n.id)).size,23);
  assert.ok(g.edges.every(e=>sections.includes(e.from)&&ids.includes(e.to)));
 }
});
test('projection is closed by default and rejects real or malformed data',()=>{
 assert.throws(()=>project({answers:{}}));
 assert.deepEqual(project(visits[0]).edges,[]);
 assert.throws(()=>project({synthetic:true,answers:{sleep_hours:6.25}},ids));
});
test('private values and unexpected metadata cannot leak into a selected graph',()=>{
 const v=structuredClone(visits[0]);v.answers.sleep_hours=0;v.answers.note='never include';v.email='never include';
 const g=project(v,['sleep_hours','wake_rested','note','email']);
 assert.deepEqual(g.nodes.slice(5).map(n=>n.value),[0,false]);
 assert.doesNotMatch(JSON.stringify(g),/never include|stress|alcohol_units|mood|smoking/);
});
