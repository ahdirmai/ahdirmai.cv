'use client';
import Image from 'next/image';
import { useRef } from 'react';

export function Screen({
  src,
  caption,
  width,
  height,
}: {
  src: string;
  caption: string;
  width: number;
  height: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <figure>
      <button
        type="button"
        aria-label={'Enlarge screenshot. ' + caption}
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={src} alt={caption} width={width} height={height} unoptimized />
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="6" />
          <path d="m15 15 6 6M7 10h6M10 7v6" />
        </svg>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog
        aria-label={caption}
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <button onClick={() => dialog.current?.close()} aria-label="Close screenshot">
          ×
        </button>
        <Image src={src} alt={caption} width={width} height={height} unoptimized />
      </dialog>
    </figure>
  );
}
