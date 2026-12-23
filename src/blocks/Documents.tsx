import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Doc = { name: string; number: string; issued: string; valid: string; scope: string; notes?: string[]; scans?: { label: string; image: Media }[] }

/** Certificates: name, number, dates, what they cover, and small scans that open at full size.
 *  Without scans it is a short overview. */
export const Documents: React.FC<SectionProps & { items: Doc[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="docs">
      {items.map((d) => (
        <li className={d.scans ? 'has-scans' : undefined} key={d.number}>
          <div className="doc-id">
            <h3>{joined(d.name)}</h3>
            <p>{d.number}</p>
          </div>
          <div className="doc-text">
            <p>
              <Md>{d.scope}</Md>
            </p>
            {d.notes?.map((n) => (
              <p key={n}>
                <Md>{n}</Md>
              </p>
            ))}
            <p className="doc-dates">
              <span>Data emiterii: {d.issued}</span>
              <span>{joined(d.valid)}</span>
            </p>
          </div>
          {d.scans && (
            <ul className="scans">
              {d.scans.map((s) => (
                <li key={s.image.id}>
                  <a href={s.image.url}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt={s.image.alt} decoding="async" height={s.image.height} loading="lazy" src={s.image.url} width={s.image.width} />
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
