import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** One large photo and two small ones, with a link to the gallery. */
export const Mosaic: React.FC<{ title: string; photos: Photo[]; actions: Action[] }> = ({ title, photos, actions }) => (
  <section className="band">
    <div className="wrap stack">
      <h2>{joined(title)}</h2>
      <div className="mosaic">
        {photos.map((p) => (
          <Picture focus={p.focus} key={p.image.id} media={p.image} />
        ))}
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
