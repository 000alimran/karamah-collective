import tidy from '@/components/Tidy';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import SmartLink from '@/components/SmartLink';
import Counter from '@/components/Counter';
import MapDemo from '@/components/MapDemo';
import SplitReveal from '@/components/SplitReveal';
import { ArchFrame, ArchRow, Ar } from '@/components/Arch';
import { photos, programs } from '@/lib/content';

export function generateStaticParams() {
  return Object.keys(programs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = programs[slug];
  return p ? { title: p.name, description: p.lead } : {};
}

function Ctas({ items }) {
  return (
    <div className="btn-row">
      {items.map((c) => (
        <SmartLink key={c.label} href={c.href} external={c.external} className={c.primary ? 'btn' : 'btn btn-ghost'}>
          {c.label}
        </SmartLink>
      ))}
    </div>
  );
}

function Janazah({ p }) {
  return (
    <>
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Our vision</p>
            <h2>{tidy(p.vision)}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Our mission</p>
            <ul className="check-list">
              {p.mission.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section dark" style={{ background: 'linear-gradient(180deg, var(--indigo), var(--ink))' }}>
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 40 }}>
            <p className="eyebrow">The context in Finland</p>
            <h2>Why this work matters now<span className="pn">.</span></h2>
          </Reveal>
          <div className="grid-2" style={{ marginBottom: 28 }}>
            {p.stats.map((s) => (
              <Reveal key={s.label} className="card">
                <div className="stat"><Counter value={s.value} suffix={s.suffix} /></div>
                <p>{s.label}</p>
                <p className="stat-source">Source: {s.source}</p>
              </Reveal>
            ))}
          </div>
          <p className="lead">{p.statsNote}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 40 }}>
            <p className="eyebrow">What families face</p>
            <h2>The challenges we are working on<span className="pn">.</span></h2>
          </Reveal>
          <div className="grid-3">
            {p.challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 40 }}>
            <p className="eyebrow">What we are building</p>
            <h2>Support, step by step<span className="pn">.</span></h2>
          </Reveal>
          <div className="grid-4">
            {p.building.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="card">
                <span className="badge">In development</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="grid-2" style={{ marginTop: 56 }}>
            <Reveal className="card">
              <h3>Now</h3>
              <ul className="check-list">{p.goals.now.map((g) => <li key={g}>{g}</li>)}</ul>
            </Reveal>
            <Reveal className="card" delay={0.08}>
              <h3>Next</h3>
              <ul className="check-list">{p.goals.later.map((g) => <li key={g}>{g}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Features({ p }) {
  return (
    <section className="section">
      <div className="container">
        <div className="grid-4">
          {p.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className="card">
              <span className="badge">0{i + 1}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function ProgramPage({ params }) {
  const { slug } = await params;
  const p = programs[slug];
  if (!p) notFound();

  return (
    <>
      <section className={`page-hero${p.calm ? ' calm' : ''}`}>
        <div className="container page-hero-grid">
          <div>
            <Reveal><p className="eyebrow">{p.kicker}</p></Reveal>
            <SplitReveal as="h1" immediate delay={0.1} lines={[p.name]} />
            <Reveal delay={0.3}>
              <p className="lead" style={{ marginBottom: 32 }}>{p.lead}</p>
              <Ctas items={p.ctas} />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="hero-arch">
            <ArchFrame photo={photos[p.photo]} priority sizes={900} />
            <Ar className="hero-arch-ar">{p.ar}</Ar>
          </Reveal>
        </div>
      </section>

      <ArchRow count={40} />

      {slug === 'janazah' && <Janazah p={p} />}

      {slug === 'manarah' && (
        <>
          <section className="section">
            <div className="container split" style={{ alignItems: 'center' }}>
              <Reveal>
                <p className="eyebrow">Try it</p>
                <h2>Find what you need, near you<span className="pn">.</span></h2>
                <p className="lead">Tap a filter to see how Manarah narrows the map down. The live map has real places, prayer times and directions.</p>
              </Reveal>
              <Reveal delay={0.1}><MapDemo /></Reveal>
            </div>
          </section>
          <Features p={p} />
        </>
      )}

      {slug === 'fajr-journal-club' && (
        <>
          <section className="section dawn-band">
            <div className="container" style={{ maxWidth: 820, textAlign: 'center' }}>
              <Reveal>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Fajr means dawn</p>
                <h2>A quiet start, a steady habit<span className="pn">.</span></h2>
                <p className="lead" style={{ marginInline: 'auto' }}>Like the dawn prayer, the club is about small, steady beginnings. A few pages, a shared reflection, and a circle of sisters who keep each other going.</p>
              </Reveal>
            </div>
          </section>
          <Features p={p} />
        </>
      )}

      {slug === 'neurodiverse-muslims' && (
        <>
          <Features p={p} />
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="container">
              <Reveal className="card" style={{ display: 'grid', gap: 12 }}>
                <span className="badge">Built in</span>
                <h3>Calm mode, on every page</h3>
                <p>Use the Calm mode switch at the top of the site to stop all movement. It remembers your choice on this device.</p>
              </Reveal>
            </div>
          </section>
        </>
      )}

      {p.note && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <p className="note">{p.note}</p>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta-band dark">
            <img className="kaaf-bg" src="/brand/kaaf-ivory.png" alt="" aria-hidden="true" />
            <h2 style={{ maxWidth: '20ch' }}>{p.calm ? <>We are here when you need us<span className="pn">.</span></> : <>Ready to take the next step<span className="pn">?</span></>}</h2>
            <p className="lead" style={{ marginBottom: 26 }}>
              {p.calm ? 'Reach out in your own words. We will listen first and help you understand your options.' : 'Get in touch and we will point you to the right people.'}
            </p>
            <Ctas items={p.ctas} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
