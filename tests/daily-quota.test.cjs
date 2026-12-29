const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

let notices;
before(async () => {
  const js = readFileSync(path.join(__dirname, '../assets/js/daily-quota.js'));
  ({ notices } = await import('data:text/javascript;base64,' + js.toString('base64')));
});

// Two separate posts, four records. The second feed records observation, not posting time.
const now = Date.parse('2026-12-29T04:16:00Z');
const generated_at = '2026-12-29T04:15:28Z';
const a = {
  id: '2137685978311720999', source_url: 'https://x.com/thsottiaux/status/2137685978311720999',
  provider_slug: 'openai-codex', state: 'announced', reset_kind: 'unspecified', stale: false,
  excerpt: 'going to ship a reset by 4pm PST', published_at: '2026-12-28T23:03:48Z'
};
const b = {...a, id: '2137714741552595054', source_url: 'https://x.com/thsottiaux/status/2137714741552595054',
  excerpt: 'We will reset again tomorrow', published_at: '2026-12-29T00:58:05Z'};
const tr = (...items) => ({meta: {generated_at}, data: {coverage: {last_successful_at: generated_at}, items}});
const gpt = () => ({meta: {generated_at}, data: {
  checked_at: generated_at,
  latest_reset: {kind:'reset',reset_type:'full',verification:'provisional',announced:true,
    announced_at:'2026-12-28T23:25:00Z', source:{type:'x_post',url:a.source_url}, text:a.excerpt},
  active_watch: {tweet_id:b.id,tweet_url:b.source_url,text:b.excerpt,expires_at:'2026-12-30T20:00:00Z'}
}});

test('deduplicate per post, not per day; Beijing 08:58 and 07:03 remain separate previews', () => {
  for (const [one,two] of [[tr(a,b),gpt()], [undefined,gpt()], [tr(b,a),undefined]]) {
    const rows = notices(one,two,now);
    assert.deepEqual(rows.map(r => r.url), [b.source_url,a.source_url]);
    assert.deepEqual(rows.map(r => new Date(r.at).toISOString().slice(11,16)), ['00:58','23:03']);
    assert.deepEqual(rows.map(r => r.label), ['预告','原计划']);
    assert.match(rows[0].title,/未给具体时刻/);
    assert.match(rows[1].title,/12\/29 08:00 前/);
    assert.ok(rows.every(r => !/明天|已到账|ChatGPT/.test(r.title)));
  }
});
test('only explicit same-day deadlines convert; never broaden the product scope', () => {
  const first = excerpt => notices(tr({...a,excerpt}),null,now)[0];
  assert.match(first('Reset by 5:30pm PDT').title,/08:30/);
  for (const s of ['Reset by 4pm','Reset by 4pm PST tomorrow','Reset by 3pm PST','Reset by 4pm PT'])
    assert.doesNotMatch(first(s).title,/\d\d:\d\d/);
  assert.match(first('ChatGPT will reset').title,/^ChatGPT /);
  assert.doesNotMatch(first('ChatGPT will reset').title,/Codex/);
});
test('no live source, partial schema, future clocks and stale checks fail quietly', () => {
  for (const feeds of [[null,null],[{},{}],[{data:{items:[null]}}, {data:{}}]]) assert.deepEqual(notices(...feeds,now),[]);
  const t = tr(a), g = gpt();
  t.data.coverage.last_successful_at = g.data.checked_at = '2026-12-29T03:15:00Z';
  assert.deepEqual(notices(t,g,now), []);
  assert.deepEqual(notices(tr(a),gpt(),now-600000), []);
  assert.deepEqual(notices(tr(a),gpt(),now+1800000), []);
  const tomorrow = Date.parse('2026-12-30T04:16:00Z');
  const t2=tr(a,b);
  t2.meta.generated_at = t2.data.coverage.last_successful_at = new Date(tomorrow).toISOString();
  assert.deepEqual(notices(t2,null,tomorrow), []);
});
test('original ID, account, hostname, product and time must match', () => {
  for (const patch of [{id:b.id},{published_at:b.published_at},{published_at:'invalid'},
    {provider_slug:'anthropic-claude'}, {source_url:a.source_url.replace('thsottiaux','other')},
    {source_url:a.source_url.replace('x.com','x.com.invalid')},{source_url:a.source_url+'?clicked'},
    {source_url:'javascript:alert(1)'}]) assert.deepEqual(notices(tr({...a,...patch}),null,now),[]);
});
test('never promote conditions, stale notices, negations, forecasts, or another service', () => {
  for (const patch of [{state:'conditional'},{stale:true},{last_reset_at:generated_at},
    ...['Maybe a reset', 'Will reset if we can', 'No reset today', 'Reset?', 'We won’t reset',
      'Reset cancelled', 'Reset your password', 'Claude will reset'].map(excerpt => ({excerpt}))]) {
    assert.deepEqual(notices(tr({...a,...patch}),null,now),[]);
  }
  const g = gpt();
  g.data.active_watch.expires_at = generated_at;
  g.data.latest_reset.announced = false;
  g.data.forecast = {url:b.source_url,text:b.excerpt};
  assert.deepEqual(notices(tr({...b,stale:true}),g,now),[]);
  assert.deepEqual(notices(tr({...a,stale:true},{...b,state:'conditional'}),gpt(),now),[]);
});
test('banked, completed and provisional announcements are not interchangeable', () => {
  const one = patch => notices(tr({...b,...patch}),null,now)[0];
  assert.equal(one({reset_kind:'banked'}).label,'重置卡');
  assert.equal(one({state:'completed'}).label,'预告');
  assert.equal(one({state:'completed',excerpt:'Reset done'}).label,'已发出');
  assert.equal(one({state:'in_progress',excerpt:'Reset rolling out'}).label,'进行中');
  assert.doesNotMatch(one({excerpt:'reset <img src=bad>'}).title,/img|已发出/);
});
