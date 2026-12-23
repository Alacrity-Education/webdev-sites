import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import type { SectionProps } from './Section'

type Props = Omit<SectionProps, 'intro'> & { text?: string[]; list?: string[]; after?: string[]; specs?: [string, string][]; actions?: Action[]; image: Media }

/** One service: text, list and facts beside a photo. */
export const Feature: React.FC<Props> = ({ title, id, tone, text, list, after, specs, actions, image }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap feature">
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Paragraphs text={after} />
        {specs && (
          <dl className="specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{joined(k)}</dt>
                <dd>{joined(v)}</dd>
              </div>
            ))}
          </dl>
        )}
        <Buttons actions={actions} />
      </div>
      <div className={image.width < 400 ? 'feature-photo small' : 'feature-photo'}>
        <Picture media={image} />
      </div>
    </div>
  </section>
)
