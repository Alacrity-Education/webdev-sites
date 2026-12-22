import React from 'react'

import { data } from '@/data'

type Media = { url: string; alt: string; width: number; height: number; focus?: string; variants?: { url: string; width: number }[] }

/** A picture from content/media, by id. Uses the smaller copies where there are any. */
export async function Poza({ id, sizes, prima }: { id: number; sizes: string; prima?: boolean }) {
  const m = (await data.findByID({ collection: 'media', id: id as never })) as unknown as Media
  return (
    <img
      src={m.url}
      srcSet={m.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
      sizes={m.variants && sizes}
      alt={m.alt}
      width={m.width}
      height={m.height}
      loading={prima ? undefined : 'lazy'}
      fetchPriority={prima ? 'high' : undefined}
      style={m.focus ? { objectPosition: m.focus } : undefined}
    />
  )
}
