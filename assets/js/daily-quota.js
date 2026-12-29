// Public notices only. A forecast, a service recovery and a personal reset are different events.
const announcements = 'https://tokenresets.com/api/v1/reset-announcements';
const status = 'https://gpt-resets.com/api/v1/status';
const minute = 60000;
// GPT Resets permits one status request per minute. Slow mirrors are fallback only.
const interval = minute;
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
  if (until && until <= now) return;
  if (until) return ['预告', product + ' ' + beijing(until) + ' 前重置（北京）'];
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
  const title = scheduled
    ? 'Codex ' + (card ? '重置卡' : '重置') + '预计在北京时间 ' + beijing(until)
    : 'Codex 可能再次' + (card ? '发放重置卡' : '重置') + ' · 北京时间 ' + beijing(until) + ' 前';
  return {...post, label: scheduled ? '预告' : '预测', title, until, source: 'GPT Resets'};
}

// A reset record is not the post announcing it. The permalink is keyed by UTC
// day, while the time readers see is the tracker's event time in Beijing.
function resetRecords(data, history, now) {
  const seen = new Set();
  const events = [];
  for (const r of [data?.latest_reset, ...history]) {
    if (r?.kind !== 'reset' || r.announced !== true || r.source?.type !== 'x_post' ||
        !['confirmed','provisional','curated'].includes(r.verification) ||
        !['full','partial','banked'].includes(r.reset_type) ||
        (r.reset_type === 'full' && r.scope !== 'all') ||
        typeof r.announced_at !== 'string' || !/Z$/.test(r.announced_at)) continue;
    const at = Date.parse(r.announced_at);
    if (!(at <= now && at > now - 7 * day)) continue;
    const post = postInfo(r.source.url, undefined, undefined, now, 10 * day);
    if (!post || (r.source.author && !post.url.startsWith('https://x.com/' + r.source.author + '/'))) continue;
    const id = post.url.split('/').pop();
    const utc = new Date(at).toISOString();
    const stamp = utc.slice(0,19).replace(/[-:]/g, '') + 'Z';
    // Older archive entries use the original post ID, newer events a landed ID.
    if (r.id !== 'landed-codex-' + stamp && r.id !== id) continue;
    const slot = r.reset_type + ':' + at;
    if (seen.has(id) || seen.has(slot) || seen.has(r.id)) continue;
    seen.add(id); seen.add(slot); seen.add(r.id);
    const kind = r.reset_type;
    events.push({...post, at, kind, source:'GPT Resets',
      record:'https://gpt-resets.com/resets/' + utc.slice(0,10)});
  }
  return events.sort((a,b) => b.at - a.at);
}

const hour = 60 * minute;
function forecastText(data, now) {
  const f = data?.forecast;
  if (typeof f?.by !== 'string' || !Number.isFinite(f.claim) || f.claim < 0 || f.claim > 1) return;
  const at = Date.parse(f.by);
  if (!(at > now && at <= now + 31 * day)) return;
  // GPT Resets rounds a rolling statistical horizon UP to the next hour.
  // Never round the independent watch or the event time this way.
  const end = new Date(Math.ceil(at / hour) * hour + 8 * hour);
  const date = (end.getUTCMonth()+1) + '月' + end.getUTCDate() + '日周' + '日一二三四五六'[end.getUTCDay()];
  return {until:at, text:date + ' ' + end.toISOString().slice(11,16) + '（北京）前重置概率约 ' + Math.round(f.claim * 100) + '%'};
}

function statsText(s) {
  if (!Number.isSafeInteger(s?.total) || s.total < 1 || !Number.isFinite(s.avg_interval_days) ||
      !Number.isFinite(s.longest_wait_days) || s.avg_interval_days < 0 || s.longest_wait_days < s.avg_interval_days) return;
  return '累计重置 ' + s.total + ' 次 · 平均间隔 ' + (+s.avg_interval_days.toFixed(1)) + ' 天 · 最长等待 ' + (+s.longest_wait_days.toFixed(1)) + ' 天';
}

export function majorLaunch(item, now) {
  if (item?.lab !== 'openai' || item.retracted || item.minor || typeof item.url !== 'string' ||
      !/^https:\/\/gpt\.si-launches\.com\/launches\/[a-z0-9_-]+$/.test(item.url) ||
      item.id !== 'openai/' + item.url.split('/').pop() ||
      typeof item.name !== 'string' || !/^[\w .+()/:-]{1,60}$/.test(item.name) ||
      typeof item.released_at !== 'string') return;
  const at = Date.parse(item.released_at);
  if (!(at <= now && now - at <= 365 * day)) return;
  const days = Math.floor((now + 8 * hour) / day) - Math.floor((at + 8 * hour) / day);
  return {url:item.url, text:item.name + ' · ' + (days ? days + ' 天前' : '今天')};
}

export function bulletin(token, gpt, now, feed, archive, history) {
  const posts = new Map();
  const key = url => url.split('/').pop();
  const recent = value => fresh(Date.parse(value), now, 30 * minute);
  const data = recent(gpt?.meta?.generated_at) && recent(gpt?.data?.checked_at) ? gpt.data : null;
  const records = resetRecords(data, recent(history?.meta?.generated_at) && Array.isArray(history?.data)
    ? history.data.slice(0,10) : [], now);
  const latest = records.find(r => r.kind === 'full');
  // Retire the associated post on every mirror, not the next round's follow-up.
  // The archive can identify the latest full event, never fill the ticker.
  for (const r of records) posts.set(key(r.url), null);
  const newest = records[0];
  if (newest && newest !== latest && fresh(newest.at, now, day)) {
    const card = newest.kind === 'banked';
    posts.set(key(newest.url), {...newest, label:card ? '重置卡' : '部分重置',
      title:card ? 'Codex 发放重置卡，使用前请查个人用量' : 'Codex 部分额度重置，适用范围见原帖'});
  }
  function add(source, url, text, kind, state, id, published, retired) {
    const post = postInfo(url, id, published, now, day);
    if (!post || posts.has(key(url)) || post.at <= newest?.at) return;
    const copy = !retired && describe(text, kind, state, post.at, now);
    if (!copy || (copy[0] === '预告' && post.at <= latest?.at)) return;
    posts.set(key(url), {...post, source, label:copy[0], title:copy[1], until:copy[0] === '预告' ? deadline(text, post.at) : undefined});
  }
  if (data) {
    const after = Math.max(latest?.at || 0, Date.parse(data.latest_reset?.announced_at) || 0);
    for (const [signal, scheduled] of [[data.scheduled_reset, true], [data.active_watch, false]]) {
      if (!signal || typeof signal.tweet_url !== 'string' || posts.has(key(signal.tweet_url))) continue;
      const row = prediction(signal, scheduled, now, after);
      if (row) posts.set(key(row.url), row);
      else if (!scheduled && !signal.level && signal.tweet_id && Date.parse(signal.expires_at) > now &&
               postInfo(signal.tweet_url, signal.tweet_id, undefined, now, day)?.at > after)
        add('GPT Resets', signal.tweet_url, signal.text, signal.reset_type, 'announced', signal.tweet_id);
      // A stale mirror of a retired watch must not revive it.
      const id = signal.tweet_id || key(signal.tweet_url);
      if (!posts.has(id)) posts.set(id, null);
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
  const rows = [...posts.values()].filter(Boolean).sort((a,b) => Number(!!b.until) - Number(!!a.until) || b.at - a.at);
  return {latest, rows:rows.slice(0, 5), forecast:forecastText(data, now), stats:statsText(data?.stats),
    asOf:data ? Date.parse(gpt.meta.generated_at) : undefined};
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
  let latest, forecast, stats, asOf, rows = [], index = 0, paused = reduce.matches, last = 0, busy = false, timer;
  let historyAt = 0, mirrorsAt = 0, feed, archive, token, history;
  function render(animate = false) {
    const row = rows[index];
    el('updated').textContent = asOf ? '数据 ' + beijing(asOf).slice(-5) + '（北京）' : '';
    el('latest').hidden = !latest;
    el('estimate').hidden = !forecast;
    if (forecast) el('odds').textContent = forecast.text;
    el('stats').hidden = !stats;
    el('stats').textContent = stats || '';
    if (latest) {
      el('result').href = latest.record;
      const hours = Math.floor((Date.now() - latest.at) / hour);
      const ago = hours < 1 ? '不足 1 小时前' : hours < 24 ? hours + ' 小时前' : Math.floor(hours / 24) + ' 天前';
      el('result').textContent = (hours < 24 ? 'Codex 已重置' : '上次全员重置') + ' · ' + beijing(latest.at) + '（北京时间）';
      el('ago').textContent = ago;
      el('original').href = latest.url;
      el('original').textContent = latest.author + ' 原帖 ↗';
    }
    post.hidden = !row;
    note.hidden = !!row || !!latest;
    el('line').hidden = !!latest && !row;
    el('controls').hidden = rows.length < 2;
    el('sources').hidden = !row && !latest && !forecast && !stats;
    el('license').hidden = !(latest || forecast || stats || row?.source === 'GPT Resets');
    el('mirror').hidden = !row || row.source === 'GPT Resets';
    if (!row) {
      post.removeAttribute('href');
      el('time').textContent = latest ? '个人到账以用量页为准' : '暂未取得近期公告 · 以账号显示为准';
      return;
    }
    post.href = row.url;
    post.querySelector('b').textContent = row.label;
    post.querySelector('span').textContent = row.title.replace(' · 北京时间 ', '\n北京时间 ');
    if (row.source !== 'GPT Resets') {
      el('source').href = urls[row.source];
      el('source').textContent = row.source;
      el('credit').textContent = row.source === 'codex-reset.com' ? 'Data: ' : '编译自 ';
    }
    el('time').textContent = row.author + (row.record ? ' 原帖' : ' · ' + beijing(row.at) + ' 发帖（北京）') + ' · 个人到账看用量';
    next.textContent = (index + 1) + '/' + rows.length + ' ›';
    play.textContent = paused ? '播放' : '暂停';
    if (animate && !reduce.matches) post.animate?.([{opacity: .3, transform: 'translateY(4px)'}, {opacity: 1, transform: 'none'}], 220);
  }
  function rotate() {
    index = (index + 1) % rows.length;
    render(true);
  }
  // This slower, unrelated product feed must never delay or replace a reset.
  let launchCheck = 0;
  async function updateLaunch() {
    const launch = majorLaunch(await readFeed('https://gpt.si-launches.com/api/v1/newest'), Date.now());
    el('launch').hidden = !launch;
    if (launch) {
      el('product').href = launch.url;
      el('product').textContent = launch.text + ' ↗';
    }
  }
  async function update() {
    clearTimeout(timer);
    if (document.hidden || busy) return;
    const now = Date.now();
    if (now - launchCheck >= 30 * minute) {
      launchCheck = now;
      updateLaunch();
    }
    if (forecast?.until <= now || rows.some(r => r.until <= now)) {
      if (forecast?.until <= now) forecast = undefined;
      rows = rows.filter(r => !r.until || r.until > now);
      index = 0;
      render();
    }
    if (now - last >= interval) {
      busy = true;
      last = now;
      try {
        const gpt = await readFeed(status);
        const primary = bulletin(null, gpt, Date.now());
        // When the primary is fresh it owns both the watch and its withdrawal.
        // Do not revive a withdrawn watch from an older mirror.
        if (!primary.latest && now - historyAt >= 5 * minute) {
          historyAt = now;
          history = await readFeed('https://gpt-resets.com/api/v1/resets?limit=10');
        }
        if (!primary.asOf && now - mirrorsAt >= 5 * minute) {
          mirrorsAt = now;
          [feed, archive] = await Promise.all([
            readFeed('https://codex-reset.com/api/feed'),
            readFeed('https://willcodexresets.com/api/resets?limit=5')]);
          token = !feed && !archive ? await readFeed(announcements) : null;
        }
        const current = rows[index]?.url;
        ({latest, rows, forecast, stats, asOf} = primary.asOf && primary.latest ? primary :
          bulletin(primary.asOf ? null : token, gpt, Date.now(), !primary.asOf && feed, !primary.asOf && archive, history));
        index = paused || root.matches(':hover, :focus-within') ? Math.max(0, rows.findIndex(row => row.url === current)) : 0;
        render();
      } finally { busy = false; }
    }
    const due = Math.min(last + interval, forecast?.until || Infinity, ...rows.map(r => r.until || Infinity));
    if (!document.hidden) timer = setTimeout(update, Math.max(1000, due - Date.now()));
  }
  play.onclick = () => { paused = !paused; render(); };
  next.onclick = rotate;
  setInterval(() => {
    if (!paused && !document.hidden && rows.length > 1 && !post.matches(':hover, :focus')) rotate();
  }, 9000);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', e => { if (e.persisted) update(); });
  update();
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.daily-quota');
  if (root) start(root);
}
