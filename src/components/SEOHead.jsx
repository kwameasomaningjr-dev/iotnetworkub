import { useEffect } from 'react';
import { SITE_INFO } from '../data/siteData';

/**
 * Lightweight document head manager for per-route SEO, Open Graph, and Twitter tags.
 */
export default function SEOHead({
  title,
  description,
  path = '/',
  ogImage = '/assets/og-share.webp',
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_INFO.name}`
      : `${SITE_INFO.name} — African IoT Ecosystem, STEM Education & Hardware Incubation`;
    const metaDesc =
      description ||
      'Impact-driven African tech hub exploring IoT, AI, Robotics, 5G, Blockchain, and VR/AR to empower young Africans.';
    const fullUrl = `${SITE_INFO.domain}${path}`;
    const fullImage = ogImage.startsWith('http') ? ogImage : `${SITE_INFO.domain}${ogImage}`;

    document.title = fullTitle;

    const setMeta = (attr, key, value) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    setMeta('name', 'description', metaDesc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', metaDesc);
    setMeta('property', 'og:url', fullUrl);
    setMeta('property', 'og:image', fullImage);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', metaDesc);
    setMeta('name', 'twitter:image', fullImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);
  }, [title, description, path, ogImage]);

  return null;
}
