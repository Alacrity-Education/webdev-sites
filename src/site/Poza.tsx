import React from 'react'

import { data } from '@/data'

type Media = { alt: string; url: string; width: number; height: number }

/** A photo from content/media, linked from the association's website. */
export const Poza = async ({ id, prima, className }: { id: number; prima?: boolean; className?: string }) => {
  const { docs } = await data.find({ collection: 'media', where: { id: { equals: id } }, limit: 1 })
  const m = docs[0] as unknown as Media | undefined
  if (!m) throw new Error(`content/media: no photo with id ${id}`)
  return (
    <img
      src={m.url}
      width={m.width}
      height={m.height}
      alt={m.alt}
      className={className}
      loading={prima ? 'eager' : 'lazy'}
      fetchPriority={prima ? 'high' : undefined}
    />
  )
}
