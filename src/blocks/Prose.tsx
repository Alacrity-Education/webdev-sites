import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text?: string[]; list?: string[]; after?: string[]; image?: Media; focus?: string }

/** Text, then an optional list, closing text, buttons and a photo. */
export const Prose: React.FC<Props> = ({ text, list, after, image, focus, actions, ...section }) => (
  <Section {...section}>
    <div className={image ? 'with-photo' : undefined}>
      <div className="prose">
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
        <Buttons actions={actions} />
      </div>
      {image && <Picture focus={focus} media={image} />}
    </div>
  </Section>
)
