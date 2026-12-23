import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getGlobal } from '@/data/site'
import type { Contact, ServiceGroup } from '@/types'

const groups = async () => (await getGlobal<{ groups: ServiceGroup[] }>('services')).groups

/** Services page: a picture beside each group, one row for each service with a ready-addressed e-mail. */
export async function Services() {
  const c = await getGlobal<Contact>('contact')
  return (
    <div className="wrap service-groups">
      {(await groups()).map((g) => (
        <section className="service-group" key={g.title}>
          <div>
            <h2>{joined(g.title)}</h2>
            <Photo photo={g.image} />
          </div>
          <ul className="rows">
            {g.items.map((s) => (
              <li id={s.id} key={s.id}>
                <h3>{joined(s.name)}</h3>
                <a href={`mailto:${c.email}?subject=${encodeURIComponent(`Cerere de ofertă: ${s.name}`)}`}>
                  Cereți o ofertă prin e-mail<span className="sr">: {s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Front page: the names of the services, each a link to its row on the services page. */
export async function ServiceIndex({ title }: { title: string }) {
  return (
    <section className="band">
      <div className="wrap">
        <h2>{title}</h2>
        <ul className="service-index">
          {(await groups()).flatMap((g) => g.items).map((s) => (
            <li key={s.id}>
              <Link href={`/servicii#${s.id}`}>{joined(s.name)}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
