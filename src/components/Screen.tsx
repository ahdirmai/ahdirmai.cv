'use client';
import Image from 'next/image';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Arrow } from './Icons';
import type { Locale } from '@/data/locale';

export type Shot = { src: string; width: number; height: number; heading: string; caption: string };

type ViewerProps = {
  locale: Locale;
  dialog: RefObject<HTMLDialogElement | null>;
  shots: Shot[];
  index: number;
  onSelect: (index: number) => void;
};

export function ScreenViewer({ locale, dialog, shots, index, onSelect }: ViewerProps) {
  const id = locale === 'id';
  const [zoom, setZoom] = useState(false);
  const surface = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const shot = shots[index];

  useEffect(() => {
    const viewer = dialog.current;
    return () => viewer?.close();
  }, [dialog]);

  function step(offset: number) {
    setZoom(false);
    onSelect((index + offset + shots.length) % shots.length);
  }

  function magnify(x = 0.5, y = 0.5) {
    setZoom(!zoom);
    requestAnimationFrame(() => {
      const area = surface.current;
      if (!area) return;
      area.scrollLeft = area.scrollWidth * x - area.clientWidth / 2;
      area.scrollTop = area.scrollHeight * y - area.clientHeight / 2;
    });
  }

  return (
    <dialog
      className="screen-viewer"
      ref={dialog}
      aria-label={id ? 'Tangkapan layar produk' : 'Product screenshots'}
      onClose={() => setZoom(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          step(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="viewer-top">
        <div aria-live="polite">
          <span>
            {index + 1} / {shots.length}
          </span>
          <strong>{shot.heading}</strong>
        </div>
        <button
          type="button"
          className="viewer-zoom"
          onClick={() => magnify()}
          aria-label={zoom ? (id ? 'Sesuaikan ukuran gambar' : 'Fit screenshot') : (id ? 'Perbesar 2×' : 'Zoom in 2×')}
        >
          {zoom ? (id ? 'Pas' : 'Fit') : '2×'}
        </button>
        <button type="button" aria-label={id ? 'Tutup tangkapan layar' : 'Close screenshot'} onClick={() => dialog.current?.close()}>
          <svg
            viewBox="0 0 24 24"
            width="23"
            height="23"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
      </div>
      <div
        className="viewer-image"
        ref={surface}
        data-zoom={zoom}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          swipe.current =
            !zoom && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={(event) => {
          const touch = event.changedTouches[0];
          const origin = swipe.current;
          swipe.current = null;
          if (!origin) return;
          const dx = touch.clientX - origin.x;
          if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(touch.clientY - origin.y) * 1.5)
            step(dx > 0 ? -1 : 1);
        }}
        onClick={(event) => {
          if (event.target === surface.current) dialog.current?.close();
        }}
      >
        <button
          type="button"
          aria-label={zoom ? (id ? 'Kembali ke gambar penuh' : 'Return to full image') : (id ? 'Lihat gambar pada 2×' : 'Inspect image at 2×')}
          onClick={(event) => {
            if (!event.detail) return magnify();
            const rect = event.currentTarget.getBoundingClientRect();
            magnify((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
          }}
        >
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.caption}
            width={shot.width}
            height={shot.height}
            unoptimized
          />
        </button>
      </div>
      <div className="viewer-bottom">
        <button type="button" aria-label={id ? 'Tangkapan layar sebelumnya' : 'Previous screenshot'} onClick={() => step(-1)}>
          <Arrow direction="left" />
        </button>
        <p>{shot.caption}</p>
        <button type="button" aria-label={id ? 'Tangkapan layar berikutnya' : 'Next screenshot'} onClick={() => step(1)}>
          <Arrow direction="right" />
        </button>
      </div>
    </dialog>
  );
}
