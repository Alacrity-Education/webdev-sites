import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Framed } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** A row of framed photos under a short text. */
export const Photos: React.FC<{ title: string; text?: string[]; photos: Photo[]; actions?: Action[] }> = ({ title, text, photos, actions }) => (
  <section className="band">
    <div className="wrap stack">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div className="photo-row">
        {photos.map((p) => (
          <Framed key={p.image.id} photo={p} />
        ))}
      </div>
      <Buttons actions={actions} />
    </div>
  </section>
)
