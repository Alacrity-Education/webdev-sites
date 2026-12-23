import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** The services as a list beside their heading, on white or on the brand colour. */
export const Works: React.FC<{ title: string; items: string[]; tone?: 'deep'; image?: Media; action?: Action }> = ({ title, items, tone, image, action }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap works">
      <div>
        <h2>{title}</h2>
        <Buttons actions={action && [action]} />
        {image && <Picture media={image} />}
      </div>
      <ul>
        {items.map((i) => (
          <li key={i}>{joined(i)}</li>
        ))}
      </ul>
    </div>
  </section>
)
