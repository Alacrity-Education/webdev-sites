import React from 'react'
import { Drawing } from '@/components/Drawing'
import { getMedia } from '@/data/site'
import { UI } from '@/i18n'
import type { Lang, Work } from '@/types'
import { Section, type SectionProps } from './Section'

/** The stages of a project, in order. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ol>
  </Section>
)

export const Rows: React.FC<SectionProps & { items: { title: string; text: string[] }[] }> = ({
  items,
  ...section
}) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="rows">
        {items.map((i) => (
          <div key={i.title}>
            <H>{i.title}</H>
            <div className="stack">
              {i.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/** One project's model and section, side by side. */
export const Drawings: React.FC<SectionProps & { work: Work }> = ({ work: w, ...section }) => {
  const { lang } = section
  const t = UI[lang]
  const name = `${w.title[lang]}, ${w.place[lang]}`
  return (
    <Section {...section} text={[name]}>
      <div className="pair">
        <figure>
          <Drawing alt={`${name}: ${t.modelAlt}`} media={w.model} />
          <figcaption>{t.model}</figcaption>
        </figure>
        <figure>
          <Drawing alt={`${name}: ${t.sectionAlt}`} media={w.section} />
          <figcaption>{t.section}</figcaption>
        </figure>
      </div>
    </Section>
  )
}

/** The logos of the funds, in the order the firm shows them. */
const Logos: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const logos = await Promise.all([41, 42, 43, 44].map(getMedia))
  return (
    <ul className="logos">
      {logos.map((m) => (
        <li key={m.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={(lang === 'en' && m.altEn) || m.alt} height={m.height} loading="lazy" src={m.url} width={m.width} />
        </li>
      ))}
    </ul>
  )
}

export const Funding: React.FC<SectionProps> = (section) => (
  <div className="funding">
    <Section {...section}>
      <Logos lang={section.lang} />
    </Section>
  </div>
)

export const Notice: React.FC<
  SectionProps & { body: string[]; list: string[]; after: string[] }
> = ({ title, body, list, after, ...section }) => (
  <Section {...section}>
    <Logos lang={section.lang} />
    <div className="stack prose notice">
      <h2>{title}</h2>
      {body.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <ul className="bullets">
        {list.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {after.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  </Section>
)
