import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { sendSiteEvent } from '../bizik-site.mjs';

const common = { sender: '3'.repeat(10), to: '09' + '0'.repeat(9), eventId: 'payment-42' };
const template = { ...common, event: 'payment', variables: { status: 'paid', id: '42' } };
const direct = { ...common, operationalType: 'site_transaction', text: 'پرداخت ثبت شد.' };

function fakeServer(quote = {}) {
  const calls = [];
  const apiKey = 'offline-test';
  const transport = async (url, opts) => {
    const path = new URL(url).pathname.slice('/v1'.length);
    assert.equal(url, 'https://webservice.bizik.ir/v1' + path);
    assert.equal(opts.redirect, 'error');
    const headers = opts.headers;
    const id = headers['Idempotency-Key'] ?? '';
    const body = JSON.parse(opts.body);
    const sorted = JSON.stringify(body, (_, value) => value && typeof value === 'object'
      ? Object.fromEntries(Object.keys(value).sort().map(k => [k, value[k]])) : value);
    const signed = [headers['X-Bizik-Operational-Timestamp'], 'POST', path, id, sorted].join('\n');
    const mac = createHmac('sha256', apiKey).update(signed).digest('hex');
    assert.equal(headers['X-Bizik-Operational-Signature'], 'v1=' + mac);
    calls.push({ path, id, body });
    return path === '/messages/quote'
      ? Response.json({ success: true, quote: true, currency: 'IRT', costAmount: 100, ...quote })
      : Response.json({ success: true, status: 'pending_approval' }, { status: 202 });
  };
  return { calls, apiKey, transport };
}

test('direct and template messages each send once without a quote by default', async () => {
  for (const event of [direct, template]) {
    const server = fakeServer();
    const result = await sendSiteEvent(event, server);
    assert.equal(result.status, 'pending_approval');
    assert.equal(server.calls.length, 1);
    const [call] = server.calls;
    assert.equal(call.path, '/messages');
    assert.deepEqual(call.body, event === direct
      ? { sender: event.sender, to: event.to, operationalType: event.operationalType, text: event.text }
      : { sender: event.sender, to: event.to, patternId: 'site.payment.v1', variables: event.variables });
    assert.match(call.id, /^site-[a-f0-9]{64}$/);
    await sendSiteEvent(event, server);
    assert.deepEqual(server.calls[1], call);
    await sendSiteEvent({ ...event, eventId: 'payment-43' }, server);
    assert.notEqual(server.calls[2].id, call.id);
  }
});

test('an optional ceiling checks the quote and leaves the send body and retry key unchanged', async () => {
  const server = fakeServer();
  await sendSiteEvent({ ...template, maxCost: 100 }, server);
  await sendSiteEvent(template, server);
  const [quote, send, retry] = server.calls;
  assert.equal(quote.path, '/messages/quote');
  assert.equal(quote.id, '');
  assert.deepEqual(quote.body, send.body);
  assert.deepEqual(retry, send);
});

test('explicit invalid ceilings and inputs are rejected before any request', async () => {
  const server = fakeServer();
  for (const maxCost of [null, '100', NaN, -1, 0.1, Infinity, Number.MAX_SAFE_INTEGER + 1])
    await assert.rejects(sendSiteEvent({ ...direct, maxCost }, server));
  await assert.rejects(sendSiteEvent({ ...direct, eventId: '' }, server));
  await assert.rejects(sendSiteEvent({ ...direct, event: 'invoice' }, server));
  assert.equal(server.calls.length, 0);
});

test('excessive or invalid estimates never proceed to send, including maxCost of zero', async () => {
  for (const quote of [{}, { costAmount: -1 }, { costAmount: '0' }, { currency: 'IRR' }, { quote: false }]) {
    const server = fakeServer(quote);
    await assert.rejects(sendSiteEvent({ ...direct, maxCost: 0 }, server), { code: 'SITE_COST_LIMIT' });
    assert.deepEqual(server.calls.map(call => call.path), ['/messages/quote']);
  }
});
