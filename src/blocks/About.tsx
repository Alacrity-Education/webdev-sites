import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** A long text with the photos of the shop beside it. */
export const About: React.FC<{ text: string[]; images: Media[]; actions?: Action[] }> = ({ text, images, actions }) => (
  <section className="band">
    <div className="wrap about">
      <div className="prose">
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div className="about-photos">
        {images.map((m) => (
          <Picture key={m.id} media={m} sizes="(max-width: 56rem) 92vw, 27rem" />
        ))}
      </div>
    </div>
  </section>
)
