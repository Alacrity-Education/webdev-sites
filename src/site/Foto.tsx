import React from 'react'

import { data } from '@/data'

export type FotoDoc = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number }[]
}

/** A photo from content/media: linked from the official site, or a resized copy with several widths. */
export const Foto: React.FC<{ foto: FotoDoc; sizes?: string; prima?: boolean; className?: string }> = (p) => (
  <img
    className={p.className}
    src={p.foto.variants?.[1]?.url ?? p.foto.url}
    srcSet={p.foto.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={p.foto.variants && (p.sizes ?? '100vw')}
    width={p.foto.width}
    height={p.foto.height}
    alt={p.foto.alt}
    style={p.foto.focus ? { objectPosition: p.foto.focus } : undefined}
    loading={p.prima ? 'eager' : 'lazy'}
    fetchPriority={p.prima ? 'high' : undefined}
    decoding="async"
  />
)

export const fotoDupaId = async (id: number) =>
  (await data.findByID({ collection: 'media', id })) as unknown as FotoDoc
