// Downloads your Discogs collection to collection.json
// Usage:  DISCOGS_TOKEN=xxxx node update-collection.mjs
// Needs Node 18+. Token: discogs.com > Settings > Developers > Generate new token

import { writeFileSync } from 'node:fs';

const USER = 'darrenord';
const TOKEN = process.env.DISCOGS_TOKEN;
if (!TOKEN) { console.error('Set DISCOGS_TOKEN first.'); process.exit(1); }

const headers = {
  'Authorization': `Discogs token=${TOKEN}`,
  'User-Agent': 'darrenord-record-site/1.0',
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

let page = 1, pages = 1, releases = [];
while (page <= pages) {
  const url = `https://api.discogs.com/users/${USER}/collection/folders/0/releases?per_page=100&page=${page}&sort=added&sort_order=desc`;
  const res = await fetch(url, { headers });
  if (res.status === 429) { console.log('Rate limited, waiting 30s...'); await sleep(30000); continue; }
  if (!res.ok) { console.error(`HTTP ${res.status}: ${await res.text()}`); process.exit(1); }
  const data = await res.json();
  releases = releases.concat(data.releases || []);
  pages = data.pagination?.pages || 1;
  console.log(`Page ${page}/${pages} (${releases.length} records)`);
  page++;
  await sleep(1100);
}

writeFileSync('collection.json', JSON.stringify({ updated: new Date().toISOString(), releases }));
console.log(`Saved ${releases.length} records to collection.json`);
