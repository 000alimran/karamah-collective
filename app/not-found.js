import SmartLink from '@/components/SmartLink';

export default function NotFound() {
  return (
    <section className="page-hero dark" style={{ minHeight: '70vh' }}>
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1>This step does not lead anywhere.</h1>
        <p className="lead" style={{ marginBottom: 28 }}>The page may have moved. Let’s get you back on the path.</p>
        <SmartLink href="/">Back to home</SmartLink>
      </div>
    </section>
  );
}
