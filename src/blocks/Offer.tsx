import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** How to ask for an offer. With a photo beside it on the home page. */
export const Offer: React.FC<{ title: string; text: string[]; actions: Action[]; image?: Media; caption?: string; placeholder?: string }> = ({
  title,
  text,
  actions,
  image,
  caption,
  placeholder,
}) => (
  <section className="band tone-pale">
    <div className={image ? 'wrap split' : 'wrap'}>
      {image && (
        <figure>
          <Picture media={image} />
          {caption && <figcaption>{joined(caption)}</figcaption>}
        </figure>
      )}
      <div className="prose">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
        {placeholder && (
          <p className="placeholder">
            <strong>De completat:</strong> {joined(placeholder)}
          </p>
        )}
      </div>
    </div>
  </section>
)
