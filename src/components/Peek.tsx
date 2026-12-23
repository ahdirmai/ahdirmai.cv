'use client';
import { useEffect, useRef } from 'react';
import { projects } from '@/data/site';

// Floating preview card: follows the pointer over a work row and shows that
// project's cover, title and year. Mouse and fine pointers only; the tap path
// is the row itself, and reduced motion keeps the sheet still.
export function Peek() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const peek = ref.current;
    if (!peek) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const box = peek.firstElementChild as HTMLElement;
    let built = '';
    const hide = () => peek.classList.remove('on');

    const place = (x: number, y: number) => {
      peek.style.left = `${Math.max(8, Math.min(x + 24, innerWidth - 336))}px`;
      peek.style.top = `${y + 280 > innerHeight ? Math.max(8, y - 270) : y + 20}px`;
    };
    const show = (row: HTMLElement, x: number, y: number) => {
      const p = projects.find((item) => item.slug === row.dataset.slug);
      if (!p) return;
      if (built !== p.slug) {
        built = p.slug;
        box.innerHTML = `<img src="${p.cover.src}" alt="" /><span><b>${p.title}</b><i>${p.year}</i></span>`;
      }
      place(x, y);
      peek.classList.add('on');
    };

    const rows = Array.from(document.querySelectorAll<HTMLElement>('.work-row'));
    const offs: (() => void)[] = [];
    rows.forEach((row) => {
      const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') show(row, e.clientX, e.clientY); };
      const focus = () => {
        if (row.matches(':focus-visible')) {
          const b = row.getBoundingClientRect();
          show(row, Math.min(b.right - 360, innerWidth - 336), b.top + 40);
        }
      };
      row.addEventListener('pointermove', move);
      row.addEventListener('pointerleave', hide);
      row.addEventListener('focus', focus);
      row.addEventListener('blur', hide);
      offs.push(() => {
        row.removeEventListener('pointermove', move);
        row.removeEventListener('pointerleave', hide);
        row.removeEventListener('focus', focus);
        row.removeEventListener('blur', hide);
      });
    });
    addEventListener('scroll', hide, { passive: true });
    offs.push(() => removeEventListener('scroll', hide));
    return () => offs.forEach((f) => f());
  }, []);

  return (
    <div ref={ref} id="peek" aria-hidden="true">
      <div />
    </div>
  );
}
