// Node.js 20+ only. Keep the key and this module on the business server.
import {createHash, createHmac} from 'node:crypto';

const base = 'https://webservice.bizik.ir/v1';
const events = {
  payment: 'site.payment.v1',
  shipment: 'site.shipment.v1',
  invoice: 'site.invoice.v1',
  appointment: 'site.appointment.v1',
  ticket: 'site.ticket.reply.v1',
  order: 'site.woo.order.v1',
  login: 'site.wp.login.v1'
};

function canonical(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  return '{' + Object.keys(value).sort().map(key=>JSON.stringify(key)+':'+canonical(value[key])).join(',') + '}';
}

async function post(path, body, apiKey, requestKey, transport) {
  const timestamp = String(Date.now());
  const payload = [timestamp,'POST',path,requestKey,canonical(body)].join('\n');
  const signature = createHmac('sha256',apiKey).update(payload).digest('hex');
  const headers = {
    Authorization: 'Bearer '+apiKey,
    'Content-Type': 'application/json',
    'X-Bizik-Operational-Timestamp': timestamp,
    'X-Bizik-Operational-Signature': 'v1='+signature
  };
  if (requestKey) headers['Idempotency-Key'] = requestKey;
  const response = await transport(base+path,{
    method:'POST', headers, body:JSON.stringify(body), redirect:'error', signal:AbortSignal.timeout(30000)
  });
  const result = await response.json();
  if (!response.ok || result?.success !== true) {
    throw Object.assign(new Error('درخواست بیزیک پذیرفته نشد.'),{status:response.status,code:result?.code});
  }
  return result;
}

export async function sendSiteEvent({eventId,to,event,patternId,variables,maxCost,
  sender=process.env.BIZIK_SITE_SENDER,operationalType,text},
  {apiKey=process.env.BIZIK_API_KEY,transport=fetch}={}) {
  if (typeof apiKey!=='string' || !apiKey.trim()) throw new Error('BIZIK_API_KEY is required');
  if (typeof eventId!=='string' || !eventId.trim() || eventId.length>128) throw new Error('eventId is required');
  if (maxCost !== undefined && (!Number.isSafeInteger(maxCost) || maxCost < 0))
    throw new Error('maxCost must be a non-negative integer in IRT');
  if (typeof sender!=='string' || !/^[0-9]{8,20}$/.test(sender) ||
      typeof to!=='string' || !/^09[0-9]{9}$/.test(to)) throw new Error('Invalid site sender or recipient');
  let body;
  if (text!==undefined || operationalType!==undefined) {
    if (event!==undefined || patternId!==undefined || variables!==undefined ||
        !['site_transaction','site_ticket_reply'].includes(operationalType) ||
        typeof text!=='string' || !text.trim() || text.length>4000) throw new Error('Invalid site text');
    body = {sender,to,operationalType,text};
  } else {
    const pattern = patternId ?? (Object.hasOwn(events,event) ? events[event] : undefined);
    if (!/^site\.[a-z0-9.]+\.v1$/.test(pattern) || !variables || typeof variables!=='object' ||
        Array.isArray(variables) || Object.values(variables).some(value=>typeof value!=='string'))
      throw new Error('Invalid site event');
    body = {sender,to,patternId:pattern,variables:{...variables}};
  }
  const requestKey = 'site-' + createHash('sha256').update(eventId).digest('hex');
  // An optional local guard on the estimate. REST v1 does not lock the price.
  if (maxCost !== undefined) {
    const quote = await post('/messages/quote',body,apiKey,'',transport);
    if (quote.quote!==true || quote.currency!=='IRT' || !Number.isSafeInteger(quote.costAmount) ||
        quote.costAmount<0 || quote.costAmount>maxCost) {
      throw Object.assign(new Error('هزینهٔ پیامک از سقف تعیین‌شده بیشتر است یا معتبر نیست.'),{code:'SITE_COST_LIMIT'});
    }
  }
  return post('/messages',body,apiKey,requestKey,transport);
}
