import React from 'react'

import {
  euro,
  getGlobal,
  getInterventions,
  type FooterData,
  type Img,
  type LinkItem,
} from '@/components/gal/content'
import { formatDate } from '@/components/gal/dates'
import { TerritoryMap } from '@/components/gal/TerritoryMap'
import { A, Buttons, Figure, Part, Rich, tie } from '@/components/gal/ui'

export const TerritoryBlock: React.FC = () => <TerritoryMap />

const FUNDS = {
  FEADR: 'Fondul European Agricol pentru Dezvoltare Rurală (FEADR)',
  'FSE+': 'Fondul Social European Plus (FSE+)',
}

export const InterventionList: React.FC = async () => {
  const items = await getInterventions()
  return (
    <>
      {(['FEADR', 'FSE+'] as const).map((fund) => (
        <Part key={fund} heading={FUNDS[fund]}>
          <ul className="interventions">
            {items
              .filter((i) => i.fund === fund)
              .map((i) => (
                <li key={i.id}>
                  <span className="interventions__code">{i.code}</span>
                  <div>
                    <h3>
                      <A href={`/interventii/${i.slug}`}>{tie(i.name)}</A>
                    </h3>
                    <p>{tie(i.whoShort)}</p>
                  </div>
                  <strong>{euro(i.total)}</strong>
                </li>
              ))}
          </ul>
        </Part>
      ))}
    </>
  )
}

export const Meetings: React.FC<{
  heading?: string
  id?: string
  intro?: string
  items: { date: string; time: string; place: string }[]
  links?: LinkItem[]
}> = ({ intro, items, links, ...part }) => (
  <Part {...part}>
    {intro && (
      <p>
        <Rich text={intro} />
      </p>
    )}
    <ul className="dated">
      {items.map((m) => (
        <li key={m.date}>
          <time dateTime={`${m.date}T${m.time}`}>
            {formatDate(m.date)}, ora {m.time.replace(':', '.')}
          </time>
          <span>{m.place}</span>
        </li>
      ))}
    </ul>
    {links && <Buttons links={links} />}
  </Part>
)

export const Dated: React.FC<{ heading?: string; id?: string; items: [string, string][] }> = ({
  items,
  ...part
}) => (
  <Part {...part}>
    <ul className="dated">
      {items.map(([date, text]) => (
        <li key={date + text}>
          <time dateTime={date}>{date.length === 10 ? formatDate(date) : date}</time>
          <span>
            <Rich text={text} />
          </span>
        </li>
      ))}
    </ul>
  </Part>
)

export const Gallery: React.FC<{ images: Img[] }> = ({ images }) => (
  <div className="gallery">
    {images.map((i) => (
      <Figure key={i.id} image={i} sizes="(max-width: 700px) 100vw, 480px" />
    ))}
  </div>
)

export const FullLogo: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    className="full-logo"
    src="/logo-gal.webp"
    width={640}
    height={402}
    alt="Sigla Asociației Grupul de Acțiune Locală (GAL) Valea Siretului de Sus: un copac pe dealuri cultivate, sub soare, deasupra unui râu albastru"
  />
)

export const ContactCard: React.FC = async () => {
  const { contact: c } = await getGlobal<FooterData>('footer')
  return (
    <Part>
      <dl className="rows rows--big">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={c.phoneHref}>{c.phone}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {c.address}
            <br />
            <A href="https://www.openstreetmap.org/search?query=Vorona%2C%20Boto%C8%99ani">
              Comuna Vorona pe hartă
            </A>
          </dd>
        </div>
        <div>
          <dt>Program de lucru</dt>
          <dd>{c.workHours}</dd>
        </div>
        <div>
          <dt>Program cu publicul</dt>
          <dd>{c.publicHours}</dd>
        </div>
        <div>
          <dt>Facebook</dt>
          <dd>
            <A href={c.facebook}>Pagina GAL Valea Siretului de Sus</A>
          </dd>
        </div>
      </dl>
    </Part>
  )
}
