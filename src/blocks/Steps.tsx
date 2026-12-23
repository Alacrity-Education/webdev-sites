import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The stages of a job, in order, numbered on the orange diamond of the company's menu. */
export const Steps: React.FC<SectionProps & { steps: string[] }> = ({ steps, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s}>
          <span aria-hidden="true" className="diamond">
            <span>{i + 1}</span>
          </span>
          <span>{joined(s)}</span>
        </li>
      ))}
    </ol>
  </Section>
)
