import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { planImport } from './import-daily.mjs';

const day = '2026-12-19';
const datePath = 'content/cn/2026-12/' + day + '.md';
const oppPath = datePath.replace('/cn/', '/cn/opportunity/');
const front = '---\ntitle: Test\ndate: ' + day + 'T00:00:00+08:00\n---\n';
const raw = '## **今日摘要**\n正常日报';
const replay = '<!-- opportunity-replay: {"entity":"name:awesome","businessModel":"recurring-service","deliveryType":"monitoring","commercialSignature":"recurring-service:monitoring","offerFamily":"monitoring-service","preferredLane":"service"} -->';

function plan(markdown, path = oppPath, daily = raw, extra = {}) {
  const sources = {
    'content/cn/_index.md': '---\ntitle: News\nnext: /2026-12/' + day + '\n---\n' + daily,
    ['daily/' + day + '.md']: daily,
    [datePath]: front + daily,
    [path]: front + markdown,
    ...extra,
  };
  const entries = Object.entries(sources).map(([path, text]) => {
    const bytes = Buffer.from(text);
    const sha = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
    return { path, type: 'blob', mode: '100644', sha, size: bytes.length, bytes };
  });
  return planImport({ entries, today: day, readBlob: async e => e.bytes });
}

test('strip only the canonical replay footer after verifying the original blob', async () => {
  const text = '正文\n\n' + replay + '\n' + replay.replace('name:awesome', 'github:sample/other') + '\n';
  const first = await plan(text);
  assert.deepEqual(first.skipped, []);
  assert.equal(first.files.get(oppPath).toString(), front + '正文\n');
  assert.ok(first.files.has('content/cn/opportunity/2026-12/_index.md'));
  assert.equal(first.files.get(datePath).toString(), front + raw);
  assert.deepEqual((await plan(text)).files, first.files);
  assert.equal((await plan('正文')).files.get(oppPath).toString(), front + '正文');
});

test('reject extra, malformed or misplaced comments and unsafe surrounding content', async () => {
  for (const text of [
    '正文\n\n<!-- other -->', '正文\n\n' + replay + '\nmore', '正文 ' + replay,
    '正文\n\n' + replay.replace('name:awesome', 'name:<tag>'),
    '正文\n\n' + replay.replace('{"entity"', '{"extra":1,"entity"'),
    '正文\n\n' + replay.replace('{"entity"', '{"entity":"name:other","entity"'),
    '正文\n\n' + replay.replace(':monitoring"', ':other"'),
    '正文\n\n' + replay.replace('"service"', 'null'),
    '正文\n\n' + replay.replace('"service"', '"not-a-lane"'),
    '正文\n\n' + replay.replace('monitoring-service', 'unknown-service'),
    '正文\n\n' + replay.replace('{"entity"', '{entity'),
    '正文\n\n' + replay + '\n' + replay,
    '正文\n\n<!-- unrelated -->\n\n' + replay,
    '<b>正文</b>\n\n' + replay, '[正文](javascript:noop)\n\n' + replay, '\n\n' + replay,
  ]) {
    const result = await plan(text);
    assert.deepEqual(result.skipped, [oppPath]);
    assert.equal(result.files.has(oppPath), false);
    assert.equal(result.files.get(datePath).toString(), front + raw);
  }
});

test('no exception for main daily, translations or other sections', async () => {
  for (const path of [oppPath.replace('/cn/', '/en/'), oppPath.replace('/opportunity/', '/account-opportunity/')]) {
    assert.deepEqual((await plan('正文\n\n' + replay, path)).skipped, [path]);
  }
  await assert.rejects(plan('正文', oppPath, raw + '\n\n' + replay), /Non-Markdown/);
});

test('the archive exception cannot replace frozen content or accept changed originals', async () => {
  const frozen = [
    'content/cn/opportunity/2026-11/2026-11-21.md',
    'content/cn/2026-11/2026-11-22.md',
    'content/cn/account-opportunity/2026-11/2026-11-23.md',
    'content/en/opportunity/2026-11/2026-11-22.md',
  ];
  const extra = Object.fromEntries(frozen.map(path => [path, front + 'changed']));
  const result = await plan('正文', oppPath, raw, extra);
  assert.deepEqual(result.skipped, []);
  for (const path of frozen) assert.equal(result.files.has(path), false);
  for (const day of ['2026-11-22', '2026-11-23']) {
    const path = 'content/cn/opportunity/2026-11/' + day + '.md';
    await assert.rejects(plan('正文', oppPath, raw, { [path]: front.replace('2026-12-19', day) + 'changed' }),
      /Unverified archive replacement/);
  }
});
