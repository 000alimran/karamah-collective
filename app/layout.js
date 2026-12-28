import { Noto_Kufi_Arabic, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import CalmProvider from '@/components/CalmProvider';
import SoundProvider from '@/components/SoundProvider';
import SmoothScroll from '@/components/SmoothScroll';
import Cursor from '@/components/Cursor';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/content';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const arabic = Noto_Kufi_Arabic({ subsets: ['arabic'], weight: ['400', '600', '800'], variable: '--font-arabic', display: 'swap' });
const body = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });

// Preview build: keep it out of search engines until launch on the real domain.
const IS_PREVIEW = process.env.NEXT_PUBLIC_SITE_LIVE !== 'true';

export const metadata = {
  metadataBase: new URL('https://karamahcollective.com'),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: 'website', siteName: site.name },
  robots: IS_PREVIEW ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport = { themeColor: '#F9F8F2' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${arabic.variable}`} data-calm="false">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <CalmProvider>
          <SoundProvider>
            <SmoothScroll />
            <Cursor />
            {IS_PREVIEW && <div className="preview-ribbon">Preview of the new Karamah Collective website</div>}
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </SoundProvider>
        </CalmProvider>
      </body>
    </html>
  );
}
