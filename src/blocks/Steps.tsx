import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Step = { title: string; text?: string[]; list?: string[] }

/** Numbered steps, for one or two kinds of customers side by side. */
export const Steps: React.FC<SectionProps & { groups: { title: string; steps: Step[] }[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    <div className="lists lists-2">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          <ol className="steps">
            {g.steps.map((s) => (
              <li key={s.title}>
                <h4>{joined(s.title)}</h4>
                <Paragraphs text={s.text} />
                {s.list && (
                  <ul className="bullets">
                    {s.list.map((i) => (
                      <li key={i}>{joined(i)}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
