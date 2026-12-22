import React from 'react'
import { DealerPicker } from '@/components/DealerPicker'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getContact, getDealers } from '@/data/site'
import { spaced } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** The county picker beside a short text. */
export async function DealerFinder({ title, intro, actions, id }: SectionProps) {
  const [dealers, { sales }] = await Promise.all([getDealers(), getContact()])
  return (
    <section className="band finder" id={id}>
      <div className="wrap finder-grid">
        <div className="prose">
          <h2>{joined(title!)}</h2>
          <Paragraphs text={intro} />
          <Buttons actions={actions} />
        </div>
        <DealerPicker dealers={dealers} sales={sales.phones[0]!} />
      </div>
    </section>
  )
}

/** All of them, by county. */
export async function DealerList(section: SectionProps) {
  const { list } = await getDealers()
  return (
    <Section {...section}>
      <ul className="dealers">
        {list.map((d) => (
          <li key={d.county}>
            <h3>{d.county}</h3>
            <p>{d.name}</p>
            <a href={`tel:+4${d.phone}`}>{spaced(d.phone)}</a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
