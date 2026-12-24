export const metadata = {
  title: 'Thanks! — Alexander Guevara',
  robots: { index: false },
};

export default function Thanks() {
  return (
    <main className="wrap thanks">
      <span className="badge"><span className="dot" aria-hidden="true" />Message sent</span>
      <h1>Thanks for reaching out!</h1>
      <p className="lede">I read every message myself and usually reply within a day. Talk soon.</p>
      <p className="signature" aria-hidden="true">— Alex</p>
      <a href="/" className="btn btn-outline">Back to the site</a>
    </main>
  );
}
