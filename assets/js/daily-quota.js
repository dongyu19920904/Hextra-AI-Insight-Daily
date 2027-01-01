// Public notices only. A forecast, a service recovery and a personal reset are different events.
const announcements = 'https://tokenresets.com/api/v1/reset-announcements';
const status = 'https://gpt-resets.com/api/v1/status';
const minute = 60000;
// GPT Resets permits one status request per minute. Slow mirrors are fallback only.
const interval = minute;
const fresh = (at, now, maxAge) => at <= now + minute && now - at <= maxAge;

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

const day = 1440 * minute;
const urls = {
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
  const end = scheduled ? signal.scheduled_for : signal.expires_at;
  if (typeof end !== 'string' || !/(Z|[+-]\d{2}:\d{2})$/.test(end)) return;
  const until = Date.parse(end);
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

// A public record describes the tracker, not the balance of any one account.
function currentReset(r, now) {
  if (r?.kind !== 'reset' || r.announced !== true || r.source?.type !== 'x_post' ||
      !['confirmed','provisional','curated'].includes(r.verification) ||
      !['full','partial','banked'].includes(r.reset_type) ||
      (r.reset_type === 'full' && r.scope !== 'all') ||
      typeof r.announced_at !== 'string' || !/Z$/.test(r.announced_at)) return;
  const at = Date.parse(r.announced_at);
  if (!(at <= now && at > now - (r.reset_type === 'full' ? 7 : 1) * day)) return;
  const post = postInfo(r.source.url, undefined, undefined, now, 10 * day);
  if (!post || (r.source.author && !post.url.startsWith('https://x.com/' + r.source.author + '/'))) return;
  const utc = new Date(at).toISOString();
  const stamp = utc.slice(0,19).replace(/[-:]/g, '') + 'Z';
  if (r.id !== 'landed-codex-' + stamp && r.id !== post.url.split('/').pop()) return;
  return {...post, at, kind:r.reset_type, provisional:r.verification === 'provisional'};
}

const freshness = 30 * minute;
const recent = (at, now) => fresh(Date.parse(at), now, freshness);

// One post can announce the last reset AND say not to expect another soon.
// Use the provider's structured signal, not a keyword search over past posts.
function currentComment(signal, latest, now) {
  if (!signal || typeof signal.text !== 'string' || !signal.text.trim() ||
      !/^(thsottiaux|OpenAI|OpenAIDevs|OpenAICodex)$/i.test(signal.author) ||
      typeof signal.observed_at !== 'string' || !signal.observed_at.endsWith('Z')) return;
  const post = postInfo(signal.tweet_url, signal.tweet_id, signal.observed_at, now, 7 * day, signal.author);
  if (!post || (latest && post.url !== latest.url && post.at <= latest.at)) return;
  return {...post, label:'表态', title:post.author + '：短期内暂不再重置', until:post.at + 7 * day, source:'GPT Resets'};
}

// The rolling estimate is independent of a dated announcement or a watch.
// Round only the statistical horizon up to the hour, as on GPT Resets.
function weeklyForecast(f, asOf) {
  if (f?.mode !== 'week' || f.days !== 7 || f.bound_days !== 7 ||
      !Number.isFinite(f.claim) || f.claim < 0 || f.claim > 1 ||
      typeof f.by !== 'string' || !f.by.endsWith('Z')) return;
  const until = Date.parse(f.by);
  if (!(Math.abs(until - asOf - 7 * day) < minute)) return;
  const hour = 60 * minute;
  const end = new Date(Math.ceil(until / hour) * hour + 8 * hour);
  const date = (end.getUTCMonth()+1) + '月' + end.getUTCDate() + '日 ' + end.toISOString().slice(11,16);
  return {label:'统计预测', title:date + '（北京）前重置概率约 ' + Math.round(f.claim * 100) + '%',
    until, source:'GPT Resets', url:'https://gpt-resets.com/'};
}

// Secondary sources may supply a dated, still-open plan on a cold start.
// Neither an old confirmation nor a vague "tomorrow" is a substitute.
function fallback(token, feed, archive, now) {
  let best;
  function consider(source, url, text, id, published) {
    const post = id && published && postInfo(url, id, published, now, day);
    if (!post || post.at <= (best?.at || 0) || typeof text !== 'string' || text.length > 1500 ||
        !/\breset(?:s)?\b/i.test(text) ||
        /\?|\b(?:if|maybe|might|could|should|not|no|never|cancel\w*|false|rumou?r|joke|password|claude|gemini|api|banked|card|credit|token|tomorrow|done|completed)\b|n['’]t\b/i.test(text)) return;
    const until = deadline(text, post.at);
    if (!(until > now)) return;
    const product = /\bChatGPT\b/i.test(text) ? (/\bCodex\b/i.test(text) ? 'ChatGPT / Codex' : 'ChatGPT') : 'Codex';
    best = {...post, source, label:'预告', until, title:product + ' ' + beijing(until) + ' 前重置（北京）'};
  }
  if (feed?.stale === false && feed.profile?.handle === 'thsottiaux' && recent(feed.fetched_at, now) && Array.isArray(feed.tweets)) {
    for (const t of feed.tweets.slice(0, 50)) {
      if (t?.kind === 'signal' && t.url === 'https://x.com/thsottiaux/status/' + t.id)
        consider('codex-reset.com', t.url, t.text, t.id, t.at);
    }
  }
  const plan = archive?.scheduled;
  if (plan?.sourceVerified === true && plan.state === 'scheduled' &&
      (!plan.scheduledFor || Date.parse(plan.scheduledFor) > now))
    consider('WillCodexResets', plan.announcementUrl, plan.text, plan.tweetId, plan.announcementAtUtc);
  const tr = token?.data;
  if (recent(token?.meta?.generated_at, now) && recent(tr?.coverage?.last_successful_at, now) && Array.isArray(tr.items)) {
    for (const item of tr.items.slice(0, 50)) {
      if (item?.provider_slug !== 'openai-codex' || item.stale !== false || item.state !== 'announced' ||
          item.reset_kind === 'banked' || Date.parse(item.last_reset_at) >= Date.parse(item.published_at)) continue;
      consider('Token Resets', item.source_url, item.excerpt, item.id, item.published_at);
    }
  }
  return best;
}

export function bulletin(token, gpt, now, feed, archive) {
  if (!gpt) {
    const plan = fallback(token, feed, archive, now);
    return {rows:plan ? [plan] : []};
  }
  // A stale, empty or withdrawn primary signal must not be resurrected by a mirror.
  const data = gpt.data;
  if (!recent(gpt.meta?.generated_at, now) || !recent(data?.checked_at, now)) return {rows:[]};
  const asOf = Date.parse(gpt.meta.generated_at);
  const latest = currentReset(data.latest_reset, now);
  const source = data.latest_reset?.source?.url;
  const seen = new Set(typeof source === 'string' ? [source.split('/').pop()] : []);
  const after = Math.max(latest?.at || 0, Date.parse(data.latest_reset?.announced_at) || 0);
  const rows = [];
  const kinds = new Set();
  const comment = currentComment(data.no_more_for_now, latest, now);
  for (const [signal, scheduled] of [[data.scheduled_reset, true], [data.active_watch, false]]) {
    if (typeof signal?.tweet_url !== 'string') continue;
    const id = signal.tweet_url.split('/').pop();
    if (seen.has(id)) continue;
    seen.add(id);
    const row = prediction(signal, scheduled, now, after);
    if (row && !kinds.has(signal.reset_type) && (!comment || row.at > comment.at)) {
      rows.push(row);
      kinds.add(signal.reset_type);
    }
  }
  if (!rows.length && comment) rows.push(comment);
  const odds = weeklyForecast(data.forecast, asOf);
  if (odds) rows.push(odds);
  return {latest, rows, asOf, staleAt:Math.min(asOf, Date.parse(data.checked_at)) + freshness};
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
  const slots = ['post', 'extra', 'odds'].map(el);
  let last = 0, busy = false, pollTimer, expiryTimer;
  let latest, rows = [], asOf, staleAt, newestSnapshot = 0, newestEvent = 0;
  let mirrorsAt = 0, feed, archive, token;

  function render() {
    clearTimeout(expiryTimer);
    const now = Date.now();
    if (now >= staleAt) { latest = undefined; rows = []; }
    rows = rows.filter(item => item.until > now);
    const row = rows[0];
    const hasNews = !!(latest || row);
    el('latest').hidden = !latest;
    el('line').hidden = !row;
    el('estimate').hidden = !rows.some(item => item.label === '统计预测' || item.label === '预测');
    el('foot').hidden = !hasNews;
    el('updated').textContent = asOf && hasNews ? '数据时间 ' + beijing(asOf) + '（北京）' : '';
    el('license').hidden = !(latest || row?.source === 'GPT Resets');
    // The provider requires a backlink only when we display its data, not for navigation.
    if (el('license').hidden) el('credit').removeAttribute('href');
    else el('credit').href = 'https://gpt-resets.com/';
    el('mirror').hidden = !row || row.source === 'GPT Resets';
    el('original').hidden = !latest;
    if (latest) {
      const what = {full:'最近一次全员重置', partial:'最近一次部分额度重置', banked:'最近一次发放重置卡'}[latest.kind];
      const minutes = Math.floor((now - latest.at) / minute);
      const age = minutes < 1 ? '刚刚' : minutes < 60 ? minutes + ' 分钟前'
        : minutes < 1440 ? Math.floor(minutes / 60) + ' 小时前' : Math.floor(minutes / 1440) + ' 天前';
      el('kind').textContent = 'Codex ' + what;
      el('verification').hidden = !latest.provisional;
      el('result').href = el('tracker').href;
      el('result').textContent = beijing(latest.at);
      el('age').textContent = '北京时间 · ' + age;
      el('original').href = latest.url;
      el('original').textContent = '来源：' + latest.author + ' 原帖 ↗';
    } else {
      el('kind').textContent = el('age').textContent = '';
      el('verification').hidden = true;
      el('result').textContent = el('original').textContent = '';
      el('result').removeAttribute('href');
      el('original').removeAttribute('href');
    }
    slots.forEach((post, i) => {
      const item = rows[i];
      post.hidden = !item;
      if (item) {
        post.href = item.url;
        post.querySelector('b').textContent = item.label;
        post.querySelector('span').textContent = item.title.replace(' · 北京时间 ', ' ·\n北京时间 ');
      } else {
        post.removeAttribute('href');
        post.querySelector('b').textContent = post.querySelector('span').textContent = '';
      }
    });
    if (row && row.source !== 'GPT Resets') {
      el('source').href = urls[row.source];
      el('source').textContent = row.source;
    }
    // Expire even when the next network request is still pending.
    if (hasNews && !document.hidden)
      expiryTimer = setTimeout(render, Math.max(1, Math.min(staleAt, ...rows.map(item => item.until)) - now));
  }

  async function update() {
    clearTimeout(pollTimer);
    clearTimeout(expiryTimer);
    if (document.hidden) return;
    render();
    if (busy) return;
    const now = Date.now();
    if (now - last >= interval) {
      busy = true;
      last = now;
      try {
        const gpt = await readFeed(status);
        if (!gpt && !newestSnapshot && now - mirrorsAt >= 5 * minute) {
          mirrorsAt = now;
          [feed, archive] = await Promise.all([
            readFeed('https://codex-reset.com/api/feed'),
            readFeed('https://willcodexresets.com/api/resets?limit=5')]);
          token = !feed && !archive ? await readFeed(announcements) : null;
        }
        const next = bulletin(token, gpt || (newestSnapshot ? {} : null), Date.now(), feed, archive);
        // Ignore a cache moving backwards; still enforce the previous expiry.
        if (!next.asOf || next.asOf >= newestSnapshot) {
          if (next.asOf) newestSnapshot = next.asOf;
          if (next.latest && next.latest.at < newestEvent) {
            latest = undefined;
            rows = [];
          } else {
            latest = next.latest;
            rows = next.rows;
            if (latest) newestEvent = latest.at;
          }
          asOf = next.asOf;
          staleAt = next.staleAt ?? mirrorsAt + 5 * minute;
          render();
        }
      } finally { busy = false; }
    }
    if (!document.hidden) pollTimer = setTimeout(update, Math.max(1000, last + interval - Date.now()));
  }

  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', e => { if (e.persisted) update(); });
  update();
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.daily-quota');
  if (root) start(root);
}
