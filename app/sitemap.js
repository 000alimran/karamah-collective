import { programs } from '@/lib/content';

export default function sitemap() {
  const base = 'https://karamahcollective.com';
  const paths = ['', '/about', '/get-involved', '/contact', '/privacy', ...Object.keys(programs).map((s) => `/programs/${s}`)];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
