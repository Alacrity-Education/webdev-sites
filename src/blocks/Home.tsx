import React from 'react'
import { Grains, layer, Strata } from '@/components/Strata'
import { Section } from '@/components/ui'
import { pathOf } from '@/data/site'
import type { Colour, L, Lang, PageRef } from '@/types'

type Action = { label: L; page: PageRef }

/** A glass filled with the colours the company always keeps in production, each with its name. */
const Glass: React.FC<{ colours: Colour[]; lang: Lang; label: L }> = ({ colours, lang, label }) => {
  const h = 42
  const top = 44
  const bottom = top + colours.length * h
  return (
    <svg className="glass" role="img" aria-label={`${label[lang]}: ${colours.map((c) => c.name[lang]).join(', ')}`} viewBox={`0 0 476 ${bottom + 16}`}>
      <defs>
        <Grains id="g-glass" />
        <clipPath id="inside">
          <path d={`M12 0H268V${bottom - 26}Q268 ${bottom} 242 ${bottom}H38Q12 ${bottom} 12 ${bottom - 26}Z`} />
        </clipPath>
      </defs>
      <g clipPath="url(#inside)">
        {colours.map((c, i) => (
          <path d={layer(12, 268, top + i * h, Math.min(bottom, top + (i + 2) * h), i + 1)} fill={c.hex} key={c.name.ro} />
        ))}
        <path d={layer(12, 268, top, bottom, 1)} fill="url(#g-glass)" />
      </g>
      <path
        d={`M6 4V${bottom - 26}Q6 ${bottom + 6} 38 ${bottom + 6}H242Q274 ${bottom + 6} 274 ${bottom - 26}V4`}
        fill="none"
        stroke="#9fb3bf"
        strokeLinecap="round"
        strokeWidth="5"
      />
      {colours.map((c, i) => (
        <text key={c.name.ro} x="294" y={top + i * h + h / 2 + 8}>
          {c.name[lang]}
        </text>
      ))}
    </svg>
  )
}

export const Hero: React.FC<{
  lang: Lang
  title: L
  lead: L
  actions: Action[]
  colours: Colour[]
  label: L
  note: L
}> = ({ lang, title, lead, actions, colours, label, note }) => (
  <section className="hero">
    <div className="wrap hero-grid">
      <div>
        <h1>{title[lang]}</h1>
        <p className="lead">{lead[lang]}</p>
        <p className="buttons">
          {actions.map((a, i) => (
            <a className={i ? 'button button-line' : 'button'} href={pathOf(a.page, lang)} key={a.label.ro}>
              {a.label[lang]}
            </a>
          ))}
        </p>
      </div>
      <figure>
        <Glass colours={colours} label={label} lang={lang} />
        <figcaption className="small">{note[lang]}</figcaption>
      </figure>
    </div>
  </section>
)

/** The catalogue by use. */
export const Uses: React.FC<{
  lang: Lang
  title: L
  intro: L
  items: { page: PageRef; hash?: string; title: L; text: L; strata: string[] }[]
}> = ({ lang, title, intro, items }) => (
  <Section title={title[lang]}>
    <p className="prose">{intro[lang]}</p>
    <ul className="cards">
      {items.map((i, n) => (
        <li className="card" key={i.title.ro}>
          <Strata colours={i.strata} id={`use${n}`} />
          <h3>
            <a href={pathOf(i.page, lang) + (i.hash ?? '')}>{i.title[lang]}</a>
          </h3>
          <p>{i.text[lang]}</p>
        </li>
      ))}
    </ul>
  </Section>
)
