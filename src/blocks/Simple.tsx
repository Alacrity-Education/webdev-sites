import React from 'react'
import { Photos } from '@/components/Photos'
import { A, Buttons, Phones, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getOffer, getSite } from '@/data/site'
import { day, UI } from '@/i18n'
import type { Action, Lang, Media } from '@/types'
import { tel } from '@/utilities/site'

type Props = SectionProps & { lang: Lang }

/** Text beside a photo. `list` adds one of the lists in content/globals/offer.json, `phones` the numbers. */
export const Split = async ({
  title,
  body,
  image,
  flip,
  list,
  phones,
  source,
  actions,
  lang,
  ...section
}: Props & { body?: string[]; image: Media; flip?: boolean; list?: string; phones?: boolean; source?: string; actions?: Action[] }) => {
  const items = list ? (await getOffer(lang)).lists[list] : undefined
  if (list && !items) throw new Error(`content: no list "${list}" in globals/offer.json`)
  return (
    <Section lang={lang} {...section}>
      <div className={flip ? 'split flip' : 'split'}>
        <div className="split-text">
          {title && <h2>{title}</h2>}
          {body?.map((p) => (
            <p key={p}>
              <Text lang={lang}>{p}</Text>
            </p>
          ))}
          {items && (
            <ul className="marks">
              {items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          )}
          {phones && <Phones phones={(await getSite(lang)).phones} />}
          {source && (
            <p className="small">
              <Text lang={lang}>{source}</Text>
            </p>
          )}
          <Buttons actions={actions} lang={lang} />
        </div>
        <Picture media={image} />
      </div>
    </Section>
  )
}

/** `wide` keeps the shape of panoramic photos. */
export const Gallery = ({ images, wide, lang, ...section }: Props & { images: Media[]; wide?: boolean }) => (
  <Section lang={lang} {...section}>
    <Photos images={images} lang={lang} wide={wide} />
  </Section>
)

/** The rates in content/globals/offer.json, so that every page shows the same figures. */
export const Rates = async ({ actions, lang, ...section }: Props & { actions?: Action[] }) => {
  const { rates } = await getOffer(lang)
  const site = await getSite(lang)
  const { number } = site.phones[site.headerPhone]!
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="rates">
        <table>
          <thead>
            <tr>
              <th scope="col">{t.period}</th>
              {rates.columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rates.rows.map((r) => (
              <tr key={r.name}>
                <th scope="row">{r.name}</th>
                {r.prices.map((p, i) => (
                  <td key={rates.columns[i]}>
                    <span aria-hidden="true" className="rates-label">
                      {rates.columns[i]}
                    </span>
                    {p} {rates.currency}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <p>
            <Text lang={lang}>{rates.note}</Text>
          </p>
          <p className="small">
            <Text lang={lang}>{rates.source}</Text>
          </p>
          <Buttons actions={[...(actions ?? []), { label: `${t.call} ${number}`, href: tel(number) }]} lang={lang} />
        </div>
      </div>
    </Section>
  )
}

/** Short facts, each under its own small heading. `line` puts the value at the right end of the line. */
export const Facts = ({
  items,
  line,
  source,
  actions,
  lang,
  ...section
}: Props & { items: { term: string; text: string }[]; line?: boolean; source?: string; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <dl className={line ? 'facts facts-line' : 'facts'}>
      {items.map((f) => (
        <div key={f.term}>
          <dt>{f.term}</dt>
          <dd>
            <Text lang={lang}>{f.text}</Text>
          </dd>
        </div>
      ))}
    </dl>
    {source && (
      <p className="small facts-source">
        <Text lang={lang}>{source}</Text>
      </p>
    )}
    <Buttons actions={actions} lang={lang} />
  </Section>
)

/** Places to visit. The published pictures are small, so they keep their own size. */
export const Sights = ({
  items,
  lang,
  ...section
}: Props & { items: { id: string; title: string; body: string[]; image: Media }[] }) => (
  <Section lang={lang} {...section}>
    <div className="sights">
      {items.map((s) => (
        <article id={s.id} key={s.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={s.image.alt} height={s.image.height} loading="lazy" src={s.image.url} width={s.image.width} />
          <div>
            <h2>{s.title}</h2>
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </article>
      ))}
    </div>
  </Section>
)

/** The organisation's own map, with the same routes written out. */
export const Directions = async ({
  image,
  routes,
  note,
  lang,
  ...section
}: Props & { image: Media; routes: { from: string; via: string }[]; note: string }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="directions">
        <div>
          <address>
            {site.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <dl className="routes">
            {routes.map((r) => (
              <div key={r.from}>
                <dt>{r.from}</dt>
                <dd>{r.via}</dd>
              </div>
            ))}
          </dl>
          <p className="small">{note}</p>
          <Buttons actions={[{ label: t.mapLink, href: site.mapUrl }]} lang={lang} />
        </div>
        <a className="map" href={image.url}>
          <Picture media={image} />
          <span className="sr"> ({t.photo})</span>
        </a>
      </div>
    </Section>
  )
}

/** Messages from the organisation's own guestbook, without the names of the guests. */
export const Quotes = ({
  items,
  action,
  lang,
  ...section
}: Props & { items: { date: string; lang: string; text: string }[]; action: Action }) => (
  <Section lang={lang} {...section}>
    <ul className="quotes">
      {[...items]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((q) => (
          <li key={q.date}>
            <blockquote lang={q.lang}>
              <p>{q.text}</p>
            </blockquote>
            <p className="small">
              <time dateTime={q.date}>{day(q.date)}</time>
            </p>
          </li>
        ))}
    </ul>
    <Buttons actions={[action]} lang={lang} />
  </Section>
)

/** The ways to book that the organisation has today: its own form, phone, e-mail. Never a form of ours. */
export const Booking = async ({
  form,
  phoneText,
  emailText,
  lang,
  ...section
}: Props & { form: { title: string; body: string[]; action: Action }; phoneText: string; emailText: string }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="booking">
        <div className="booking-main">
          <h2>{form.title}</h2>
          {form.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Buttons actions={[form.action]} lang={lang} />
        </div>
        <div>
          <h2>{t.phones}</h2>
          <p>{phoneText}</p>
          <Phones phones={site.phones} />
        </div>
        <div>
          <h2>{t.email}</h2>
          <p>{emailText}</p>
          <p>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </Section>
  )
}

export const Contact = async ({ image, actions, lang, ...section }: Props & { image: Media; actions?: Action[] }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="split contact">
        <div className="split-text">
          <h2>{t.address}</h2>
          <address>
            {site.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <p>
            <A href={site.mapUrl} lang={lang}>
              {t.mapLink}
            </A>
          </p>
          <h2>{t.phones}</h2>
          <Phones phones={site.phones} />
          <h2>{t.email}</h2>
          <p>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <Buttons actions={actions} lang={lang} />
          <h2>{t.company}</h2>
          <p>{site.company}</p>
        </div>
        <Picture media={image} />
      </div>
    </Section>
  )
}

/** Something the organisation still has to supply. */
export const Gap = ({ text, tone, lang }: { text: string; tone?: 'tint'; lang: Lang }) => (
  <div className={tone === 'tint' ? 'gap-band tint' : 'gap-band'}>
    <div className="wrap">
      <p className="gap">
        <strong>{UI[lang].gap}</strong> <Text lang={lang}>{text}</Text>
      </p>
    </div>
  </div>
)
