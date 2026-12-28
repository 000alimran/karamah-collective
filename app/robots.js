export default function robots() {
  const live = process.env.NEXT_PUBLIC_SITE_LIVE === 'true';
  return live
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://karamahcollective.com/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } };
}
