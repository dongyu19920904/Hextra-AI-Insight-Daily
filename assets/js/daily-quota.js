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

export function notices(token, gpt, now) {
  const posts = new Map();
  function add(url, text, kind, state, id, published, retired) {
    if (typeof url !== 'string') return;
    const match = /^https:\/\/x\.com\/(thsottiaux|OpenAIDevs|OpenAI|OpenAICodex)\/status\/(\d{19})$/i.exec(url);
    if (!match || (id !== undefined && id !== match[2]) || posts.has(match[2])) return;
    // The aggregator's detection/announcement timestamp may differ from the original post.
    const at = Number(BigInt(match[2]) >> 22n) + 1288834974657;
    if (!fresh(at, now, 24 * 60 * minute) || at > now ||
        (published !== undefined && !(Math.abs(Date.parse(published) - at) < minute))) return;
    const copy = !retired && describe(text, kind, state, at, now);
    posts.set(match[2], copy ? {url, at, author: match[1] === 'thsottiaux' ? 'Tibo' : '@' + match[1], label: copy[0], title: copy[1]} : null);
  }
  const recent = value => fresh(Date.parse(value), now, 30 * minute);
  const tr = token?.data;
  if (recent(token?.meta?.generated_at) && recent(tr?.coverage?.last_successful_at) && Array.isArray(tr.items)) {
    for (const item of tr.items.slice(0, 50)) {
      if (item?.provider_slug !== 'openai-codex' || !item.id || !item.published_at) continue;
      add(item.source_url, item.excerpt, item.reset_kind, item.state, item.id, item.published_at,
        item.stale !== false || !states.has(item.state) ||
        (item.state === 'announced' && Date.parse(item.last_reset_at) > Date.parse(item.published_at)));
    }
  }
  const data = gpt?.data;
  if (recent(gpt?.meta?.generated_at) && recent(data?.checked_at)) {
    const latest = data.latest_reset;
    if (latest?.kind === 'reset' && latest.announced === true && latest.source?.type === 'x_post' &&
        ['confirmed', 'provisional'].includes(latest.verification) &&
        (!latest.usable_until || Date.parse(latest.usable_until) > now)) {
      add(latest.source.url, latest.text, latest.reset_type,
        latest.verification === 'confirmed' ? 'completed' : 'announced');
    }
    const watch = data.active_watch;
    if (watch?.tweet_id && Date.parse(watch.expires_at) > now && typeof watch.text === 'string' &&
        /\b(?:will|going to|lands|scheduled)\b/i.test(watch.text)) {
      add(watch.tweet_url, watch.text, watch.reset_type, 'announced', watch.tweet_id);
    }
  }
  return [...posts.values()].filter(Boolean).sort((a,b) => b.at - a.at).slice(0, 3);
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
    post.querySelector('span').textContent = row.title;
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
    if (now - last >= interval) {
      busy = true;
      last = now;
      const feeds = await Promise.all([readFeed(announcements), readFeed(status)]);
      busy = false;
      const current = rows[index]?.url;
      rows = notices(...feeds, Date.now());
      index = paused || root.matches(':hover, :focus-within') ? Math.max(0, rows.findIndex(row => row.url === current)) : 0;
      render();
    }
    if (!document.hidden) timer = setTimeout(update, Math.max(1000, interval - (Date.now() - last)));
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
