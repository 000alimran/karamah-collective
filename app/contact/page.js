import { Suspense } from 'react';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/content';

export const metadata = { title: 'Contact', description: 'Ask a question, request support or offer your help.' };

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h1>Everyday questions. Thoughtful answers<span className="pn">.</span></h1>
            <p className="lead">Write to us in your own words. We listen first, and we will be honest about how we can help.</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <Reveal>
            <h2 style={{ fontSize: '2rem' }}>Other ways to reach us</h2>
            <p className="muted">Based in {site.location}.</p>
            <ul className="check-list" style={{ marginTop: 20 }}>
              {site.social.map((s) => (
                <li key={s.href}><a className="text-link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
              <li><a className="text-link" href={site.manarahUrl} target="_blank" rel="noopener noreferrer">Manarah map</a></li>
            </ul>
            <p className="note" style={{ marginTop: 28 }}>We share community information and coordination, not legal services or religious rulings. In a medical emergency, call 112.</p>
          </Reveal>
          <Reveal delay={0.1} className="card">
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </>
  );
}
