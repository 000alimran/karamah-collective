import { site } from '@/lib/content';

export const metadata = { title: 'Privacy', description: 'How Karamah Collective handles personal data.' };

export default function Privacy() {
  return (
    <>
      <section className="page-hero dark">
        <div className="container">
          <p className="eyebrow">Privacy</p>
          <h1>Privacy policy</h1>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <p className="note">Placeholder for the preview. The final privacy policy text from {site.legalName} will be placed here before launch.</p>
          <p className="lead" style={{ marginTop: 24 }}>
            Controller: {site.legalName}, Business ID {site.businessId}, {site.address}.
          </p>
        </div>
      </section>
    </>
  );
}
