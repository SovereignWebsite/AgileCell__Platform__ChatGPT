// Evidence completeness only. The existing verifier and the human reviewers retain authority.
import {readFileSync, existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const lanes = ['design', 'appsec', 'governance'];
export function gaps(r, now=Date.now()) {
  const todo = [];
  const people = new Set([r.author.trim().toLowerCase()]);
  if (!/^[0-9a-f]{40}$/.test(r.revision || '')) todo.push('pin revision');
  for (const lane of lanes) {
    const a = r[lane];
    const who = a?.reviewer?.trim().toLowerCase();
    if (!a || !who || people.has(who) || a.result !== 'pass' || !r.revision ||
        a.revision !== r.revision || !/^https:\/\/github\.com\/SovereignWebsite\/[\w.-]+\/(pull|commit|blob|issues)\/.+/.test(a.evidence || '')) {
      todo.push(lane);
    }
    if (who) people.add(who);
  }
  const g = r.governance;
  if (g) {
    for (const key of ['jml','publicKey','policy','licence','renderedLicence']) {
      if (!/^https:\/\/[^\s]+$/.test(g[key] || '')) todo.push(key);
    }
    if (g.subject !== r.author || g.revoked !== false || !(Date.parse(g.expires)>now))
      todo.push('licence status');
  }
  return todo;
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const data=JSON.parse(readFileSync(new URL('record.json',import.meta.url)));
  const seen=new Set();
  if (data.schema!==1 || !data.reviews.length) throw Error('invalid or empty review set');
  for (const r of data.reviews) {
    if (!r.id || seen.has(r.id) || !r.promise || !r.author || !r.source ||
        !/^[a-z0-9.-]+\.mjs$/.test(r.test) || !existsSync(new URL(r.test,import.meta.url))) throw Error('missing evidence or duplicate entry');
    seen.add(r.id);
    const missing=gaps(r);
    console.log(r.id,missing.length ? 'HOLD / '+missing.join(', ') : 'Evidence present / verify signatures separately');
    if (process.argv.includes('--strict') && missing.length) process.exitCode=1;
  }
}
