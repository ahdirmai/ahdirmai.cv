// Global motion: zoom-to-selection page transition, loader counter, button fill treatment.
// Runs once on the client, before the first page initializes.
import { gsap } from 'gsap';
import { ease, isTouch, onScroll, onPage, prefersReducedMotion, setLoaderExit, setLoaderFormat, setTransition } from '@/engine';

// Zoom to selection: the curtain irises open from wherever the visitor clicked.
let point = { x: 0, y: 0 };

export function setupMotion() {
  setLoaderFormat((p) => String(Math.round(p)).padStart(3, '0'));
  // A fast handoff: the counter lifts and the sheet wipes in well under a second.
  setLoaderExit((root: HTMLElement) => gsap.timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.4, ease: ease.inOut, stagger: 0.04 })
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: ease.inOut }, '-=0.2'));
  // Idle breath: the hero seal keeps a slow, small pulse so the sheet never freezes.
  onPage(() => {
    if (prefersReducedMotion()) return;
    const seal = document.querySelector('.hero .seal');
    if (!seal) return;
    const t = gsap.to(seal, { scale: 1.04, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.2 });
    return () => { t.kill(); };
  });
  addEventListener('pointerdown', (e) => { point = { x: e.clientX, y: e.clientY }; });

  // The header steps aside while scrolling down and returns on scroll up, so fixed UI
  // never collides with content passing under it.
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 160 && y > last);
    last = y;
  });

  // The hanko seal stamps in: it settles onto the paper once, like a carved seal pressed
  // by hand. Hero seals join the page intro; the rest stamp when they reach the eye.
  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    // The highlighter sweeps under the hero name once, like a marker pass.
    const hl = document.querySelector('.hero .hl');
    if (hl) intro.add(() => {
      gsap.from(hl, { scaleX: 0, transformOrigin: 'left center', duration: 0.9, ease: ease.soft });
    }, 0.7);
    // Body highlights sweep in as they reach the eye, same marker pass.
    document.querySelectorAll<HTMLElement>('.prose .hl').forEach((el) => {
      gsap.from(el, {
        scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: ease.soft,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
    // Case-study figures breathe: a slow zoom inside their clipped frame, once each.
    document.querySelectorAll<HTMLElement>('.prose-fig img').forEach((img) => {
      gsap.from(img, {
        scale: 1.08, duration: 1.6, ease: ease.soft,
        scrollTrigger: { trigger: img, start: 'top 88%', once: true },
      });
    });
    document.querySelectorAll<HTMLElement>('[data-seal]').forEach((el) => {
      const vars: gsap.TweenVars = { scale: 1.8, autoAlpha: 0, rotate: -14, duration: 0.8, ease: ease.soft };
      if (el.hasAttribute('data-intro')) {
        const t = gsap.from(el, vars);
        intro.add(() => t.play(), 0.45);
      } else {
        gsap.from(el, { ...vars, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      }
    });
  });

  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .set(c.querySelector('.curtain__panel'), { yPercent: 0 })
      .fromTo(c.querySelector('.curtain__panel'),
        { clipPath: `circle(0% at ${point.x || innerWidth / 2}px ${point.y || innerHeight / 2}px)` },
        { clipPath: `circle(150% at ${point.x || innerWidth / 2}px ${point.y || innerHeight / 2}px)`, duration: 0.9, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { clipPath: 'circle(0% at 50% 50%)', duration: 0.9, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  // Primary CTA: ink floods from the pointer's side, label keeps its place.
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return; // CSS :active and reduced-motion rules cover those
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.btn__fill');
      if (!fill) return;
      const from = (e: PointerEvent) => { const r = btn.getBoundingClientRect(); return `${e.clientX - r.left}px ${e.clientY - r.top}px`; };
      let closed = true;
      const open = (at: string) => {
        if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
        closed = false;
        btn.classList.add('is-filled');
        gsap.to(fill, { clipPath: `circle(150% at ${at})`, duration: 0.6, ease: ease.soft, overwrite: true });
      };
      const close = (at: string) => {
        btn.classList.remove('is-filled');
        gsap.to(fill, { clipPath: `circle(0% at ${at})`, duration: 0.5, ease: ease.soft, overwrite: true, onComplete: () => { closed = true; } });
      };
      const enter = (e: PointerEvent) => open(from(e));
      const leave = (e: PointerEvent) => close(from(e));
      const focus = () => btn.matches(':focus-visible') && open('50% 50%');
      const blur = () => close('50% 50%');
      btn.addEventListener('pointerenter', enter); btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus); btn.addEventListener('blur', blur);
      off.push(() => {
        btn.removeEventListener('pointerenter', enter); btn.removeEventListener('pointerleave', leave);
        btn.removeEventListener('focus', focus); btn.removeEventListener('blur', blur);
      });
    });
    return () => off.forEach((f) => f());
  });
}
