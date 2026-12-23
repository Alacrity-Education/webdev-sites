import React from 'react'
import { Picture } from '@/components/Picture'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action, Media } from '@/types'

/** The company's activities in large type, beside one photograph. */
export const Activities: React.FC<{ title: string; id?: string; tone?: 'pale'; items: string[]; text?: string[]; actions?: Action[]; media: Media }> = ({ title, id, tone, items, text, actions, media }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap activities">
      <div className="stack">
        <h2>{joined(title)}</h2>
        <ul className="rings">
          {items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
        {text && (
          <div className="prose">
            <Paragraphs text={text} />
          </div>
        )}
        <Buttons actions={actions} />
      </div>
      <Picture media={media} />
    </div>
  </section>
)
