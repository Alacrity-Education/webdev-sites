import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCompany } from '@/data/site'
import type { Lang, Media } from '@/types'
import { T } from '@/utilities/labels'

/** The showroom: photo of the building, address, opening hours, phone. The data is in content/globals/company.json. */
export async function Place({ lang, title, text, photo }: { lang: Lang; title: string; text: string; photo: Media }) {
  const c = await getCompany(lang)
  const t = T[lang]
  return (
    <section className="band">
      <div className="wrap place">
        <Picture lang={lang} media={photo} />
        <div>
          <h2>{title}</h2>
          <p>{joined(text)}</p>
          <p className="place-address">
            {c.street}
            <br />
            {c.town}, {c.county}
          </p>
          <p>
            {c.hours}. {t.phoneFirst}
          </p>
          <p className="place-phone">
            <a href={`tel:${c.tel}`}>{c.phone}</a>
          </p>
          <p>
            <A href={c.map} lang={lang}>
              {t.map}
            </A>
          </p>
        </div>
      </div>
    </section>
  )
}
