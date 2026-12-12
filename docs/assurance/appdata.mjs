// Run against the reviewed checkout with node docs/assurance/appdata.mjs ../Site__Tool__Google__Appdata
// The page runs in a VM with fake DOM, identity and file services. No network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

import { createHash } from 'node:crypto';
import { join } from 'node:path';
const script = readFileSync(join(process.argv[2], 'site/test/test.js'), 'utf8');
assert.equal(createHash('sha256').update(script).digest('hex'),
  'f898d0f5d72af4e5dfe18b51d224d3c08dff978e0a5197caa02765e523ad463b',
  'Review the new source before changing this pin. The VM is a test harness only.');
function page() {
  const events = {}, requests = [], deleted = [], confirmations = [], messages = [];
  const state = { allow: true, fail: new Set(), uploaded: 0, missingId: false };
  const files = new Map([['old', 'unrelated-settings.json'], ['old-probe', 'probe-123.json']]);
  const document = {
    createElement: () => ({}),
    getElementById: id => ({
      addEventListener(_, callback) { events[id] = callback; },
      appendChild(line) { messages.push(line.textContent); }
    })
  };
  const window = { APPDATA_TEST: { clientA: 'a', clientB: 'b', clientC: 'c' },
    confirm(text) { confirmations.push(text); return state.allow; } };
  const google = { accounts: { oauth2: {
    initTokenClient: opts => ({ requestAccessToken() { opts.callback({ scope: opts.scope, access_token: 'fake' }); } }),
    hasGrantedAllScopes: () => true
  } } };
  const response = (value, status = 200) => ({ status, ok: status < 400, json: async () => value });
  async function fetch(url, opts) {
    requests.push(url);
    const path = new URL(url).pathname;
    if (opts.method === 'DELETE') {
      const id = decodeURIComponent(path.split('/').pop());
      deleted.push(id);
      if (state.fail.has(id)) return response({error: {message: 'unavailable'}}, 503);
      files.delete(id);
      return response({}, 204);
    }
    if (opts.method === 'POST') {
      const id = 'mine-' + (++state.uploaded);
      const name = JSON.parse(opts.body.split('\r\n')[3]).name;
      files.set(id, name);
      return response(state.missingId ? { name } : { id, name });
    }
    if (path.endsWith('/about')) return response({storageQuota: {usage: '12', usageInDrive: '12'}});
    if (path.endsWith('/files')) return response({files: Array.from(files, ([id,name]) => ({id,name}))});
    throw Error('unexpected path');
  }
  window.google = google;
  vm.runInNewContext(script, { window, document, google, fetch, setTimeout: callback => callback() });
  async function click(...ids) {
    for (const id of ids) { events[id](); await new Promise(resolve => setImmediate(resolve)); }
  }
  return { events, click, requests, deleted, files, confirmations, messages, state };
}

test('empty tab does not delete pre-existing files', async () => {
  const p = page();
  await p.click('x');
  assert.deepEqual(p.deleted, []);
  assert.equal(p.requests.length, 0);
  assert.ok(p.messages.at(-1).includes('no file'));
});
test('probe and quota uploads are the only targets even with an identical file name', async () => {
  const p = page();
  await p.click('a','q');
  p.files.set('other-tab', p.files.get('mine-1'));
  await p.click('x','x');
  assert.deepEqual(p.deleted, ['mine-1','mine-2']);
  assert.deepEqual([...p.files.keys()], ['old','old-probe','other-tab']);
});
test('missing upload ID is never replaced with a name search', async () => {
  const p = page();
  p.state.missingId = true;
  await p.click('a','x');
  assert.equal(p.state.uploaded, 1);
  assert.deepEqual(p.deleted, []);
});
test('retry only targets outstanding uploads', async () => {
  const p = page();
  p.state.fail.add('mine-2');
  await p.click('q','a','x');
  assert.deepEqual(p.deleted, ['mine-1','mine-2']);
  p.state.fail.clear();
  await p.click('x');
  assert.deepEqual(p.deleted, ['mine-1','mine-2','mine-2']);
});
