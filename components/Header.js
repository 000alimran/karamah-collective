'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { nav } from '@/lib/content';
import { useCalm } from './CalmProvider';
import { useSound } from './SoundProvider';
import { IconMoon, IconSound } from './Icons';

function CalmToggle() {
  const { calm, setCalm } = useCalm();
  return (
    <button type="button" className="pill-toggle" aria-pressed={calm} onClick={() => setCalm(!calm)} title="Calm mode stops all movement on this site">
      <IconMoon />
      <span className="label">Calm</span>
    </button>
  );
}

function SoundToggle() {
  const { enabled, silentPage, toggle } = useSound();
  return (
    <button
      type="button"
      className="pill-toggle"
      aria-pressed={enabled && !silentPage}
      onClick={toggle}
      disabled={silentPage}
      title={silentPage ? 'Sound stays off on this page out of respect' : 'Nature sounds and a soft hum, no instruments'}
      style={silentPage ? { opacity: 0.5, cursor: 'default' } : undefined}
    >
      {enabled && !silentPage ? (
        <span className="sound-bars" aria-hidden="true"><i /><i /><i /></span>
      ) : (
        <IconSound on={false} />
      )}
      <span className="label">Sound</span>
    </button>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Over the dark arch hero on the home page, the header switches to its light-on-dark look.
      setOnDark(window.location.pathname === '/' && window.scrollY < window.innerHeight * 2.05);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${onDark ? ' on-dark' : ''}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Karamah Collective, home">
          <img className="logo-dark" src="/brand/logo-en-teal.png" alt="Karamah" width="150" height="22" />
          <img className="logo-light" src="/brand/logo-en-ivory.png" alt="" aria-hidden="true" width="150" height="22" />
        </Link>
        <nav aria-label="Main">
          <ul className="nav-links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <SoundToggle />
          <CalmToggle />
          <Link href="/contact" className="btn header-cta">Contact</Link>
          <button type="button" className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 8h16M4 16h16" /></svg>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <img src="/brand/logo-en-teal.png" alt="Karamah" style={{ height: 22, width: 'auto' }} />
              <button type="button" className="menu-btn" style={{ display: 'inline-flex' }} aria-label="Close menu" onClick={() => setOpen(false)}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <ul>
              <li><Link href="/">Home</Link></li>
              {nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
