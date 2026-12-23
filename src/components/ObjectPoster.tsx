import Image from 'next/image';
import { publicPath } from '@/data/public-path';
import type { Model } from '@/objects/studio';

export function ObjectPoster({ model, alt = '', sizes, priority = false }: {
  model: Model;
  alt?: string;
  sizes: string;
  priority?: boolean;
}) {
  const path = publicPath('/objects/' + model);
  return (
    <picture>
      <source srcSet={`${path}-640.webp 640w, ${path}-900.webp 900w, ${path}.webp 1200w`} sizes={sizes} />
      <Image src={path + '.webp'} alt={alt} width={1200} height={1000} unoptimized
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
    </picture>
  );
}
