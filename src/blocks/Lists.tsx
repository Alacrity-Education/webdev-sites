import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { T } from '@/i18n'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const List: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points measure">
      {items.map((i) => (
        <li key={i}>{joined(i)}</li>
      ))}
    </ul>
  </Section>
)

/** Home page: the two kinds of client, side by side. */
type Audience = { label: string; text: string; points: string[]; link: Action }
export const Audiences: React.FC<SectionProps & { items: Audience[] }> = ({ items, ...section }) => (
  <Section {...section} wide>
    <div className="audiences">
      {items.map((i) => (
        <div key={i.label}>
          <h3>{i.label}</h3>
          <p>{joined(i.text)}</p>
          <ul className="points">
            {i.points.map((p) => (
              <li key={p}>{joined(p)}</li>
            ))}
          </ul>
          <p>
            <a className="more" href={i.link.href}>
              {i.link.label}
            </a>
          </p>
        </div>
      ))}
    </div>
  </Section>
)

/** Home page: the six fields, each a row that leads to its part of the expertise page. */
export const Domains: React.FC<SectionProps & { items: { label: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows">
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

/** Dated notices and articles. */
export const News: React.FC<SectionProps & { items: { date: string; label: string; href: string; text?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="rows news">
      {items.map((i) => (
        <li key={i.href}>
          <p className="date">{joined(i.date)}</p>
          <div>
            <h3>
              <A href={i.href} lang={section.lang}>
                {joined(i.label)}
              </A>
            </h3>
            {i.text && <p>{joined(i.text)}</p>}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

type Service = { id: string; label: string; items: (string | { text: string; items: string[] })[] }

/** Expertise page: a list of the fields that stays in view, and each field in full. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ lang, items }) => (
  <section className="section">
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
              {s.items.map((i) =>
                typeof i === 'string' ? (
                  <li key={i}>{joined(i)}</li>
                ) : (
                  <li key={i.text}>
                    {joined(i.text)}:
                    <ul>
                      {i.items.map((t) => (
                        <li key={t}>{joined(t)}</li>
                      ))}
                    </ul>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  </section>
)

type Partner = { name: string; logo: string; width: number; height: number; href?: string }

/** The logos the firm shows on its own partners page, each with its name. */
export const Partners: React.FC<SectionProps & { items: Partner[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((p) => (
        <li key={p.name}>
          <span className="partner-logo">
            <img alt="" height={p.height} loading="lazy" src={p.logo} width={p.width} />
          </span>
          {p.href ? (
            <A href={p.href} lang={section.lang}>
              {p.name}
            </A>
          ) : (
            <span>{p.name}</span>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

/** Pairs of a name and its text. */
export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)
