import React from 'react'

import { getFooter, tel } from '@/components/site/content'
import { Buttons, type Common, Missing, nb, type Piece, Pieces, Section } from '@/components/site/ui'

/** One block per unit: what to call it for, phones, e-mail, address. All from footer.json. */
export const Contacts: React.FC<Common & { only?: string[] }> = async ({ only, ...rest }) => {
  const units = (await getFooter()).units.filter((u) => !only || only.includes(u.key))
  return (
    <Section {...rest}>
      <ul className="contacts">
        {units.map((u) => (
          <li key={u.key}>
            <h3>{nb(u.name)}</h3>
            <p className="small">{nb(u.use)}</p>
            {u.phones.map((p) => (
              <p key={p}>
                <a className="tel" href={tel(p)}>
                  {nb(p)}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${u.email}`}>{u.email}</a>
            </p>
            <p>{nb(u.address)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** A map drawn from OpenStreetMap (public/harta.svg). The labels are HTML, so they stay readable on phones. */
export const MapBlock: React.FC<
  Common & { body: Piece[]; label: string; labels: { text: string; x: number; y: number; here?: boolean }[] }
> = ({ heading, body, missing, links, label, labels, ...rest }) => (
  <Section {...rest}>
    <div className="split split--map">
      <div>
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        <div className="prose">
          <Pieces items={body} />
        </div>
        <Buttons links={links} line />
        <Missing text={missing} />
      </div>
      <figure>
        <div className="map__box" role="img" aria-label={label}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/harta.svg" alt="" width={800} height={620} loading="lazy" />
          {labels.map((l) => (
            <span
              key={l.text}
              className={l.here ? 'map__label map__label--here' : 'map__label'}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
            >
              {l.text}
            </span>
          ))}
        </div>
        <figcaption>
          Date hartă: © contribuitorii{' '}
          <a href="https://www.openstreetmap.org/copyright" rel="noopener">
            OpenStreetMap<span aria-hidden="true">&nbsp;↗</span>
            <span className="sr-only"> (pe alt site)</span>
          </a>
        </figcaption>
      </figure>
    </div>
  </Section>
)
