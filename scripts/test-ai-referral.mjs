import assert from 'node:assert/strict';
import { classifyReferral, cleanReferralEvent } from '../src/utils/aiReferral.ts';

// 1. Exact AI hostnames -> high confidence
assert.deepEqual(
  classifyReferral({ referrer: 'https://chatgpt.com/c/123', search: '' }),
  { source: 'chatgpt', confidence: 'high', via: 'referrer' }
);
assert.deepEqual(
  classifyReferral({ referrer: 'https://www.perplexity.ai/search/abc', search: '' }),
  { source: 'perplexity', confidence: 'high', via: 'referrer' }
);

// 2. Spoofed hostname must NOT match
assert.deepEqual(
  classifyReferral({ referrer: 'https://evil-chatgpt.com.attacker.test/', search: '' }),
  { source: 'unknown', confidence: 'low', via: 'none' }
);

// 3. Plain google.com stays unknown (cannot separate AIO/AI Mode globally by referrer)
assert.deepEqual(
  classifyReferral({ referrer: 'https://www.google.com/', search: '' }),
  { source: 'unknown', confidence: 'low', via: 'none' }
);

// 4. Exact utm_source matches; substring does not
assert.deepEqual(
  classifyReferral({ referrer: '', search: '?utm_source=chatgpt.com' }),
  { source: 'chatgpt', confidence: 'medium', via: 'utm' }
);
assert.deepEqual(
  classifyReferral({ referrer: '', search: '?utm_source=notclaude-fan' }),
  { source: 'unknown', confidence: 'low', via: 'none' }
);

// 5. cleanReferralEvent strips query string & enforces safe landing path
assert.deepEqual(
  cleanReferralEvent({
    source: 'chatgpt',
    confidence: 'high',
    page: '/jasa/pembuatan-greenhouse/?utm_source=chatgpt.com',
    referrer: 'https://chatgpt.com/secret?q=1',
  }),
  {
    source: 'chatgpt',
    confidence: 'high',
    landingPath: '/jasa/pembuatan-greenhouse/',
    referrerHost: 'chatgpt.com',
  }
);
assert.equal(cleanReferralEvent({ source: 'chatgpt', page: '//evil.com' }), null);
assert.equal(cleanReferralEvent({ source: 'chatgpt', page: '/ok\u0000bad' }), null);

console.log('test-ai-referral: all assertions passed');
