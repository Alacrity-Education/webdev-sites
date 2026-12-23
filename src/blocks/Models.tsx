import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Catalog, Contact } from '@/types'
import { modelId, modelName, offerMail } from '@/utilities/models'
import { Section, type SectionProps } from './Section'

/** All models of one category from content/globals/catalog.json: first those with a photo, then the others by name. */
export async function Models({ category, small, restTitle = 'Alte modele din gamă', ...section }: SectionProps & { category: string; small?: boolean; restTitle?: string }) {
  const [{ categories }, { departments }] = await Promise.all([getGlobal<Catalog>('catalog'), getGlobal<Contact>('contact')])
  const c = categories.find((x) => x.id === category)
  if (!c) throw new Error(`content/globals/catalog.json: no category "${category}"`)
  const dept = departments[c.dept]
  const rest = c.models.filter((m) => !m.photo)
  const shotsOf = (sample: boolean) =>
    c.models.flatMap((m) =>
      m.photo && !!m.sample === sample
        ? [
            {
              id: modelId(c, m),
              label: modelName(m),
              sample,
              text: m.text,
              image: m.photo,
              mail: offerMail(dept.emails[0]!, sample ? `${c.title}, mostra din fotografia ${m.photo.url}` : `${c.title}, ${modelName(m)}`),
            },
          ]
        : [],
    )
  const shots = shotsOf(false)
  const samples = shotsOf(true)
  return (
    <Section {...section}>
      {shots.length > 0 && <Gallery phone={dept.phone} phoneHref={dept.phoneHref} shots={shots} small={small} />}
      {rest.length > 0 && (
        <div className="names-box">
          {shots.length > 0 && <h3>{restTitle}</h3>}
          <ul className="names">
            {rest.map((m) => (
              <li id={modelId(c, m)} key={modelId(c, m)}>
                <strong>{joined(modelName(m))}</strong>
                {m.text && <span>{m.text}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {samples.length > 0 && (
        <div className="samples">
          <h3>Alte mostre, fără nume de model: trimiteți fotografia</h3>
          <p>Sub fiecare mostră este doar o descriere a desenului. Deschideți fotografia și cereți oferta de acolo: mesajul conține adresa ei.</p>
          <Gallery phone={dept.phone} phoneHref={dept.phoneHref} shots={samples} small={small} />
        </div>
      )}
    </Section>
  )
}
