import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getLab } from '@/data/site'
import { Missing, Section, type SectionProps } from './Section'

/** The results stay with the laboratory's own service. This site links to its public page and never asks for a password. */
export const Results: React.FC<SectionProps & { steps: string[]; forgot: string; missing: string }> = async ({ id, title, text, steps, forgot, missing }) => {
  const { results } = await getLab()
  return (
    <Section id={id}>
      <div className="split split-top">
        <div className="stack">
          <h2>{title}</h2>
          {text?.map((p) => (
            <p key={p}>
              <Md>{p}</Md>
            </p>
          ))}
          <Buttons actions={[{ label: 'Deschideți rezultatele', href: results.url }]} />
        </div>
        <div className="stack">
          <ol className="steps">
            {steps.map((s) => (
              <li key={s}>
                <Md>{s}</Md>
              </li>
            ))}
          </ol>
          <p>
            <Md>{forgot}</Md>
          </p>
          <Missing>
            <Md>{missing}</Md>
          </Missing>
        </div>
      </div>
    </Section>
  )
}
