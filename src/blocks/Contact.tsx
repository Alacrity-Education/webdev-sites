import React from 'react'
import { ContactLines } from '@/components/ContactLines'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCompany } from '@/data/site'
import type { Media } from '@/types'
import { tel } from '@/utilities/siteMetadata'

export const Contact = async ({ image }: { image: Media }) => {
  const c = await getCompany()
  return (
    <section className="wrap contact">
      <div>
        <h2>{c.name}</h2>
        <ContactLines company={c} />
        <p className="actions">
          <a className="btn" href={tel(c.mobiles[0]!)}>
            Sunați {c.mobiles[0]}
          </a>
          <A className="btn btn-line" href={c.contactPage}>
            Formularul de pe site-ul oficial
          </A>
          <A className="btn btn-line" href={c.map}>
            Căutați adresa pe hartă
          </A>
        </p>
      </div>
      <Picture media={image} />
    </section>
  )
}
