import { WebGLRenderer } from 'three';
import { createSubject, type Model } from './studio';

type Preview = {
  subject: ReturnType<typeof createSubject>;
  output: ImageBitmapRenderingContext;
  host: HTMLElement;
  link: HTMLElement;
  hover: number;
  last: number;
};

// Render only the cards in view, with one shared GPU context for the whole grid.
export function mountGallery(grid: HTMLElement) {
  const width = innerWidth < 760 ? 432 : 660;
  const surface = new OffscreenCanvas(width, Math.round(width / 1.2));
  const gl = surface.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  if (!gl) return;
  const renderer = new WebGLRenderer({ canvas: surface, context: gl, alpha: true });
  const visible = new Map<Element, Preview>();
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let pending = 0;
  let previous = 0;
  let stopped = false;
  function request() {
    if (!stopped && !pending && visible.size) pending = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    pending = 0;
    const elapsed = Math.min(45, now - previous);
    previous = now;
    for (const preview of visible.values()) {
      const { link, host, output, subject } = preview;
      const bounds = host.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 0) continue;
      const target = (fine.matches && link.matches(':hover')) || link.matches(':focus-visible') ? 1 : 0;
      const delta = target - preview.hover;
      if (Math.abs(delta) > 0.004) {
        preview.hover += delta * (1 - Math.exp(-elapsed / 145));
        request();
      } else preview.hover = target;
      // The mechanism advances as the visitor reads past the card. Hover brings
      // its final position into view without requiring any additional scrolling.
      const ratio = Math.min(1, Math.max(0, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
      const travel = ratio * ratio * (3 - 2 * ratio);
      const pose = 0.64 * travel + (1 - 0.64 * travel) * preview.hover;
      if (Math.abs(pose - preview.last) < 0.002) continue;
      preview.last = pose;
      try {
        subject.pose(pose);
        renderer.render(subject.scene, subject.camera);
        output.transferFromImageBitmap(surface.transferToImageBitmap());
        host.dataset.live = 'true';
      } catch {
        dispose();
        return;
      }
    }
  }
  function release(host: Element) {
    const preview = visible.get(host);
    if (!preview) return;
    preview.subject.dispose();
    preview.host.querySelector('canvas')?.remove();
    delete preview.host.dataset.live;
    visible.delete(host);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (stopped) return;
      for (const entry of entries) {
        const host = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          release(host);
          continue;
        }
        if (visible.has(host)) continue;
        const canvas = document.createElement('canvas');
        canvas.width = surface.width;
        canvas.height = surface.height;
        canvas.setAttribute('aria-hidden', 'true');
        const output = canvas.getContext('bitmaprenderer');
        if (!output) continue;
        const subject = createSubject(host.dataset.model as Model);
        visible.set(host, { host, link: host.closest('a')!, subject, output, hover: 0, last: -1 });
        host.append(canvas);
      }
      request();
    },
    { rootMargin: '90px 0px' },
  );
  grid.querySelectorAll('[data-model]').forEach((el) => observer.observe(el));
  const events = ['pointerover', 'pointerout', 'focusin', 'focusout'];
  events.forEach((event) => grid.addEventListener(event, request));
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  surface.addEventListener('webglcontextlost', dispose);
  function dispose() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(pending);
    observer.disconnect();
    events.forEach((event) => grid.removeEventListener(event, request));
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
    surface.removeEventListener('webglcontextlost', dispose);
    for (const host of visible.keys()) release(host);
    renderer.dispose();
    renderer.forceContextLoss();
  }
  return dispose;
}
