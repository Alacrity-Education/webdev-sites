import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Step = { id: string; title: string; text: string[]; image: Media; caption?: string; facts: { label: string; value: string }[] }

/** The parts of a house in building order: photo, explanation, dimensions. */
export const Steps: React.FC<SectionProps & { steps: Step[] }> = ({ steps, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {steps.map((s, n) => (
        <li id={s.id} key={s.id}>
          <figure>
            <Picture media={s.image} />
            {s.caption && <figcaption>{joined(s.caption)}</figcaption>}
          </figure>
          <div className="prose">
            <h3>
              <span aria-hidden="true" className="num">
                {n + 1}
              </span>
              {s.title}
            </h3>
            <Paragraphs text={s.text} />
            <dl className="mini">
              {s.facts.map((f) => (
                <div key={f.label}>
                  <dt>{joined(f.label)}</dt>
                  <dd>{joined(f.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
