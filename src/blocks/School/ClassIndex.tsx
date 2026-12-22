import React from 'react'

import { Card } from './Card'
import { byGroup, getClasses } from '@/data/school'
import { noBreak } from '@/utilities/noBreak'
import { Section } from './shared'

/** Every class as a small card. Home page. */
export const ClassGrid: React.FC<{ title: string; text: string }> = async ({ title, text }) => (
  <Section title={title} text={text}>
    <ul className="cards cards-small">
      {(await getClasses()).map((c) => (
        <Card
          key={c.slug}
          title={noBreak(c.short ?? c.name)}
          href={`/clase/${c.slug}`}
          image={c.images[0]}
          sizes="(min-width: 64rem) 15rem, (min-width: 40rem) 33vw, 50vw"
          decorative
        />
      ))}
      <Card title="Toate specializările, pe scurt" href="/clase" />
    </ul>
  </Section>
)

/** Every class, by discipline, with its photograph, summary and teacher. */
export const ClassIndex: React.FC = async () =>
  byGroup(await getClasses()).map(([group, classes]) => (
    <Section key={group} title={group}>
      <ul className="cards">
        {classes.map((c) => (
          <Card
            key={c.slug}
            title={noBreak(c.name)}
            href={`/clase/${c.slug}`}
            image={c.images[0]}
            sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw"
            decorative
          >
            <p>{noBreak(c.summary)}</p>
            <p className="meta">
              {c.teachers.length ? c.teachers.join(', ') : 'Profesor: de confirmat la secretariat'}
              {c.ages && ` · ${c.ages}`}
            </p>
          </Card>
        ))}
      </ul>
    </Section>
  ))
