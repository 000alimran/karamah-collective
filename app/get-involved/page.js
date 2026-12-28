import PatternField from '@/components/PatternField';
import Reveal from '@/components/Reveal';
import SmartLink from '@/components/SmartLink';

export const metadata = { title: 'Get involved', description: 'Volunteer, partner with or support Karamah Collective.' };

const WAYS = [
  { title: 'Volunteer', text: 'Give your time and skills. From Janazah support to events, there is a role that fits your week.', href: '/contact?topic=volunteer', cta: 'Volunteer with us' },
  { title: 'Partner with us', text: 'Mosques, organisations, universities and municipalities: let’s build better services together.', href: '/contact?topic=partner', cta: 'Start a partnership' },
  { title: 'Support our work', text: 'Help us fund information, facilities and programs that serve families across Finland.', href: '/contact?topic=donate', cta: 'Ask about donating' },
  { title: 'Add to Manarah', text: 'Know a mosque, prayer space or halal place? Help the whole community find it.', href: '/contact?topic=manarah', cta: 'Suggest a place' },
];

export default function GetInvolved() {
  return (
    <>
      <section className="page-hero dark">
        <PatternField />
        <div className="container">
          <Reveal>
            <p className="eyebrow">Get involved</p>
            <h1>Built by the community, for the community.</h1>
            <p className="lead">Every initiative at Karamah grows because people choose to give something. Here is how you can be part of it.</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container grid-2">
          {WAYS.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 260 }}>
              <span className="badge">0{i + 1}</span>
              <h3 style={{ fontSize: '1.9rem' }}>{w.title}</h3>
              <p>{w.text}</p>
              <div style={{ marginTop: 'auto' }}>
                <SmartLink href={w.href}>{w.cta}</SmartLink>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
