import React from 'react'
import { joined, Md } from '@/components/Md'
import { TestSearch } from '@/components/TestSearch'
import { getGlobal, getLab } from '@/data/site'
import type { Preparation, Staff, Tests } from '@/types'
import { tel } from '@/utilities/phone'
import { Missing, Section, type SectionProps } from './Section'

/** The rules as published, one group for each kind of sample. */
export const PreparationBlock: React.FC<{ source: string }> = async ({ source }) => {
  const [{ rules }, { contact }] = await Promise.all([getGlobal<Preparation>('preparation'), getLab()])
  return (
    <Section>
      <div className="rules">
        {rules.map((r) => (
          <section key={r.title}>
            <h2>{r.title}</h2>
            <ul className="dots">
              {r.items.map((i) => (
                <li key={i}>{joined(i)}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="source">{source}</p>
      <p className="actions">
        <a className="btn" href={tel(contact.mobile)}>
          Sunați {contact.mobile}
        </a>
      </p>
    </Section>
  )
}

export const TestsBlock: React.FC = async () => {
  const [{ example, groups }, { contact }] = await Promise.all([getGlobal<Tests>('tests'), getLab()])
  return (
    <Section>
      <TestSearch example={example} groups={groups} phone={contact.mobile} />
    </Section>
  )
}

/** Names and titles as published. */
export const StaffBlock: React.FC<SectionProps> = async (section) => {
  const { people } = await getGlobal<Staff>('staff')
  return (
    <Section {...section}>
      <dl className="facts people">
        {people.map((p) => (
          <div key={p.role}>
            <dt>{p.role}</dt>
            <dd>
              {p.names.map((n) => (
                <span className="line" key={n}>
                  {n}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** What each person types on the results service. This site never asks for a code or a password. */
export const Results: React.FC<{ steps: { title: string; text: string }[]; missing: string }> = ({ steps, missing }) => (
  <Section>
    <dl className="facts">
      {steps.map((s) => (
        <div key={s.title}>
          <dt>{s.title}</dt>
          <dd>
            <Md>{s.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Missing>{missing}</Missing>
  </Section>
)
