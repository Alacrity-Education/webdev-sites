import Link from 'next/link'
import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getServices, serviceHref } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** `short`: only the names, for the front page. Otherwise every group is a section with one line about each treatment. */
export const Services: React.FC<SectionProps & { short?: boolean }> = async ({ short, ...section }) => {
  const { groups } = await getServices()
  if (short)
    return (
      <Section {...section} wide>
        <div className="directory">
          {groups.map((g) => (
            <section key={g.slug}>
              <h3>{g.name}</h3>
              <ul className="links">
                {g.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s)}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    )
  return (
    <>
      <nav aria-label="Grupe de servicii" className="wrap jump">
        <ul>
          {groups.map((g) => (
            <li key={g.slug}>
              <a href={`#${g.slug}`}>{g.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((g) => (
        <Section id={g.slug} key={g.slug} text={[g.lead]} title={g.name} wide>
          <ul className="treatments">
            {g.services.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)}>{s.title}</Link>
                <p>{joined(s.lead)}</p>
              </li>
            ))}
          </ul>
          {g.note && (
            <div className="note stack" id={g.note.id}>
              <h3>{g.note.title}</h3>
              <Paragraphs text={g.note.text} />
            </div>
          )}
        </Section>
      ))}
    </>
  )
}
