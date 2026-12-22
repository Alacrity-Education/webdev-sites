import Link from 'next/link'
import React from 'react'

import { Card } from './Card'
import { getClasses } from '@/data/school'
import { noBreak } from '@/utilities/noBreak'
import { Section, Todo } from './shared'

/** Teachers and what they teach, taken from content/classes/ plus `extra`. */
export const Teachers: React.FC<{
  title: string
  text: string
  extra?: { name: string; role: string }[]
  todo?: string
}> = async ({ title, text, extra, todo }) => {
  const classes = await getClasses()
  const people = new Map<string, { slug: string; name: string }[]>()
  for (const c of classes)
    for (const t of c.teachers)
      people.set(t, [...(people.get(t) ?? []), { slug: c.slug, name: c.name }])
  const surname = (n: string) => n.replace(/ \(.*/, '').split(' ').at(-1)!
  const sorted = [...people].sort((a, b) => surname(a[0]).localeCompare(surname(b[0]), 'ro'))
  return (
    <Section title={title} text={text}>
      <ul className="cards">
        {sorted.map(([name, teaches]) => (
          <Card key={name} title={name}>
            <p>
              {teaches.map((c, i) => (
                <React.Fragment key={c.slug}>
                  {i > 0 && ', '}
                  <Link href={`/clase/${c.slug}`}>{noBreak(c.name)}</Link>
                </React.Fragment>
              ))}
            </p>
          </Card>
        ))}
        {extra?.map((e) => (
          <Card key={e.name} title={e.name}>
            <p>{e.role}</p>
          </Card>
        ))}
      </ul>
      {todo && <Todo>{todo}</Todo>}
    </Section>
  )
}
