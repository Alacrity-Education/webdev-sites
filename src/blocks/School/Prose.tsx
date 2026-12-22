import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { Actions, Section, Todo, type Action } from './shared'

/** Heading, text, and optionally a picture or a marked gap. */
export const Prose: React.FC<{
  id?: string
  title: string
  paragraphs: string[]
  image?: PhotoDoc
  todo?: string
  links?: Action[]
  tone?: 'mist'
}> = ({ id, title, paragraphs, image, todo, links, tone }) => (
  <Section id={id} title={title} tone={tone}>
    <div className={image ? 'with-photo' : undefined}>
      <div className="prose-text">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
        {todo && <Todo>{todo}</Todo>}
        <Actions links={links} />
      </div>
      {image && <Photo media={image} sizes={`${Math.min(image.width, 480)}px`} />}
    </div>
  </Section>
)

/** Names by discipline: who taught here. */
export const NameGroups: React.FC<{
  id?: string
  title: string
  text?: string
  groups: { title: string; text: string }[]
}> = ({ id, title, text, groups }) => (
  <Section id={id} title={title} text={text} tone="mist">
    <div className="cards">
      {groups.map((g) => (
        <div key={g.title} className="card">
          <div className="card-text">
            <h3 className="card-title">{g.title}</h3>
            <p>{g.text}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
)
