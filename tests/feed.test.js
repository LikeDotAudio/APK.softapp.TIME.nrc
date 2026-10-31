// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* This page's /api/time client is TIME.SynchNTP-NRCtimeSignal's. Holds the
   import in index.html to the repo display.json `feeds` names, proves that
   module is there and exports what the page uses, and that no private copy of
   the exchange crept back. The reply contract itself is tested where the
   client lives (its api-time.test.js, which `npm test` here also runs). */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const here = new URL('..', import.meta.url);
const html = fs.readFileSync(new URL('index.html', here), 'utf8');
const display = JSON.parse(fs.readFileSync(new URL('display.json', here), 'utf8'));

const feed = display.feeds.find(f => /TIME\.SynchNTP-NRCtimeSignal$/.test(f));
const dir = '../' + feed.split('/').pop() + '/';
const spec = dir + 'dist/referenceSync.js';

test('index.html imports the client from the repo display.json feeds', () => {
    assert.ok(feed, 'display.json feeds names TIME.SynchNTP-NRCtimeSignal');
    assert.ok(html.includes(`const TIME_CLIENT = '${spec}';`), 'TIME_CLIENT is the feeds repo\'s referenceSync.js');
    assert.ok(display.requires.includes('/api/time'));
});

test('the shared module exports what the page uses', async () => {
    globalThis.fetch = () => Promise.reject(new Error('no server'));
    const m = await import(new URL(spec, here));
    assert.equal(typeof m.synchronise, 'function');
    assert.ok('offsetMs' in m.ref && 'failed' in m.ref && 'resolutionNs' in m.ref);
    await m.synchronise(1, () => {});
    assert.equal(m.ref.offsetMs, null);
    assert.match(m.ref.failed, /not reached/);
});

test('no private copy of the exchange is left here', () => {
    assert.doesNotMatch(html, /async function exchange|received_ms|fetch\('\/api\/time'/);
});
