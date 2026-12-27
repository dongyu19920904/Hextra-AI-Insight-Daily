const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('month improvement is isolated to Chinese calendar sections, not the daily generator', () => {
  const list = read('layouts/docs/list.html');
  assert.match(list, /\$isDailyMonth := and \.IsSection \(eq \.Language\.Lang "zh"\)/);
  assert.match(list, /if \$isDailyMonth[\s\S]*partial "custom\/daily-month.html"/);
  const month = read('layouts/partials/custom/daily-month.html');
  assert.match(month, /sort \$issues "date" "desc"/);
  assert.match(month, /"date" \.File\.BaseFileName/);
  assert.match(month, /\$page\.RenderString/);
  assert.doesNotMatch(month, /\.Date\.Format|\.ByDate/);
  assert.match(month, /<time datetime="\{\{ \.date \}\}" data-preserve-date>/);
  assert.doesNotMatch(month, /GetRemote|resources\.Get|2026-11|script|iframe/);
});

test('growth follow-up has a discoverable state and distinguishes release from measured growth', () => {
  const rules = read('AGENTS.md');
  assert.match(rules, /OPERATING-STATE\.md/);
  assert.match(rules, /LESSONS\.md/);
  const state = read('docs/seo-geo/OPERATING-STATE.md');
  assert.match(state, /增长状态：待量测/);
  assert.match(state, /不是常驻进程/);
});

const publicDir = process.env.HUGO_TEST_PUBLIC_DIR;
const built = p => fs.readFileSync(path.join(publicDir, p, 'index.html'), 'utf8');

test('news readers are not exposed to the retired redirect widget', { skip: !publicDir }, () => {
  for (const p of ['', 'archive', '2025-06', '2026-07/2026-07-07', '2026-03/2026-03-10']) {
    const html = built(p);
    assert.equal(/<script\b[^>]*\b(?:src=["']?(?:https?:)?\/\/(?:[\w-]+\.)*51\.la\/|id=["']?LA(?:_COLLECT|-DATA-WIDGET))/i.test(html), false, p || '/');
  }
});

test('legacy GitHub Pages root sends readers to the canonical home only', { skip: !publicDir }, () => {
  const old = built('Hextra-AI-Insight-Daily');
  assert.ok(old.includes('content="0;url=https://news.aivora.cn/"'));
  assert.ok(old.includes('rel="canonical" href="https://news.aivora.cn/"'));
  assert.ok(old.includes('<a href="https://news.aivora.cn/">'));
  assert.doesNotMatch(built(''), /http-equiv=["']?refresh/i);
});

test('legacy news links describe what readers will find in both indexes', { skip: !publicDir }, () => {
  const archive = built('archive');
  for (const [date, expected] of [
    ['2025-06-01', 'VRAG-RL'],
    ['2025-06-07', '博世'],
    ['2025-07-15', 'IndexTTS2'],
    ['2025-07-25', 'GitHub Spark'],
    ['2025-10-30', 'OpenAI开源两款内容安全分类模型'],
    ['2026-04-04', 'Gemma 4'],
    ['2026-11-11', 'Anthropic 同日发布两款新模型'],
  ]) {
    const month = date.slice(0, 7);
    for (const html of [built(month), archive]) {
      const link = [...html.matchAll(/<a\b[^>]*href=["']?([^"'\s>]+)["']?[^>]*>([\s\S]*?)<\/a>/g)]
        .find(m => m[1] === '/' + month + '/' + date + '/' && m[2].includes(expected));
      assert.ok(link, date + ' must have a meaningful label');
      assert.doesNotMatch(link[2], /\*\*|\]\(|<img\b|<a\b|https?:\/\//);
    }
  }
});

test('a missing issue is reachable but never advertised or counted as news', { skip: !publicDir }, () => {
  const day = '2026-03/2026-03-10';
  const notice = built(day);
  const month = built('2026-03');
  const archive = built('archive');
  const sitemap = fs.readFileSync(path.join(publicDir, 'zh/sitemap.xml'), 'utf8');
  for (const html of [notice, month, archive]) {
    assert.match(html, /缺刊说明/);
    assert.doesNotMatch(html, /我理解你的困惑|我无法完成这个任务|素材质量不足/);
  }
  assert.match(notice, /<meta name=["']?robots["']? content=["']?noindex/);
  assert.doesNotMatch(notice, /"@type":"BlogPosting"/);
  assert.ok(!sitemap.includes('/' + day + '/'));
  const count = (month.match(/<time datetime=["']?2026-03-\d\d["']? data-preserve-date/g) || []).length;
  assert.ok(month.includes('本月已发布 ' + (count - 1) + ' 期日报'));
  assert.ok(archive.includes('2026 / 03</span>'));
  for (const d of ['09', '11']) {
    const issue = '2026-03/2026-03-' + d;
    assert.ok(notice.includes('/' + issue + '/') && sitemap.includes('/' + issue + '/'));
    assert.match(built(issue), /"@type":"BlogPosting"/);
    assert.doesNotMatch(built(issue), /<meta name=["']?robots["']? content=["']?noindex/);
  }
});

test('built calendar pages contain actual date links, scoped descriptions and readable headlines', { skip: !publicDir }, () => {
  for (const month of ['2026-11', '2026-10', '2025-06']) {
    const html = fs.readFileSync(path.join(publicDir, month, 'index.html'), 'utf8');
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
    assert.match(html, new RegExp(`<h1>${month} AI 日报</h1>`));
    assert.match(html, /class=["']?daily-month-issues/);
    const items = [...html.matchAll(/<li><time datetime=["']?(\d{4}-\d{2}-\d{2})["']?[^>]*>[^<]+<\/time>\s*<a href=["']?([^"'\s>]+)["']?>([^<]+)<\/a>/g)];
    assert.ok(items.length > 0, `${month} cannot be a 200-only empty directory`);
    const dates = items.map(m => m[1]);
    assert.deepEqual(dates, [...dates].sort().reverse());
    assert.equal(new Set(dates).size, dates.length);
    for (const [, date, href, headline] of items) {
      assert.equal(href, `/${month}/${date}/`);
      assert.ok(fs.existsSync(path.join(publicDir, month, date, 'index.html')));
      assert.ok(headline.trim());
      assert.doesNotMatch(headline, /\*\*|\]\(/);
    }
    assert.match(html, /按日期查看本月/);
    if (month === '2026-11') assert.match(items.find(item => item[1] === '2026-11-11')?.[3] || '', /Anthropic 同日发布两款新模型/);
    assert.match(html, new RegExp(`rel=["']?canonical["']?[^>]*href=["']?https://news\\.aivora\\.cn/${month}/`));
  }
});

test('daily articles, homepage, opportunity and English calendar do not receive the month block', { skip: !publicDir }, () => {
  for (const route of ['', '2026-11/2026-11-11', 'opportunity', 'en/2026-10']) {
    const html = fs.readFileSync(path.join(publicDir, route, 'index.html'), 'utf8');
    assert.doesNotMatch(html, /daily-month-issues/);
  }
});
