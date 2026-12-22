import React from 'react'

import { data } from '@/data'

type Media = { alt: string; url: string; width: number; height: number }

/** A picture from content/media, linked from the organisation's own website. */
export const Poza = async ({ id }: { id: number }) => {
  const { docs } = await data.find({ collection: 'media', where: { id: { equals: id } }, limit: 1 })
  const m = docs[0] as unknown as Media | undefined
  if (!m) throw new Error(`content/media: no photo with id ${id}`)
  return (
    <figure style={{ '--r': m.width / m.height } as React.CSSProperties} data-inalt={m.height > m.width || undefined}>
      <img src={m.url} width={m.width} height={m.height} alt={m.alt} loading="lazy" />
    </figure>
  )
}
