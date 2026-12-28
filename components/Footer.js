import Link from 'next/link';
import { nav, site } from '@/lib/content';
import { photos } from '@/lib/content';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer dark">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-tagline">Dignity at <em>every</em> step<span className="pn">.</span></p>
            <p className="muted" style={{ maxWidth: '40ch' }}>
              Community-powered support for Muslims in Finland. Clear information, practical guidance and compassionate connections.
            </p>
            <div className="btn-row" style={{ marginTop: 22 }}>
              <Link className="btn" href="/contact">Get in touch</Link>
            </div>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><Link href="/contact">Contact form</Link></li>
              <li><a href={site.manarahUrl} target="_blank" rel="noopener noreferrer">Manarah map</a></li>
              {site.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
            <h4 style={{ marginTop: 26 }}>Based in</h4>
            <p className="muted" style={{ margin: 0 }}>{site.location}</p>
          </div>
        </div>
        <img className="footer-mark" src="/brand/logo-ar-ivory.png" alt="" aria-hidden="true" />
        <div className="footer-bottom">
          <span>
            © {year} {site.legalName} · Business ID {site.businessId} · {site.address}
          </span>
          <span>
            We share community information and connections, not legal services. <Link href="/privacy">Privacy</Link>
          </span>
        </div>
        <p className="footer-credits">
          Placeholder photos from Unsplash, free under the Unsplash License: {Object.values(photos).map((x) => x.credit).join(', ')}. They will be replaced with Karamah’s own photos.
        </p>
      </div>
    </footer>
  );
}
