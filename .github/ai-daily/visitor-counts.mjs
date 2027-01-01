import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const fields = '[["ol"],["t","u"],["t","p"],["y","u"],["y","p"],["m","p"],["tl","p"]]';
const day = 86400000;

// Never run, mirror, or send the response to a reader. Fail closed on layout changes.
export function visitorRows(text, stamp) {
  if (!text.includes('"news.aivora.cn".split(",")') || text.split(fields).length !== 2) return [];
  const blocks = [...text.matchAll(/"<p>网站数据概况<\/p>((?:<p><span>\d<\/span><span>\d{1,12}<\/span><\/p>){7})"/g)];
  if (blocks.length !== 1) return [];
  const values = [...blocks[0][1].matchAll(/<span>(\d)<\/span><span>(\d+)<\/span>/g)];
  if (values.some(([_, key], i) => Number(key) !== i)) return [];
  const [, today, views, yesterday, prevViews] = values.map(m => Number(m[2]));
  if (today > views || yesterday > prevViews) return [];
  const local = stamp + 8 * 3600000;
  const date = ms => new Date(ms).toISOString().slice(0, 10);
  const rows = [];
  // A disabled collector can return zeros for the entire day. Do not infer visitors from PV.
  if (today) rows.push({date: date(local), uv: today, until: new Date(local).toISOString().slice(11, 16)});
  if (yesterday) rows.push({date: date(local - day), uv: yesterday});
  return rows;
}

export async function snapshot(id, request = fetch, now = Date.now) {
  if (!/^[a-zA-Z0-9]{16}$/.test(id)) return [];
  const response = await request('https://v6-widget.51.la/v6/' + id + '/quote.js?theme=0&f=12', {
    redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(4000)
  });
  const stamp = Date.parse(response.headers.get('date'));
  if (response.status !== 200 || !Number.isFinite(stamp) || Math.abs(now() - stamp) > 300000) return [];
  // The widget is a periodic export. The HTTP Date may already be the next day.
  const generated = Date.parse(response.headers.get('last-modified'));
  if (!Number.isFinite(generated) || generated > stamp || stamp - generated > 30 * 60000) return [];
  let size = 0, chunks = [];
  for await (const part of response.body) {
    size += part.length;
    if (size > 65536) return [];
    chunks.push(part);
  }
  return visitorRows(Buffer.concat(chunks).toString('utf8'), generated);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const config = await readFile('hugo.yaml', 'utf8');
    const id = config.match(/^  la51Id: "([a-zA-Z0-9]{16})"/m)?.[1];
    const rows = await snapshot(id);
    if (rows.length) {
      await mkdir('data', {recursive: true});
      await writeFile('data/dailyVisitors.json', JSON.stringify({rows}), {flag: 'wx'});
    }
    if (!rows.length) console.warn('::warning::No verified visitor counts in the daily report; footer hidden.');
    console.log('Visitor rows: ' + rows.length);
  } catch {
    console.warn('Visitor snapshot unavailable; continuing without counts.');
  }
}
