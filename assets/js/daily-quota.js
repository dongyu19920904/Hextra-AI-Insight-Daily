// Public notices only. A forecast, a service recovery and a personal reset are different events.
const announcements = 'https://tokenresets.com/api/v1/reset-announcements';
const status = 'https://gpt-resets.com/api/v1/status';
const minute = 60000;
const interval = 5 * minute;
const fresh = (at, now, maxAge) => at <= now + minute && now - at <= maxAge;
const states = new Set(['announced', 'in_progress', 'completed']);

const beijing = at => new Date(at + 480 * minute).toISOString().slice(5,16).replace('T',' ').replace('-','/');

// Narrow on purpose: a same-day deadline with an explicit offset, not "tomorrow" or a prediction.
function deadline(text, at) {
  const m = /\b(?:ship a reset|reset(?:s| lands)?) (?:today )?by (1[0-2]|[1-9])(?::([0-5]\d))?\s*(am|pm) (PST|PDT|UTC)\b[.!]?(?: Enjoy[.!]?)?$/i.exec(text);
  if (!m) return;
  const offset = {PST: -8, PDT: -7, UTC: 0}[m[4].toUpperCase()] * 60 * minute;
  const local = new Date(at + offset);
  const hour = Number(m[1]) % 12 + (m[3].toLowerCase() === 'pm' ? 12 : 0);
  const until = local.setUTCHours(hour, Number(m[2] || 0), 0, 0) - offset;
  if (until > at && until - at < 12 * 60 * minute) return until;
}

function describe(text, kind, state, at, now) {
  if (typeof text !== 'string' || text.length > 1500 ||
      /\?|\b(?:if|maybe|might|could|should|not|no|never|cancel\w*|false|rumou?r|joke|password|claude|gemini|api)\b|n['’]t\b/i.test(text)) return;
  const product = /\bChatGPT\b/i.test(text) ? (/\bCodex\b/i.test(text) ? 'ChatGPT / Codex' : 'ChatGPT') : 'Codex';
  const reset = /\bresets?\b/i.test(text);
  const banked = /\bbanked\b|reset (?:card|credit|token)/i.test(text);
  const done = /back to 100%|(?:reset (?:is )?(?:live|done|complete)|limits? (?:have been |were )?reset|pressed the (?:reset )?button)/i.test(text);
  if (!(reset || done)) return;
  if (kind === 'banked' || banked) return ['重置卡', '留意用量页的可用次数，不是自动回满'];
  if (/\b(?:tomorrow|another|again|next|second)\b/i.test(text) && /\b(?:will|tomorrow|landing|lands)\b/i.test(text))
    return ['预告', product + ' 还有一轮重置' + (/\d/.test(text.replace(/@\w+/g,'')) ? '，安排见原帖' : '，未给具体时刻')];
  if (state === 'completed' && done) return ['已发出', product + ' 已发出重置，个人到账可能有延迟'];
  if (state === 'in_progress' && /rolling out|in progress|propagating/i.test(text))
    return ['进行中', product + ' 正在分批重置，可查看个人用量'];
  const until = deadline(text, at);
  if (until) return [until > now ? '预告' : '原计划', product + ' ' + beijing(until) + ' 前重置（北京）'];
  if (/\b(?:will|by \d|lands|going to|scheduled)\b/i.test(text) && !done)
    return ['预告', product + ' 公布重置安排，到账请查用量'];
  return ['动态', product + ' 重置消息，点开核对范围'];
}

const day = 1440 * minute;
const urls = {
  'GPT Resets': 'https://gpt-resets.com/',
  'codex-reset.com': 'https://codex-reset.com/',
  'WillCodexResets': 'https://willcodexresets.com/',
  'Token Resets': 'https://tokenresets.com/'
};

function postInfo(url, id, published, now, maxAge, author) {
  if (typeof url !== 'string') return;
  const m = /^https:\/\/x\.com\/([a-z0-9_]{1,15})\/status\/(\d{19})$/i.exec(url);
  if (!m || (id !== undefined && id !== m[2])) return;
  // Community signals must come through a structured watch with a matched handle.
  const known = /^(?:thsottiaux|OpenAIDevs|OpenAI|OpenAICodex)$/i.test(m[1]);
  if ((!known || author != null) && author !== m[1]) return;
  const at = Number(BigInt(m[2]) >> 22n) + 1288834974657;
  if (at > now || !fresh(at, now, maxAge) ||
      (published !== undefined && !(Math.abs(Date.parse(published) - at) < minute))) return;
  return {url, at, author: m[1].toLowerCase() === 'thsottiaux' ? 'Tibo' : '@' + m[1]};
}

// An observation window belongs to GPT Resets, NOT to the author of the linked post.
function prediction(signal, scheduled, now, after) {
  const until = Date.parse(scheduled ? signal.scheduled_for : signal.expires_at);
  const post = postInfo(signal.tweet_url, signal.tweet_id, undefined, now, 3 * day, signal.author);
  if (!post || post.at <= after || !(until > now && until <= post.at + 3 * day) ||
      (signal.reset_type !== 'full' && signal.reset_type !== 'banked') ||
      typeof signal.text !== 'string' || signal.text.length > 1500 ||
      /\b(?:not|never|no|cancel\w*|false|password|claude|gemini|api|chatgpt)\b|n['’]t\b/i.test(signal.text)) return;
  if (scheduled ? signal.status !== 'pending' :
      (!signal.tweet_id || !['strong','elevated'].includes(signal.level) ||
        !fresh(Date.parse(signal.observed_at), now, 3 * day))) return;
  const card = signal.reset_type === 'banked';
  const days = Math.ceil((until - now) / day);
  const title = scheduled
    ? 'Codex ' + (card ? '重置卡' : '重置') + '预计在北京时间 ' + beijing(until)
    : 'Codex ' + days + ' 天内可能' + (card ? '发放重置卡' : '重置') + ' · 北京时间 ' + beijing(until) + ' 前';
  return {...post, label: scheduled ? '预告' : '预测', title, until, source: 'GPT Resets'};
}

export function notices(token, gpt, now, feed, archive) {
  const posts = new Map();
  const key = url => url.split('/').pop();
  const recent = value => fresh(Date.parse(value), now, 30 * minute);
  function add(source, url, text, kind, state, id, published, retired) {
    const post = postInfo(url, id, published, now, day);
    if (!post || posts.has(key(url))) return;
    const copy = !retired && describe(text, kind, state, post.at, now);
    if (copy) posts.set(key(url), {...post, source, label: copy[0], title: copy[1]});
  }
  const data = gpt?.data;
  if (recent(gpt?.meta?.generated_at) && recent(data?.checked_at)) {
    const latest = data.latest_reset;
    const after = Date.parse(latest?.announced_at) || 0;
    for (const [signal, scheduled] of [[data.scheduled_reset, true], [data.active_watch, false]]) {
      if (!signal || typeof signal.tweet_url !== 'string' || posts.has(key(signal.tweet_url))) continue;
      const row = prediction(signal, scheduled, now, after);
      if (row) posts.set(row.url, row);
      else if (!scheduled && !signal.level && signal.tweet_id && Date.parse(signal.expires_at) > now &&
               postInfo(signal.tweet_url, signal.tweet_id, undefined, now, day)?.at > after)
        add('GPT Resets', signal.tweet_url, signal.text, signal.reset_type, 'announced', signal.tweet_id);
      // A stale mirror of a retired watch must not revive it.
      const id = signal.tweet_id || key(signal.tweet_url);
      if (!posts.has(id)) posts.set(id, null);
    }
    if (latest?.kind === 'reset' && latest.announced === true && latest.source?.type === 'x_post' &&
        ['confirmed', 'provisional'].includes(latest.verification) &&
        (!latest.usable_until || Date.parse(latest.usable_until) > now)) {
      add('GPT Resets', latest.source.url, latest.text, latest.reset_type,
        latest.verification === 'confirmed' ? 'completed' : 'announced');
    }
  }
  if (feed?.stale === false && feed.profile?.handle === 'thsottiaux' && recent(feed.fetched_at) && Array.isArray(feed.tweets)) {
    for (const t of feed.tweets.slice(0, 50)) {
      if (t?.kind === 'signal' && t.id && t.at && t.url === 'https://x.com/thsottiaux/status/' + t.id)
        add('codex-reset.com', t.url, t.text, '', 'announced', t.id, t.at);
    }
  }
  const plan = archive?.scheduled;
  if (plan?.sourceVerified === true && plan.state === 'scheduled' && plan.tweetId && plan.announcementAtUtc)
    add('WillCodexResets', plan.announcementUrl, plan.text, '', 'announced', plan.tweetId, plan.announcementAtUtc);
  if (Array.isArray(archive?.resets)) {
    for (const r of archive.resets.slice(0, 5)) {
      if (r?.id && r.announcementAtUtc && ['banked','global'].includes(r.type) &&
          Array.isArray(r.posts) && r.posts.some(p => p?.id === r.id && p.role === 'confirm' && p.text_original === r.text))
        add('WillCodexResets', r.announcementUrl, r.text, r.type, 'completed', r.id, r.announcementAtUtc);
    }
  }
  const tr = token?.data;
  if (recent(token?.meta?.generated_at) && recent(tr?.coverage?.last_successful_at) && Array.isArray(tr.items)) {
    for (const item of tr.items.slice(0, 50)) {
      if (item?.provider_slug !== 'openai-codex' || !item.id || !item.published_at) continue;
      add('Token Resets', item.source_url, item.excerpt, item.reset_kind, item.state, item.id, item.published_at,
        item.stale !== false || !states.has(item.state) ||
        (item.state === 'announced' && Date.parse(item.last_reset_at) > Date.parse(item.published_at)));
    }
  }
  return [...posts.values()].filter(Boolean).sort((a,b) => b.at - a.at).slice(0, 5);
}

async function readFeed(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(url, {credentials: 'omit', referrerPolicy: 'no-referrer',
      redirect: 'error', signal: controller.signal, cache: url === announcements ? 'no-store' : 'default'});
    if (response.ok && response.headers.get('content-type')?.includes('application/json')) return await response.json();
  } catch { /* A failed feed must never affect reading or publishing. */ }
  finally { clearTimeout(timeout); }
}

function start(root) {
  const el = cls => root.querySelector('.dq-' + cls);
  const post = el('post'), note = el('note'), play = el('play'), next = el('next');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let rows = [], index = 0, paused = reduce.matches, last = 0, busy = false, timer;
  function render(animate = false) {
    const row = rows[index];
    post.hidden = el('sources').hidden = !row;
    note.hidden = !!row;
    el('controls').hidden = rows.length < 2;
    if (!row) {
      post.removeAttribute('href');
      el('time').textContent = '暂未取得近期公告 · 以账号显示为准';
      return;
    }
    post.href = row.url;
    post.querySelector('b').textContent = row.label;
    post.querySelector('span').textContent = row.title.replace(' · 北京时间 ', '\n北京时间 ');
    const source = el('source');
    source.href = urls[row.source];
    source.textContent = row.source;
    el('license').hidden = row.source !== 'GPT Resets';
    el('credit').textContent = row.source === 'codex-reset.com' ? 'Data: ' : row.source === 'GPT Resets' ? '编译自 · Data from ' : '编译自 ';
    el('time').textContent = row.author + ' · ' + beijing(row.at) + ' 发帖（北京）· 非个人到账通知';
    next.textContent = (index + 1) + '/' + rows.length + ' ›';
    play.textContent = paused ? '播放' : '暂停';
    if (animate && !reduce.matches) post.animate?.([{opacity: .3, transform: 'translateY(4px)'}, {opacity: 1, transform: 'none'}], 220);
  }
  function rotate() {
    index = (index + 1) % rows.length;
    render(true);
  }
  async function update() {
    clearTimeout(timer);
    if (document.hidden || busy) return;
    const now = Date.now();
    if (rows.some(r => r.until <= now)) {
      rows = rows.filter(r => !r.until || r.until > now);
      index = 0;
      render();
    }
    if (now - last >= interval) {
      busy = true;
      last = now;
      const [gpt, feed, archive] = await Promise.all([readFeed(status),
        readFeed('https://codex-reset.com/api/feed'),
        readFeed('https://willcodexresets.com/api/resets?limit=5')]);
      // The old mirror is only a last resort; it must not bury or revive a watch.
      const token = !gpt && !feed && !archive ? await readFeed(announcements) : null;
      busy = false;
      const current = rows[index]?.url;
      rows = notices(token, gpt, Date.now(), feed, archive);
      index = paused || root.matches(':hover, :focus-within') ? Math.max(0, rows.findIndex(row => row.url === current)) : 0;
      render();
    }
    const due = Math.min(last + interval, ...rows.map(r => r.until || Infinity));
    if (!document.hidden) timer = setTimeout(update, Math.max(1000, due - Date.now()));
  }
  play.onclick = () => { paused = !paused; render(); };
  next.onclick = rotate;
  setInterval(() => {
    if (!paused && !document.hidden && rows.length > 1 && !post.matches(':hover, :focus')) rotate();
  }, 9000);
  document.addEventListener('visibilitychange', update);
  update();
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.daily-quota');
  if (root) start(root);
}
