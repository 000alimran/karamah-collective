import PatternField from '@/components/PatternField';
import Reveal from '@/components/Reveal';
import ValueTiles from '@/components/ValueTiles';
import SmartLink from '@/components/SmartLink';
import { focusAreas, principles, site } from '@/lib/content';

export const metadata = { title: 'About', description: 'Who we are and what guides Karamah Collective.' };

export default function About() {
  return (
    <>
      <section className="page-hero dark">
        <PatternField />
        <div className="container">
          <Reveal>
            <p className="eyebrow">About Karamah Collective</p>
            <h1>Knowledge, support and tools, offered with dignity.</h1>
            <p className="lead">
              {site.legalName} is a community association in Finland. We help Muslims find clear information, practical guidance and the right connections, so key life events come with fewer barriers.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Our core idea</p>
            <h2>Dignity becomes meaningful when it turns into useful action.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              We imagine a future where Muslim communities can reach thoughtful, lasting and culturally grounded solutions, for everyday needs and exceptional ones. Our ambition is wide, but our care is local: everything we build should feel relevant to the people it serves.
            </p>
            <p className="lead">We want people to leave every interaction informed, empowered and connected.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal style={{ marginBottom: 40 }}>
            <p className="eyebrow">Our values</p>
            <h2>What we stand for.</h2>
          </Reveal>
          <ValueTiles />
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 40 }}>
            <p className="eyebrow">Where we focus</p>
            <h2>Four areas of work.</h2>
          </Reveal>
          <div className="grid-4">
            {focusAreas.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06} className="card">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2>Our working principles.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="check-list" style={{ fontSize: '1.2rem' }}>
              {principles.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="card" style={{ textAlign: 'center', padding: 'clamp(32px, 6vw, 64px)' }}>
            <p className="eyebrow" style={{ justifyContent: 'center' }}>Our team</p>
            <h2>The people behind Karamah.</h2>
            <p className="lead" style={{ marginInline: 'auto' }}>Team profiles are coming soon.</p>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <SmartLink href="/get-involved">Join us</SmartLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
