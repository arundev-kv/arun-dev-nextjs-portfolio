import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container not-found">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old or mistyped. Everything on this site is on the home page.</p>
      <Link className="button button-primary" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
