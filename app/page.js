import Link from 'next/link';
import ParticleLogo from '@/components/ParticleLogo';
import NeedChooser from '@/components/NeedChooser';
import DayJourney from '@/components/DayJourney';
import ProgramsRail from '@/components/ProgramsRail';
import ValueTiles from '@/components/ValueTiles';
import Counter from '@/components/Counter';
import Reveal from '@/components/Reveal';
import SplitReveal from '@/components/SplitReveal';
import Magnetic from '@/components/Magnetic';
import SmartLink from '@/components/SmartLink';
import { programs } from '@/lib/content';

const KEYWORDS = ['Dignity', 'Compassion', 'Faith', 'Integrity', 'Respect', 'Community', 'Belonging', 'Clarity', 'Guidance', 'Support'];

export default function Home() {
  const j = programs.janazah;
  return (
    <>
      <section className="hero">
        <ParticleLogo />
        <div className="container hero-inner">
          <div>
            <Reveal delay={0.2}>
              <p className="eyebrow">Community support for Muslims in Finland</p>
            </Reveal>
            <SplitReveal as="h1" immediate delay={0.3} lines={['Dignity at', <><em>every</em> step.</>]} />
            <Reveal delay={0.7}>
              <p className="hero-sub">Clear information, practical guidance and compassionate connections, for everyday questions and life’s most important moments.</p>
              <div className="btn-row">
                <Magnetic><SmartLink href="#need">Find the help you need</SmartLink></Magnetic>
                <Magnetic><SmartLink href="/about" className="btn btn-ghost" arrow={false}>Who we are</SmartLink></Magnetic>
              </div>
            </Reveal>
          </div>
          <Reveal delay={1.1} className="hero-hint">
            <p style={{ margin: 0 }}>كرامة means dignity. Move your cursor through the name.</p>
          </Reveal>
        </div>
        <div className="container hero-meta">
          <span className="scroll-cue"><i aria-hidden="true" /> Scroll</span>
          <span>Helsinki, Finland</span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k} style={{ display: 'inline-flex' }}>
              {KEYWORDS.map((w) => <span className="marquee-item" key={w + k}>{w}</span>)}
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="need" aria-labelledby="need-title">
        <div className="container chooser-wrap">
          <div style={{ position: 'sticky', top: 120 }}>
            <Reveal><p className="eyebrow">Start here</p></Reveal>
            <SplitReveal as="h2" lines={['What do you', <><em>need</em> today?</>]} />
            <Reveal delay={0.15}>
              <p className="lead" id="need-title">Choose one. We will show you the next step, in plain words.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <NeedChooser />
          </Reveal>
        </div>
      </section>

      <DayJourney />

      <section className="section" aria-labelledby="meaning-title">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal className="card" style={{ padding: 'clamp(32px,5vw,60px)', background: 'linear-gradient(150deg, var(--white), var(--paper-2))' }}>
            <img src="/brand/logo-ar-teal.png" alt="كرامة" width="360" height="136" style={{ width: 'min(360px, 85%)', margin: '0 auto 32px' }} />
            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 20 }}>
              <b style={{ fontFamily: 'var(--font-display)' }}>Karamah</b> <span className="muted">(كرامة), noun</span>
              <br />
              Dignity, honour, nobility. The respect every person is owed simply for being human.
            </div>
          </Reveal>
          <div>
            <Reveal><p className="eyebrow" id="meaning-title">The meaning behind our name</p></Reveal>
            <SplitReveal
              as="p"
              className="verse"
              lines={['“And We have certainly', <>honoured the <em>children of Adam</em>.”</>]}
            />
            <Reveal delay={0.2}>
              <p style={{ color: 'var(--cyan)', fontWeight: 600 }}>Qur’an 17:70</p>
              <p className="lead" style={{ marginTop: 22 }}>
                Dignity is not only what we offer. It is how we offer it. Karamah turns care into useful action: knowledge people can understand, support they can reach, and a community they can belong to.
              </p>
              <Link className="text-link" href="/about">Read our story</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <ProgramsRail />

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div style={{ maxWidth: 760, marginBottom: 48 }}>
            <Reveal><p className="eyebrow">What guides us</p></Reveal>
            <SplitReveal as="h2" lines={['Values that shape', <><em>every</em> decision.</>]} />
          </div>
          <ValueTiles />
        </div>
      </section>

      <section className="section dark" style={{ background: 'linear-gradient(180deg, var(--indigo), var(--ink))' }}>
        <div className="container split" style={{ alignItems: 'center' }}>
          <div>
            <Reveal><p className="eyebrow">Why the Janazah Initiative exists</p></Reveal>
            <SplitReveal as="h2" lines={['Every family deserves', <>a <em>dignified</em> farewell.</>]} />
            <Reveal delay={0.15}>
              <p className="lead">{j.statsNote}</p>
              <div className="btn-row" style={{ marginTop: 28 }}>
                <SmartLink href="/programs/janazah">About the initiative</SmartLink>
                <SmartLink href="/contact?topic=janazah" className="btn btn-ghost">Request support</SmartLink>
              </div>
            </Reveal>
          </div>
          <div className="grid-2">
            {j.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="card">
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
            <img className="kaaf-bg" src="/brand/kaaf-ivory.png" alt="" aria-hidden="true" />
            <p className="eyebrow">Get involved</p>
            <SplitReveal as="h2" lines={['Your time and skills', <>can carry <em>someone</em> through.</>]} />
            <p className="lead">Volunteer, partner with us or support our work. Every initiative here is built by the community, for the community.</p>
            <div className="btn-row" style={{ marginTop: 30 }}>
              <Magnetic><SmartLink href="/get-involved">Ways to help</SmartLink></Magnetic>
              <Magnetic><SmartLink href="/contact?topic=volunteer" className="btn btn-ghost">Volunteer</SmartLink></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
