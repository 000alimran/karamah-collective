import Link from 'next/link';
import ArchHero from '@/components/ArchHero';
import NeedChooser from '@/components/NeedChooser';
import PrayerNow from '@/components/PrayerNow';
import DayJourney from '@/components/DayJourney';
import ProgramsRail from '@/components/ProgramsRail';
import DotsStory from '@/components/DotsStory';
import ValueTiles from '@/components/ValueTiles';
import Reveal from '@/components/Reveal';
import SplitReveal from '@/components/SplitReveal';
import Magnetic from '@/components/Magnetic';
import SmartLink from '@/components/SmartLink';
import { ArchFrame, ArchRow, Ar } from '@/components/Arch';
import { photos } from '@/lib/content';

const KEYWORDS = ['Dignity', 'Compassion', 'Faith', 'Integrity', 'Respect', 'Community', 'Belonging', 'Clarity', 'Guidance', 'Support'];

export default function Home() {
  return (
    <>
      <ArchHero />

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
          <div className="chooser-head">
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

      <PrayerNow />

      <DayJourney />

      <section className="section meaning" aria-labelledby="meaning-title">
        <div className="container meaning-grid">
          <Reveal className="meaning-arch">
            <ArchFrame photo={photos.prayer} sizes={800} />
            <div className="meaning-caption">
              <img src="/brand/logo-ar-ivory.png" alt="كرامة" width="260" height="98" />
              <span><b>Karamah</b> (كرامة), noun. Dignity, honour, nobility.</span>
            </div>
          </Reveal>
          <div>
            <Reveal><p className="eyebrow" id="meaning-title">The meaning behind our name</p></Reveal>
            <Reveal><Ar className="verse-ar">وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ</Ar></Reveal>
            <SplitReveal as="p" className="verse" lines={['“And We have certainly', <>honoured the <em>children of Adam</em><span className="pn">.</span>”</>]} />
            <Reveal delay={0.2}>
              <p className="verse-ref">Qur’an 17:70</p>
              <p className="lead" style={{ marginTop: 22 }}>
                Dignity is not only what we offer. It is how we offer it. Karamah turns care into useful action: knowledge people can understand, support they can reach, and a community they can belong to.
              </p>
              <p className="muted" style={{ marginTop: 18 }}>Muslims have been part of Helsinki since Tatar merchants arrived in the 1860s. The first Islamic congregation in Finland was founded here in 1925.</p>
              <Link className="text-link" href="/about">Read our story</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <ProgramsRail />

      <DotsStory />

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="values-head">
            <Reveal><p className="eyebrow">What guides us</p></Reveal>
            <SplitReveal as="h2" lines={['Four words we', <>try to <em>live</em> by<span className="pn">.</span></>]} />
          </div>
          <ValueTiles />
        </div>
      </section>

      <ArchRow count={40} />

      <section className="section">
        <div className="container">
          <Reveal className="cta-band dark">
            <img className="kaaf-bg" src="/brand/kaaf-ivory.png" alt="" aria-hidden="true" />
            <p className="eyebrow">Get involved</p>
            <SplitReveal as="h2" lines={['Your time and skills', <>can carry <em>someone</em> through<span className="pn">.</span></>]} />
            <p className="lead">Volunteer, partner with us or support our work. Every initiative here is built by the community, for the community.</p>
            <div className="btn-row" style={{ marginTop: 30 }}>
              <Magnetic><SmartLink href="/get-involved" className="btn btn-light">Ways to help</SmartLink></Magnetic>
              <Magnetic><SmartLink href="/contact?topic=volunteer" className="btn btn-ghost">Volunteer</SmartLink></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
