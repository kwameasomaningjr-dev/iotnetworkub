import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/assets/partners');
fs.mkdirSync(OUT_DIR, { recursive: true });

const PARTNERS = [
  // Tech & Research
  { slug: 'google', name: 'Google', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/512px-Google_2015_logo.svg.png',
    'https://logo.clearbit.com/google.com',
  ], domain: 'google.com' },
  { slug: 'alx', name: 'ALX', urls: [
    'https://logo.clearbit.com/alxafrica.com',
    'https://www.alxafrica.com/wp-content/uploads/2023/12/logo-black.svg',
  ], domain: 'alxafrica.com' },
  { slug: 'wacren', name: 'WACREN', urls: [
    'https://logo.clearbit.com/wacren.net',
    'https://wacren.net/wp-content/uploads/2021/04/wacren-logo.png',
  ], domain: 'wacren.net' },
  { slug: 'euridice', name: 'EURIDICE', urls: [
    'https://logo.clearbit.com/euridice.eu',
  ], domain: 'euridice.eu' },
  { slug: 'internet-society', name: 'Internet Society', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Internet_Society_logo.svg/512px-Internet_Society_logo.svg.png',
    'https://logo.clearbit.com/internetsociety.org',
  ], domain: 'internetsociety.org' },

  // Government & Agencies
  { slug: 'gifec', name: 'GIFEC', urls: [
    'https://logo.clearbit.com/gifec.gov.gh',
  ], domain: 'gifec.gov.gh' },
  { slug: 'mesti', name: 'MESTI', urls: [
    'https://logo.clearbit.com/mesti.gov.gh',
  ], domain: 'mesti.gov.gh' },
  { slug: 'neip', name: 'NEIP', urls: [
    'https://logo.clearbit.com/neip.gov.gh',
  ], domain: 'neip.gov.gh' },
  { slug: 'nya', name: 'NYA', urls: [
    'https://logo.clearbit.com/nya.gov.gh',
  ], domain: 'nya.gov.gh' },
  { slug: 'nsa', name: 'NSA', urls: [
    'https://logo.clearbit.com/nss.gov.gh',
  ], domain: 'nss.gov.gh' },

  // Universities & Training
  { slug: 'ug', name: 'University of Ghana', urls: [
    'https://upload.wikimedia.org/wikipedia/en/thumb/5/50/University_of_Ghana_logo.png/240px-University_of_Ghana_logo.png',
    'https://logo.clearbit.com/ug.edu.gh',
  ], domain: 'ug.edu.gh' },
  { slug: 'knust', name: 'KNUST', urls: [
    'https://upload.wikimedia.org/wikipedia/en/thumb/b/b4/Knust_seal.jpg/240px-Knust_seal.jpg',
    'https://logo.clearbit.com/knust.edu.gh',
  ], domain: 'knust.edu.gh' },
  { slug: 'ashesi', name: 'Ashesi Venture', urls: [
    'https://logo.clearbit.com/ashesi.edu.gh',
  ], domain: 'ashesi.edu.gh' },
  { slug: 'bluecrest', name: 'BlueCrest College', urls: [
    'https://logo.clearbit.com/bluecrest.edu.gh',
  ], domain: 'bluecrest.edu.gh' },
  { slug: 'dti', name: 'Design & Technology Institute', urls: [
    'https://logo.clearbit.com/dtiafrica.edu.gh',
  ], domain: 'dtiafrica.edu.gh' },
  { slug: 'palm-university', name: 'Palm University', urls: [
    'https://logo.clearbit.com/palmuniversity.edu.gh',
  ], domain: 'palmuniversity.edu.gh' },
  { slug: 'jackson-institute', name: 'Jackson Institute of Technology', urls: [
    'https://logo.clearbit.com/jackson.edu.gh',
  ], domain: 'jackson.edu.gh' },

  // Foundations & Development
  { slug: 'mastercard-foundation', name: 'Mastercard Foundation', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mastercard_2019_logo.svg/512px-Mastercard_2019_logo.svg.png',
    'https://logo.clearbit.com/mastercardfdn.org',
  ], domain: 'mastercardfdn.org' },
  { slug: 'unicef', name: 'UNICEF', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Logo_of_UNICEF.svg/512px-Logo_of_UNICEF.svg.png',
    'https://logo.clearbit.com/unicef.org',
  ], domain: 'unicef.org' },
  { slug: 'giz', name: 'GIZ', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/GIZ_Logo.svg/512px-GIZ_Logo.svg.png',
    'https://logo.clearbit.com/giz.de',
  ], domain: 'giz.de' },
  { slug: 'british-council', name: 'British Council', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/British_Council_logo.svg/512px-British_Council_logo.svg.png',
    'https://logo.clearbit.com/britishcouncil.org',
  ], domain: 'britishcouncil.org' },
  { slug: 'itu', name: 'ITU', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/ITU_logo.svg/512px-ITU_logo.svg.png',
    'https://logo.clearbit.com/itu.int',
  ], domain: 'itu.int' },
  { slug: 'vodafone-foundation', name: 'Vodafone Ghana Foundation', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Vodafone_icon.svg/320px-Vodafone_icon.svg.png',
    'https://logo.clearbit.com/vodafone.com',
  ], domain: 'vodafone.com' },
  { slug: 'orange-digital-center', name: 'Orange Digital Center', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Orange_logo.svg/320px-Orange_logo.svg.png',
    'https://logo.clearbit.com/orangedigitalcenters.com',
  ], domain: 'orangedigitalcenters.com' },

  // Business & Innovation
  { slug: 'standard-chartered', name: 'Standard Chartered Bank', urls: [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Standard_Chartered_%282021%29.svg/512px-Standard_Chartered_%282021%29.svg.png',
    'https://logo.clearbit.com/sc.com',
  ], domain: 'sc.com' },
  { slug: 'mest-africa', name: 'MEST Africa', urls: [
    'https://logo.clearbit.com/meltwater.org',
  ], domain: 'meltwater.org' },
  { slug: 'growth-africa', name: 'Growth Africa', urls: [
    'https://logo.clearbit.com/growthafrica.com',
  ], domain: 'growthafrica.com' },
  { slug: 'djembe-consult', name: 'Djembe Consult', urls: [
    'https://logo.clearbit.com/djembeconsultants.com',
  ], domain: 'djembeconsultants.com' },
  { slug: 'ghana-hubs-network', name: 'Ghana Hubs Network', urls: [
    'https://logo.clearbit.com/ghanahubsnetwork.com',
  ], domain: 'ghanahubsnetwork.com' },
];

async function tryFetchImage(url) {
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

const results = [];

for (const partner of PARTNERS) {
  const candidates = [
    ...partner.urls,
    `https://www.google.com/s2/favicons?domain=${partner.domain}&sz=256`,
    `https://icons.duckduckgo.com/ip3/${partner.domain}.ico`,
  ];

  let saved = false;
  let usedUrl = '';
  let meta = null;

  for (const url of candidates) {
    try {
      const buf = await tryFetchImage(url);
      if (!buf) continue;
      const info = await sharp(buf).metadata();
      if (!info.width || !info.height || info.width < 24 || info.height < 24) {
        continue;
      }
      const outPath = path.join(OUT_DIR, `logo-${partner.slug}.webp`);
      await sharp(buf)
        .resize({ width: 280, height: 120, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 92 })
        .toFile(outPath);
      meta = await sharp(outPath).metadata();
      saved = true;
      usedUrl = url;
      break;
    } catch (err) {
      // Try next candidate
    }
  }

  results.push({
    slug: partner.slug,
    name: partner.name,
    saved,
    width: meta?.width ?? 0,
    height: meta?.height ?? 0,
    source: usedUrl.includes('favicons') ? 'favicon' : usedUrl.includes('clearbit') ? 'clearbit' : usedUrl.includes('wikimedia') ? 'wikimedia' : 'other',
  });
}

for (const r of results) {
  console.log(`${r.saved ? 'OK  ' : 'MISS'} | ${r.slug.padEnd(22)} | ${String(r.width).padStart(3)}x${String(r.height).padEnd(3)} | ${r.source}`);
}
const okCount = results.filter((r) => r.saved).length;
console.log(`\nFetched ${okCount}/${PARTNERS.length} logos.`);
