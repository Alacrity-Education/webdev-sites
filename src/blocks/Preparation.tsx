import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Preparation } from '@/types'
import { Section, type SectionProps } from './Section'

const kinds = async () => (await getGlobal<Preparation>('preparation')).kinds

/** The laboratory's rules, one row for each kind of sample. */
export const PreparationBlock: React.FC<SectionProps> = async (section) => {
  const all = await kinds()
  return (
    <Section {...section}>
      <nav aria-label="Tipuri de probe">
        <ul className="jump">
          {all.map((k) => (
            <li key={k.id}>
              <a className="chip" href={`#${k.id}`}>
                {k.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {all.map((k) => (
        <section className="kind" id={k.id} key={k.id}>
          <h2>{k.title}</h2>
          <div>
            {k.parts.map((p, i) => (
              <div className="part" key={p.title ?? i}>
                {p.title && <h3>{p.title}</h3>}
                {p.text && <p>{joined(p.text)}</p>}
                {p.items && (
                  <ul className="dots">
                    {p.items.map((t) => (
                      <li key={t}>{joined(t)}</li>
                    ))}
                  </ul>
                )}
                {p.steps && (
                  <ol className="steps">
                    {p.steps.map((t) => (
                      <li key={t}>{joined(t)}</li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </Section>
  )
}

/** Front page: the first rule for each kind of sample, linked to the rest. */
export const PreparationTeaser: React.FC<SectionProps & { href: string }> = async ({ href, ...section }) => (
  <Section {...section}>
    <ul className="short-rules">
      {(await kinds()).map((k) => (
        <li key={k.id}>
          <h3>
            <Link href={`${href}#${k.id}`}>{k.title}</Link>
          </h3>
          <p>{joined(k.short)}</p>
        </li>
      ))}
    </ul>
    <p className="actions after">
      <Link className="btn btn-line" href={href}>
        Toate regulile
      </Link>
    </p>
  </Section>
)
