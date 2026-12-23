import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Catalog } from '@/types'
import { loadRange } from '@/utilities/models'

const read = async () => {
  const { domains, models } = await getGlobal<Catalog>('catalog')
  return domains.map((d) => {
    const own = models.filter((m) => m.domains.includes(d.letter.toLowerCase()))
    return { ...d, href: `/produse/${d.slug}`, count: own.length, range: loadRange(own) }
  })
}

/** Home page: the catalogue's eight domains, on the blue floor under the first photo. */
export async function Picker({ title, note }: { title: string; note: string }) {
  return (
    <section className="picker">
      <div className="wrap">
        <h2>{joined(title)}</h2>
        <ul>
          {(await read()).map((d) => (
            <li key={d.letter}>
              <Link href={d.href}>
                <span aria-hidden="true" className="tilt">
                  {d.letter}
                </span>
                <span>
                  <strong>{d.name}</strong>
                  <span className="range">{d.range}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p>{joined(note)}</p>
      </div>
    </section>
  )
}

/** Products page: the same domains, with a photo each. */
export async function DomainCards() {
  return (
    <section className="band">
      <ul className="wrap domains">
        {(await read()).map((d) => (
          <li key={d.letter}>
            <Link href={d.href}>
              <span className="domain-photo">
                <Picture media={{ ...d.photo, alt: '' }} />
              </span>
              <span aria-hidden="true" className="tilt">
                {d.letter}
              </span>
              <h2>{joined(d.name)}</h2>
              <p>
                {d.count === 1 ? 'Un model' : `${d.count} modele`}, sarcină {d.range}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
