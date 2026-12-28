import Reveal from '@/components/Reveal';
import ValueTiles from '@/components/ValueTiles';
import SmartLink from '@/components/SmartLink';
import SplitReveal from '@/components/SplitReveal';
import { ArchFrame, ArchRow, Ar } from '@/components/Arch';
import { focusAreas, history, photos, principles, site } from '@/lib/content';

export const metadata = { title: 'About', description: 'Who we are and what guides Karamah Collective.' };

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <Reveal><p className="eyebrow">About Karamah Collective</p></Reveal>
            <SplitReveal as="h1" immediate delay={0.1} lines={['Knowledge, support', 'and tools, offered', <>with <em>dignity</em><span className="pn">.</span></>]} />
            <Reveal delay={0.3}>
              <p className="lead">
                {site.legalName} is a community association in Finland. We help Muslims find clear information, practical guidance and the right connections, so key life events come with fewer barriers.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="hero-arch">
            <ArchFrame photo={photos.prayer} priority sizes={900} />
            <Ar className="hero-arch-ar">كرامة</Ar>
          </Reveal>
        </div>
      </section>

      <ArchRow count={40} />

      <section className="section">
        <div className="container idea">
          <Reveal>
            <p className="eyebrow">Our core idea</p>
            <h2 className="idea-quote">Dignity becomes meaningful when it turns into <em>useful action</em><span className="pn">.</span></h2>
          </Reveal>
          <Reveal delay={0.1} className="idea-text">
            <p className="lead">
              We imagine a future where Muslim communities can reach thoughtful, lasting and culturally grounded solutions, for everyday needs and exceptional ones. Our ambition is wide, but our care is local: everything we build should feel relevant to the people it serves.
            </p>
            <p className="lead">We want people to leave every interaction informed, empowered and connected.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="values-head">
            <Reveal><p className="eyebrow">Our values</p></Reveal>
            <SplitReveal as="h2" lines={[<>What we stand for<span className="pn">.</span></>]} />
          </div>
          <ValueTiles />
        </div>
      </section>

      <section className="section history" aria-labelledby="history-title">
        <div className="container">
          <Reveal style={{ maxWidth: 760, marginBottom: 40 }}>
            <p className="eyebrow">A long story in Finland</p>
            <h2 id="history-title">Muslims have been part of Helsinki for <em>more than a century</em><span className="pn">.</span></h2>
            <p className="lead">Karamah is new. The community it serves is not. Finland’s Tatar Muslims, one of the oldest Muslim communities in the Nordic countries, laid the first foundations.</p>
          </Reveal>
          <ol className="timeline">
            {history.items.map((h, i) => (
              <Reveal as="li" key={h.when} delay={i * 0.08}>
                <span className="tl-arch" aria-hidden="true" />
                <b>{h.when}</b>
                <p>{h.text}</p>
              </Reveal>
            ))}
            <Reveal as="li" delay={0.35} className="tl-now">
              <span className="tl-arch" aria-hidden="true" />
              <b>Today</b>
              <p>More than 28,000 people are registered members of an Islamic community in Finland, and many more are not. Karamah works for all of them.</p>
            </Reveal>
          </ol>
          <p className="stat-source dark-source">Source: <a href={history.sourceUrl} target="_blank" rel="noopener noreferrer">{history.source}</a> Registered members: Statistics Finland, table 11rx, 31 Dec 2025.</p>
        </div>
      </section>

      <section className="section dark focus">
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 48 }}>
            <p className="eyebrow">Where we focus</p>
            <h2>Four areas of work<span className="pn">.</span></h2>
          </Reveal>
          <ol className="focus-list">
            {focusAreas.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06}>
                <span className="focus-n">0{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal><p className="eyebrow">How we work</p></Reveal>
          <ol className="principles">
            {principles.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.08}>
                <span>0{i + 1}</span>
                {p}
              </Reveal>
            ))}
          </ol>
          <Reveal className="btn-row" style={{ marginTop: 48 }}>
            <SmartLink href="/get-involved">Work with us</SmartLink>
            <SmartLink href="/contact" className="btn btn-ghost">Get in touch</SmartLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
