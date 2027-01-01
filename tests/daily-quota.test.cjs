const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

let bulletin;
const tracker = 'https://resets.aivora.cn/codex';
const template = readFileSync(path.join(__dirname, '../layouts/partials/custom/daily-quota.html'), 'utf8');
const notices = (...args) => bulletin(...args).rows;
before(async () => {
  const js = readFileSync(path.join(__dirname, '../assets/js/daily-quota.js'));
  ({ bulletin } = await import('data:text/javascript;base64,' + js.toString('base64')));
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
  latest_reset: {id:'landed-codex-20261228T232500Z',scope:'all',kind:'reset',reset_type:'full',verification:'provisional',announced:true,
    announced_at:'2026-12-28T23:25:00Z', source:{type:'x_post',url:a.source_url}, text:a.excerpt},
  active_watch: {tweet_id:b.id,tweet_url:b.source_url,text:b.excerpt,expires_at:'2026-12-30T20:00:00Z'}
}});

const bounded = {...b, excerpt:'We will reset by 10pm PST'};
test('12/29: one event at 07:25, no expired 08:00 plan or vague mirror replay', () => {
  const {latest,rows} = bulletin(tr(a,b),gpt(),now);
  assert.equal(latest.at,Date.parse('2026-12-28T23:25:00Z'));
  assert.equal(latest.record,undefined);
  assert.equal(latest.url,a.source_url);
  assert.equal(latest.provisional,true);
  assert.deepEqual(rows,[]);
  assert.deepEqual(notices(tr(a,b),null,now),[]);
});
test('only explicit same-day deadlines convert; never broaden the product scope', () => {
  const first = excerpt => notices(tr({...b,excerpt}),null,now)[0];
  const before = tr(a);
  before.meta.generated_at=before.data.coverage.last_successful_at='2026-12-28T23:30:00Z';
  assert.match(notices(before,null,Date.parse(before.meta.generated_at))[0].title,/12\/29 08:00 前/);
  before.data.items=[{...a,excerpt:'Reset by 5:30pm PDT'}];
  assert.match(notices(before,null,Date.parse(before.meta.generated_at))[0].title,/08:30/);
  for (const s of ['Reset by 4pm','Reset by 4pm PST tomorrow','Reset by 3pm PST','Reset by 4pm PT','Reset by 5:30pm PDT'])
    assert.equal(first(s),undefined);
  assert.match(first('ChatGPT will reset by 10pm PST').title,/^ChatGPT /);
  assert.doesNotMatch(first('ChatGPT will reset by 10pm PST').title,/Codex/);
});
test('no live source, partial schema, future clocks and stale checks fail quietly', () => {
  for (const feeds of [[null,null],[{},{}],[{data:{items:[null]}}, {data:{}}]]) assert.deepEqual(notices(...feeds,now),[]);
  const t = tr(bounded), g = gpt();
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
    {source_url:'javascript:alert(1)'}]) assert.deepEqual(notices(tr({...a,...patch,excerpt:bounded.excerpt}),null,now),[]);
});
test('never promote conditions, stale notices, negations, forecasts, or another service', () => {
  for (const patch of [{state:'conditional'},{stale:true},{last_reset_at:generated_at},
    ...['Maybe a reset', 'Will reset if we can', 'No reset today', 'Reset?', 'We won’t reset',
      'Reset cancelled', 'Reset your password', 'Claude will reset'].map(excerpt => ({excerpt}))]) {
    assert.deepEqual(notices(tr({...a,excerpt:bounded.excerpt,...patch}),null,now),[]);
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
test('mirrors cannot turn a card, a completed reset, or a stale notice into a new plan', () => {
  assert.equal(notices(tr(bounded),null,now)[0].label,'预告');
  for(const patch of [{reset_kind:'banked'}, {state:'completed'}, {state:'in_progress'},
    {excerpt:'Reset done'}, {excerpt:'No reset by 10pm PST'}, {excerpt:'Reset card by 10pm PST'}])
    assert.deepEqual(notices(tr({...bounded,...patch}),null,now),[]);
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
  assert.equal(rows.length,1);
  assert.equal(rows[0].source,'GPT Resets');
  assert.equal(rows[0].url,b.source_url);
  assert.equal(rows[0].label,'预测');
  assert.equal(rows[0].title,'Codex 可能再次重置 · 北京时间 12/31 04:00 前');
  assert.ok(!rows.some(r=>r.url===a.source_url));
  const g=watch();
  const next = Date.parse('2026-12-30T02:00:00Z');
  g.meta.generated_at=g.data.checked_at=new Date(next).toISOString();
  assert.match(notices(null,g,next)[0].title,/可能再次重置/);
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
  assert.equal(hint.title,'Codex 可能再次发放重置卡 · 北京时间 12/31 04:00 前');
  for(const change of [{author:'other'},{tweet_url:b.source_url+'?bad'},{observed_at:'wrong'},
      {expires_at:generated_at},{expires_at:'2026-12-30T01:00:00'},{expires_at:'2027-12-31T20:00:00Z'},{level:'unknown'},{text:'reset canceled'}]){
    assert.deepEqual(notices(tr(b),watch(change),now,feed(b),archive).map(x=>x.url),[]);
  }
  const superseded=watch();
  superseded.data.latest_reset.announced_at=generated_at;
  assert.deepEqual(notices(tr(b),superseded,now,feed(b),archive).map(x=>x.url),[]);
});
test('backup sources are bounded, deduplicated and used only without a primary snapshot',()=>{
  const plan={scheduled:{...archive.scheduled,text:bounded.excerpt}};
  const fromFeed=notices(tr(bounded),null,now,feed(bounded,a),plan);
  assert.equal(fromFeed.length,1);
  assert.equal(fromFeed[0].source,'codex-reset.com');
  assert.equal(notices(null,null,now,null,plan)[0].source,'WillCodexResets');
  assert.deepEqual(notices(null,null,now,null,archive),[]);
  assert.deepEqual(notices(null,null,now,{...feed(bounded),stale:true},{scheduled:{...plan.scheduled,sourceVerified:false}}),[]);
  assert.deepEqual(notices(null,null,now,{...feed(bounded),fetched_at:a.published_at},{resets:[{type:'global',id:a.id,announcementAtUtc:a.published_at,posts:{some:'wrong'}}]}),[]);
  assert.deepEqual(notices(null,null,now,null,{scheduled:{...plan.scheduled,scheduledFor:generated_at}}),[]);
  const g=watch();
  g.data.active_watch=null;
  assert.deepEqual(notices(tr(bounded),g,now,feed(bounded),plan),[]);
  g.data.checked_at='2026-12-29T02:00:00Z';
  assert.deepEqual(bulletin(tr(bounded),g,now,feed(bounded),plan),{rows:[]});
});
test('several fresh posts on the same plan produce one notice, never a carousel',()=>{
  const items=Array.from({length:7},(_,i)=>{
    const at=now-(i+1)*60000, id=String(BigInt(at-1288834974657)<<22n);
    return {...bounded,id,published_at:new Date(at).toISOString(),source_url:'https://x.com/thsottiaux/status/'+id};
  });
  assert.deepEqual(notices(null,null,now,feed(items[1],...items.slice().reverse())).map(x=>x.url),[items[0].source_url]);
});
test('a later record retires its watch, even under a different post; no filling from past reset history',()=>{
  const g=watch();
  const done={...g.data.latest_reset,id:'landed-codex-20261229T021000Z',announced_at:'2026-12-29T02:10:00Z',
    source:{type:'x_post',url:b.source_url}};
  const history={meta:{generated_at},data:[done,g.data.latest_reset]};
  for(const url of [a.source_url,b.source_url]){
    g.data.latest_reset={...done,source:{type:'x_post',url}};
    const page=bulletin(tr(a,b),g,now,feed(a,b),archive,history);
    assert.equal(page.latest.url,url);
    assert.deepEqual(page.rows,[]);
  }
  assert.deepEqual(bulletin(null,null,now,null,null,history),{rows:[]});
});
test('same post ID cannot be shown twice even when a handle changes',()=>{
  const g=watch({tweet_url:a.source_url.replace('thsottiaux','OpenAI'),tweet_id:a.id,author:'OpenAI'});
  g.data.latest_reset.announced_at='2026-12-28T23:00:00Z';
  g.data.latest_reset.id=a.id;
  assert.deepEqual(notices(null,g,now),[]);
});
test('show only a current partial reset or card as such, never as an all-account reset',()=>{
  for (const reset_type of ['partial','banked']){
    const g=watch();
    g.data.latest_reset.reset_type=reset_type;
    assert.equal(bulletin(null,g,now).latest.kind,reset_type);
    const late=now+86400000;
    g.data.checked_at=g.meta.generated_at=new Date(late).toISOString();
    assert.equal(bulletin(null,g,late).latest,undefined);
  }
});
test('scheduled window beats the watch, expiration cannot revive the same signal',()=>{
  const g=watch();
  g.data.scheduled_reset={...g.data.active_watch,status:'pending',scheduled_for:'2026-12-30T00:00:00Z'};
  assert.deepEqual(notices(null,g,now).map(x=>x.label),['预告']);
  g.data.scheduled_reset.scheduled_for=generated_at;
  assert.deepEqual(notices(null,g,now),[]);
});
test('a partial, banked, non-event, future or spoofed record cannot become a full reset',()=>{
  for (const patch of [{scope:'plus'},{reset_type:'bogus'},{id:'unknown'},
    {verification:'retracted'},{announced:false},{kind:'policy'},{announced_at:'invalid'},
    {id:'landed-codex-20261230T010000Z',announced_at:'2026-12-30T01:00:00Z'},
    {source:{type:'x_post',url:'https://evil.example/'}}]) {
    const g=gpt();Object.assign(g.data.latest_reset,patch);
    const result=bulletin(null,g,now);
    assert.equal(result.latest,undefined);
    assert.ok(!result.rows.some(r=>r.title.includes('已重置')));
  }
});
test('the tracker and official usage links are visible without script or data; no static legacy link',()=>{
  const head=template.match(/<div class="dq-head">([\s\S]*?)<\/div>/)[1];
  assert.ok(head.includes('class="dq-tracker" href="'+tracker+'"'));
  assert.match(head,/Codex 额度重置/);
  assert.match(head,/href="https:\/\/chatgpt\.com\/codex\/settings\/usage"/);
  assert.doesNotMatch(head,/<a\b[^>]*(?:hidden|nofollow)/);
  assert.doesNotMatch(template,/gpt-resets\.com/i);
});
test('latest reset, source and verification precede forecasts in reading and tab order',()=>{
  const order=['dq-head','dq-latest','dq-kind','dq-verification','dq-result','dq-age','dq-original','dq-line','dq-post','dq-foot'];
  let offset=-1;
  for(const name of order){
    const pos=template.indexOf('class="'+name+'"');
    assert.ok(pos>offset,name); offset=pos;
  }
  assert.equal(template.match(/class="dq-original"/g).length,1);
  assert.match(template,/自动收录 · 待复核/);
});
test('live status: one minute, no history filler, no background polling, withdrawn watch disappears without reload', async()=>{
  const js=readFileSync(path.join(__dirname,'../assets/js/daily-quota.js'),'utf8');
  const nodes=new Map(), calls=[], timers=new Map();
  const el=k=>{
    if (!nodes.has(k)) nodes.set(k,{querySelector:s=>el(k+' '+s),matches:()=>false,removeAttribute(name){delete this[name]}});
    return nodes.get(k);
  };
  el('.dq-tracker').href=tracker;
  let time=now, change, restore;
  const data=watch();
  const document={hidden:false,querySelector:()=>({querySelector:el}),addEventListener(name,fn){if(name==='visibilitychange')change=fn}};
  const context={document,window:{addEventListener(name,fn){if(name==='pageshow')restore=fn}},
    Date:class extends Date{static now(){return time}},matchMedia:()=>({matches:false}),AbortController,
    setInterval(){},setTimeout(fn,ms){timers.set(fn,ms);return fn},clearTimeout(fn){timers.delete(fn)},
    async fetch(url,options){
      assert.equal(options.credentials,'omit');
      calls.push(url);
      return {ok:true,headers:new Headers({'content-type':'application/json'}),json:async()=>url.endsWith('/status') ? data : {}};
    }};
  require('node:vm').runInNewContext(js.replace(/^export /gm,''),context);
  await new Promise(setImmediate);
  const status='https://gpt-resets.com/api/v1/status';
  assert.deepEqual(calls.filter(s=>s.includes('gpt-resets.com')),[status]);
  assert.ok([...timers.values()].includes(60000));
  assert.equal(el('.dq-line').hidden,false);
  assert.equal(el('.dq-result').href,tracker);
  assert.equal(el('.dq-kind').textContent,'Codex 最近一次全员重置');
  assert.equal(el('.dq-result').textContent,'12/29 07:25');
  assert.equal(el('.dq-age').textContent,'北京时间 · 4 小时前');
  assert.equal(el('.dq-verification').hidden,false);
  assert.equal(el('.dq-original').textContent,'来源：Tibo 原帖 ↗');
  assert.equal(el('.dq-credit').href,'https://gpt-resets.com/');
  assert.equal(el('.dq-post').href,b.source_url);
  time+=60000;
  data.data.active_watch=null;
  await [...timers].find(([,ms])=>ms===60000)[0]();
  assert.equal(el('.dq-line').hidden,true);
  assert.equal(el('.dq-post').href,undefined);
  assert.equal(el('.dq-original').href,a.source_url);
  document.hidden=true;await change();
  time+=150000;
  assert.equal(timers.size,0);
  assert.equal(calls.filter(s=>s===status).length,2);
  data.data.active_watch=watch().data.active_watch;
  document.hidden=false;await change();
  restore({persisted:true});
  assert.equal(el('.dq-post').href,b.source_url);
  assert.equal(calls.filter(s=>s===status).length,3);
  assert.equal(calls.length,3); // no launch, archive or history requests
  // Return of an older cached response cannot rewind the previous record.
  time+=60000;
  data.data.checked_at=data.meta.generated_at=new Date(time).toISOString();
  data.data.latest_reset.id='landed-codex-20261229T021000Z';
  data.data.latest_reset.announced_at='2026-12-29T02:10:00Z';
  await change();
  assert.match(el('.dq-result').textContent,/10:10/);
  assert.equal(el('.dq-result').href,tracker);
  assert.equal(el('.dq-line').hidden,true);
  time+=60000;
  Object.assign(data,watch());
  await change();
  assert.match(el('.dq-result').textContent,/10:10/);
  assert.equal(el('.dq-line').hidden,true);
  time+=60000;
  data.data.checked_at='2026-12-29T01:00:00Z';
  await change();
  assert.equal(el('.dq-latest').hidden,true);
  assert.equal(el('.dq-kind').textContent,'');
  assert.equal(el('.dq-age').textContent,'');
  assert.equal(el('.dq-verification').hidden,true);
  assert.equal(el('.dq-original').href,undefined);
  assert.equal(el('.dq-foot').hidden,true);
  assert.equal(el('.dq-result').href,undefined);
  assert.equal(el('.dq-credit').href,undefined);
  assert.equal(el('.dq-tracker').href,tracker);
  assert.equal(el('.dq-line').hidden,true);
  assert.ok(calls.every(u=>u===status));
  // A following edition can have no plan/watch, but still has two current signals.
  time=dec31;
  Object.assign(data,lastOfYear());
  await change();
  assert.match(el('.dq-result').textContent,/12\/30 09:37/);
  assert.equal(el('.dq-post b').textContent,'表态');
  assert.match(el('.dq-extra span').textContent,/50%/);
  assert.equal(el('.dq-odds').hidden,true);
  assert.equal(el('.dq-estimate').hidden,false);
  data.data.no_more_for_now=null;
  time+=60000;
  await change();
  assert.equal(el('.dq-post b').textContent,'统计预测');
  assert.equal(el('.dq-age').textContent,'北京时间 · 1 天前');
  assert.equal(el('.dq-latest').hidden,false);
  assert.equal(el('.dq-extra').hidden,true);
  assert.equal(el('.dq-extra').href,undefined);
  data.data.forecast=null;
  time+=60000;
  await change();
  assert.equal(el('.dq-line').hidden,true);
  assert.equal(el('.dq-estimate').hidden,true);
  assert.equal(el('.dq-latest').hidden,false);
  for (const [kind,label] of [['partial','部分额度重置'],['banked','发放重置卡']]) {
    time+=60000;
    const stamp=new Date(time-60000).toISOString();
    data.data.checked_at=data.meta.generated_at=new Date(time).toISOString();
    Object.assign(data.data.latest_reset,{id:'2138086935554113935',announced_at:stamp,verification:'confirmed',reset_type:kind});
    await change();
    assert.equal(el('.dq-kind').textContent,'Codex 最近一次'+label);
    assert.equal(el('.dq-age').textContent,'北京时间 · 1 分钟前');
    assert.equal(el('.dq-verification').hidden,true);
  }
  time+=60000;
  context.fetch=async()=>{throw new Error('offline')};
  await change();
  assert.equal(el('.dq-tracker').href,tracker);
  assert.equal(el('.dq-result').href,undefined);
  assert.equal(el('.dq-credit').href,undefined);
});
// Reduced from the 12/31 status response. Neither a dated plan nor a watch was present.
function lastOfYear() {
  const id='2138086935554113935', author='thsottiaux', url='https://x.com/'+author+'/status/'+id;
  const at='2026-12-30T01:37:03.000Z';
  return {meta:{generated_at:'2026-12-31T02:47:39.126Z'}, data:{
    checked_at:'2026-12-31T02:47:02.000Z', scheduled_reset:null, active_watch:null,
    latest_reset:{...gpt().data.latest_reset,id,announced_at:at,source:{type:'x_post',author,url}},
    no_more_for_now:{text:'Last one for a bit',author,tweet_url:url,observed_at:at},
    forecast:{mode:'week',claim:0.5019739531679599,days:7,bound_days:7,by:'2027-01-07T02:47:39.125Z'}
  }};
}
const dec31=Date.parse('2026-12-31T02:48:00Z');
test('one reset, the distinct comment in its post and a rolling probability, even without a watch',()=>{
  const g=lastOfYear();
  const {latest,rows}=bulletin(null,g,dec31);
  assert.equal(latest.url,g.data.latest_reset.source.url);
  assert.deepEqual(rows.map(r=>r.label),['表态','统计预测']);
  assert.match(rows[0].title,/Tibo.*短期内/);
  assert.equal(rows[0].url,latest.url);
  assert.equal(rows[1].url,'https://gpt-resets.com/');
  assert.match(rows[1].title,/1月7日 11:00（北京）前重置概率约 50%/);
  assert.match(template,/预测不是官方承诺/);
  assert.deepEqual(notices(null,g,dec31+1800000),[]);
  g.data.latest_reset=null;g.data.no_more_for_now=null;
  assert.deepEqual(notices(null,g,dec31).map(x=>x.label),['统计预测']);
});
test('expired, inconsistent or unsupported estimates do not erase a valid comment and vice versa',()=>{
  for(const invalid of [{claim:'50'},{claim:1.2},{claim:-0.2},{days:2},{mode:'other'},{bound_days:5},
      {by:'2026-12-30T01:00:00Z'},{by:'2027-01-06T01:30:00Z'},{by:'not-a-timeZ'}]){
    const g=lastOfYear();
    Object.assign(g.data.forecast,invalid);
    assert.deepEqual(notices(null,g,dec31).map(x=>x.label),['表态']);
  }
  for(const invalid of [{author:'other'},{tweet_url:a.source_url,observed_at:a.published_at},
      {tweet_url:'https://x.com.example/thsottiaux/status/2138086935554113935'},{observed_at:'invalid'},{text:''}]){
    const g=lastOfYear();
    Object.assign(g.data.no_more_for_now,invalid);
    assert.deepEqual(notices(null,g,dec31).map(x=>x.label),['统计预测']);
  }
});
test('a more recent plan takes precedence over an earlier pause; a different card watch can coexist',()=>{
  const g=watch();
  g.data.no_more_for_now={tweet_url:a.source_url,observed_at:a.published_at,author:'thsottiaux',text:'Last one for a bit'};
  assert.deepEqual(notices(null,g,now).map(x=>x.label),['预测']);
  g.data.no_more_for_now=null;
  g.data.latest_reset=null;
  g.data.scheduled_reset={tweet_url:a.source_url,tweet_id:a.id,status:'pending',text:a.excerpt,
    reset_type:'full',scheduled_for:'2026-12-29T12:00:00Z'};
  assert.deepEqual(notices(null,g,now).map(x=>x.label),['预告']);
  g.data.active_watch.reset_type='banked';
  assert.deepEqual(notices(null,g,now).map(x=>x.label),['预告','预测']);
});
test('no untyped odds, aggregate counts, launch lookup or historical controls; credit remains reachable',()=>{
  const g=watch();
  g.data.forecast={by:'2027-01-05T11:31:56.690Z',claim:0.79};
  g.data.stats={total:88,avg_interval_days:5.4,longest_wait_days:67.7};
  assert.deepEqual(bulletin(null,g,now),bulletin(null,watch(),now));
  const html=readFileSync(path.join(__dirname,'../layouts/partials/custom/daily-quota.html'),'utf8');
  const js=readFileSync(path.join(__dirname,'../assets/js/daily-quota.js'),'utf8');
  assert.doesNotMatch(html+js,/历史准确度|平均间隔|dq-controls|dq-launch|dq-stats|si-launches|setInterval|resets\?limit=10/);
  assert.match(html,/<details[^>]*>\s*<summary>来源与说明<\/summary>[\s\S]*Data from [\s\S]*GPT Resets[\s\S]*CC BY 4\.0[\s\S]*<\/details>/);
  assert.equal((html.match(/CC BY 4\.0/g)||[]).length,1);
});
