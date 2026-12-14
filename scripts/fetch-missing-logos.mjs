import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/assets/partners');

const TARGETS = [
  { slug: 'british-council', site: 'https://www.britishcouncil.org' },
  { slug: 'itu', site: 'https://www.itu.int' },
  { slug: 'vodafone-foundation', site: 'https://www.vodafone.com' },
  { slug: 'mest-africa', site: 'https://meltwater.org' },
  { slug: 'bluecrest', site: 'https://bluecrest.edu.gh' },
  { slug: 'nsa', site: 'https://nss.gov.gh' },
  { slug: 'dti', site: 'https://dtiafrica.edu.gh' },
];

async function fetchBuf(url) {
  const res = await fetch(url, {
    redirect: 'follow',
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36' },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) return null;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (ct.includes('text/html') || ct.includes('application/json')) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 300) return null;
  return buf;
}

function resolveUrl(base, rel) {
  try {
    return new URL(rel, base).href;
  } catch {
    return null;
  }
}

for (const t of TARGETS) {
  let saved = false;
  const candidates = [];

  try {
    const res = await fetch(t.site, {
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36' },
      signal: AbortSignal.timeout(10000),
    });
    const html = await res.text();
    const regex = /(?:src|href)=["']([^"']*(?:logo|brand|site-icon|apple-touch)[^"']*\.(?:png|svg|webp|jpg|jpeg))["']/gi;
    for (const m of html.matchAll(regex)) {
      const u = resolveUrl(res.url, m[1]);
      if (u && !candidates.includes(u)) candidates.push(u);
    }
    const ogMatch = html.match(/property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogMatch?.[1]) {
      const u = resolveUrl(res.url, ogMatch[1]);
      if (u && !candidates.includes(u)) candidates.push(u);
    }
  } catch (e) {
    console.log(t.slug, 'site fetch err:', e.message);
  }

  // Also check Wikimedia API for global orgs
  const wikiTerms = {
    'british-council': 'File:British_Council_logo.svg',
    itu: 'File:ITU_logo.svg',
    'vodafone-foundation': 'File:Vodafone_2017_logo.svg',
  };
  if (wikiTerms[t.slug]) {
    try {
      const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(wikiTerms[t.slug])}&prop=imageinfo&iiprop=url&iiurlwidth=320&format=json`;
      const wr = await fetch(api, { headers: { 'User-Agent': 'IoTNetworkHubBuilder/1.0' }, signal: AbortSignal.timeout(8000) });
      const wj = await wr.json();
      const pages = Object.values(wj?.query?.pages || {});
      const thumb = pages[0]?.imageinfo?.[0]?.thumburl || pages[0]?.imageinfo?.[0]?.url;
      if (thumb) candidates.unshift(thumb);
    } catch {}
  }

  for (const url of candidates.slice(0, 8)) {
    try {
      const buf = await fetchBuf(url);
      if (!buf) continue;
      const meta = await sharp(buf).metadata();
      if (!meta.width || !meta.height || meta.width < 32 || meta.height < 20) continue;

      // Check average brightness to avoid pure-white invisible logos
      const stats = await sharp(buf).flatten({ background: '#ffffff' }).stats();
      const avg = (stats.channels[0].mean + stats.channels[1].mean + stats.channels[2].mean) / 3;
      if (avg > 252) {
        console.log('SKIP-WHITE', t.slug, url);
        continue;
      }

      const outPath = path.join(OUT_DIR, `logo-${t.slug}.webp`);
      await sharp(buf)
        .resize({ width: 280, height: 110, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 92 })
        .toFile(outPath);
      const outMeta = await sharp(outPath).metadata();
      console.log('OK  ', t.slug.padEnd(22), `${outMeta.width}x${outMeta.height}`, url.slice(0, 70));
      saved = true;
      break;
    } catch {}
  }

  if (!saved) {
    console.log('MISS', t.slug, 'tried', candidates.length, 'candidates');
  }
}
