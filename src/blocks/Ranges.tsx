import Link from 'next/link'
import React from 'react'
import { DoorDrawing } from '@/components/DoorDrawing'
import { A, joined, Md } from '@/components/Md'
import { getRanges } from '@/data/site'
import type { Ranges } from '@/types'
import { Section, type SectionProps } from './Section'

const PAGE = { metal: '/produse/usi-metalice', interior: '/produse/usi-de-interior' }

/** Every range as a small drawing that leads to its models. */
export async function RangeTiles({ family, ...section }: SectionProps & { family: keyof Ranges }) {
  const ranges = (await getRanges())[family]
  return (
    <Section {...section}>
      <ul className="tiles">
        {ranges.map((r) => (
          <li key={r.id}>
            <Link href={`${PAGE[family]}#${r.id}`}>
              <DoorDrawing draw={r.draw} />
              <span>{joined(r.label)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** The models of each range, by code, with the published colour codes. */
export async function RangeList({ family, ...section }: SectionProps & { family: keyof Ranges }) {
  const ranges = (await getRanges())[family]
  return (
    <Section {...section}>
      <div className="ranges">
        {ranges.map((r) => (
          <article className="range" id={r.id} key={r.id}>
            <DoorDrawing draw={r.draw} />
            <div>
              <h2>{joined(r.title)}</h2>
              {r.text && (
                <p>
                  <Md>{r.text}</Md>
                </p>
              )}
              {r.models.length > 0 && (
                <ul className={r.models.some((m) => m.colours) ? 'models models-wide' : 'models'}>
                  {r.models.map((m) => (
                    <li key={m.code}>
                      <strong>{m.code}</strong>
                      {m.colours && <span>{m.colours}</span>}
                      {m.note && <span>{m.note}</span>}
                    </li>
                  ))}
                </ul>
              )}
              {r.more && <p className="muted">{joined(r.more)}</p>}
              {r.models.length > 0 && (
                <p>
                  <A href={r.url}>
                    Fotografii<span className="sr">: {r.title}</span>, pe site-ul oficial
                  </A>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
