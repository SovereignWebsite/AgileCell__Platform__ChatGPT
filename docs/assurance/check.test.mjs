import {test} from 'node:test';
import assert from 'node:assert/strict';
import {gaps} from './check.mjs';
const revision='a'.repeat(40);
const example = reviewer=>({reviewer,revision,result:'pass',evidence:'https://github.com/SovereignWebsite/example/pull/1'});
const ref='https://example.invalid/test';
const complete = ()=>({author:'maker',revision,design:example('a'),appsec:example('b'),governance:{
 ...example('c'),subject:'maker',revoked:false,expires:'2030-01-01T00:00:00Z',
 jml:ref,policy:ref,publicKey:ref,licence:ref,renderedLicence:ref}});
test('complete evidence can proceed to verification',()=>assert.deepEqual(gaps(complete(),0),[]));
test('reviewers must be distinct and independent of the author',()=>{
 const r=complete(); r.design.reviewer=' MAKER '; r.appsec.reviewer='C';
 assert.deepEqual(gaps(r,0),['design','governance']);
});
test('missing, stale or failed evidence stays on hold',()=>{
 const r=complete(); r.design=null; r.appsec.revision='b'.repeat(40); r.governance.result='fail';
 assert.deepEqual(gaps(r,0),['design','appsec','governance']);
});
test('a missing infographic, wrong subject, expiry or revocation is visible',()=>{
 for (const change of [{renderedLicence:null},{subject:'other'},{expires:'bad'},{revoked:true}])
  assert.ok(gaps({...complete(),governance:{...complete().governance,...change}},0).length);
 assert.ok(gaps(complete(),Date.parse('2031-01-01')).length);
});
