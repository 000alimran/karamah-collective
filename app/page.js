import Link from 'next/link';
import PatternField from '@/components/PatternField';
import NeedChooser from '@/components/NeedChooser';
import Journey from '@/components/Journey';
import ValueTiles from '@/components/ValueTiles';
import Counter from '@/components/Counter';
import Reveal from '@/components/Reveal';
import Arrow from '@/components/Arrow';
import SmartLink from '@/components/SmartLink';
import { programList, programs } from '@/lib/content';

const KEYWORDS = ['Dignity', 'Compassion', 'Faith', 'Integrity', 'Respect', 'Community', 'Belonging', 'Clarity', 'Guidance', 'Support'];

export default function Home() {
  const j = programs.janazah;
  return (
    <>
      <section className="hero dark">
        <PatternField />
        <div className="container hero-grid">
          <Reveal>
            <img className="hero-arabic" src="/brand/logo-ar-ivory.png" alt="كرامة, Karamah Collective" width="150" height="57" />
            <p className="eyebrow">Community support for Muslims in Finland</p>
            <h1>
              Dignity at <span className="soft">every step.</span>
            </h1>
            <p className="hero-sub">
              Clear information, practical guidance and compassionate connections, for everyday questions and life’s most important moments.
            </p>
            <div className="btn-row">
              <SmartLink href="#programs">Explore programs</SmartLink>
              <SmartLink href="/about" className="btn btn-ghost" arrow={false}>Who we are</SmartLink>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <NeedChooser />
          </Reveal>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {KEYWORDS.map((w) => (
                <span key={w + k}>{w}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container meaning-grid">
          <Reveal className="meaning-card">
            <img src="/brand/logo-ar-teal.png" alt="كرامة" width="320" height="121" />
            <div className="definition">
              <b>Karamah</b> <span className="muted">(كرامة), noun</span>
              <br />
              Dignity, honour, nobility. The respect every person is owed simply for being human.
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">The meaning behind our name</p>
            <p className="verse">“And We have certainly honoured the children of Adam.”</p>
            <p className="verse-ref">Qur’an 17:70</p>
            <p className="lead" style={{ marginTop: 24 }}>
              Dignity is not only what we offer. It is how we offer it. Karamah turns care into useful action: knowledge people can understand, support they can reach, and a community they can belong to.
            </p>
            <Link className="text-link" href="/about">Read our story</Link>
          </Reveal>
        </div>
      </section>

      <section className="section dark journey" aria-labelledby="journey-title">
        <div className="container">
          <div className="journey-head">
            <p className="eyebrow">Dignity at every step</p>
            <h2 id="journey-title">Support for the moments that shape a life.</h2>
            <p className="lead">From finding a place to pray to saying a final farewell, each of our programs answers a real need in Finland’s Muslim communities.</p>
          </div>
          <Journey />
        </div>
      </section>

      <section className="section" id="programs" aria-labelledby="programs-title">
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 44 }}>
            <p className="eyebrow">Programs</p>
            <h2 id="programs-title">One collective. Four ways we help.</h2>
          </Reveal>
          <div className="grid-2">
            {programList.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link href={`/programs/${p.slug}`} className={`card program-card${p.slug === 'janazah' ? ' featured' : ''}`}>
                  <span className="badge">{p.kicker}</span>
                  <h3 style={{ fontSize: '2rem' }}>{p.name}</h3>
                  <p>{p.lead}</p>
                  <span className="more">Learn more <Arrow /></span>
                  <img className="kaaf" src={p.slug === 'janazah' ? '/brand/kaaf-ivory.png' : '/brand/kaaf-teal.png'} alt="" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="values-title">
        <div className="container">
          <Reveal style={{ maxWidth: 720, marginBottom: 44 }}>
            <p className="eyebrow">What guides us</p>
            <h2 id="values-title">Values that shape every decision.</h2>
          </Reveal>
          <ValueTiles />
        </div>
      </section>

      <section className="section indigo" aria-labelledby="need-title">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Why the Janazah Initiative exists</p>
            <h2 id="need-title">Every family deserves a dignified farewell.</h2>
            <p className="lead">{j.statsNote}</p>
            <div className="btn-row" style={{ marginTop: 26 }}>
              <SmartLink href="/programs/janazah">About the initiative</SmartLink>
              <SmartLink href="/contact?topic=janazah" className="btn btn-ghost">Request support</SmartLink>
            </div>
          </Reveal>
          <div className="grid-2">
            {j.stats.map((s) => (
              <Reveal key={s.label} className="card">
                <div className="stat"><Counter value={s.value} suffix={s.suffix} /></div>
                <p>{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta-band dark">
            <PatternField />
            <p className="eyebrow">Get involved</p>
            <h2 style={{ maxWidth: '18ch' }}>Your time and skills can carry someone through.</h2>
            <p className="lead">Volunteer, partner with us or support our work. Every initiative here is built by the community, for the community.</p>
            <div className="btn-row" style={{ marginTop: 26 }}>
              <SmartLink href="/get-involved">Ways to help</SmartLink>
              <SmartLink href="/contact?topic=volunteer" className="btn btn-ghost">Volunteer</SmartLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
