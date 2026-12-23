import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import { OpenNow, WeekTable } from '@/hours/OpenNow'
import type { Contact, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Where the shop is, when it is open, how to reach it. From content/globals/contact.json. */
export const Visit: React.FC<SectionProps & { image: Media; caption: string; note?: string[] }> = async ({ image, caption, note, ...section }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="visit">
        <div>
          <h3>Adresa</h3>
          <p className="big">
            {joined(c.address)}
            <br />
            {c.town}
          </p>
          <p>
            <A href={c.map}>Căutați adresa pe hartă</A>
          </p>
          <figure>
            <Picture media={image} />
            <figcaption>{joined(caption)}</figcaption>
          </figure>
        </div>
        <div>
          <h3>Program</h3>
          <OpenNow week={c.week} />
          <WeekTable week={c.week} />
        </div>
        <div>
          <h3>Telefon și e-mail</h3>
          {c.phones.map((p) => (
            <p className="big" key={p.href}>
              <span>{p.label}</span>
              <A href={p.href}>{p.number}</A>
            </p>
          ))}
          <p className="mail">
            <A href={`mailto:${c.email}`}>{c.email}</A>
          </p>
          <Paragraphs text={note} />
        </div>
      </div>
    </Section>
  )
}
