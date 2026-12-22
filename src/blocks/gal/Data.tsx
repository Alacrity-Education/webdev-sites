import React from 'react'

import { euro, getGlobal, getInterventions, type FooterData, type Intervention } from '@/components/gal/content'
import { TerritoryMap } from '@/components/gal/TerritoryMap'
import { A, Missing, Part, Rich } from '@/components/gal/ui'

export const TerritoryBlock: React.FC = () => <TerritoryMap />

export const Communes: React.FC<{
  heading?: string
  id?: string
  rows: { slug: string; name: string; people: string; area: string; density: string; text: string; site: string }[]
  note: string
}> = ({ heading, id, rows, note }) => (
  <Part heading={heading} id={id}>
    <ul className="communes">
      {rows.map((c) => (
        <li key={c.slug} id={c.slug}>
          <h3>{c.name}</h3>
          <p className="communes__numbers">
            {c.people} locuitori, {c.area} km², {c.density} locuitori/km²
          </p>
          <p>{c.text}</p>
          <p>
            <A href={c.site}>Primăria {c.name}</A>
          </p>
        </li>
      ))}
    </ul>
    <p className="small">{note}</p>
  </Part>
)

const Item: React.FC<{ item: Intervention }> = ({ item: i }) => (
  <li>
    <div>
      <h3>
        <A href={`/interventii/${i.slug}`}>{i.name}</A>
      </h3>
      <p>{i.whoShort}</p>
    </div>
    <p className="fund-list__sum">
      <strong>{euro(i.total)}</strong>
      <span>{`${i.code}, ${i.fund}`}</span>
    </p>
  </li>
)

export const FundList: React.FC<{ items: Intervention[] }> = ({ items }) => (
  <ul className="fund-list">
    {items.map((i) => (
      <Item key={i.id} item={i} />
    ))}
  </ul>
)

export const InterventionList: React.FC = async () => {
  const items = await getInterventions()
  return (
    <>
      <Part heading="Intervenție FEADR" id="feadr">
        <p>Fondul European Agricol pentru Dezvoltare Rurală.</p>
        <FundList items={items.filter((i) => i.fund === 'FEADR')} />
      </Part>
      <Part heading="Intervenție FSE+" id="fse">
        <p>Fondul Social European Plus.</p>
        <FundList items={items.filter((i) => i.fund === 'FSE+')} />
      </Part>
    </>
  )
}

export const ContactCard: React.FC<{ hours: string; hoursNote?: string; missing: string }> = async ({
  hours,
  hoursNote,
  missing,
}) => {
  const { contact } = await getGlobal<FooterData>('footer')
  return (
    <Part>
      <dl className="rows rows--big">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={contact.mobileHref}>{contact.mobile}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            <a href={`mailto:${contact.email2}`}>{contact.email2}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {contact.address}
            <br />
            <A href="https://www.openstreetmap.org/search?query=Lespezi%2C%20Ia%C8%99i">
              Vezi localitatea pe hartă
            </A>
          </dd>
        </div>
        <div>
          <dt>Program de lucru</dt>
          <dd>
            {hours}
            {hoursNote && (
              <p className="small">
                <Rich text={hoursNote} />
              </p>
            )}
            <Missing>{missing}</Missing>
          </dd>
        </div>
        <div>
          <dt>Facebook</dt>
          <dd>
            <A href={contact.facebook}>GalSiretMoldova</A>
          </dd>
        </div>
      </dl>
    </Part>
  )
}
