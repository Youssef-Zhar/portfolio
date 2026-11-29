import process from 'node:process';
import { createHash } from 'node:crypto';

const RATE_LIMIT = 5;
const WINDOW_SECONDS = 15 * 60;

function sendJson(res, status, payload) {
  res.status(status).json(payload);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function consumeRateLimit(ip) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!redisUrl || !redisToken) throw new Error('Rate limiter is not configured');

  const ipHash = createHash('sha256').update(ip).digest('hex');
  const key = 'portfolio:contact:' + ipHash;
  const script = "local count = redis.call('INCR', KEYS[1]); if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]); end; return count";

  const response = await fetch(redisUrl, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + redisToken,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(['EVAL', script, '1', key, String(WINDOW_SECONDS)]),
  });
  if (!response.ok) throw new Error('Rate limiter request failed');

  const payload = await response.json();
  if (typeof payload.result !== 'number') throw new Error('Unexpected rate limiter response');
  return payload.result;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { success: false, message: 'Method not allowed' });
  }

  const { name, email, subject, message, website } = req.body || {};
  if (typeof website === 'string' && website.trim()) {
    return sendJson(res, 200, { success: true });
  }

  if (
    typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80 ||
    typeof email !== 'string' || email.trim().length > 254 || !validEmail(email.trim()) ||
    typeof subject !== 'string' || subject.trim().length < 3 || subject.trim().length > 120 ||
    typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 3000
  ) {
    return sendJson(res, 400, { success: false, message: 'Invalid form data' });
  }

  const realIp = req.headers['x-real-ip'];
  const forwardedFor = req.headers['x-forwarded-for'];
  const ip = (typeof realIp === 'string' && realIp.trim())
    ? realIp.trim()
    : (typeof forwardedFor === 'string' ? forwardedFor.split(',')[0].trim() : req.socket?.remoteAddress);
  if (!ip) return sendJson(res, 400, { success: false, message: 'Unable to identify request source' });

  try {
    const count = await consumeRateLimit(ip);
    if (count > RATE_LIMIT) {
      return sendJson(res, 429, { success: false, message: 'Too many requests. Please try again later.' });
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return sendJson(res, 503, { success: false, message: 'Contact service is not configured' });
    }

    const providerResponse = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        name: name.trim(),
        email: email.trim(),
        from_name: name.trim(),
        subject: 'Nouveau message de ' + name.trim() + ': ' + subject.trim(),
        message: message.trim(),
      }),
    });
    const providerResult = await providerResponse.json();
    if (!providerResponse.ok || !providerResult.success) {
      return sendJson(res, 502, { success: false, message: 'Message provider rejected the request' });
    }

    return sendJson(res, 200, { success: true });
  } catch (error) {
    // Fail closed: no message is sent if Redis rate limiting is unavailable.
    console.error('Contact API error:', error.message);
    return sendJson(res, 503, { success: false, message: 'Contact service temporarily unavailable' });
  }
}
