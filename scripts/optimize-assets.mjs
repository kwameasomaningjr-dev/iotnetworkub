import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('IoT Images');
const OUT_DIR = path.resolve('public/assets');

const ASSET_MAP = [
  // Brand (4)
  { src: 'iotnetworkhub (7).png', out: 'brand/logo-color.webp', quality: 90 },
  { src: 'iotnetworkhub (8).png', out: 'brand/logo-white.webp', quality: 90 },
  { src: 'iotnetworkhub (9).png', out: 'brand/brand-mark.webp', quality: 90 },
  { src: 'iotnetworkhub.png', out: 'brand/world-map-dots.webp', quality: 85 },

  // Hero banners 1920x900 (5)
  { src: 'iotnetworkhub (1).jpg', out: 'hero/hero-home.webp', maxWidth: 1600, quality: 80 },
  { src: 'iotnetworkhub (2).jpg', out: 'hero/hero-about.webp', maxWidth: 1600, quality: 80 },
  { src: 'iotnetworkhub (3).jpg', out: 'hero/hero-initiatives.webp', maxWidth: 1600, quality: 80 },
  { src: 'iotnetworkhub (4).jpg', out: 'hero/hero-events.webp', maxWidth: 1600, quality: 80 },
  { src: 'iotnetworkhub.jpg', out: 'hero/hero-hardware.webp', maxWidth: 1600, quality: 80 },

  // Events & Initiatives 1080x720 (8)
  { src: 'iotnetworkhub (5).jpg', out: 'events/stemaide-classroom.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (6).jpg', out: 'events/iot-meetup-workshop.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (7).jpg', out: 'events/iot-4-her-session.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (12).jpg', out: 'events/gdiw-smart-bucket.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (13).jpg', out: 'events/stemaide-demo-booth.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (15).jpg', out: 'events/gdiw-3d-printer-booth.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (16).jpg', out: 'events/stemaide-kits-table.webp', maxWidth: 1080, quality: 80 },
  { src: 'iotnetworkhub (17).jpg', out: 'events/gdiw-nao-robot-team.webp', maxWidth: 1080, quality: 80 },

  // Community Merch 1080x720 (5)
  { src: 'iotnetworkhub (8).jpg', out: 'merch/merch-tee-white.webp', maxWidth: 900, quality: 80 },
  { src: 'iotnetworkhub (9).jpg', out: 'merch/merch-cap-black-mono.webp', maxWidth: 900, quality: 80 },
  { src: 'iotnetworkhub (10).jpg', out: 'merch/merch-cap-black-africa.webp', maxWidth: 900, quality: 80 },
  { src: 'iotnetworkhub (11).jpg', out: 'merch/merch-tee-royal.webp', maxWidth: 900, quality: 80 },
  { src: 'iotnetworkhub (14).jpg', out: 'merch/merch-cap-white-africa.webp', maxWidth: 900, quality: 80 },

  // Team Portraits 270x270 (16) + Avatars (2) + Loader GIF (1)
  ...Array.from({ length: 16 }, (_, i) => ({
    src: `iotnetworkhub (${18 + i}).jpg`,
    out: `team/member-${String(i + 1).padStart(2, '0')}.webp`,
    quality: 82,
  })),
  { src: 'iotnetworkhub (1).png', out: 'team/avatar-01.webp', quality: 85 },
  { src: 'iotnetworkhub (2).png', out: 'team/avatar-02.webp', quality: 85 },
  { src: 'iotnetworkhub.gif', out: 'team/loader-icon.gif', copyOnly: true },

  // Verified Institutional Partner Logos 190x80 (16)
  { src: 'iotnetworkhub (3).png', out: 'partners/logo-ges.webp', quality: 90 },
  { src: 'iotnetworkhub (43).jpg', out: 'partners/logo-csir.webp', quality: 90 },
  { src: 'iotnetworkhub (44).jpg', out: 'partners/logo-aiti-kace.webp', quality: 90 },
  { src: 'iotnetworkhub (36).jpg', out: 'partners/logo-academic-city.webp', quality: 90 },
  { src: 'iotnetworkhub (37).jpg', out: 'partners/logo-openlabs-niit.webp', quality: 90 },
  { src: 'iotnetworkhub (40).jpg', out: 'partners/logo-nvidia.webp', quality: 90 },
  { src: 'iotnetworkhub (4).png', out: 'partners/logo-arduino.webp', quality: 90 },
  { src: 'iotnetworkhub (41).jpg', out: 'partners/logo-aiag.webp', quality: 90 },
  { src: 'iotnetworkhub (39).jpg', out: 'partners/logo-iipgh.webp', quality: 90 },
  { src: 'iotnetworkhub (5).png', out: 'partners/logo-techaide.webp', quality: 90 },
  { src: 'iotnetworkhub (6).png', out: 'partners/logo-ghana-stem.webp', quality: 90 },
  { src: 'iotnetworkhub (45).jpg', out: 'partners/logo-stemaide.webp', quality: 90 },
  { src: 'iotnetworkhub (38).jpg', out: 'partners/logo-ai-ghana.webp', quality: 90 },
  { src: 'iotnetworkhub (42).jpg', out: 'partners/logo-implementers.webp', quality: 90 },
  { src: 'iotnetworkhub (34).jpg', out: 'partners/logo-pesonet.webp', quality: 90 },
  { src: 'iotnetworkhub (35).jpg', out: 'partners/logo-brich.webp', quality: 90 },
];

let totalSrcBytes = 0;
let totalOutBytes = 0;

for (const item of ASSET_MAP) {
  const srcPath = path.join(SRC_DIR, item.src);
  const outPath = path.join(OUT_DIR, item.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const srcStat = fs.statSync(srcPath);
  totalSrcBytes += srcStat.size;

  if (item.copyOnly) {
    fs.copyFileSync(srcPath, outPath);
  } else {
    let pipeline = sharp(srcPath);
    if (item.maxWidth) {
      pipeline = pipeline.resize({ width: item.maxWidth, withoutEnlargement: true });
    }
    await pipeline.webp({ quality: item.quality ?? 82 }).toFile(outPath);
  }

  const outStat = fs.statSync(outPath);
  totalOutBytes += outStat.size;
}

const pct = (((totalSrcBytes - totalOutBytes) / totalSrcBytes) * 100).toFixed(1);
console.log(
  `Optimized ${ASSET_MAP.length} assets: ${(totalSrcBytes / 1024 / 1024).toFixed(2)} MiB -> ${(
    totalOutBytes /
    1024 /
    1024
  ).toFixed(2)} MiB (${pct}% reduction)`
);
