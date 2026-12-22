import React from 'react'
import type { Action, Media } from '@/types'
import { A, Paragraphs } from '@/components/Md'
import { Figure } from '@/components/Picture'

export const SplitBlock: React.FC<{
  title: string
  id?: string
  text: string[]
  images: { media: Media; caption?: string }[]
  actions?: Action[]
  flip?: boolean
  tone?: 'mint' | 'deep'
}> = ({ title, id, text, images, actions, flip, tone }) => (
  <section id={id} className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className={`wrap split${flip ? ' is-flipped' : ''}`}>
      <div className="split-text">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        {!!actions?.length && (
          <p className="actions">
            {actions.map((a, i) => (
              <A key={a.href} href={a.href} className={`arrow ${i ? 'arrow-line' : ''}`}>
                {a.label}
              </A>
            ))}
          </p>
        )}
      </div>
      <div className={`split-images split-images-${images.length}`}>
        {images.map((i) => (
          <Figure key={i.media.id} media={i.media} caption={i.caption} sizes="(min-width: 900px) 50vw, 100vw" />
        ))}
      </div>
    </div>
  </section>
)
