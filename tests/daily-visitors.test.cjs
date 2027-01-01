const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {runInNewContext} = require('node:vm');
const api = import('../.github/ai-daily/visitor-counts.mjs');
const id = '0123456789abcdef';
const stamp = Date.parse('2026-12-31T16:05:00Z');
const fixture = values => '"news.aivora.cn".split(",");b=[["ol"],["t","u"],["t","p"],["y","u"],["y","p"],["m","p"],["tl","p"]];r.innerHTML="<p>网站数据概况</p>' +
  values.map((v,i)=>'<p><span>'+i+'</span><span>'+v+'</span></p>').join('')+'"';
const body = fixture([6,32,76,231,523,3500,24286]);
const expected = [{date:'2027-01-01',uv:32,until:'00:05'},{date:'2026-12-31',uv:231}];

test('only dated Beijing UV numbers, never provider scripts, links or page views', async () => {
  const {visitorRows} = await api;
  const injected = 'throw Error("never execute");location.href="https://invalid.example";';
  assert.deepEqual(visitorRows(injected+body+'<a>not a link</a>',stamp),expected);
  assert.deepEqual(visitorRows(fixture([0,0,0,0,0,0,24286]),stamp),[]);
  assert.deepEqual(visitorRows(fixture([0,0,0,231,523,0,24286]),stamp),expected.slice(1));
});
test('wrong property, shifted or malformed fields, impossible or duplicate values are omitted', async () => {
  const {visitorRows} = await api;
  for (const sample of [body+body,body.replace('news.','shop.'),body.replace('["t","u"]','["t","p"]'),
    body.replace('32','<a>'),body.replace('32','-5'),body.replace('32','190'),body.replace('>1<','>2<')]) {
    assert.deepEqual(visitorRows(sample,stamp),[]);
  }
});
test('fixed HTTPS, no redirect or credentials, deadline, no stale or oversized output', async () => {
  const {snapshot} = await api;
  const make = (text, status=200, date=stamp) => async (url, opts) => {
    assert.equal(url,'https://v6-widget.51.la/v6/'+id+'/quote.js?theme=0&f=12');
    assert.equal(opts.redirect,'error'); assert.equal(opts.credentials,'omit');
    assert.ok(opts.signal instanceof AbortSignal);
    return new Response(text,{status,headers:{Date:new Date(date).toUTCString(), 'Last-Modified': new Date(date).toUTCString()}});
  };
  assert.deepEqual(await snapshot(id,make(body),()=>stamp),expected);
  assert.deepEqual(await snapshot('../',()=>assert.fail('no network')),[]);
  for(const request of [make(body,302),make(body,500),make(body,200,stamp-3600000),make(body+'x'.repeat(65536))]) {
    assert.deepEqual(await snapshot(id,request,()=>stamp),[]);
  }
});
test('a new fetch does not make an old report current across Beijing midnight', async () => {
  const {snapshot} = await api;
  const read = generated => snapshot(id, async () => new Response(body,{headers:{
    Date:new Date(stamp).toUTCString(), 'Last-Modified':generated
  }}),()=>stamp);
  assert.deepEqual(await read('Thu, 31 Dec 2026 15:55:09 GMT'),[
    {date:'2026-12-31',uv:32,until:'23:55'}, {date:'2026-12-30',uv:231}
  ]);
  for(const when of ['invalid','Thu, 31 Dec 2026 15:00:00 GMT','Thu, 31 Dec 2026 16:10:00 GMT']){
    assert.deepEqual(await read(when),[]);
  }
});
test('footer: plain text only, SDK restricted to production without event or screen tracking', () => {
  const footer = fs.readFileSync('layouts/partials/custom/footer.html','utf8');
  const head = fs.readFileSync('layouts/partials/custom/head-end.html','utf8');
  assert.doesNotMatch(footer+head,/LA-DATA-WIDGET|v6-widget|quote\.js|LA_COLLECT/);
  assert.doesNotMatch(footer.split('class="daily-visitors"')[1].split('</div>')[0], /<a\b|href|onclick|script|safeHTML/);
  assert.doesNotMatch(footer,/daily-visitor-collector/);
  const script = head.match(/<script id="daily-visitor-collector">([\s\S]*?)<\/script>/)[1]
    .replace('{{ site.Params.la51Id }}',JSON.stringify(id));
  const page = (origin,navigator={},framed=false,sri=true) => {
    const self={}, sdk=[], args=[];
    const context={self,top:framed?{}:self,location:{origin},navigator,window:{},
      document:{getElementById:id=>sdk.find(s=>s.id===id),createElement:()=>sri?{integrity:''}:{},head:{appendChild(s){sdk.push(s)}}}};
    runInNewContext(script,context);
    context.window.LA={init(o){args.push({...o})}};
    runInNewContext(script,context);
    if (sdk[0]) sdk[0].onload();
    return {sdk,args};
  };
  const site='https://news.aivora.cn';
  for(const p of [page('https://www.aivora.cn'),page(site,{doNotTrack:'1'}),page(site,{globalPrivacyControl:true}),
    page(site,{},true),page(site,{},false,false)]) assert.equal(p.sdk.length,0);
  const result=page(site);
  assert.equal(result.sdk.length,1);
  assert.match(result.sdk[0].integrity,/^sha384-[\w+/]{64}$/);
  assert.equal(result.sdk[0].src,'https://sdk.51.la/js-sdk-pro.min.js');
  assert.equal(result.sdk[0].id,'daily-visitor-sdk');
  assert.equal(result.sdk[0].async,true);
  assert.equal(result.sdk[0].referrerPolicy,'strict-origin');
  assert.equal(result.sdk[0].crossOrigin,'anonymous');
  assert.deepEqual(result.args,[{id,ck:id,autoTrack:false,screenRecord:false,hashMode:false}]);
});
