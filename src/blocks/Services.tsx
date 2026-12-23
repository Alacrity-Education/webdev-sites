import React from 'react'
import { joined } from '@/components/Md'
import { T } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** Home page: one row for each area, all leading to the services page. */
export const Areas: React.FC<SectionProps & { items: { label: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="areas">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <a href={i.href}>{i.label}</a>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

type Service = { id: string; label: string; items: string[] }

/** Services page: links to the areas, then each area in full. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ lang, items }) => (
  <>
    <nav aria-label={T[lang].onPage} className="wrap jump">
      <ul>
        {items.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.label}</a>
          </li>
        ))}
      </ul>
    </nav>
    <div className="wrap services">
      {items.map((s) => (
        <section id={s.id} key={s.id}>
          <h2>{s.label}</h2>
          <ul className="points">
            {s.items.map((t) => (
              <li key={t}>{joined(t)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </>
)
