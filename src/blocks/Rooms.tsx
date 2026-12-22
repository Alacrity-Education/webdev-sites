import React from 'react'
import { Photos } from '@/components/Photos'
import { Buttons, Picture, Prices, Section, type SectionProps, Text } from '@/components/ui'
import { getOffer, getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Lang } from '@/types'
import { tel } from '@/utilities/site'

type Props = SectionProps & { lang: Lang }

/** What the prices include, where they come from, and a request to confirm them by phone. */
const Terms = async ({ lang }: { lang: Lang }) => {
  const o = await getOffer(lang)
  return (
    <div className="terms">
      <p>
        <strong>{o.included}</strong> {o.excluded}
      </p>
      <p className="small">
        <Text lang={lang}>{`${o.source} ${o.confirm}`}</Text>
      </p>
    </div>
  )
}
const callAction = async (lang: Lang): Promise<Action> => {
  const site = await getSite(lang)
  const { number } = site.phones[site.headerPhone]!
  return { label: `${UI[lang].call} ${number}`, href: tel(number) }
}

/** One card for each kind of room. `except` leaves out the room whose page this is. */
export const Rooms = async ({ except, lang, ...section }: Props & { except?: string }) => {
  const o = await getOffer(lang)
  const rooms = o.rooms.filter((r) => r.id !== except)
  return (
    <Section lang={lang} {...section} title={section.title ?? UI[lang].others}>
      <ul className={except ? 'cards cards-4' : 'cards'}>
        {rooms.map((r) => (
          <li className="card" key={r.id}>
            <Picture media={r.photos[0]!} sizes="(min-width: 75rem) 35rem, (min-width: 40rem) 46vw, 92vw" />
            <div className="card-text">
              <h3>
                <a href={r.href}>{r.name}</a>
              </h3>
              <p>{r.beds}</p>
              <Prices prices={r.prices} unit={o.unit} />
            </div>
          </li>
        ))}
      </ul>
      <Terms lang={lang} />
    </Section>
  )
}

/** Top of a room's own page: photo, beds, prices, phone. Then its photos. */
export const RoomDetail = async ({ room, galleryTitle, lang }: Props & { room: string; galleryTitle: string }) => {
  const o = await getOffer(lang)
  const r = o.rooms.find((x) => x.id === room)
  if (!r) throw new Error(`content: no room "${room}" in globals/offer.json`)
  return (
    <>
      <Section lang={lang}>
        <div className="split room">
          <div className="split-text">
            <h2>{UI[lang].beds}</h2>
            <p>{r.beds}</p>
            <p>{r.count}</p>
            <h2>{UI[lang].price}</h2>
            <Prices prices={r.prices} unit={o.unit} />
            {r.note && (
              <p className="small">
                <Text lang={lang}>{r.note}</Text>
              </p>
            )}
            <Terms lang={lang} />
            <Buttons actions={[await callAction(lang), { label: UI[lang].write, href: `mailto:${(await getSite(lang)).emails[0]}` }]} lang={lang} />
          </div>
          <Picture eager media={r.photos[0]!} sizes="(min-width: 75rem) 38rem, (min-width: 52rem) 52vw, 92vw" />
        </div>
      </Section>
      <Section lang={lang} title={galleryTitle} tone="tint">
        <Photos images={r.photos.slice(1)} lang={lang} />
      </Section>
    </>
  )
}

/** The whole published price list. */
export const Rates = async ({ lang, ...section }: Props) => {
  const o = await getOffer(lang)
  const t = UI[lang]
  const rows = [...o.rooms, { ...o.hall, id: 'hall', href: undefined, beds: undefined }]
  return (
    <Section lang={lang} {...section}>
      <table className="rates">
        <thead>
          <tr>
            <th scope="col">{t.room}</th>
            <th scope="col">{t.people}</th>
            <th scope="col">{t.price}</th>
          </tr>
        </thead>
        {rows.map((r) => (
          <tbody key={r.id}>
            {r.prices.map((p, i) => (
              <tr key={p.who}>
                {i === 0 && (
                  <th rowSpan={r.prices.length} scope="rowgroup">
                    {r.href ? <a href={r.href}>{r.name}</a> : r.name}
                    {r.beds && <span>{r.beds}</span>}
                  </th>
                )}
                <td>{p.who}</td>
                <td>
                  <strong>{p.price}</strong> {o.unit}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <Terms lang={lang} />
      <Buttons actions={[await callAction(lang)]} lang={lang} />
    </Section>
  )
}

export const Facilities = async ({ actions, lang, ...section }: Props & { actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <ul className="facilities">
      {(await getOffer(lang)).facilities.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
    <Buttons actions={actions} lang={lang} />
  </Section>
)

/** Photos of one room type, taken from the offer, so the gallery and the room's page show the same. */
export const RoomGallery = async ({ room, lang, ...section }: Props & { room: string }) => {
  const r = (await getOffer(lang)).rooms.find((x) => x.id === room)
  if (!r) throw new Error(`content: no room "${room}" in globals/offer.json`)
  return (
    <Section lang={lang} {...section} title={r.name}>
      <Photos images={r.photos} lang={lang} />
      <p className="after">
        <a href={r.href}>
          {UI[lang].see}
          <span className="sr">: {r.name}</span>
        </a>
      </p>
    </Section>
  )
}
