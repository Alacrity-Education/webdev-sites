import React from 'react'
import { Bullets } from '@/components/Bullets'
import { Buttons, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { joined } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & {
  text?: string[]
  list?: string[]
  after?: string[]
  actions?: Action[]
  image?: Media
  caption?: string
  /** For photos under 400 px wide: shown at their own size. */
  small?: boolean
}

/** Text with an optional list, alone or beside one photo. */
export const Text: React.FC<Props> = ({ title, id, tone, intro, text, list, after, actions, image, caption, small }) => {
  const body = (
    <>
      <Paragraphs text={text} />
      {list && <Bullets items={list} />}
      <Paragraphs text={after} />
      <Buttons actions={actions} />
    </>
  )
  if (!image)
    return (
      <Section id={id} intro={intro} title={title} tone={tone}>
        <div className="prose">{body}</div>
      </Section>
    )
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className={`wrap beside${small ? ' beside-small' : ''}`}>
        <div className="prose">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={intro} />
          {body}
        </div>
        <figure>
          <Picture media={image} />
          {caption && <figcaption>{joined(caption)}</figcaption>}
        </figure>
      </div>
    </section>
  )
}
