import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const collection = JSON.parse(read('Bizik.postman_collection.json'));
const requests = collection.item.flatMap(group => group.item.map(item => item.request));

test('REST sends in Postman are direct and preserve idempotency', () => {
  for (const [send, quote] of [['/messages', '/messages/quote'],
    ['/messages/batch', '/messages/batch/quote'], ['/otp/send', '/otp/quote']]) {
    const get = path => requests.find(item => item.url === '{{baseUrl}}' + path);
    const request = get(send);
    assert.equal(request.method, 'POST');
    assert.equal(request.header.find(h => h.key === 'Idempotency-Key').value, '{{idempotencyKey}}');
    assert.equal(request.body.raw, get(quote).body.raw);
    assert.doesNotMatch(request.body.raw, /costConfirmation|\{\{amount\}\}/);
    assert.ok(JSON.parse(request.body.raw.replace('{{templateId}}', '42')));
  }
});

test('legacy SOAP send examples retain the quoted amount', () => {
  const soap = requests.filter(r => r.url === '{{baseUrl}}/soap' && /<Send(Message|Batch|Otp)>/.test(r.body.raw));
  assert.equal(soap.length, 3);
  for (const item of soap) assert.match(item.body.raw, /<costAmount>\{\{amount\}\}<\/costAmount>/);
});

for (const file of ['README.md', 'index.html']) {
  test(file + ' preserves all sections, files and direct REST examples', () => {
    const doc = read(file);
    const ids = [...doc.matchAll(/(?:id|name)="([^"]+)"/g)].map(m => m[1]);
    for (const id of [...Array.from({ length: 20 }, (_, i) => 'p' + (i + 1)), 'site-template', 'site-text', 'site-events'])
      assert.equal(ids.filter(value => value === id).length, 1, id);
    for (const [, href] of doc.matchAll(/href="([^"]+)"/g)) {
      if (href.startsWith('#')) assert.ok(ids.includes(href.slice(1)), href);
      else if (!href.startsWith('https://') && !href.startsWith('/'))
        assert.ok(existsSync(new URL('../' + href, import.meta.url)), href);
    }
    const links = new Map([...doc.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)]
      .map(([, href, title]) => [title, new URL(href, 'https://www.bizik.ir').href]));
    for (const title of ['ورود و دریافت کلید', 'وارد پنل شوید'])
      assert.equal(links.get(title), 'https://www.bizik.ir/login?intent=api-keys');
    assert.equal(links.get('وضعیت v2'), 'https://www.bizik.ir/docs/webservice/v2#health');
    assert.equal(links.get('شروع سریع'), 'https://www.bizik.ir/docs/webservice/v2#start');
    assert.doesNotMatch(doc, /&quot;costConfirmation&quot;|"costConfirmation"|WEBSERVICE_SMS_DAILY_LIMIT/);
    assert.match(doc, /&lt;costConfirmation&gt;/);
    assert.match(doc, /202.{0,50}pending_approval.{0,50}صف بررسی مدیر/);
    assert.match(doc, /SHARED_SERVICE_DAILY_LIMIT.{0,40}429/);
  });
}

test('all examples are shared between the web and repository guides', () => {
  const snippets = file => [...read(file).matchAll(/<pre dir="ltr">([\s\S]*?)<\/pre>/g)].map(m => m[1]);
  const html = snippets('index.html');
  assert.ok(html.length >= 40);
  assert.deepEqual(snippets('README.md'), html);
  for (const snippet of html) {
    for (const sample of snippet.split('\n\n')) {
      if (sample.startsWith('{')) JSON.parse(sample.replaceAll('&quot;', '"'));
    }
  }
});

test('OTP rollout and authenticated cURL examples agree across both guides', () => {
  for (const file of ['README.md', 'index.html']) {
    const doc = read(file);
    assert.match(doc, /طرح v2<\/a>، ارسال OTP در دست آماده‌سازی است/);
    assert.match(doc, /برنامهٔ شما کد را می‌سازد و بررسی می‌کند/);
    const authenticated = [...doc.matchAll(/<pre dir="ltr">([\s\S]*?)<\/pre>/g)]
      .map(m => m[1]).filter(s => s.includes('curl ') && s.includes('BIZIK_API_KEY'));
    assert.equal(authenticated.length, 3);
    for (const sample of authenticated) {
      assert.match(sample, /printf .*Authorization: Bearer %s\\n.*BIZIK_API_KEY.*\|\n\s*curl .*--header @-/);
      assert.doesNotMatch(sample.slice(sample.indexOf('curl ')), /Authorization|BIZIK_API_KEY/);
    }
  }
});
