import React from 'react'

import { data } from '@/data'

type Media = { alt: string; focus: string; url: string; width: number; height: number; variants: { url: string; width: number }[] }

/** A photo from content/media, with its smaller copies. `sizes` is the width it is shown at. */
export const Poza = async ({ id, sizes, prima }: { id: number; sizes: string; prima?: boolean }) => {
  const { docs } = await data.find({ collection: 'media', where: { id: { equals: id } }, limit: 1 })
  const m = docs[0] as unknown as Media | undefined
  if (!m) throw new Error(`content/media: no photo with id ${id}`)
  return (
    <img
      src={m.url}
      srcSet={m.variants.map((v) => `${v.url} ${v.width}w`).join(', ')}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={m.alt}
      style={{ objectPosition: m.focus }}
      loading={prima ? 'eager' : 'lazy'}
      fetchPriority={prima ? 'high' : undefined}
    />
  )
}
