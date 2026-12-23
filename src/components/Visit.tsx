import React from 'react'
import { getSite } from '@/data/site'

/** Address and hours in two short columns. */
export const Visit: React.FC = async () => {
  const { contact } = await getSite()
  return (
    <dl className="visit">
      <div>
        <dt>Adresa</dt>
        <dd>
          {contact.address}
          <span className="line">{contact.addressMore}</span>
        </dd>
      </div>
      <div>
        <dt>Program</dt>
        <dd>
          {contact.days}, <span className="nowrap">{contact.hours}</span>
          <span className="line">Sunați înainte de a veni</span>
        </dd>
      </div>
    </dl>
  )
}
