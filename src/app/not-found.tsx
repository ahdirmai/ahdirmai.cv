import Link from 'next/link';
export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return (
    <section className="missing shell">
      <p>404</p>
      <h1>
        Page not found<span>.</span>
      </h1>
      <Link className="button" href="/#work">
        Explore the work
      </Link>
    </section>
  );
}
