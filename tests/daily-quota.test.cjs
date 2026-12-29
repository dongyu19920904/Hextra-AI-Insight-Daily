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
  // Older mirror flags cannot supersede fresh, independent first-priority records.
  const mirror=tr({...a,stale:true},{...b,state:'conditional'});
  assert.deepEqual(notices(mirror,null,now),[]);
  assert.deepEqual(notices(mirror,gpt(),now),notices(null,gpt(),now));
});
test('banked, completed and provisional announcements are not interchangeable', () => {
  const one = patch => notices(tr({...b,...patch}),null,now)[0];
  assert.equal(one({reset_kind:'banked'}).label,'重置卡');
  assert.equal(one({state:'completed'}).label,'预告');
  assert.equal(one({state:'completed',excerpt:'Reset done'}).label,'已发出');
  assert.equal(one({state:'in_progress',excerpt:'Reset rolling out'}).label,'进行中');
  assert.doesNotMatch(one({excerpt:'reset <img src=bad>'}).title,/img|已发出/);
});

const watch = changes => {
  const g = gpt();
  Object.assign(g.data.active_watch, {author:'thsottiaux',level:'elevated',reset_type:'full',observed_at:b.published_at}, changes);
  return g;
};
const feed = (...items) => ({stale:false, profile:{handle:'thsottiaux'}, fetched_at:generated_at,
  tweets:items.map(t=>({id:t.id,kind:'signal',url:t.source_url,text:t.excerpt,at:t.published_at}))});
const archive = {scheduled:{tweetId:b.id,announcementAtUtc:b.published_at,announcementUrl:b.source_url,
  sourceVerified:true,state:'scheduled',text:b.excerpt,scheduledFor:null,scheduledDay:'2026-12-29'}};

test('GPT Resets observation window wins across all mirrors without changing the author or the event time', () => {
  const rows = notices(tr(b,a),watch(),now,feed(a,b),archive);
  assert.equal(rows.length,2);
  assert.equal(rows[0].source,'GPT Resets');
  assert.equal(rows[0].url,b.source_url);
  assert.equal(rows[0].label,'预测');
  assert.equal(rows[0].title,'Codex 2 天内可能重置 · 北京时间 12/31 04:00 前');
  assert.equal(rows[1].label,'原计划');
  const g=watch();
  const next = Date.parse('2026-12-30T02:00:00Z');
  g.meta.generated_at=g.data.checked_at=new Date(next).toISOString();
  assert.match(notices(null,g,next)[0].title,/1 天内可能重置/);
  const cutoff=Date.parse(g.data.active_watch.expires_at);
  g.meta.generated_at=g.data.checked_at=new Date(cutoff).toISOString();
  assert.deepEqual(notices(null,g,cutoff),[]);
});
test('explicit schedule, community observation and card hints are distinct from deposits',()=>{
  const g=watch();
  g.data.scheduled_reset={...g.data.active_watch,status:'pending',scheduled_for:'2026-12-30T01:00:00Z'};
  const head=notices(null,g,now)[0];
  assert.equal(head.label,'预告');
  assert.match(head.title,/预计在北京时间 12\/30 09:00$/);
  const community=watch({author:'example',tweet_url:b.source_url.replace('thsottiaux','example'),text:'Possible Codex reset?',reset_type:'banked'});
  const hint=notices(null,community,now)[0];
  assert.equal(hint.author,'@example');
  assert.equal(hint.label,'预测');
  assert.match(hint.title,/可能发放重置卡/);
  for(const change of [{author:'other'},{tweet_url:b.source_url+'?bad'},{observed_at:'wrong'},
      {expires_at:generated_at},{expires_at:'2027-12-31T20:00:00Z'},{level:'unknown'},{text:'reset canceled'}]){
    assert.deepEqual(notices(tr(b),watch(change),now,feed(b),archive).map(x=>x.url),[a.source_url]);
  }
  const superseded=watch();
  superseded.data.latest_reset.announced_at=generated_at;
  assert.deepEqual(notices(tr(b),superseded,now,feed(b),archive).map(x=>x.url),[a.source_url]);
});
test('independent public feeds: current signals only, archive dates never used as predictions',()=>{
  const fromFeed=notices(null,null,now,feed(b,a));
  assert.equal(fromFeed[0].source,'codex-reset.com');
  const plan=notices(null,null,now,null,archive)[0];
  assert.equal(plan.source,'WillCodexResets');
  assert.doesNotMatch(plan.title,/12\/29|预测/);
  assert.deepEqual(notices(null,null,now,{...feed(a),stale:true},{scheduled:{...archive.scheduled,sourceVerified:false}}),[]);
  assert.deepEqual(notices(null,null,now,{...feed(a),fetched_at:a.published_at},{resets:[{type:'global',id:a.id,announcementAtUtc:a.published_at,posts:{some:'wrong'}}]}),[]);
});
test('newest five unique posts only; no stale fillers even if only one qualifies',()=>{
  const items=Array.from({length:7},(_,i)=>{
    const at=now-(i+1)*60000, id=String(BigInt(at-1288834974657)<<22n);
    return {...b,id,published_at:new Date(at).toISOString(),source_url:'https://x.com/thsottiaux/status/'+id};
  });
  assert.deepEqual(notices(null,null,now,feed(items[1],...items.slice().reverse())).map(x=>x.url),items.slice(0,5).map(x=>x.source_url));
  assert.equal(notices(null,null,now,feed(items[0])).length,1);
});
