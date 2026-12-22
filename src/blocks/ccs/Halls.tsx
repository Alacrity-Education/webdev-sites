import React from 'react'

import { getHalls, type Hall, type LinkItem } from '@/components/ccs/content'
import { A, Card, Photo, Section } from '@/components/ccs/ui'

const size = (h: Hall) => [h.areaText, h.seats].filter(Boolean).join(', ')

/** The halls listed in `halls`, each linking to its entry on /sali. */
export const HallCards: React.FC<{
  heading: string
  lead?: string
  halls: Hall[]
  link?: LinkItem
}> = ({ heading, lead, halls, link }) => (
  <Section heading={heading} lead={lead} link={link}>
    <ul className="cards">
      {halls.map((h) => (
        <Card
          key={h.slug}
          title={h.name}
          href={`/sali#${h.slug}`}
          meta={size(h)}
          picture={
            <Photo
              image={h.images[0]!}
              sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 410px"
            />
          }
        >
          <p>{h.kind}</p>
        </Card>
      ))}
    </ul>
  </Section>
)

export const HallList = async () => (
  <Section>
    <ul className="cards cards--wide">
      {(await getHalls()).map((h) => (
        <Card
          key={h.slug}
          id={h.slug}
          as="h2"
          title={h.name}
          meta={size(h)}
          picture={h.images.map((img) => (
            <Photo key={img.id} image={img} sizes="(max-width: 900px) 50vw, 310px" />
          ))}
        >
          <p>
            <strong>{h.kind}.</strong> {h.text}
          </p>
          {h.note && <p className="small">{h.note}</p>}
          <ul className="card__links">
            <li>
              <A href={h.source} aria-label={`Pagina oficială: ${h.name} (pe alt site)`}>
                Pagina oficială a sălii
              </A>
            </li>
          </ul>
        </Card>
      ))}
    </ul>
  </Section>
)
