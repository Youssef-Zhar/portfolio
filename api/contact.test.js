import test from 'node:test';
import assert from 'node:assert/strict';
import process from 'node:process';
import handler from './contact.js';

const envNames = ['WEB3FORMS_ACCESS_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'];
const originalFetch = globalThis.fetch;

function makeResponse() {
  return {
    statusCode: 0,
    headers: {},
    body: null,
    status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name] = value; return this; },
    json(payload) { this.body = payload; return this; },
  };
}

function makeRequest(body, method = 'POST') {
  return { method, headers: { 'x-real-ip': '203.0.113.10' }, body, socket: {} };
}

const validBody = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Portfolio contact',
  message: 'This is a valid test message.',
  website: '',
};

function setEnvironment(values = {}) {
  for (const name of envNames) {
    if (values[name] === undefined) delete process.env[name];
    else process.env[name] = values[name];
  }
}

test('rejects methods other than POST', async (t) => {
  t.after(() => { globalThis.fetch = originalFetch; setEnvironment(); });
  setEnvironment();
  const res = makeResponse();
  await handler(makeRequest({}, 'GET'), res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, 'POST');
});

test('validates fields before consuming a rate-limit slot', async (t) => {
  t.after(() => { globalThis.fetch = originalFetch; setEnvironment(); });
  setEnvironment({
    WEB3FORMS_ACCESS_KEY: 'test-key',
    UPSTASH_REDIS_REST_URL: 'https://redis.example',
    UPSTASH_REDIS_REST_TOKEN: 'redis-token',
  });
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; throw new Error('fetch should not run'); };
  const res = makeResponse();
  await handler(makeRequest({ ...validBody, email: 'not-an-email' }), res);
  assert.equal(res.statusCode, 400);
  assert.equal(calls, 0);
});

test('fails closed when Redis is not configured', async (t) => {
  t.after(() => { globalThis.fetch = originalFetch; setEnvironment(); });
  setEnvironment({ WEB3FORMS_ACCESS_KEY: 'test-key' });
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; throw new Error('fetch should not run'); };
  const res = makeResponse();
  await handler(makeRequest(validBody), res);
  assert.equal(res.statusCode, 503);
  assert.equal(calls, 0);
});

test('blocks a request after the IP rate limit is reached', async (t) => {
  t.after(() => { globalThis.fetch = originalFetch; setEnvironment(); });
  setEnvironment({
    WEB3FORMS_ACCESS_KEY: 'test-key',
    UPSTASH_REDIS_REST_URL: 'https://redis.example',
    UPSTASH_REDIS_REST_TOKEN: 'redis-token',
  });
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return { ok: true, json: async () => ({ result: 6 }) };
  };
  const res = makeResponse();
  await handler(makeRequest(validBody), res);
  assert.equal(res.statusCode, 429);
  assert.equal(calls, 1);
});

test('forwards a valid request after Redis accepts it', async (t) => {
  t.after(() => { globalThis.fetch = originalFetch; setEnvironment(); });
  setEnvironment({
    WEB3FORMS_ACCESS_KEY: 'test-key',
    UPSTASH_REDIS_REST_URL: 'https://redis.example',
    UPSTASH_REDIS_REST_TOKEN: 'redis-token',
  });
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    if (url === 'https://redis.example') {
      return { ok: true, json: async () => ({ result: 1 }) };
    }
    return { ok: true, json: async () => ({ success: true }) };
  };
  const res = makeResponse();
  await handler(makeRequest(validBody), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
  assert.equal(calls.length, 2);
  const forwarded = JSON.parse(calls[1].options.body);
  assert.equal(forwarded.access_key, 'test-key');
  assert.equal(forwarded.email, validBody.email);
});
