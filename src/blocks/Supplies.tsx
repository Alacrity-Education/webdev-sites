import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { labels: [string, string]; text: string[]; actions?: Action[] }

/** The two kinds of cartridge, drawn side by side, and how the choice between them is made. */
export const Supplies: React.FC<Props> = ({ labels, text, actions, ...section }) => (
  <Section {...section}>
    <div className="pair pair-flip">
      <div>
        <Paragraphs text={text} />
        <Buttons actions={actions} quiet />
      </div>
      <figure className="supplies">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={300} src="/cartuse.svg" width={484} />
        <figcaption>
          {labels.map((l) => (
            <span key={l}>{joined(l)}</span>
          ))}
        </figcaption>
      </figure>
    </div>
  </Section>
)
