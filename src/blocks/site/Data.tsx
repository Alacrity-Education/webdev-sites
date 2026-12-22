import React from 'react'

import { getGlobal, type FooterData } from '@/components/site/content'
import { A, Missing, Part, tie } from '@/components/site/ui'

export const Places: React.FC<{
  heading?: string
  rows: { name: string; people: string; area: string; text: string }[]
  note: string
}> = ({ heading, rows, note }) => (
  <Part heading={heading}>
    <ul className="lines">
      {rows.map((c) => (
        <li key={c.name}>
          <div>
            <h3>{c.name}</h3>
            <p>{tie(c.text)}</p>
          </div>
          <p className="lines__sum">
            <strong>{c.people} locuitori</strong>
            <span>{c.area} km²</span>
          </p>
        </li>
      ))}
    </ul>
    <p className="small">{note}</p>
  </Part>
)

export const ContactCard: React.FC<{ hours: [string, string][]; seat: string; missing: string }> = async ({
  hours,
  seat,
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
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>Birou</dt>
          <dd>
            {contact.address}
            <br />
            <A href="https://www.openstreetmap.org/search?query=Unirea%2C%20Br%C4%83ila">
              Vezi satul Unirea pe hartă
            </A>
          </dd>
        </div>
        {hours.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <div>
          <dt>Sediu social</dt>
          <dd>{seat}</dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd>{contact.fax}</dd>
        </div>
        <div>
          <dt>Facebook</dt>
          <dd>
            <Missing>{missing}</Missing>
          </dd>
        </div>
      </dl>
    </Part>
  )
}
