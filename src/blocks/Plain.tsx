import React from 'react'
import { Img } from '@/components/Img'
import { A, Section, Text } from '@/components/ui'
import { getPages, pathOf } from '@/data/site'
import type { L, Lang, PageRef, Photo } from '@/types'

type Base = { lang: Lang; title?: L; id?: string; tint?: boolean }

export const TextBlock: React.FC<Base & { paras: L<string[]>; note?: L }> = ({ lang, title, id, tint, paras, note }) => (
  <Section id={id} tint={tint} title={title?.[lang]}>
    <div className="prose">
      {paras[lang].map((p) => (
        <p key={p}>
          <Text lang={lang}>{p}</Text>
        </p>
      ))}
      {note && (
        <p className="small">
          <Text lang={lang}>{note[lang]}</Text>
        </p>
      )}
    </div>
  </Section>
)

export const List: React.FC<Base & { intro?: L; items: L<string[]>; note?: L }> = ({ lang, title, id, tint, intro, items, note }) => (
  <Section id={id} tint={tint} title={title?.[lang]}>
    {intro && <p className="prose">{intro[lang]}</p>}
    <ul className="columns">
      {items[lang].map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
    {note && <p className="small">{note[lang]}</p>}
  </Section>
)

/** Pages that stay on the company's own website. */
export const Links: React.FC<Base & { intro?: L; items: { label: L; href: string; note?: L }[] }> = ({ lang, title, id, tint, intro, items }) => (
  <Section id={id} tint={tint} title={title?.[lang]}>
    {intro && <p className="prose">{intro[lang]}</p>}
    <ul className="links">
      {items.map((i) => (
        <li key={i.href + i.label.ro}>
          <A href={i.href} lang={lang}>
            {i.label[lang]}
          </A>
          {i.note && <span>{i.note[lang]}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

/** Something the company still has to supply; marked as such on the page. */
export const Gap: React.FC<Base & { text: L }> = ({ lang, text }) => (
  <Section>
    <p className="gap">
      <strong>{lang === 'ro' ? 'De completat: ' : 'To be completed: '}</strong>
      <Text lang={lang}>{text[lang]}</Text>
    </p>
  </Section>
)

export const Facts: React.FC<Base & { items: { figure: L; text: L; source: L; href: string }[] }> = ({ lang, title, tint, items }) => (
  <Section tint={tint} title={title?.[lang]}>
    <ul className="facts">
      {items.map((f) => (
        <li key={f.figure.ro}>
          <strong>{f.figure[lang]}</strong>
          <span>{f.text[lang]}</span>
          <A className="small" href={f.href} lang={lang}>
            {f.source[lang]}
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

export const PhotoGrid: React.FC<{ items: Photo[]; lang: Lang }> = ({ items, lang }) => (
  <ul className="photos">
    {items.map((p) => (
      <li key={p.src}>
        <figure>
          <span className="frame">
            <Img alt={p.title[lang]} src={p.src} />
          </span>
          <figcaption>{p.title[lang]}</figcaption>
        </figure>
      </li>
    ))}
  </ul>
)

export const Photos: React.FC<Base & { intro?: L; items: Photo[] }> = ({ lang, title, id, tint, intro, items }) => (
  <Section id={id} tint={tint} title={title?.[lang]}>
    {intro && <p className="prose">{intro[lang]}</p>}
    <PhotoGrid items={items} lang={lang} />
  </Section>
)

/** Links to other pages of this site, each with its lead. */
export const PageList: React.FC<Base & { items: PageRef[] }> = async ({ lang, title, id, tint, items }) => {
  const pages = await getPages()
  return (
    <Section id={id} tint={tint} title={title?.[lang]}>
      <ul className="links">
        {items.map((i) => (
          <li key={i.id}>
            <a href={pathOf(i, lang)}>{i.title[lang]}</a>
            <span>{pages.find((p) => p.id === i.id)?.lead?.[lang]}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
