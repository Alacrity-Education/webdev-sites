import React from 'react'
import { Md } from '@/components/Md'
import { T } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** Home page: one tile for each service, all leading to the services page. */
export const Tiles: React.FC<SectionProps & { items: { label: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className="tiles">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <a href={i.href}>{i.label}</a>
          </h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

type Service = { id: string; label: string; items: string[] }

/** Services page: a list of the services that stays in view, and each service in full. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ lang, items }) => (
  <section className="band">
    <div className="wrap services">
      <nav aria-label={T[lang].onPage}>
        <ul>
          {items.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        {items.map((s) => (
          <section id={s.id} key={s.id}>
            <h2>{s.label}</h2>
            <ul className="points">
              {s.items.map((t) => (
                <li key={t}>
                  <Md>{t}</Md>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  </section>
)
