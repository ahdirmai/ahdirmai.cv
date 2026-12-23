import { site } from '@/data/site';

export function Footer() {
  return (
    <footer className="footer shell">
      <h2 className="footer__lead" data-split="lines">Have a problem worth solving?</h2>
      <a className="footer__cta draw-underline" href={`mailto:${site.email}`} style={{ marginTop: 'calc(var(--u) * 1.5)' }}>
        {site.email}
      </a>
      <div className="footer__grid">
        <nav className="footer__links" aria-label="Footer">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" data-no-transition>
              <span className="roll"><span>{s.label}</span><span aria-hidden="true">{s.label}</span></span>
            </a>
          ))}
          <a href="#top" data-no-transition>
            <span className="roll"><span>Back to top</span><span aria-hidden="true">Back to top</span></span>
          </a>
        </nav>
        <p className="footer__colophon">
          Set in Shippori Mincho, Switzer and Azeret Mono. Built with Next.js, GSAP and Lenis.
          &copy; {site.copyrightYear} {site.name}. All frames reserved.
        </p>
      </div>
    </footer>
  );
}
