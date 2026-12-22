import React from 'react'

import { getHalls, type LinkItem } from '@/components/ccs/content'
import { A, Photo } from '@/components/ccs/ui'

/** Every hall as a square with its real floor area, all at one scale. */
export const HallScale = async ({
  heading,
  lead,
  link,
}: {
  heading: string
  lead?: string
  link?: LinkItem
}) => {
  const halls = await getHalls()
  const sorted = [...halls].sort((a, b) => (b.area ?? 0) - (a.area ?? 0))
  return (
    <section className="section wrap">
      <h2 className="display">{heading}</h2>
      {lead && <p className="lead">{lead}</p>}
      <ul className="hall-scale">
        {sorted.map((h) => (
          <li key={h.slug}>
            <A href={`/sali#${h.slug}`}>
              <span
                className={`hall-scale__square${h.area ? '' : ' hall-scale__square--unknown'}`}
                style={{ '--side': Math.sqrt(h.area ?? 64).toFixed(2) } as React.CSSProperties}
                aria-hidden="true"
              />
              <span className="hall-scale__label">
                <strong>{h.name}</strong>
                <span>{h.areaText ?? 'suprafață nepublicată'}</span>
                {h.seats && <span>{h.seats}</span>}
              </span>
            </A>
          </li>
        ))}
      </ul>
      {link && (
        <p className="more">
          <A href={link.href}>{link.label}</A>
        </p>
      )}
    </section>
  )
}

export const HallList = async () => {
  const halls = await getHalls()
  return (
    <div className="wrap halls">
      {halls.map((h) => (
        <section key={h.slug} id={h.slug} className="hall" aria-labelledby={`${h.slug}-titlu`}>
          <div className="hall__text">
            <h2 id={`${h.slug}-titlu`}>{h.name}</h2>
            <p className="hall__kind">{h.kind}</p>
            <p className="hall__size">
              {[h.areaText, h.seats].filter(Boolean).join(', ')}
            </p>
            <p>{h.text}</p>
            {h.note && <p className="small">{h.note}</p>}
            <p className="small">
              <a href={h.source} rel="noopener" aria-label={`Pagina oficială: ${h.name}`}>
                Pagina oficială a sălii
              </a>
            </p>
          </div>
          <div className="hall__photos">
            {h.images.map((img, i) => (
              <Photo
                key={img.id}
                image={img}
                sizes={i ? '(max-width: 900px) 50vw, 300px' : '(max-width: 900px) 100vw, 620px'}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
