import assert from 'node:assert/strict';

const sample = {
  version: 2,
  name: 'اختبار N5CR4',
  messages: ['هذه رسالتي الأولى', 'هذه رسالتي الثانية'],
  repeat: 'رسالة متكررة',
  count: 2,
  pause: 0,
  url: '',
  image: 'data:image/jpeg;base64,' + 'A'.repeat(40000)
};
const encoded = Buffer.from(JSON.stringify(sample), 'utf8').toString('base64url');
const link = `https://ailrhame.github.io/klencod-kotlin-N5CR4_PopUp_NativeAlerts_NoCounter_v4/#payload=${encoded}`;
const parsed = new URL(link);
const fragmentParams = new URLSearchParams(parsed.hash.slice(1));
assert.equal(fragmentParams.has('payload'), true);
const decoded = JSON.parse(Buffer.from(fragmentParams.get('payload'), 'base64url').toString('utf8'));
assert.equal(decoded.name, sample.name);
assert.deepEqual(decoded.messages, sample.messages);
assert.equal(decoded.image, sample.image);
assert.ok(decoded.image.length <= 70000, 'image must pass the website preview limit');

const brokenLink = `https://example.test/#payload%3D${encoded}`;
const broken = new URL(brokenLink);
assert.equal(new URLSearchParams(broken.hash.slice(1)).has('payload'), false);
console.log('PASS: raw fragment payload key, message content, and embedded image survive URL round-trip.');
console.log('PASS: regression reproduces the old encoded-equals failure.');
