import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** Three photos side by side, with a link to the gallery. */
export const Strip: React.FC<{ title: string; photos: Photo[]; actions: Action[] }> = ({ title, photos, actions }) => (
  <section className="band strip-band">
    <div className="wrap">
      <div className="strip-head">
        <h2>{joined(title)}</h2>
        <Buttons actions={actions} />
      </div>
      <div className="strip">
        {photos.map((p) => (
          <Picture focus={p.focus} key={p.image.id} media={p.image} />
        ))}
      </div>
    </div>
  </section>
)
