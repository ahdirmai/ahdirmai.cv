import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="missing shell">
      <p>404</p>
      <h1>Halaman tidak ditemukan<span>.</span></h1>
      <Link className="button" href="/id/#work">Lihat proyek</Link>
    </section>
  );
}
