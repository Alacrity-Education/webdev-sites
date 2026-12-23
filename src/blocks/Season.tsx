import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

const MONTHS = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.', 'dec.']

/** What the company offers, and the months in which it is available (April/May to October). */
export const Season: React.FC<{ title: string; text: string[]; seasonTitle: string; season: string }> = ({ title, text, seasonTitle, season }) => (
  <section className="band">
    <div className="wrap season">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div>
        <h3>{seasonTitle}</h3>
        <p>{joined(season)}</p>
        <ol aria-hidden="true" className="months">
          {MONTHS.map((m, i) => (
            <li className={i === 3 ? 'edge' : i > 3 && i < 10 ? 'on' : undefined} key={m}>
              {m}
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
)
