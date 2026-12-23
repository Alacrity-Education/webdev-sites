import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Format = { title: string; w: number; h?: number; text: string }

/** The largest size of each process, all drawn to one scale (--u is one centimetre), with an A4 sheet inside for comparison.
 *  Without a height the sheet has no fixed length and fades out at the top. */
export const Formats: React.FC<SectionProps & { items: Format[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="formats">
      {items.map((f) => (
        <li key={f.title} style={{ '--w': f.w, '--h': f.h ?? 54 } as React.CSSProperties}>
          <div aria-hidden="true" className={f.h ? 'sheet' : 'sheet sheet-open'}>
            <span>A4</span>
          </div>
          <h3>{f.title}</h3>
          <p>{joined(f.text)}</p>
        </li>
      ))}
    </ul>
    <p className="note">Linia punctată arată o coală A4, de 21 × 29,7 cm, la aceeași scară.</p>
    <Buttons actions={actions} quiet />
  </Section>
)
