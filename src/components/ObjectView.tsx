'use client';

import { publicPath } from '@/data/public-path';
import { useEffect, useRef } from 'react';
import { ObjectPoster } from './ObjectPoster';
import type { Model } from '@/objects/studio';
import type { Locale } from '@/data/locale';

const actions: Record<Model, string> = {
  computer: 'Switch screen',
  kiosk: 'Run scan',
  padlock: 'Open lock',
  printer: 'Print receipt',
  player: 'Spin reels',
  washer: 'Run cycle',
  cards: 'Fan cards',
  board: 'Move task',
  showroom: 'Test drive',
  books: 'Lift books',
};
const actionsId: Record<Model, string> = {
  computer: 'Ganti layar', kiosk: 'Mulai pindai', padlock: 'Buka gembok', printer: 'Cetak struk',
  player: 'Putar kaset', washer: 'Mulai mencuci', cards: 'Bentangkan kartu', board: 'Pindah tugas',
  showroom: 'Jalankan mobil', books: 'Angkat buku',
};

async function getBanner() {
  const banner = new window.Image();
  banner.src = publicPath('/brand/banner.png');
  return banner.decode().then(
    () => banner,
    () => undefined,
  );
}

export function ObjectView({ model, description, locale }: { model: Model; description: string; locale: Locale }) {
  const host = useRef<HTMLDivElement>(null);
  const id = locale === 'id';
  const actionLabel = (id ? actionsId : actions)[model];
  const resetLabel = id ? 'Atur ulang rotasi' : 'Reset rotation';

  useEffect(() => {
    const element = host.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    let active = false;
    let visible = false;
    let view: ReturnType<typeof import('@/objects/studio').studio> | undefined;
    let pending = 0;
    let idle: number | undefined;
    let generation = 0;
    let disposed = false;
    let turn = 0;
    let showBrand = false;
    let width = 0;
    let pointer: { x: number; y: number; start: number; id: number; dragged: boolean } | undefined;
    let replay: number | null = null;
    const stacked = matchMedia('(max-width:760px)');
    let canvas: HTMLCanvasElement | undefined;
    const section = element.closest('section')!;

    function draw(now: number) {
      pending = 0;
      if (!visible || !view || !canvas) return;
      const box = section.getBoundingClientRect();
      // On small screens the object sits below the title. Finish the move
      // before it leaves the viewport, even in a short landscape window.
      const offset = stacked.matches ? element.getBoundingClientRect().top : box.top;
      const start = stacked.matches
        ? Math.min(innerHeight * 0.52, 380)
        : model === 'computer'
          ? 100
          : 190;
      const end = stacked.matches
        ? -element.offsetHeight * 0.22
        : Math.min(-135, element.offsetHeight * 0.95 - box.height);
      const progress = Math.max(0, Math.min(1, (start - offset) / (start - end)));
      let eased = progress * progress * (3 - 2 * progress);
      if (replay !== null) {
        // Run once, then hand control back to the current scroll position.
        const phase = Math.max(0, (now - replay) / 1850);
        if (phase >= 1) replay = null;
        else {
          const blend = Math.min(1, phase / 0.12, (1 - phase) / 0.24);
          const travel = Math.max(0, Math.min(1, (phase - 0.12) / 0.54));
          eased += (travel * travel * (3 - 2 * travel) - eased) * blend;
          request();
        }
      }
      try {
        view.frame(eased, turn, showBrand);
        // Keep the poster visible until the renderer has actually drawn a frame.
        if (!element.dataset.ready) element.dataset.ready = 'true';
      } catch {
        stop();
      }
    }
    function request() {
      if (visible && !pending && view) pending = requestAnimationFrame(draw);
    }
    function resize() {
      const size = element.clientWidth;
      const next = Math.min(1280, Math.ceil(size * Math.min(devicePixelRatio, size < 480 ? 1.5 : 2)));
      if (next && width !== next) {
        width = next;
        view?.resize(width);
      }
      request();
    }
    function start(e: PointerEvent) {
      if (!canvas || !e.isPrimary || e.button !== 0) return;
      pointer = { x: e.clientX, y: e.clientY, start: turn, id: e.pointerId, dragged: false };
      canvas.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      if (pointer?.id !== e.pointerId) return;
      if (!pointer.dragged && Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) < 6) return;
      pointer.dragged = true;
      replay = null;
      turn = pointer.start + ((e.clientX - pointer.x) * Math.PI * 1.6) / element.clientWidth;
      request();
    }
    function tap(e: PointerEvent) {
      if (!view || !canvas || pointer?.id !== e.pointerId || pointer.dragged) return;
      const rect = canvas.getBoundingClientRect();
      if (view.hit((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height))
        activate();
    }
    function end() {
      pointer = undefined;
    }
    function keyboard(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!e.repeat) activate();
        return;
      }
      if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) return;
      e.preventDefault();
      turn = e.key === 'Home' ? 0 : turn + (e.key === 'ArrowRight' ? 0.27 : -0.27);
      request();
    }
    function reset() {
      replay = null;
      turn = 0;
      request();
    }
    const button = element.querySelector('.reset')!;
    const action = element.querySelector<HTMLButtonElement>('.object-action')!;
    function describe() {
      const content = showBrand
        ? (id ? 'Komputer klasik yang menampilkan logo dan slogan ahdirmai.id' : 'A vintage desktop displaying the ahdirmai.id logo and tagline')
        : description;
      canvas?.setAttribute('aria-label', content);
      canvas?.setAttribute(
        'aria-description',
        (id ? 'Pakai tombol panah untuk memutar dan Home untuk mengatur ulang.' : 'Use arrow keys to rotate and Home to reset.') +
          (action.hidden ? '' : (id ? ' Tekan Enter untuk ' : ' Press Enter to ') + actionLabel.toLowerCase() + '.'),
      );
    }
    function activate() {
      if (action.hidden) return;
      reset();
      if (model === 'computer') {
        showBrand = !showBrand;
        action.setAttribute('aria-pressed', String(showBrand));
        describe();
      } else replay = performance.now();
    }
    const dimensions = new ResizeObserver(resize);
    function stop() {
      generation++;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      idle = undefined;
      active = false;
      width = 0;
      end();
      cancelAnimationFrame(pending);
      pending = 0;
      dimensions.disconnect();
      window.removeEventListener('scroll', request);
      button.removeEventListener('click', reset);
      action.removeEventListener('click', activate);
      if (model === 'computer') action.setAttribute('aria-pressed', 'false');
      replay = null;
      showBrand = false;
      view?.target.removeEventListener('webglcontextlost', stop);
      view?.dispose();
      view = undefined;
      canvas?.remove();
      canvas = undefined;
      delete element.dataset.ready;
    }

    async function load() {
      if (active || motion.matches || !visible) return;
      active = true;
      const current = ++generation;
      try {
        const [{ studio }, banner] = await Promise.all([
          import('@/objects/studio'),
          model === 'computer' ? getBanner() : undefined,
        ]);
        if (current !== generation || disposed) return;
        canvas = document.createElement('canvas');
        view = studio(canvas, model, banner);
        if (!view) return;
        action.hidden = model === 'computer' && !banner;
        canvas.setAttribute('role', action.hidden ? 'img' : 'button');
        describe();
        canvas.tabIndex = 0;
        canvas.addEventListener('pointerdown', start);
        canvas.addEventListener('pointermove', move);
        canvas.addEventListener('pointerup', tap);
        canvas.addEventListener('pointercancel', end);
        canvas.addEventListener('lostpointercapture', end);
        canvas.addEventListener('keydown', keyboard);
        view.target.addEventListener('webglcontextlost', stop);
        button.addEventListener('click', reset);
        action.addEventListener('click', activate);
        element.insertBefore(canvas, element.querySelector('.object-tools'));
        resize();
        dimensions.observe(element);
        window.addEventListener('scroll', request, { passive: true });
      } catch {
        // Leave the server-rendered poster intact if the graphics module cannot load.
        if (current === generation) stop();
      }
    }
    function update() {
      if (disposed) return;
      if (motion.matches) {
        stop();
        return;
      }
      if (visible && !active && idle === undefined && document.readyState === 'complete') {
        if ('requestIdleCallback' in window) {
          idle = window.requestIdleCallback(() => {
            idle = undefined;
            void load();
          }, { timeout: 1000 });
        } else void load();
      }
      request();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    window.addEventListener('load', update);
    motion.addEventListener('change', update);
    return () => {
      disposed = true;
      window.removeEventListener('load', update);
      motion.removeEventListener('change', update);
      observer.disconnect();
      stop();
    };
  }, [model, description, id, actionLabel]);

  return (
    <div className="object" ref={host}>
      <ObjectPoster model={model} alt={description}
        sizes="(max-width: 760px) min(80vw, 390px), (max-width: 1450px) 45vw, 650px"
        priority
      />
      <div className="object-tools">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6 8c-3 1-5 2.4-5 4 0 2.7 5 5 11 5s11-2.3 11-5c0-1.6-2-3-5-4M7 13l-2-5-5 1" />
          <path d="m10 14 3 3-3 3" />
        </svg>
        {id ? 'Geser untuk memutar' : 'Drag to rotate'}
        <button className="reset" type="button" title={resetLabel} aria-label={resetLabel}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M3 5v6h6M4 10a8.5 8.5 0 1 1 1 7" />
          </svg>
        </button>
        <button
          type="button"
          className={model === 'computer' ? 'object-action switch-screen' : 'object-action'}
          aria-pressed={model === 'computer' ? false : undefined}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            {model === 'computer' ? (
              <>
                <rect x="2" y="4" width="20" height="14" rx="3" />
                <path d="M8 21h8M12 18v3m-4-10h8m-3-3 3 3-3 3" />
              </>
            ) : (
              <path d="M6 4 19 12 6 20Z" fill="currentColor" strokeLinejoin="round" />
            )}
          </svg>
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
